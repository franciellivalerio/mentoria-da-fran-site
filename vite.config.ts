// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import netlify from "@netlify/vite-plugin-tanstack-start";

export default defineConfig({
  // Netlify's official adapter owns the production server bundle.
  // Disable the wrapper's default Cloudflare Nitro target to avoid duplicate adapters.
  nitro: false,
  plugins: [netlify()],
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    // Public content is static. Keep contact on SSR because its search params
    // select between two different forms and cannot share one HTML snapshot.
    prerender: {
      enabled: true,
      crawlLinks: true,
      failOnError: true,
      filter: ({ path }: { path: string }) => !path.startsWith("/contato"),
    },
  },
});
