import adapter from "@sveltejs/adapter-cloudflare";
import { markdown } from "svelte-preprocess-markdown";

const config = {
	kit: {
		adapter: adapter(),
		// Content-Security-Policy (audit F13). This app runs an in-browser emulator and the
		// Aioli/biowasm tool runtime, hence wasm-unsafe-eval and blob: workers.
		// Bootstrap and its icons come from cdn.jsdelivr.net (sveltestrap's <Styles />).
		// biowasm.com serves the Aioli tool code (awk, jq, grep, sed) that blob workers import.
		// Pages here are rendered by the Worker, so static/_headers never reaches them;
		// SvelteKit adds the nonce for its own inline bootstrap script.
		// connect-src allows any https/wss host because students can fetch URLs from the
		// emulated shell, and unsafe-inline styles are needed by Bootstrap and CodeMirror.
		csp: {
			mode: "auto",
			directives: {
				"default-src": ["self"],
				"script-src": ["self", "https://chat.iterverse.net", "https://biowasm.com", "wasm-unsafe-eval"],
				"style-src": ["self", "unsafe-inline", "https://fonts.googleapis.com", "https://cdn.jsdelivr.net"],
				"font-src": ["self", "https://fonts.gstatic.com", "https://cdn.jsdelivr.net", "data:"],
				"img-src": ["self", "data:", "blob:", "https:"],
				"connect-src": ["self", "https:", "wss:", "data:", "blob:"],
				"worker-src": ["self", "blob:"],
				"object-src": ["none"],
				"base-uri": ["self"],
				"form-action": ["self"],
				"frame-ancestors": ["none"]
			}
		}
	},
	extensions: [".svelte", ".md"],
	preprocess: [markdown()]
};

export default config;
