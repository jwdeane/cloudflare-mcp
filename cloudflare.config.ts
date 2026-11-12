import { bindings, defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "cloudflare-mcp",
		compatibilityDate: "2026-01-12",
		compatibilityFlags: [
			"nodejs_compat",
		],
		entrypoint: "src/index.ts",
		observability: {
			logs: {
				enabled: true,
			},
			traces: {
				enabled: true,
			},
		},
		env: {
			CLOUDFLARE_API_BASE: bindings.text("https://api.cloudflare.com/client/v4"),
			LOADER: bindings.workerLoader(),
		},
	},
});
