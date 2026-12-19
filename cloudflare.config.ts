import { bindings, defineConfig, triggers } from "cf/config";

export default defineConfig({
	worker: {
		name: "cms",
		compatibilityDate: "2026-08-04",
		compatibilityFlags: [
			"nodejs_compat",
		],
		entrypoint: "./src/worker.ts",
		workersDev: false,
		previewUrls: false,
		domains: [
			"cms.mogura.dev",
		],
		triggers: [
			triggers.scheduled({
				schedule: "* * * * *",
			}),
		],
		env: {
			DB: bindings.d1({
				name: "cms-db",
				id: "bf6619ea-a546-45c6-a28a-586dcdb994f4",
			}),
			MEDIA: bindings.r2({
				name: "cms-media",
			}),
		},
	},
});
