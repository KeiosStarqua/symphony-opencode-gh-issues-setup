#!/usr/bin/env python3
"""Symphony CLI entry point."""
import argparse
import os
import sys
import signal
import time

from symphony.logging_config import setup_logging, get_logger
from symphony.workflow_loader import load_workflow, MissingWorkflowFile, WorkflowParseError
from symphony.config import ConfigLayer, validate_config
from symphony.tracker import create_tracker_client
from symphony.workspace import WorkspaceManager
from symphony.agent_runner import AgentRunner
from symphony.orchestrator import Orchestrator


logger = get_logger(__name__)


def parse_args() -> argparse.Namespace:
    """Parse command line arguments."""
    parser = argparse.ArgumentParser(
        description="Symphony - Coding agent orchestration service",
    )
    parser.add_argument(
        "--workflow",
        "-w",
        metavar="PATH",
        help="Path to WORKFLOW.md file (default: ./WORKFLOW.md)",
    )
    parser.add_argument(
        "--poll-interval",
        type=int,
        metavar="MS",
        help="Override polling interval in milliseconds",
    )
    parser.add_argument(
        "--max-concurrent",
        type=int,
        metavar="N",
        help="Override max concurrent agents",
    )
    parser.add_argument(
        "--workspace-root",
        metavar="PATH",
        help="Override workspace root directory",
    )
    parser.add_argument(
        "--log-level",
        default="INFO",
        choices=["DEBUG", "INFO", "WARNING", "ERROR"],
        help="Set logging level",
    )
    parser.add_argument(
        "--port",
        type=int,
        metavar="PORT",
        help="Enable HTTP server on port",
    )

    return parser.parse_args()


def run():
    """Main entry point."""
    args = parse_args()

    setup_logging(level=args.log_level)

    logger.info("Symphony starting...")

    try:
        workflow = load_workflow(args.workflow)
        logger.info(f"Loaded workflow from {args.workflow or 'WORKFLOW.md'}")
    except (MissingWorkflowFile, WorkflowParseError) as e:
        logger.error(f"Failed to load workflow: {e}")
        sys.exit(1)

    workflow_path = args.workflow or os.path.join(os.getcwd(), "WORKFLOW.md")
    config_layer = ConfigLayer(workflow, workflow_path)
    config = config_layer.to_service_config()

    if args.poll_interval:
        config.polling_interval_ms = args.poll_interval
    if args.max_concurrent:
        config.agent_max_concurrent_agents = args.max_concurrent
    if args.workspace_root:
        config.workspace_root = args.workspace_root

    errors = validate_config(config)
    if errors:
        for err in errors:
            logger.error(f"Config validation: {err}")
        sys.exit(1)

    tracker_client = create_tracker_client(config)
    workspace_manager = WorkspaceManager(config)
    agent_runner = AgentRunner(config, workspace_manager, workflow.prompt_template)
    orchestrator = Orchestrator(
        config=config,
        tracker_client=tracker_client,
        workspace_manager=workspace_manager,
        agent_runner=agent_runner,
        workflow_prompt_template=workflow.prompt_template,
    )

    def signal_handler(signum, frame):
        logger.info("Received shutdown signal")
        orchestrator.stop()
        sys.exit(0)

    signal.signal(signal.SIGINT, signal_handler)
    signal.signal(signal.SIGTERM, signal_handler)

    orchestrator.start()

    logger.info("Symphony is running. Press Ctrl+C to stop.")

    try:
        while True:
            time.sleep(1)
    except KeyboardInterrupt:
        pass
    finally:
        orchestrator.stop()


if __name__ == "__main__":
    run()