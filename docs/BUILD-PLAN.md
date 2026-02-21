# Accessibility Mode

1. Add a toggle button to the UI (just the button, no functionality yet) and confirm it renders correctly.

2. Define a monochrome CSS class or variable set (grays, blacks, whites) alongside existing pink theme variables.

3. Wire the toggle to apply/remove the monochrome class on the root element, and confirm the colors swap visually.

4. Persist the user's preference in localStorage so the setting survives a page refresh.

# Subtasks

1. Update task data model to include an optional subtasks array, and confirm existing tasks still render normally.

2. Add a "Add subtask" button to each task that reveals a simple text input. No saving yet, just the UI.

3. Wire the input to actually create and store a subtask, and render the list of subtasks beneath the parent task.

4. Add completion toggling for individual subtasks (check/uncheck), and optionally auto-complete the parent when all subtasks are done.

5. Add the ability to delete a subtask, then do a full review of the subtask flow end-to-end.

