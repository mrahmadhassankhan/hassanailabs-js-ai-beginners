import { parseArgs, styleText } from "node:util";

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    model: { type: "string", short: "m", default: "gemini-2.5-flash" },
    verbose: { type: "boolean", short: "v" },
  },
});
console.log(values, positionals);
console.log(styleText("green", "Ready"), styleText(["bold", "red"], "Careful"));
