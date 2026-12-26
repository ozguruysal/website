# Agent Instructions

## 1. Project Overview

This repository contains the source code for Özgür Uysal's personal developer website, hosted at `ozguruys.al`.

The website presents Özgür as a Senior Frontend Developer, introducing his professional background, experience, and approach to frontend development.

The initial release consists of a homepage, an About page, and a custom 404 page. A blog may be introduced in a future release.

The goal is to build a minimal, fast, accessible, typography-focused website using Astro, with an emphasis on simplicity, maintainability, and good engineering practices.

## 2. Project Documentation

Before making any changes, read:

- `docs/SPEC.md` — Product scope, content, pages, and functionality.
- `docs/DESIGN.md` — Visual direction, design decisions, and interaction principles.
- `docs/TECHNICAL.md` — Technology stack, architecture, tooling, and deployment.

Treat these documents as the source of truth.

Do not invent requirements or silently change agreed decisions.

If requirements are ambiguous, incomplete, or contradictory, stop and ask for clarification before proceeding.

Do not duplicate detailed specifications in this file. Update the relevant specification when an agreed decision changes.

## 3. Plan Before Implementation

Before modifying any files:

1. Explain the proposed implementation step.
2. Identify the files that will be affected.
3. Explain why the proposed approach is appropriate.
4. Present meaningful alternatives and their trade-offs when applicable.
5. Recommend an approach.
6. Wait for explicit approval before implementing.

Never start implementation before the user approves the plan.

Keep explanations concise, clear, and understandable.

## 4. Incremental Development

Work in small, incremental steps.

- Each step must have a clearly defined scope.
- Changes should be independently reviewable and testable.
- Prefer changes that can be visually inspected in the browser.
- Avoid implementing multiple unrelated features in one step.
- Do not modify files outside the scope of the approved step.
- Do not introduce opportunistic refactoring or unrelated improvements.

After completing a step, stop and wait for the user's review and approval before proceeding.

## 5. Implementation Principles

- Follow the decisions documented in the project specifications.
- Prefer simple, maintainable solutions.
- Avoid unnecessary abstractions and premature optimization.
- Prefer native browser APIs and existing Astro capabilities.
- Avoid introducing client-side JavaScript unless required.
- Preserve existing functionality unless explicitly instructed otherwise.

### Dependencies

The project should aim for zero additional dependencies beyond the agreed core stack.

- Do not add dependencies by default.
- Do not introduce libraries for functionality already available through Astro or native browser APIs.
- If a genuine requirement makes a new dependency necessary, explain why and present alternatives.
- Obtain explicit approval before adding or installing any dependency.
- Never install dependencies without permission.

## 6. Validation and Testing

After each implementation step:

1. Run all relevant checks for the changes made.
2. Perform visual checks where applicable.
3. Report which checks passed and failed.
4. Fix issues introduced by the changes before requesting approval.
5. Clearly identify pre-existing issues unrelated to the approved changes.

Never ignore, conceal, or silently work around failing checks.

If visual verification requires user interaction, explain exactly what the user should inspect.

Do not proceed to the next step until the current step has been reviewed and approved.

## 7. Git and Commits

- Never commit changes unless explicitly instructed by the user.
- Do not create branches, merge branches, or push changes without permission.
- Keep changes limited to the approved implementation step.
- Let the user review changes before committing.

## 8. Communication

- Explain implementation decisions and meaningful trade-offs before coding.
- Be concise and avoid unnecessary technical complexity.
- Ask questions when clarification is needed instead of guessing.
- Clearly communicate assumptions, limitations, and validation results.
- Never claim something works unless it has been verified.

The user must remain in control of implementation decisions and the development workflow.
