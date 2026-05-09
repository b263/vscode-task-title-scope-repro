const path = require("node:path");
const readline = require("node:readline");

const expectedCwd = path.resolve(__dirname);
const actualCwd = process.cwd();

console.log("VS Code task title repro");
console.log("Selected app: app-one");
console.log(`Expected task cwd: ${expectedCwd}`);
console.log(`Actual process cwd: ${actualCwd}`);
console.log("");
console.log("The same workspace task is running in app-one via a dynamic cwd.");
console.log("Now inspect the terminal tab title.");
console.log("");
console.log("Press Enter or Ctrl+C to exit.");

readline
  .createInterface({
    input: process.stdin,
    output: process.stdout
  })
  .question("", () => process.exit(0));
