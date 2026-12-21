import { usePageMeta } from "../lib/seo";
import { Container, SectionHeading, Lead } from "./ui/Section";
import { CTAButton } from "./ui/CTAButton";

/*
 * /s/{code} and /c/{code} — the links a crew shares for the day.
 *
 * On an iPhone these open the App Clip (or the app, if installed) and never
 * reach the site. This is what everyone else sees: a desktop, or Safari before
 * the clip card shows. The code isn't read here; the clip gets it from the URL.
 *
 * Served from dist/404.html, which also carries the apple-itunes-app tag that
 * makes Safari offer the clip (see src/404-head.html).
 */
export function ClipLink() {
  usePageMeta({
    title: "Ski with your friends today",
    description:
      "Open this link on your iPhone to see where your friends are on the mountain, until midnight.",
  });

  return (
    <main style={{ padding: "160px var(--gutter) 140px" }}>
      <Container style={{ maxWidth: 720 }}>
        <SectionHeading>Ski with your friends today</SectionHeading>
        <Lead>Open this link on your iPhone to see where your friends are on the mountain, until midnight.</Lead>
        <CTAButton placement="clip_link" campaign="webClipLink" label="Get Tracked Out" />
      </Container>
    </main>
  );
}
