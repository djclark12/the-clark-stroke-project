import { siteConfig } from "@/config/site";

export function GET() {
  return new Response(
    JSON.stringify({
      name: siteConfig.projectName,
      short_name: siteConfig.shortName,
      start_url: "/",
      display: "standalone",
      background_color: "#fcfaf5",
      theme_color: "#176b65",
      icons: [
        {
          src: "/icons/icon.svg",
          sizes: "any",
          type: "image/svg+xml",
        },
      ],
    }),
    {
      headers: {
        "content-type": "application/manifest+json; charset=utf-8",
      },
    },
  );
}
