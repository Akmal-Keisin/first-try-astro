// @ts-check
import { defineConfig } from 'astro/config';

import preact from "@astrojs/preact";

// https://astro.build/config
export default defineConfig({
  site: "http://app.test:4321",

  server: {
      allowedHosts:["app.test"]
	},

  integrations: [preact()]
});