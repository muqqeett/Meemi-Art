import { siteConfig } from "@/lib/config";

/**
 * The two outside profiles the site links to from its header and footer.
 *
 * Nothing renders until a real URL is set in `siteConfig.social`. That is the
 * same rule the old footer followed — never advertise an account that does not
 * exist — and it is why these start empty: the URLs are the owner's to supply,
 * not something to guess.
 *
 * A value is also checked before it is trusted. It must be an `https` URL on
 * the right site, so a mistyped host, a pasted tracking redirect or a
 * `javascript:` string produces no link rather than a broken or hostile one.
 */
export type MarketplaceProfile = {
  id: "etsy" | "pinterest";
  /** Short visible label. */
  label: string;
  /** What a screen reader announces, including that it leaves the site. */
  ariaLabel: string;
  href: string;
};

const HOSTS: Record<MarketplaceProfile["id"], RegExp> = {
  etsy: /(^|\.)etsy\.com$/i,
  // pinterest.com, pinterest.co.uk, pinterest.de and the other country domains.
  pinterest: /(^|\.)pinterest\.[a-z]{2,3}(\.[a-z]{2})?$/i,
};

/** The URL if it is https and on the expected host, otherwise null. */
export function validProfileUrl(id: MarketplaceProfile["id"], value: string | undefined): string | null {
  const trimmed = value?.trim();
  if (!trimmed) return null;
  try {
    const url = new URL(trimmed);
    if (url.protocol !== "https:") return null;
    return HOSTS[id].test(url.hostname) ? trimmed : null;
  } catch {
    return null;
  }
}

/** The configured profiles, Etsy first, in the order they should appear. */
export function marketplaceProfiles(social: {
  etsy?: string;
  pinterest?: string;
} = siteConfig.social): MarketplaceProfile[] {
  const profiles: MarketplaceProfile[] = [];

  const etsy = validProfileUrl("etsy", social.etsy);
  if (etsy) {
    profiles.push({
      id: "etsy",
      label: "Etsy",
      ariaLabel: `${siteConfig.name} on Etsy (opens in a new tab)`,
      href: etsy,
    });
  }

  const pinterest = validProfileUrl("pinterest", social.pinterest);
  if (pinterest) {
    profiles.push({
      id: "pinterest",
      label: "Pinterest",
      ariaLabel: `${siteConfig.name} on Pinterest (opens in a new tab)`,
      href: pinterest,
    });
  }

  return profiles;
}
