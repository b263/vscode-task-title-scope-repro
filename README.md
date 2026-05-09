# VS Code Task Terminal Title Scope Repro

Minimal reproduction for [microsoft/vscode#306723](https://github.com/microsoft/vscode/issues/306723).

## What This Shows

The workspace contains one shared task. When you run it, VS Code asks which app folder should be used as the task `cwd`:

```text
../app-one
../app-two
```

The selected app is then used dynamically:

```jsonc
"cwd": "${input:appFolder}"
```

The task command itself runs in the selected folder, but the terminal tab title can still show a misleading workspace-folder suffix that does not match the dynamically selected `cwd`.

## Reproduce

1. Open this workspace file in VS Code:

   ```text
   vscode-task-title-scope-repro.code-workspace
   ```

2. Run the task from the Command Palette:

   ```text
   Tasks: Run Task
   ```

3. Select:

   ```text
   Example: start preview
   ```

4. VS Code now asks for the app folder. Select either:

   ```text
   ../app-one
   ```

   or:

   ```text
   ../app-two
   ```

5. Inspect the terminal output. It prints the selected app and actual process working directory:

   ```text
   Selected app: app-two
   Actual process cwd: .../app-two
   ```

6. Inspect the terminal tab title. The bug is visible if VS Code appends a suffix based on the task/workspace scope instead of the dynamically selected `cwd`, for example:

   ```text
   Example: start preview (tools)
   ```

## Expected

The terminal title should not imply that the task runs in another workspace folder when the resolved `options.cwd` is `app-one` or `app-two`.

## Notes

- The command itself runs in the correct directory.
- The repro keeps the task and input in the `.code-workspace` file, matching the reported issue.
- The relevant settings are:

  ```json
  {
    "terminal.integrated.tabs.title": "${task}",
    "terminal.integrated.tabs.description": "${cwd}"
  }
  ```
