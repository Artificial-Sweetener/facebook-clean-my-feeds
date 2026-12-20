// SPDX-License-Identifier: GPL-3.0-only

import { isOutsideExcludedRegions } from "../../dom/ownership";
import { newsSelectors } from "../../selectors/news";
import { sharedSelectors } from "../../selectors/shared";

/**
 * Recognize the exact incomplete ad marker observed in live reports, or a valid
 * top-level JSON event. Other malformed values and nested event fields are not evidence.
 */
function hasSponsoredAdMetadata(article: Element): boolean {
  const metadata = article.getAttribute("data-ft");
  if (metadata === '{"ei":"sponsored_ad"') return true;
  if (!metadata) return false;
  try {
    const parsed: unknown = JSON.parse(metadata);
    return (
      parsed !== null &&
      typeof parsed === "object" &&
      "ei" in parsed &&
      parsed.ei === "sponsored_ad"
    );
  } catch {
    return false;
  }
}

/**
 * Accept a disclosure owned by the one native ad article that sits below a News Feed item and its
 * direct virtualization wrapper. The general ownership rule rejects that nested article as an
 * independent post; this route admits it only when the article's own metadata marks it as an ad.
 * @param link Candidate disclosure control inside the feed item.
 * @param post Outer News Feed item whose sponsorship is being decided.
 * @param bodies Authored regions that can never supply the disclosure.
 * @returns Whether the link is the native ad article's own disclosure.
 */
export function ownsNativeAdDisclosure(
  link: Element,
  post: Element,
  bodies: readonly Element[]
): boolean {
  if (!isOutsideExcludedRegions(link, post, bodies)) return false;
  const owner = link.closest(sharedSelectors.postOwner);
  return (
    owner !== null &&
    owner !== post &&
    post.contains(owner) &&
    post.matches(newsSelectors.nativeAdFeedItem) &&
    owner.matches(newsSelectors.nativeAdArticle) &&
    owner.parentElement?.closest(sharedSelectors.postOwner) === post &&
    owner.closest(newsSelectors.virtualizedContainer)?.parentElement === post &&
    hasSponsoredAdMetadata(owner)
  );
}
