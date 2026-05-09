# OVERVIEW

# VIBE CODING MASTERCLASS: AI-AUGMENTED DEVELOPMENT WORKFLOW

**Target Audience:** Developers (23-30yo) with foundational AI experience  
**Format:** 12 Sessions | 150 minutes/session | Mon/Wed/Fri  
**Language:** English  
**Core Stack:** Cursor (S1-S4), Claude Code (S5-S12), Node.js/TypeScript, Biome, Vitest, GitHub Actions, Linear/Notion (simulated)

---

## 📅 PHASE 1: FOUNDATIONS & MINDSET (SESSIONS 1-3)

### Session 1: Introduction to Vibe Coding & The AI-Augmented Developer

**⏱️ Duration:** 150 mins  
**🎯 Objectives:** Understand Vibe Coding philosophy, set up the development environment, and implement foundational AI control via Rules.

- **00:00-00:30** | Theory: Vibe Coding vs Traditional Prompting. Why speed without structure creates tech debt.  
- **00:30-01:00** | Demo: Installing & configuring Cursor. Understanding `.cursorrules` vs inline prompts.  
- **01:00-02:00** | Lab: Project bootstrapping. Create a base TypeScript repo. Write initial `.cursorrules` enforcing clean code, explicit typing, and test-first behavior.  
- **02:00-02:30** | Review: Rule validation exercise. Q\&A.  
- **📦 Deliverable:** Initialized repo with a functional `.cursorrules` enforcing baseline standards.  
- **🔑 Key Concepts:** Prompt fatigue, rule-based control, environment hygiene, deterministic AI behavior.

### Session 2: Mastering Context – The Fuel for AI

**⏱️ Duration:** 150 mins  
**🎯 Objectives:** Master context injection, prevent hallucinations, and implement the "Just-Enough Context" strategy.

- **00:00-00:30** | Theory: Context windows, attention dilution, and why AI fails on large codebases.  
- **00:30-01:00** | Demo: `@mention` strategy, file/folder scoping, Linear/Notion plugin integration (or mock setup).  
- **01:00-02:00** | Lab: Simulate a feature ticket. Inject PRD/SRS snippets \+ ERD into AI. Practice scope-limiting prompts ("Ignore UI, focus on DB schema only").  
- **02:00-02:30** | Review: Context audit checklist. Q\&A.  
- **📦 Deliverable:** A standardized context-injection template that produces accurate architectural plans.  
- **🔑 Key Concepts:** Context boundaries, attention routing, tool-agnostic plugin workflows, signal vs noise.

### Session 3: The Power of Rules & Harness Engineering

**⏱️ Duration:** 150 mins  
**🎯 Objectives:** Deep dive into Harness Engineering, build conditional routing systems, and harden AI against hallucination.

- **00:00-00:30** | Theory: What is Harness Engineering? System prompts vs dynamic rules. Stateful AI control.  
- **00:30-01:00** | Demo: Writing conditional rules, error-recovery harnesses, and role-switching triggers.  
- **01:00-02:00** | Lab: Upgrade `.cursorrules` with harness patterns. Implement: (1) Auto-detect missing types → reject, (2) Force root-cause analysis before code gen, (3) Role delegation syntax.  
- **02:00-02:30** | Review: Stress-test rules against ambiguous prompts. Q\&A.  
- **📦 Deliverable:** Advanced harness-enabled rule set with conditional routing and anti-hallucination guards.  
- **🔑 Key Concepts:** Harness patterns, deterministic fallbacks, rule inheritance, constraint enforcement.

---

## 📅 PHASE 2: MULTI-AGENT ROLE-PLAYING WORKFLOW (SESSIONS 4-7)

### Session 4: Role-Playing I – Architect & BA (Design Phase)

**⏱️ Duration:** 150 mins  
**🎯 Objectives:** Utilize AI as a Business Analyst & Solution Architect to produce PRDs, TDDs, and system diagrams.

- **00:00-00:30** | Theory: Role-playing methodology. Separating requirements from implementation.  
- **00:30-01:00** | Demo: Invoking `@ba` and `@architect` roles. Generating user stories, acceptance criteria, ADRs, and C4 diagrams.  
- **01:00-02:00** | Lab: Feed a raw idea into BA role → extract requirements → pass to Architect → generate TDD \+ ERD \+ API contracts.  
- **02:00-02:30** | Review: Requirement traceability check. Q\&A.  
- **📦 Deliverable:** Complete PRD \+ Technical Design Document \+ ERD for a target MVP.  
- **🔑 Key Concepts:** MoSCoW prioritization, architectural decision records, contract-first design, role handoff syntax.

### Session 5: Role-Playing II – Fullstack Developer (Implementation)

**⏱️ Duration:** 150 mins  
**🎯 Objectives:** Generate production-ready code, implement backend Effect patterns, and maintain iterative development flow.

- **00:00-00:30** | Theory: Implementation workflow. Code readability \> cleverness. Iterative generation strategy.  
- **00:30-01:00** | Demo: Invoking `@developer`. Applying Effect patterns for error handling. Structuring modules for testability.  
- **01:00-02:00** | Lab: Generate frontend \+ backend from TDD. Implement core features. Fix initial logic errors via AI root-cause prompts.  
- **02:00-02:30** | Review: Code structure audit. Q\&A.  
- **📦 Deliverable:** Working MVP core features with clean, documented, and modular code.  
- **🔑 Key Concepts:** Intent-driven coding, Effect/Result patterns, module decoupling, incremental implementation.

### Session 6: Role-Playing III – QA Engineer & Testing Strategy

**⏱️ Duration:** 150 mins  
**🎯 Objectives:** Implement test-driven AI workflows, achieve coverage thresholds, and handle edge cases systematically.

- **00:00-00:30** | Theory: Why AI fails without tests. Unit vs Integration vs E2E. AAA pattern.  
- **00:30-01:00** | Demo: Invoking `@qa`. Generating Vitest suites, mocking external services, writing edge-case tables.  
- **01:00-02:00** | Lab: Run `npm run test`. Generate tests for existing features. Fail → fix → refactor until 75%+ coverage. Implement error boundary tests.  
- **02:00-02:30** | Review: Coverage gap analysis. Q\&A.  
- **📦 Deliverable:** Comprehensive test suite \+ coverage report \+ documented edge-case matrix.  
- **🔑 Key Concepts:** Test-driven AI, mock isolation, coverage gates, boundary condition testing.

### Session 7: Role-Playing IV – Principal Engineer & Security Auditor

**⏱️ Duration:** 150 mins  
**🎯 Objectives:** Execute the 3-Layer Checking model, perform architecture audits, and apply security scanning.

- **00:00-00:30** | Theory: The 3-Layer Check (QA → Principal → Security). Tech debt identification.  
- **00:30-01:00** | Demo: Invoking `@principal` and `@security`. Running SOLID/clean architecture reviews. OWASP \+ smart contract security basics.  
- **01:00-02:00** | Lab: Run Principal review (refactor suggestions, complexity check). Run Security audit (vuln scanning, dependency checks). Fix all Critical/High findings.  
- **02:00-02:30** | Review: Audit report validation. Q\&A.  
- **📦 Deliverable:** Security & Architecture audit report \+ refactored, hardened codebase.  
- **🔑 Key Concepts:** 3-Layer verification, dependency review, vulnerability prioritization, defensive coding.

---

## 📅 PHASE 3: ADVANCED & OPTIMIZATION (SESSIONS 8-10)

### Session 8: Advanced Debugging & Root Cause Analysis

**⏱️ Duration:** 150 mins  
**🎯 Objectives:** Handle complex bugs, resolve merge conflicts intelligently, and master log-driven debugging.

- **00:00-00:30** | Theory: Symptom vs Root Cause. Why AI struggles with state drift and Git conflicts.  
- **00:30-01:00** | Demo: `git diff` analysis strategy. Manual conflict resolution workflow. AI-assisted RCA.  
- **01:00-02:00** | Lab: Simulate a complex merge conflict. Resolve manually using `git diff`. Feed error logs to AI for RCA. Fix underlying state issues.  
- **02:00-02:30** | Review: Conflict resolution patterns. Q\&A.  
- **📦 Deliverable:** Resolved conflict branch \+ documented RCA process \+ clean Git history.  
- **🔑 Key Concepts:** Root-cause tracing, manual Git hygiene, log analysis, state consistency verification.

### Session 9: Refactoring & Maintenance in Vibe Coding

**⏱️ Duration:** 150 mins  
**⏱️ Objectives:** Manage tech debt, configure automated quality gates, and safely refactor AI-generated code.

- **00:00-00:30** | Theory: When to refactor. AI refactoring limits. Lint/Type/Test as non-negotiable gates.  
- **00:30-01:00** | Demo: Configuring Biome, `tsc --noEmit`, and Vitest coverage thresholds. Safe refactoring prompts.  
- **01:00-02:00** | Lab: Run `npm run lint && typecheck`. Instruct AI to refactor messy modules without breaking behavior. Enforce 100% test pass.  
- **02:00-02:30** | Review: Refactoring safety checklist. Q\&A.  
- **📦 Deliverable:** Zero-lint-error codebase \+ automated quality gate configuration.  
- **🔑 Key Concepts:** Safe refactoring, behavior preservation, automated CI gates, Biome standardization.

### Session 10: Building a Scalable Vibe Coding System

**⏱️ Duration:** 150 mins  
**🎯 Objectives:** Create a reusable Developer Playbook, integrate CI/CD, and automate role workflows.

- **00:00-00:30** | Theory: Playbook architecture. CI/CD as enforcement. Dependency management at scale.  
- **00:30-01:00** | Demo: Drafting `DEVELOPER_PLAYBOOK.md`. Setting up GitHub Actions (lint/test/build/security scans).  
- **01:00-02:00** | Lab: Write project playbook. Configure CI pipeline to block merges on failed tests/lint. Integrate role templates into issue templates.  
- **02:00-02:30** | Review: Playbook presentation. Q\&A.  
- **📦 Deliverable:** Complete `DEVELOPER_PLAYBOOK.md` \+ automated CI/CD pipeline \+ issue templates.  
- **🔑 Key Concepts:** Workflow automation, quality enforcement, playbook-driven development, scalable team patterns.

---

## 📅 PHASE 4: CAPSTONE PROJECT (SESSIONS 11-12)

### Session 11: Capstone Project – Part 1 (Planning & Core Features)

**⏱️ Duration:** 150 mins  
**🎯 Objectives:** Apply the full Vibe Coding workflow to build a real MVP from scratch.

- **00:00-00:30** | Theory: Capstone guidelines. Scope management. Sprint planning with AI.  
- **00:30-01:00** | Demo: End-to-end role flow demonstration (BA → Architect → Dev → QA).  
- **01:00-02:00** | Lab: Students choose an MVP idea. Execute BA → Architect → Dev → QA flow. Build 50% core features. Apply harness rules & context injection.  
- **02:00-02:30** | Review: Progress check & block resolution. Q\&A.  
- **📦 Deliverable:** Functional MVP v0.5 with PRD, TDD, initial tests, and documented architecture.  
- **🔑 Key Concepts:** Full-cycle execution, scope discipline, iterative delivery, role orchestration.

### Session 12: Capstone Project – Part 2 (Review, Polish & Deployment)

**⏱️ Duration:** 150 mins  
**🎯 Objectives:** Finalize MVP, pass security/architecture audits, deploy, and present work.

- **00:00-00:30** | Theory: Deployment checklist. Production readiness. Personal brand building from open-source/MVP work.  
- **00:30-01:00** | Demo: Final Principal/Security review. Deployment to Vercel/Railway. CI/CD production tagging.  
- **01:00-02:00** | Lab: Run 3-layer check. Fix remaining issues. Deploy live. Prepare 5-min project presentation.  
- **02:00-02:30** | Review: Project showcase, peer feedback, roadmap discussion, certification wrap-up.  
- **📦 Deliverable:** Deployed MVP v1.0 \+ portfolio-ready documentation \+ presentation.  
- **🔑 Key Concepts:** Production hardening, deployment strategy, technical storytelling, continuous learning roadmap.

---

## 🛠️ INSTRUCTOR NOTES & SETUP REQUIREMENTS

- **Prerequisites:** Node.js v18+, Git, VS Code/Cursor installed, basic JS/TS knowledge.  
- **Account Setup (Optional but Recommended):** GitHub, Linear (free tier), Notion (free tier), Vercel/Railway (free tier).  
- **Teaching Methodology:** 20% theory, 60% hands-on, 20% review/debug. Encourage "break then fix" exercises.  
- **Evaluation:** Each session ends with a deliverable. Final capstone graded on workflow adherence, test coverage, security compliance, and deployment success.  
- **Adaptation:** If students transition to Claude Code mid-course, emphasize rule migration (`.cursorrules` → `CLAUDE.md`/system prompts) and plugin syntax adjustments.

# PHASE 1

# PHASE 1: FOUNDATIONS & MINDSET (SESSIONS 1-3)

## Session 1: Introduction to Vibe Coding & The AI-Augmented Developer

**⏱️ Duration:** 150 mins  
**🎯 Objectives:** Understand Vibe Coding philosophy, set up the development environment, and implement foundational AI control via Rules.

### 1\. Theory: Vibe Coding vs Traditional Prompting (30 mins)

* **What is Vibe Coding?**  
  * Definition: A workflow where the developer acts as an "Architect" and "Editor," while AI acts as the "Implementer."  
  * Core Shift: From writing syntax to defining intent, context, and constraints.  
  * Why Speed Without Structure Creates Tech Debt: The danger of "copy-paste coding" without understanding the generated logic.  
* **The Problem with Traditional Prompting:**  
  * Context Dilution: Long chats lose focus.  
  * Hallucination Drift: AI drifts from project standards over time.  
  * Lack of Reproducibility: Prompts are ephemeral; Rules are persistent.  
* **The Solution: Rule-Based Control:**  
  * System Prompts vs. Project Rules (`.cursorrules`, `CLAUDE.md`).  
  * Deterministic AI Behavior: Ensuring consistent output style, language, and quality.

### 2\. Demo: Environment Setup & `.cursorrules` (30 mins)

* **Installing Cursor:**  
  * VS Code migration tips.  
  * Key bindings and UI overview.  
* **Understanding `.cursorrules`:**  
  * Location: Root of the project.  
  * Scope: Applies to all chats and compositions in the workspace.  
  * Syntax: Natural language instructions, structured lists, code examples.  
* **Live Demo:**  
  * Creating a blank TypeScript project.  
  * Writing a basic `.cursorrules` file:  
      
    You are an expert Full-Stack Developer.  
      
    General Rules:  
      
    \- Always respond in English.  
      
    \- Explain the root cause of errors before fixing them.  
      
    \- Prioritize readability over cleverness.  
      
    \- Use TypeScript strictly (no 'any').  
      
    Tech Stack:  
      
    \- Frontend: React, Tailwind CSS  
      
    \- Backend: Hono, Node.js  
      
    \- Database: PostgreSQL (Drizzle ORM)  
      
    Coding Standards:  
      
    \- Use functional components with hooks.  
      
    \- Prefer const/let over var.  
      
    \- Write unit tests for all new functions.  
      
  * Testing the rules: Asking AI to generate a component and observing adherence to standards.

### 3\. Lab: Project Bootstrapping & Rule Validation (60 mins)

* **Exercise 1: Initialize Repo**  
  * Create a new folder `vibe-coding-workshop`.  
  * Initialize with `pnpm init` and install basic dependencies (`typescript`, `vitest`).  
* **Exercise 2: Draft Initial `.cursorrules`**  
  * Define the role: "Senior Software Engineer."  
  * Set constraints: "No external libraries unless necessary," "Use ESModules."  
  * Set quality gates: "Always include JSDoc comments," "Handle all errors with try/catch or Result types."  
* **Exercise 3: Rule Validation**  
  * Ask AI to generate a simple utility function (e.g., `formatDate`).  
  * Check if it follows the rules (JSDoc, error handling, TS types).  
  * Refine rules based on failures (e.g., if it misses JSDoc, add: "NEVER omit JSDoc").

### 4\. Review & Q\&A (30 mins)

* Share `.cursorrules` drafts.  
* Discuss common pitfalls: Over-constraining vs. under-constraining.  
* Q\&A: How to handle multi-language projects?

**📦 Deliverable:** Initialized repo with a functional `.cursorrules` enforcing baseline standards.  
**🔑 Key Concepts:** Prompt fatigue, rule-based control, environment hygiene, deterministic AI behavior.

---

## Session 2: Mastering Context – The Fuel for AI

**⏱️ Duration:** 150 mins  
**🎯 Objectives:** Master context injection, prevent hallucinations, and implement the "Just-Enough Context" strategy.

### 1\. Theory: Context Windows & Attention Dilution (30 mins)

* **How LLMs "Read" Code:**  
  * Token limits and attention mechanisms.  
  * The "Lost in the Middle" phenomenon: Important details buried in large files get ignored.  
* **Why AI Fails on Large Codebases:**  
  * Noise vs. Signal: Irrelevant files distract the model.  
  * Implicit Dependencies: AI doesn't "know" your folder structure unless told.  
* **The "Just-Enough Context" Strategy:**  
  * Principle: Provide only the files and information necessary for the specific task.  
  * Benefit: Higher accuracy, faster response, lower cost.

### 2\. Demo: `@mention` Strategy & Plugin Integration (30 mins)

* **Using `@mention` in Cursor/Claude Code:**  
  * `@file`: Inject specific file content.  
  * `@folder`: Inject summary or content of a directory.  
  * `@docs`: Link to external documentation (if supported).  
* **Simulating Linear/Notion Integration:**  
  * Copy-pasting a "Ticket Description" from a mock Linear ticket.  
  * Copy-pasting a "Technical Spec" from a mock Notion page.  
  * Demonstrating how to combine these into a single prompt.  
* **Scope-Limiting Prompts:**  
  * Example: "Ignore UI components. Focus only on the database schema and API endpoint logic."

### 3\. Lab: Context Injection Practice (60 mins)

* **Scenario:** Implement a "User Profile Update" feature.  
* **Step 1: Prepare Context**  
  * Create `PRD_UserProfile.md` (Requirements).  
  * Create `Schema_User.ts` (Database Schema).  
  * Create `API_Routes.ts` (Existing API structure).  
* **Step 2: Inject Context**  
  * Open a new chat.  
  * `@PRD_UserProfile.md` `@Schema_User.ts` `@API_Routes.ts`.  
  * Prompt: "Based on the PRD and existing schema, create the API endpoint for updating user profile. Ensure validation matches the PRD."  
* **Step 3: Analyze Output**  
  * Did AI use the correct types from `Schema_User.ts`?  
  * Did it follow the structure of `API_Routes.ts`?  
  * Did it ignore unrelated UI files?  
* **Step 4: Refine**  
  * If AI hallucinated a field not in the schema, adjust the prompt: "Strictly adhere to `Schema_User.ts`. Do not add new fields."

### 4\. Review: Context Audit Checklist (30 mins)

* **Checklist:**  
  - [ ] Did I mention only relevant files?  
  - [ ] Did I provide clear acceptance criteria?  
  - [ ] Did I specify what to ignore?  
  - [ ] Is the context up-to-date?  
* **Q\&A:** Handling circular dependencies in context.

**📦 Deliverable:** A standardized context-injection template that produces accurate architectural plans.  
**🔑 Key Concepts:** Context boundaries, attention routing, tool-agnostic plugin workflows, signal vs noise.

---

## Session 3: The Power of Rules & Harness Engineering

**⏱️ Duration:** 150 mins  
**🎯 Objectives:** Deep dive into Harness Engineering, build conditional routing systems, and harden AI against hallucination.

### 1\. Theory: Harness Engineering & Dynamic Rules (30 mins)

* **What is Harness Engineering?**  
  * Definition: Creating structural guards and feedback loops to keep AI on track.  
  * Analogy: Train tracks vs. Open field. Rules are the tracks.  
* **System Prompts vs. Dynamic Rules:**  
  * Static Rules: Always active (e.g., "Use TypeScript").  
  * Dynamic Rules: Activated by specific triggers (e.g., "If generating SQL, always use parameterized queries").  
* **Stateful AI Control:**  
  * Maintaining context across multiple turns.  
  * Using "Role Switching" to change perspective (e.g., "Now act as a Security Auditor").

### 2\. Demo: Writing Conditional Rules & Error-Recovery (30 mins)

* **Conditional Routing in `.cursorrules`:**  
    
  If the user asks for database queries:  
    
  \- ALWAYS use Drizzle ORM.  
    
  \- NEVER write raw SQL strings.  
    
  \- Include error handling for connection failures.  
    
  If the user asks for UI components:  
    
  \- ALWAYS use Tailwind CSS classes.  
    
  \- NEVER use inline styles.  
    
  \- Ensure accessibility (aria-labels).  
    
* **Error-Recovery Harnesses:**  
  * Instruction: "If you encounter an error, do not just fix it. Explain the root cause, then propose 2 solutions, then implement the best one."  
* **Role Delegation Syntax:**  
  * Instruction: "When reviewing code, prefix your response with '\[QA Audit\]:' and list potential edge cases."

### 3\. Lab: Upgrading Rules with Harness Patterns (60 mins)

* **Exercise 1: Add Anti-Hallucination Guards**  
  * Update `.cursorrules`:  
      
    Root Cause Analysis:  
      
    \- Before generating code, briefly explain the problem.  
      
    \- Identify potential edge cases.  
      
    \- If unsure about a library API, state your uncertainty and ask for clarification.

    
* **Exercise 2: Implement Role Switching**  
  * Add a rule: "If the user types '/review', switch to Principal Engineer mode. Critique the code for scalability and maintainability."  
  * Test: Generate a messy function, then type `/review` to see the critique.  
* **Exercise 3: Stress-Test Rules**  
  * Try to break the rules: Ask AI to write raw SQL or inline styles.  
  * Observe if the rules prevent it.  
  * Refine rules if they fail (e.g., make the prohibition stronger: "STRICTLY FORBIDDEN").

### 4\. Review: Stress-Test Results & Q\&A (30 mins)

* Share successful and failed stress tests.  
* Discuss: How to balance strictness with flexibility?  
* Q\&A: Managing rules in large teams (shared `.cursorrules` via Git).

**📦 Deliverable:** Advanced harness-enabled rule set with conditional routing and anti-hallucination guards.  
**🔑 Key Concepts:** Harness patterns, deterministic fallbacks, rule inheritance, constraint enforcement.

# PHASE 2

# PHASE 2: MULTI-AGENT ROLE-PLAYING WORKFLOW (SESSIONS 4-7)

## Session 4: Role-Playing I – Architect & BA (Design Phase)

**⏱️ Duration:** 150 mins  
**🎯 Objectives:** Utilize AI as a Business Analyst & Solution Architect to produce PRDs, TDDs, and system diagrams.

### 1\. Theory: Role-Playing Methodology (30 mins)

* **The "Virtual Team" Concept:**  
  * Why single-prompting fails for complex systems.  
  * Separating concerns: Requirements (BA) vs. Implementation (Dev) vs. Structure (Architect).  
  * The cost of ambiguity: How poor requirements lead to hallucinated code.  
* **Defining the Roles:**  
  * **Business Analyst (BA):** Focuses on *What* and *Why*. User stories, acceptance criteria, edge cases, business value.  
  * **Solution Architect:** Focuses on *How*. Tech stack, data flow, scalability, security boundaries, API contracts.  
* **The Handoff Protocol:**  
  * How to pass context from BA output to Architect input without losing fidelity.  
  * Using `@mention` to inject PRD snippets into architectural prompts.

### 2\. Demo: Invoking `@ba` and `@architect` (30 mins)

* **Step 1: The BA Prompt:**  
  * Input: A vague idea (e.g., "A task manager for remote teams with real-time sync").  
  * Prompting `@ba`: "Act as a Senior BA. Create user stories for MVP. Define acceptance criteria using Given/When/Then. Identify potential risks."  
  * Output: Structured User Stories, MoSCoW prioritization.  
* **Step 2: The Architect Prompt:**  
  * Input: BA Output \+ Constraints (e.g., "Must use Sui Blockchain for identity, React for UI").  
  * Prompting `@architect`: "Act as a Solution Architect. Design the system based on these stories. Choose the tech stack. Define the database schema (ERD). Create a high-level component diagram."  
  * Output: Tech Stack justification, ERD, API Contract draft.

### 3\. Lab: From Idea to Technical Design (60 mins)

* **Scenario:** Build a "Decentralized File Sharing App" (simplified Walrus Harbor concept).  
* **Exercise 1: BA Analysis**  
  * Use `@ba` role to generate user stories for: Upload, Share, Download.  
  * Define acceptance criteria for "Secure Sharing" (e.g., "Only users with valid key can decrypt").  
* **Exercise 2: Architectural Design**  
  * Use `@architect` role to design the data model.  
  * Generate an ERD for Users, Files, Shares.  
  * Define the API endpoints for the backend (Hono/Node.js).  
* **Exercise 3: Review & Refine**  
  * Critique the Architect's output: "Is this scalable? What about security?"  
  * Refine the design based on feedback.

### 4\. Review: Requirement Traceability (30 mins)

* Check if every User Story has a corresponding technical component.  
* Discuss: How to handle scope creep during the design phase?  
* Q\&A: Handling conflicting requirements.

**📦 Deliverable:** Complete PRD \+ Technical Design Document (TDD) \+ ERD for the target MVP.  
**🔑 Key Concepts:** MoSCoW prioritization, architectural decision records (ADRs), contract-first design, role handoff syntax.

---

## Session 5: Role-Playing II – Fullstack Developer (Implementation)

**⏱️ Duration:** 150 mins  
**🎯 Objectives:** Generate production-ready code, implement backend Effect patterns, and maintain iterative development flow.

### 1\. Theory: Implementation Workflow (30 mins)

* **From Design to Code:**  
  * Reading the TDD and API Contract.  
  * The "Skeleton First" approach: Define types/interfaces before logic.  
* **Code Quality Standards:**  
  * Readability \> Cleverness.  
  * DRY (Don't Repeat Yourself) vs. WET (Write Everything Twice) in AI context.  
  * The importance of consistent naming conventions (defined in `.cursorrules`).  
* **Backend Patterns:**  
  * Introduction to **Effect Patterns** (or Result Types) for robust error handling.  
  * Why `try/catch` is often insufficient for complex async flows.

### 2\. Demo: Invoking `@developer` (30 mins)

* **Step 1: Scaffolding:**  
  * Prompt: "Act as a Fullstack Dev. Scaffold the project structure based on the TDD. Create the TypeScript interfaces for User and File."  
* **Step 2: Implementing Core Logic:**  
  * Prompt: "Implement the `uploadFile` service function. Use Effect patterns for error handling. Validate input using Zod."  
* **Step 3: Frontend Component:**  
  * Prompt: "Create a React component `FileUploader`. It should call the API, show progress, and handle errors gracefully."

### 3\. Lab: Building the MVP Core (60 mins)

* **Exercise 1: Backend Service**  
  * Implement the `createBucket` and `uploadFile` services.  
  * Ensure strict typing and error handling.  
* **Exercise 2: Frontend Integration**  
  * Build the UI for uploading a file.  
  * Connect to the backend API.  
  * Handle loading states and success/error messages.  
* **Exercise 3: Iterative Refinement**  
  * Ask AI to review its own code: "Act as a Principal Engineer. Review this code for readability and potential bugs."  
  * Apply suggested fixes.

### 4\. Review: Code Structure Audit (30 mins)

* Share code snippets.  
* Discuss: Common pitfalls in AI-generated code (e.g., missing error boundaries, hardcoded values).  
* Q\&A: Managing large files and context limits during implementation.

**📦 Deliverable:** Working MVP core features with clean, documented, and modular code.  
**🔑 Key Concepts:** Intent-driven coding, Effect/Result patterns, module decoupling, incremental implementation.

---

## Session 6: Role-Playing III – QA Engineer & Testing Strategy

**⏱️ Duration:** 150 mins  
**🎯 Objectives:** Implement test-driven AI workflows, achieve coverage thresholds, and handle edge cases systematically.

### 1\. Theory: Why AI Fails Without Tests (30 mins)

* **The Hallucination Loop:**  
  * AI writes code \-\> Code has subtle bug \-\> AI fixes bug \-\> Introduces new bug.  
  * Tests break the loop by providing objective feedback.  
* **Testing Pyramid in Vibe Coding:**  
  * Unit Tests: Fast, isolated, mock external deps.  
  * Integration Tests: Wire mocks, test DB/API interactions.  
  * E2E Tests: Real browser, slow, critical paths only.  
* **AAA Pattern:**  
  * Arrange, Act, Assert. Why structure matters for AI readability.

### 2\. Demo: Invoking `@qa` (30 mins)

* **Step 1: Generating Unit Tests:**  
  * Prompt: "Act as a QA Engineer. Write Vitest unit tests for the `uploadFile` service. Mock the Oyster API. Cover happy path and error cases (e.g., storage full)."  
* **Step 2: Running & Fixing:**  
  * Run `npm run test`.  
  * If failed, paste error to AI: "Fix the test failure. Explain the root cause."  
* **Step 3: Edge Case Identification:**  
  * Prompt: "Identify 5 edge cases for the file sharing feature. Write tests for them."

### 3\. Lab: Achieving Coverage (60 mins)

* **Exercise 1: Unit Test Suite**  
  * Generate tests for all backend services.  
  * Aim for \>80% coverage on business logic.  
* **Exercise 2: Integration Test**  
  * Write a test that spins up a local DB (or uses mock) and tests the full upload flow.  
* **Exercise 3: Coverage Analysis**  
  * Run `npm run test --coverage`.  
  * Identify gaps. Ask AI to write tests for uncovered lines.  
  * Refactor code if it's untestable (a sign of bad design).

### 4\. Review: Coverage Gap Analysis (30 mins)

* Share coverage reports.  
* Discuss: When is 100% coverage not worth it?  
* Q\&A: Mocking complex dependencies (e.g., Blockchain/Walrus).

**📦 Deliverable:** Comprehensive test suite \+ coverage report \+ documented edge-case matrix.  
**🔑 Key Concepts:** Test-driven AI, mock isolation, coverage gates, boundary condition testing.

---

## Session 7: Role-Playing IV – Principal Engineer & Security Auditor

**⏱️ Duration:** 150 mins  
**🎯 Objectives:** Execute the 3-Layer Checking model, perform architecture audits, and apply security scanning.

### 1\. Theory: The 3-Layer Check (30 mins)

* **Layer 1: QA (Functional):** Does it work? (Covered in Session 6).  
* **Layer 2: Principal Engineer (Structural):** Is it maintainable? Scalable? Clean?  
  * SOLID principles.  
  * Complexity analysis.  
  * Tech debt identification.  
* **Layer 3: Security Auditor (Safety):** Is it safe?  
  * OWASP Top 10\.  
  * Secret management.  
  * Input validation & injection prevention.  
* **The "Stop Ship" Criteria:** When to reject code.

### 2\. Demo: Invoking `@principal` and `@security` (30 mins)

* **Step 1: Principal Review:**  
  * Prompt: "Act as a Principal Engineer. Review the `FileService` class. Check for SOLID violations, complexity, and potential performance bottlenecks."  
  * Output: Refactoring suggestions, e.g., "Extract validation logic," "Use dependency injection."  
* **Step 2: Security Audit:**  
  * Prompt: "Act as a Security Auditor. Scan the code for vulnerabilities. Check for hardcoded secrets, SQL injection risks, and improper access control."  
  * Output: Security findings, e.g., "API key exposed in client-side code," "Missing rate limiting."

### 3\. Lab: Hardening the Codebase (60 mins)

* **Exercise 1: Structural Refactoring**  
  * Apply Principal Engineer's suggestions.  
  * Refactor large functions, improve naming, add comments.  
* **Exercise 2: Security Fixes**  
  * Address Security Auditor's findings.  
  * Move secrets to `.env`.  
  * Add input validation (Zod) to all API endpoints.  
  * Implement basic rate limiting.  
* **Exercise 3: Final Verification**  
  * Run tests again to ensure refactoring didn't break functionality.  
  * Run linter (`npm run lint`) to ensure code style compliance.

### 4\. Review: Audit Report Validation (30 mins)

* Share before/after code snippets.  
* Discuss: Balancing security/performance with development speed.  
* Q\&A: Automating these checks in CI/CD.

**📦 Deliverable:** Security & Architecture audit report \+ refactored, hardened codebase.  
**🔑 Key Concepts:** 3-Layer verification, dependency review, vulnerability prioritization, defensive coding.

# PHASE 3

# PHASE 3: ADVANCED & OPTIMIZATION (SESSIONS 8-10)

## Session 8: Advanced Debugging & Root Cause Analysis

**⏱️ Duration:** 150 mins  
**🎯 Objectives:** Handle complex bugs, resolve merge conflicts intelligently, and master log-driven debugging.

### 1\. Theory: Symptom vs Root Cause (30 mins)

* **The AI Debugging Trap:**  
  * AI often fixes the *symptom* (e.g., adds a `try/catch`) rather than the *root cause* (e.g., undefined variable).  
  * The danger of "Stack Overflow Copy-Paste" by AI: Applying generic fixes without understanding context.  
* **Root Cause Analysis (RCA) with AI:**  
  * Technique: "The 5 Whys" with AI. Ask "Why did this fail?" \-\> "Because X was null" \-\> "Why was X null?"...  
  * Log-Driven Development: Using structured logs to trace execution flow.  
* **Git Conflict Psychology:**  
  * Why AI struggles with conflicts: It lacks the "mental model" of why changes were made in both branches.  
  * The role of `git diff` as the source of truth.

### 2\. Demo: `git diff` & Manual Resolution Strategy (30 mins)

* **Scenario:** A merge conflict in `src/services/upload.ts`.  
* **Step 1: Analyze the Conflict:**  
  * Run `git diff HEAD...main -- src/services/upload.ts`.  
  * Identify the conflicting hunks.  
* **Step 2: AI-Assisted RCA:**  
  * Paste the error log and the conflicting code snippets into AI.  
  * Prompt: "Analyze these two versions. Version A does X, Version B does Y. Which approach is consistent with our `Developer Playbook`? Explain the root cause of the conflict."  
* **Step 3: Manual Resolution:**  
  * Open the file in VS Code.  
  * Manually select the correct lines based on AI's analysis.  
  * *Key Lesson:* AI suggests, Human decides. Never let AI auto-resolve complex logic conflicts blindly.

### 3\. Lab: Conflict Resolution & Debugging (60 mins)

* **Exercise 1: Simulate a Conflict**  
  * Create two branches: `feature/auth-update` and `feature/logging-update`.  
  * Modify the same function in both branches differently.  
  * Attempt to merge `main` into `feature/auth-update`.  
* **Exercise 2: Resolve with AI Guidance**  
  * Use AI to analyze the conflict.  
  * Manually resolve the conflict in VS Code.  
  * Commit the resolution.  
* **Exercise 3: Debug a Complex Bug**  
  * Introduce a subtle bug (e.g., race condition in async code).  
  * Use AI to generate detailed logs.  
  * Trace the bug using the logs and AI's RCA suggestions.

### 4\. Review: Conflict Resolution Patterns (30 mins)

* Share resolution strategies.  
* Discuss: When to rebase vs. merge?  
* Q\&A: Handling large-scale refactoring conflicts.

**📦 Deliverable:** Resolved conflict branch \+ documented RCA process \+ clean Git history.  
**🔑 Key Concepts:** Root-cause tracing, manual Git hygiene, log analysis, state consistency verification.

---

## Session 9: Refactoring & Maintenance in Vibe Coding

**⏱️ Duration:** 150 mins  
**🎯 Objectives:** Manage tech debt, configure automated quality gates, and safely refactor AI-generated code.

### 1\. Theory: When to Refactor? (30 mins)

* **The "Boy Scout Rule" in AI Coding:** Leave the code cleaner than you found it.  
* **Signs of AI-Induced Tech Debt:**  
  * Repetitive patterns (AI loves copying itself).  
  * Over-abstraction (AI creating unnecessary interfaces).  
  * Missing types or `any` usage.  
* **Safe Refactoring Principles:**  
  * Refactor in small steps.  
  * Keep tests green at all times.  
  * Use AI to verify behavior preservation.

### 2\. Demo: Configuring Biome & Quality Gates (30 mins)

* **Tooling Setup:**  
  * Install `@biomejs/biome`.  
  * Configure `biome.json` for linting, formatting, and safety checks.  
* **CI/CD Integration:**  
  * Add `biome check` to GitHub Actions.  
  * Enforce `tsc --noEmit` and `vitest run` before merging.  
* **Refactoring Prompting:**  
  * Prompt: "Refactor this function to reduce cyclomatic complexity. Maintain existing behavior. Update tests if necessary."

### 3\. Lab: Refactoring & Quality Enforcement (60 mins)

* **Exercise 1: Lint & Fix**  
  * Run `npx biome check --apply`.  
  * Review changes. Ensure no logic was broken.  
* **Exercise 2: Refactor a Messy Module**  
  * Identify a complex, AI-generated module from previous sessions.  
  * Use AI to suggest refactoring strategies (e.g., extract helper functions, simplify conditionals).  
  * Apply refactoring manually or via AI edits.  
  * Run tests to verify.  
* **Exercise 3: Type Safety Audit**  
  * Run `tsc --noEmit`.  
  * Fix any type errors introduced by refactoring.  
  * Eliminate any remaining `any` types.

### 4\. Review: Refactoring Safety Checklist (30 mins)

* Share before/after code comparisons.  
* Discuss: How to measure code quality improvements?  
* Q\&A: Balancing speed vs. cleanliness.

**📦 Deliverable:** Zero-lint-error codebase \+ automated quality gate configuration.  
**🔑 Key Concepts:** Safe refactoring, behavior preservation, automated CI gates, Biome standardization.

---

## Session 10: Building a Scalable Vibe Coding System

**⏱️ Duration:** 150 mins  
**🎯 Objectives:** Create a reusable Developer Playbook, integrate CI/CD, and automate role workflows.

### 1\. Theory: The Developer Playbook (30 mins)

* **What is a Playbook?**  
  * A living document that defines *how* your team (or you) works with AI.  
  * Includes: Role definitions, Rule templates, Tech stack standards, Workflow diagrams.  
* **Why Automate?**  
  * Consistency across projects.  
  * Reduced cognitive load (don't reinvent the wheel).  
  * Faster onboarding for new AI agents or human collaborators.

### 2\. Demo: Drafting `DEVELOPER_PLAYBOOK.md` (30 mins)

* **Structure of the Playbook:**  
  * **Tech Stack:** Versions, libraries, tools.  
  * **Coding Standards:** Naming, structure, testing.  
  * **AI Roles:** Definitions of BA, Architect, Dev, QA, etc.  
  * **Workflows:** Step-by-step guides for common tasks (e.g., "How to add a new API endpoint").  
  * **Troubleshooting:** Common issues and solutions.  
* **Live Demo:**  
  * Create `DEVELOPER_PLAYBOOK.md`.  
  * Populate with standards from previous sessions.  
  * Link to `.cursorrules` and role files.

### 3\. Lab: CI/CD & Playbook Integration (60 mins)

* **Exercise 1: GitHub Actions Setup**  
  * Create `.github/workflows/ci.yml`.  
  * Add steps: Lint (Biome), Type Check (TSC), Test (Vitest), Build.  
  * Enforce coverage threshold (e.g., 75%).  
* **Exercise 2: Issue Templates**  
  * Create `.github/ISSUE_TEMPLATE/feature_request.md`.  
  * Include fields for "BA Analysis", "Architectural Notes", "Acceptance Criteria".  
  * Link to Linear/Notion integration strategy.  
* **Exercise 3: Playbook Review**  
  * Review the Playbook with AI.  
  * Prompt: "Act as a Principal Engineer. Review this Playbook for completeness and clarity. Suggest improvements."  
  * Update based on feedback.

### 4\. Review: Playbook Presentation (30 mins)

* Present key sections of the Playbook.  
* Discuss: How to keep the Playbook up-to-date?  
* Q\&A: Scaling Vibe Coding to teams.

**📦 Deliverable:** Complete `DEVELOPER_PLAYBOOK.md` \+ automated CI/CD pipeline \+ issue templates.  
**🔑 Key Concepts:** Workflow automation, quality enforcement, playbook-driven development, scalable team patterns.

# PHASE 4

# PHASE 4: CAPSTONE PROJECT (SESSIONS 11-12)

## Session 11: Capstone Project – Part 1 (Planning & Core Features)

**⏱️ Duration:** 150 mins  
**🎯 Objectives:** Apply the full Vibe Coding workflow to build a real MVP from scratch, focusing on rapid prototyping and core functionality.

### 1\. Theory: Capstone Guidelines & Scope Management (30 mins)

* **The "MVP" Mindset in Vibe Coding:**  
  * Defining the "Core Loop": What is the one thing the user *must* be able to do?  
  * Scope Creep vs. Feature Creep: How AI makes it easy to add features, but hard to maintain them.  
  * The "80/20 Rule": 80% of value comes from 20% of the code. Focus on the 20%.  
* **Sprint Planning with AI:**  
  * Using the `@ba` role to break down the MVP into 3-4 key user stories.  
  * Using the `@architect` role to define the minimal tech stack and data model.  
  * Creating a "Linear-style" issue list for the session.

### 2\. Demo: End-to-End Role Flow (30 mins)

* **Scenario:** Build a "Personal Expense Tracker" (or similar simple CRUD app with a twist, e.g., AI-categorized expenses).  
* **Step 1: BA Analysis (`@ba`)**  
  * Prompt: "Act as BA. Define 3 core user stories for an Expense Tracker MVP. Include acceptance criteria."  
  * Output: 1\. Add Expense, 2\. View List, 3\. Edit/Delete.  
* **Step 2: Architect Design (`@architect`)**  
  * Prompt: "Act as Architect. Design the DB schema (SQLite/Postgres) and API endpoints for these stories. Use Hono \+ Drizzle."  
  * Output: Schema definition, API contract.  
* **Step 3: Developer Implementation (`@developer`)**  
  * Prompt: "Act as Dev. Scaffold the project. Implement the 'Add Expense' API endpoint and the corresponding React form."  
  * Output: Working code for one feature.

### 3\. Lab: Building the MVP v0.5 (60 mins)

* **Exercise 1: Project Initialization**  
  * Choose your own MVP idea (e.g., Todo List with AI summaries, Weather App with location history, etc.).  
  * Run `@ba` and `@architect` flows to generate PRD and TDD.  
  * Initialize repo with `.cursorrules` and basic structure.  
* **Exercise 2: Core Feature Implementation**  
  * Implement the first 50% of core features (e.g., Create \+ Read operations).  
  * Apply Harness Rules: Ensure all inputs are validated, all errors are handled.  
  * Apply Context Injection: Use `@mention` for schema and API files.  
* **Exercise 3: Initial Testing**  
  * Run `@qa` to generate unit tests for the implemented features.  
  * Fix any failing tests immediately.

### 4\. Review: Progress Check & Block Resolution (30 mins)

* Share progress: What’s working? What’s stuck?  
* Debugging common blockers: Context limits, hallucinated imports, type errors.  
* Q\&A: How to pivot if the initial plan was wrong?

**📦 Deliverable:** Functional MVP v0.5 with PRD, TDD, initial tests, and documented architecture.  
**🔑 Key Concepts:** Full-cycle execution, scope discipline, iterative delivery, role orchestration.

---

## Session 12: Capstone Project – Part 2 (Review, Polish & Deployment)

**⏱️ Duration:** 150 mins  
**🎯 Objectives:** Finalize the MVP, pass security/architecture audits, deploy to production, and present the work.

### 1\. Theory: Production Readiness & Personal Branding (30 mins)

* **The "Last 10%" Problem:**  
  * Why the last 10% takes 90% of the time (error handling, edge cases, UI polish).  
  * Checklist for "Production Ready": Environment variables, error logging, loading states.  
* **Deployment Strategies:**  
  * Frontend: Vercel/Netlify (Zero-config).  
  * Backend: Railway/Render/Fly.io (Easy Docker/Node hosting).  
  * Database: Neon/Supabase (Serverless Postgres).  
* **Building Your Portfolio:**  
  * How to document your Vibe Coding process for LinkedIn/GitHub.  
  * Writing a "Case Study": Problem, Solution, Tech Stack, Challenges, Results.

### 2\. Demo: Final Audit & Deployment (30 mins)

* **Step 1: Principal Engineer Review (`@principal`)**  
  * Prompt: "Act as Principal Engineer. Review the entire codebase. Identify any architectural smells, performance bottlenecks, or maintainability issues."  
  * Action: Refactor based on feedback.  
* **Step 2: Security Audit (`@security`)**  
  * Prompt: "Act as Security Auditor. Scan for hardcoded secrets, SQL injection risks, and XSS vulnerabilities."  
  * Action: Fix critical/high findings.  
* **Step 3: Deployment**  
  * Push to GitHub.  
  * Connect to Vercel/Railway.  
  * Set environment variables.  
  * Verify live URL.

### 3\. Lab: Final Polish & Launch (60 mins)

* **Exercise 1: 3-Layer Check**  
  * Run `@qa` for final test coverage check (aim for \>75%).  
  * Run `@principal` for code quality check.  
  * Run `@security` for final vulnerability scan.  
  * Fix all remaining issues.  
* **Exercise 2: Deployment**  
  * Deploy frontend and backend.  
  * Test live application end-to-end.  
  * Take screenshots/record a demo video.  
* **Exercise 3: Presentation Prep**  
  * Prepare a 5-minute pitch:  
    * What did you build?  
    * How did you use Vibe Coding?  
    * What was the hardest part?  
    * What did you learn?

### 4\. Review: Project Showcase & Wrap-Up (30 mins)

* **Student Presentations:** Each student presents their MVP.  
* **Peer Feedback:** Constructive feedback on UX, code quality, and presentation.  
* **Instructor Closing:**  
  * Recap of the 12-session journey.  
  * Roadmap for continued learning: Advanced AI agents, custom fine-tuning, team workflows.  
  * Certificate distribution (if applicable).  
  * Final Q\&A.

**📦 Deliverable:** Deployed MVP v1.0 \+ portfolio-ready documentation \+ presentation.  
**🔑 Key Concepts:** Production hardening, deployment strategy, technical storytelling, continuous learning roadmap.

---

## 🛠️ INSTRUCTOR NOTES FOR PHASE 4

* **Flexibility is Key:** Students will choose different projects. Be prepared to guide them on specific tech stacks (e.g., if someone chooses Python/Flask instead of Node/Hono, adapt the `@developer` role instructions accordingly).  
* **Focus on Process, Not Just Product:** The goal is not to build the next Facebook, but to demonstrate mastery of the *Vibe Coding Workflow*. Praise students who use roles effectively, even if their final product is simple.  
* **Encourage "Fail Fast":** If a student gets stuck on a complex feature, encourage them to cut it and focus on the core loop. It’s better to have a small, working app than a large, broken one.  
* **Deployment Support:** Have a cheat sheet ready for common deployment issues (e.g., CORS errors, environment variable mismatches, database connection strings).  
* **Celebration:** Make the final session celebratory. This is a significant milestone for students transitioning from "traditional coding" to "AI-augmented development."

