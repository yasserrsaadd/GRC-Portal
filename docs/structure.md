# Documentation Directory Structure Guide

## Purpose and Scope

This guide defines how the docs/ directory is organized, how to name files/folders, and how to keep documentation maintainable and discoverable as the project grows. A clear, consistent docs structure improves onboarding, collaboration, and long-term maintainability [[29]] [[30]] [[31]].

```text
docs/
├── index.md               # Top-level overview & navigation
├── structure.md           # This file: structure & naming conventions
├── getting-started.md     # Quickstart for new contributors/users
├── user/
│   ├── _index.md          # Overview of user-facing docs
│   ├── installation.md
│   ├── configuration.md
│   └── features/
│       ├── _index.md
│       ├── feature-a.md
│       └── feature-b.md
├── api/
│   ├── _index.md          # API overview
│   ├── authentication.md
│   ├── endpoints/
│   │   ├── _index.md
│   │   ├── users.md
│   │   └── projects.md
│   └── examples.md
├── development/
│   ├── _index.md
│   ├── contributing.md
│   ├── setup.md
│   ├── coding-standards.md
│   └── architecture/
│       ├── _index.md
│       ├── design.md
│       └── database.md
├── deployment/
│   ├── _index.md
│   ├── production.md
│   └── staging.md
├── tutorials/
│   ├── _index.md
│   ├── beginner-guide.md
│   └── advanced-topics.md
├── assets/
│   ├── images/            # Screenshots, diagrams
│   ├── diagrams/          # Architecture diagrams
│   └── files/             # Downloads
└── README.md              # How to contribute to docs
```

****

## Location and Ownership

- Location: docs/ at the project root for maximal discoverability [[32]].
- Scope: All project documentation (user guides, API, architecture, development, deployment, tutorials, assets) [[33]].
- Format: Markdown across the board for consistency and portability [[37]].

****

## Recommended Directory Layout

Use a logical, audience- and topic-based hierarchy with index pages for navigation [[33]] [[41]].

```text
docs/
├── index.md               # Top-level overview & navigation
├── structure.md           # This file: structure & naming conventions
├── getting-started.md     # Quickstart for new contributors/users
├── user/
│   ├── _index.md          # Overview of user-facing docs
│   ├── installation.md
│   ├── configuration.md
│   └── features/
│       ├── _index.md
│       ├── feature-a.md
│       └── feature-b.md
├── api/
│   ├── _index.md          # API overview
│   ├── authentication.md
│   ├── endpoints/
│   │   ├── _index.md
│   │   ├── users.md
│   │   └── projects.md
│   └── examples.md
├── development/
│   ├── _index.md
│   ├── contributing.md
│   ├── setup.md
│   ├── coding-standards.md
│   └── architecture/
│       ├── _index.md
│       ├── design.md
│       └── database.md
├── deployment/
│   ├── _index.md
│   ├── production.md
│   └── staging.md
├── tutorials/
│   ├── _index.md
│   ├── beginner-guide.md
│   └── advanced-topics.md
├── assets/
│   ├── images/            # Screenshots, diagrams
│   ├── diagrams/          # Architecture diagrams
│   └── files/             # Downloads
└── README.md              # How to contribute to docs
```

Why this works:

- Organizes by audience/topic (user, api, development, tutorials), which helps readers and search navigate content [[39]].
- Each folder has an index page (`_index.md` or `README.md`) that explains scope and links to contents [[41]].
- Keeps hierarchies relatively shallow to avoid complex nesting and improve discoverability [[42]].

****

## Naming Conventions

- Case: lowercase for all file and folder names [[44]].
- Word separators: use hyphens - for web-facing docs; underscores _ are acceptable for internal references (pick one and be consistent) [[45]] [[46]].
- No spaces or special characters for cross-platform/web compatibility [[48]] [[44]].
- Descriptive, concise names that reflect content; aim for < 30 characters [[47]].
- Versioning/dates (only when required):
  - Suffix version numbers: `api-reference-v2.md` [[36]].
  - Use ISO dates: `release-notes-2025-08-26.md` [[50]] [[51]].

Examples:

- Good: `getting-started.md`, `api-reference.md`, `user-guide.md`, `installation.md` [[35]].
- Avoid: `Getting Started.md` (spaces/case), `API_Reference!.md` (special chars), `guide.md` (too vague).

Document and enforce these conventions in this file so contributors can follow them consistently [[53]] [[60]].

****

## Authoring Guidelines

- One major topic per file; split large docs into smaller focused pages for maintainability [[31]].
- Every directory must provide an `_index.md` (or `README.md`) that orients readers and links child pages [[41]] [[58]].
- Prefer linking over duplicating content; maintain a single source of truth [[54]].
- Keep structure and internal links up to date; review periodically as the project evolves [[31]] [[56]].
- Add an `archive/` subdirectory for deprecated/outdated docs to keep current docs clean [[55]].

****

## Navigation and Linking

- Use relative links to keep docs portable across environments.
- Provide tables of contents for long pages.
- Ensure every important page is linked from at least one other page to avoid orphans, improving discoverability in internal search [[5]].

****

## Quality and Maintenance

- Writing: clear, concise language; step-by-step procedures; code samples where helpful [[31]].
- Technical: consistent Markdown; validate links; optimize images.
- Governance: document contribution steps in docs/README.md; review docs periodically; keep structure.md updated [[32]] [[37]].

> Key takeaway: A root-level docs/ with clear hierarchy, lowercase hyphenated names, index pages in each folder, and regular maintenance keeps documentation discoverable and scalable [[32]] [[34]] [[35]] [[41]] [[31]].
