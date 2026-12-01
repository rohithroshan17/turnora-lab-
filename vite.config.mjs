import { resolve } from "node:path";
import { defineConfig } from "vite";

const root = import.meta.dirname;
const pageIds = ["hibiscus", "butterfly", "rose", "marigold", "orchid", "tulip", "jasmine", "periwinkle"];

export default defineConfig({
  build: {
    rolldownOptions: {
      input: {
        main: resolve(root, "index.html"),
        ...Object.fromEntries(pageIds.map(id => [id, resolve(root, "flowers", id, "index.html")]))
      }
    }
  }
});
