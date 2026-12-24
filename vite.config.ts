import { defineConfig } from "vite";
export default defineConfig({
  base: "/grown-wrong/",
  plugins: [
    {
      name: "social-preview",
      transformIndexHtml(html) {
        const origin = process.env.PAGES_ORIGIN;
        return origin
          ? html.replaceAll(
              'content="/grown-wrong/',
              'content="' + origin + "/grown-wrong/",
            )
          : html;
      },
    },
  ],
});
