"""Logging configuration for Symphony."""
import logging
import sys
from typing import Optional


def setup_logging(level: str = "INFO", format: Optional[str] = None) -> None:
    """Configure logging for Symphony.

    Args:
        level: Log level (DEBUG, INFO, WARNING, ERROR).
        format: Optional log format string.
    """
    if format is None:
        format = "%(asctime)s %(levelname)s %(name)s %(message)s"

    logging.basicConfig(
        level=getattr(logging, level.upper(), logging.INFO),
        format=format,
        handlers=[
            logging.StreamHandler(sys.stderr),
        ],
    )

    logging.getLogger("urllib3").setLevel(logging.WARNING)
    logging.getLogger("requests").setLevel(logging.WARNING)


def get_logger(name: str) -> logging.Logger:
    """Get logger instance for component.

    Args:
        name: Logger name (typically __name__).

    Returns:
        Logger instance.
    """
    return logging.getLogger(name)