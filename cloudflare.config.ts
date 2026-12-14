import { bindings, defineConfig } from "cf/config";

/**
 * Configuración de Cloudflare (cf) para Verderapia.
 *
 * - `--mode production` (o sin modo en build): Worker `verderapia` con los
 *   dominios verderapia.cl y www.verderapia.cl.
 * - `--mode staging`: Worker `verderapia-staging` en workers.dev.
 */
export default defineConfig(({ mode }) => {
  const isStaging = mode === "staging";

  return {
    accountId: "47e6699135a2097ada55d8c087d5bd4e",
    worker: {
      name: isStaging ? "verderapia-staging" : "verderapia",
      compatibilityDate: "2026-10-14",
      compatibilityFlags: ["nodejs_compat"],
      ...(isStaging
        ? { workersDev: true }
        : { domains: ["verderapia.cl", "www.verderapia.cl"] }),
      assets: {
        htmlHandling: "auto-trailing-slash",
        notFoundHandling: "none",
        runWorkerFirst: false,
      },
      env: {
        DB: bindings.d1({
          name: "verderapia-paywall",
          id: "d227a3c5-9e26-44c6-87d4-60c56ab0fe42",
        }),
        SESSION: bindings.kv({
          id: "8e165d8f4a97495fb641ed4c24bea827",
        }),
      },
    },
  };
});
