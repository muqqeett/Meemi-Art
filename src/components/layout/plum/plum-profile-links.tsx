import { Store } from "lucide-react";

import { PinterestIcon } from "@/components/brand/social-icons";
import type { MarketplaceProfile } from "@/lib/social";

/**
 * Links out to the Etsy shop and the Pinterest profile.
 *
 * All three components render nothing when `profiles` is empty, which is the
 * state until the owner supplies real URLs — see `lib/social.ts`. There is no
 * placeholder link, no "#" and no disabled button to ship by accident.
 *
 * Both open in a new tab so a visitor reading a guide is not pulled off the
 * page, and use `noopener noreferrer` as every outbound link here does. They
 * are deliberately *not* `nofollow`: they point at the business's own
 * properties, which is exactly the relationship a search engine should see.
 *
 * `data-outbound` names the destination so an analytics setup can count clicks
 * to Etsy without having to parse hrefs.
 */

/** Etsy is a shop front, so the glyph is lucide's `Store` rather than a copy of a logo. */
export function ProfileIcon({ id, className }: { id: MarketplaceProfile["id"]; className?: string }) {
  return id === "etsy" ? (
    <Store className={className} aria-hidden />
  ) : (
    <PinterestIcon className={className} />
  );
}

/**
 * Icon buttons for the desktop header, in the same 44px round target as the
 * wishlist and bag beside them. Hidden below `lg`: the header there is already
 * full, and the mobile drawer carries the same links instead.
 */
export function HeaderProfileLinks({ profiles }: { profiles: MarketplaceProfile[] }) {
  if (profiles.length === 0) return null;

  return (
    <ul className="hidden items-center gap-1 lg:flex">
      {profiles.map((profile) => (
        <li key={profile.id}>
          <a
            href={profile.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={profile.ariaLabel}
            title={profile.label}
            data-outbound={profile.id}
            className="pl-focus inline-flex size-11 items-center justify-center rounded-full text-pl-text transition-colors hover:bg-plum-100"
          >
            <ProfileIcon id={profile.id} className="size-6" />
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Icon and word for the footer, where there is room to say what each one is. */
export function FooterProfileLinks({ profiles }: { profiles: MarketplaceProfile[] }) {
  if (profiles.length === 0) return null;

  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2">
      {profiles.map((profile) => (
        <li key={profile.id}>
          <a
            href={profile.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={profile.ariaLabel}
            data-outbound={profile.id}
            className="pl-focus font-figtree inline-flex items-center gap-2 text-sm leading-[22px] font-bold text-pl-on-dark underline-offset-4 hover:underline"
          >
            <ProfileIcon id={profile.id} className="size-5 shrink-0" />
            {profile.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
