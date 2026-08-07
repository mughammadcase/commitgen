# CommitGen

A lightweight Conventional Commit message generator built with Vanilla JavaScript.

Live Demo: [Click here](https://mughammadcase.github.io/commitgen/)

---

## The Story

One of the habits I wanted to build while learning software development was making smaller, meaningful Git commits.

The problem wasn't Git itself. It was stopping every few minutes to think about how to correctly format a Conventional Commit.

Was it:

`feat:`

or

`fix:`

Should the scope go inside brackets?

Did I remember the footer syntax?

Eventually I realised I was spending more time thinking about commit formatting than actually writing code.

So instead of opening documentation every time, I built CommitGen.

It lets me focus on the code while still producing clean, consistent commit messages that follow the Conventional Commits specification.

---

Why Vanilla JavaScript?

I deliberately chose not to build this with React or another framework.

After spending months working with React, I wanted to revisit the fundamentals:

- DOM manipulation
- Event handling
- Form validation
- Module organisation
- Separation of concerns

Keeping the project framework-free also means:

- no build step
- no dependencies
- fast loading
- simple deployment
- easy to understand codebase

Sometimes the best tool really is plain JavaScript.

---

## Current Features (V1.0)

Features

Current Version includes:

Live commit preview
Conventional Commit formatting
Optional scope support
Optional body
Optional footer
Copy commit to clipboard
Copies complete command

Instead of copying only:

feat(auth): add login validation

CommitGen copies

git commit -m "feat(auth): add login validation"

ready to paste directly into the terminal.

Additional polish includes

empty state handling
toast notifications
reset form
disabled buttons while notifications are visible
Modern minimalist UI
light and dark mode

---

Project Structure

The application is intentionally split into small modules.

index.html
css/
├── styles.css
js/
│
├── app.js
├── generator.js
├── validation.js
├── clipboard.js
├── ui.js
└── data.js
.github/workflows
├── static.tml
assets

Each file has a single responsibility.

| File          | Responsibility                                   |
| ------------- | ------------------------------------------------ |
| app.js        | Application controller                           |
| generator.js  | Builds commit messages                           |
| validation.js | Form validation                                  |
| clipboard.js  | Clipboard API                                    |
| ui.js         | Rendering, toast notifications and button states |
| data.js       | Conventional Commit types                        |

---

## Generation Rules

1. Always include the commit type
2. Only include the scope if the user enters one
3. Always place a colon and space before the description
4. The description is always required
5. Only include the body if it is not empty
6. Only include the footer if it is not empty
7. Seperate the header, body, and footer with blank lines

---

## Planned Features

Future improvements include:

- Theme switcher
- Persist selected theme
- Keyboard shortcuts
- Copy animations
- Responsive layout
- Accessibility improvements
- Settings drawer
- Ability to select include `git commit -m "..."` or commit message only or `git add . git commit -m "..." git push`

---

Author

Mughammad Case

GitHub: https://github.com/mughammadcase

LinkedIn: https://www.linkedin.com/in/mughammad-case-56a940232/

---
