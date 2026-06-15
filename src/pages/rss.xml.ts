import { siteConfig } from "@/config/site";
import { absoluteUrl } from "@/lib/seo/metadata";
import { getCollection } from "astro:content";

export async function GET() {
  const updates = (await getCollection("updates"))
    .filter((update) => !update.data.draft)
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
  const items = updates
    .map(
      (update) => `<item>
        <title><![CDATA[${update.data.title}]]></title>
        <description><![CDATA[${update.data.description}]]></description>
        <link>${absoluteUrl(`/updates/${update.id.replace(/\.mdx?$/, "")}`)}</link>
        <guid>${absoluteUrl(`/updates/${update.id.replace(/\.mdx?$/, "")}`)}</guid>
        <pubDate>${update.data.date.toUTCString()}</pubDate>
      </item>`,
    )
    .join("");

  return new Response(
    `<?xml version="1.0" encoding="UTF-8" ?>
    <rss version="2.0">
      <channel>
        <title>${siteConfig.projectName} Updates</title>
        <description>${siteConfig.tagline}</description>
        <link>${absoluteUrl("/updates")}</link>
        ${items}
      </channel>
    </rss>`,
    {
      headers: {
        "content-type": "application/rss+xml; charset=utf-8",
      },
    },
  );
}
