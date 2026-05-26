# Copilot Instructions for This Repository

## Build, Test, and Lint Commands

- **Build:**
  - Run `npm run build` to build the project.
- **Test:**
  - Run `npm run test` to execute the test suite.
- **Lint:**
  - Run `npm run lint` to check for lint errors.
- **Install dependencies:**
  - Run `npm install` to install all required dependencies.

## High-Level Architecture

- This repository is a PHP-based web application, likely using a modern framework (e.g., Laravel, Symfony, or custom MVC).
- The codebase is organized into logical modules for controllers, models, views, and configuration.
- JavaScript and CSS assets are managed in the `assets/` or `public/` directories and built using npm scripts.
- Automated tests are located in a `tests/` or `spec/` directory.

## Key Conventions

- Follow PSR-12 coding standards for PHP code.
- Use meaningful commit messages and branch names.
- All new features and bugfixes should include corresponding tests.
- Use environment variables for configuration (see `.env.example`).
- Prefer dependency injection over global state.

## Special Notes

- **Header Include:**
  - All PHP files that render HTML should include the shared header using `include 'includes/header.php';` at the top of the file.
- **data-* Link Rewriting:**
  - When generating HTML links, ensure any `data-*` attributes are preserved and not stripped or rewritten by build tools or templating logic.
  - If using JavaScript to manipulate links, always check for and maintain `data-*` attributes.

---

_This file provides repository-specific guidance for GitHub Copilot and contributors. Update as conventions or tooling change._
