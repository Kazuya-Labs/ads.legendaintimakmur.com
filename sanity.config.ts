import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./sanity/schemaTypes";
import { struktur } from "./sanity/structure";

// Project ID & dataset Sanity. Nilai ini bukan rahasia (read-only publik),
// tetapi tetap bisa dioverride lewat environment variable saat build.
const publicEnv = (import.meta as { env?: Record<string, string> }).env ?? {};

const projectId = publicEnv.PUBLIC_SANITY_PROJECT_ID || "5rqwe2bq";
const dataset = publicEnv.PUBLIC_SANITY_DATASET || "production";

export default defineConfig({
  name: "legenda-inti-makmur",
  title: "Legenda Inti Makmur",
  projectId,
  dataset,
  plugins: [
    structureTool({
      structure: struktur,
    }),
  ],
  schema: {
    types: schemaTypes,
  },
});
