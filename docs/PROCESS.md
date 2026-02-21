# Process Documentation — Accessibility Mode & Subtasks Feature

## What Did You Build?
The first was an accessibility mode for my Week 1 TODO list; a monochrome color scheme toggled by a button that swaps out the default pink theme for grayscale. The second feature was subtasks, which lets users attach smaller tasks to a parent task. I did not include a feature, recurring events, because I felt like that was better for mobile phones rather than PC.

## How Did Micro-Iteration Feel?
It did get tedious at times. Breaking things into steps this small meant some steps felt unnecessary on their own, like adding a CSS without wiring it to anything yet, and a lot of those steps could've been merged. For example, when defining the monochrome CSS variables and then separately hooking up the toggle, it would've been more efficient to just do both the CSS and JS together and test it all at once.

## What Did Self-Review Catch?
Self-review was useful. An example was when the page background stayed pink after toggling accessibility mode. The AI caught that it had defined the CSS variables on `:root` but was toggling the class on `<body>`, so the gradient never changed. Moving the background declaration to `body` fixed it.

## Tool Impressions
Claude Web was easy to pick up. The UI layout is clean and intuitive, there's not much of a learning curve, which makes it accessible for quick tasks or small features without any huge steups I would have to do.

## Self-Review Patterns
The AI was consistently good at catching state logic, like checking parent completion status when a subtask was deleted, not just when one was checked. It didn't miss anything significant that had to be caught manually.

## Browser Tool vs. CLI
I prefer the CLI because it inputs the code directly into the project files instead of generating output that then has to be manually copied into VSCode. That extra step adds up over a long session and breaks the flow a bit.

## When Would You Use This Workflow?
Micro-iteration is probably best saved for larger, more complex projects where the risk of breaking things is higher and checking for mistakes pays off. Self-review is worth doing always, even on small changes.