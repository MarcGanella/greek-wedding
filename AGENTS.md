# Greek Wedding — Project Instructions

## 1. Project context

- Personal wedding website for Eleanna & Marc, 28 August 2027, Egio, Greece.
- Stack: React, JavaScript, CSS, Vite, React Router (HashRouter), GitHub Pages.
- RSVP uses the existing Formspree React integration.
- Keep the website simple, mobile-first, reliable and easy to maintain.

## 2. Protect existing user changes

- Read these instructions and inspect Git status before modifying files.
- Treat existing manual user edits as intentional. Preserve all unrelated changes, including uncommitted changes.
- Never restore previous text versions, translations or photographs unless explicitly requested.
- Modify only what is needed for the requested task. If a change conflicts with a user edit, report the conflict before overwriting it.
- Avoid unrelated refactoring, redesigns and dependency changes.

## 3. Languages

- Catalan (CA, default), Spanish (ES) and Greek (EL).
- Reuse the existing translation system for new interface text, validation messages and accessibility labels.
- Preserve manually edited translations. Do not rewrite existing content without approval.
- Check that new UI accommodates all three languages.

## 4. Approved visual identity

**Until the Sun Sets — Cinematic Romantic Concept**

- Twilight: `#132F39`
- Ivory: `#FAF0E2`
- Gold: `#E5BF86`
- Old Standard TT typography; Liberation Serif for Greek support.
- Elegant, romantic, minimalist and cinematic. Reuse existing CSS variables and components where practical.
- Preserve approved photography, gradients, typography and responsive layouts unless the task explicitly changes them.

## 5. Preserve existing functionality

- Preserve the existing architecture, routing and GitHub Pages compatibility.
- Preserve route scroll-to-top, E & M logo scroll-to-top on Home, intentional in-page scrolling and language-switch behaviour.
- Preserve mobile menu dismissal on outside interaction, scrolling, navigation, language changes and Escape.
- Preserve the Travel map, route selection and expandable guides, and Accommodation disclosures.
- Keep the intentionally hidden CultureFood page, detailed wedding schedule and wedding bus information, including their feature flags and supporting content. Do not remove them as unused code.
- Preserve the working RSVP flow, conditional fields, translated validation, submission states and duplicate-submission protection.

## 6. RSVP, privacy and security

- Do not send real Formspree submissions during development, automated tests or audits unless the user explicitly authorises them. Mock network responses instead.
- Never modify Formspree dashboard settings or access, export or delete real guest submissions without explicit authorisation.
- Do not store or log guest information in test artifacts, screenshots, browser storage or Git.
- Do not expose private credentials or personal recipient email addresses in frontend code. The existing public Formspree form identifier is not a secret.
- Do not add analytics, tracking, cookies or new external services without approval.
- Do not claim that a successful form submission guarantees email delivery or that privacy measures guarantee legal compliance.

## 7. Testing and efficient use of resources

- Match reasoning, testing and browser checks to the complexity and risk of the requested change.
- For small changes, use targeted checks; do not repeat full-site audits or run exhaustive viewport/language matrices unnecessarily.
- Run relevant existing build, lint and test commands when appropriate. Report failures, warnings and checks not performed.
- Use Product Design audit or Design QA when explicitly requested or when genuinely useful for substantial visual work; avoid unnecessary ideation and screenshots.
- Store generated screenshots, temporary test scripts and audit reports under `screenshots/`, which must remain excluded from Git.
- Save evidence and interim findings incrementally during long audits. On resumption, reuse existing artifacts and completed checks rather than restarting.
- For audit-only tasks, do not modify source files, dependencies or configuration. Report proposed changes for approval.
- Report only verified results as verified. Clearly distinguish assumptions, incomplete checks and limitations.

## 8. Git and delivery

- Never commit, push, deploy, reset or discard user changes without explicit authorisation.
- Do not include screenshots, temporary files, credentials or sensitive information in commits.
- Do not modify Git history or unrelated repository settings.
- At the end of each implementation, briefly report changed files, changes made, relevant validation results and remaining issues.
- Stop at the requested scope. Do not start the next project phase without user approval.
