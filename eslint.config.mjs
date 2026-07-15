// eslint.config.js
import { defineConfig } from "eslint/config";

export default defineConfig([
	{
		files: ["src/**/*.js"],
		ignores: ["**/*.config.js", "!**/eslint.config.js"],
		rules: {
			semi: "error",
            "kebab-case": "error",
            "trailing-comma": ["error", "always-multiline"],
            "no-unused-vars": "error",
            "no-console": "error",
            "no-debugger": "error",
            "indent": ["error", 4],
		},
	},
]);
