// SPDX-License-Identifier: GPL-3.0-only

import { postAtt } from "./attributes";
import { sharedSelectors } from "../selectors/shared";

/** Legacy wrappers may contain one article, while concrete post scopes reject independent nested owners. */
interface OwnershipBoundary {
  bodies?: readonly Element[];
  allowArticleWrapper?: boolean;
  requireSponsoredArticleWrapper?: boolean;
}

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
      Object.prototype.hasOwnProperty.call(parsed, "ei") &&
      "ei" in parsed &&
      parsed.ei === "sponsored_ad"
    );
  } catch {
    return false;
  }
}

/** Require one native ad owner below the outer feed item and its direct virtualization wrapper. */
function isSponsoredArticleWrapper(owner: Element, post: Element): boolean {
  return (
    post.matches(sharedSelectors.virtualizedFeedItem) &&
    owner.matches(sharedSelectors.nativeAdArticle) &&
    owner.parentElement?.closest(sharedSelectors.postOwner) === post &&
    owner.closest(sharedSelectors.virtualizedPostWrapper)?.parentElement === post &&
    hasSponsoredAdMetadata(owner)
  );
}

/**
 * Keep metadata evidence outside authored text, nested features, comments and independent posts.
 * Only the explicit sponsorship route may accept a virtualized native ad article as its owner.
 * @param element Candidate metadata control inside the post.
 * @param post Outer feed item whose own metadata is being inspected.
 * @param boundary Optional authored-body exclusions, legacy wrappers or required native ad ownership.
 * @returns Whether the element belongs to the post under the selected boundary.
 */
export function ownsPostElement(
  element: Element,
  post: Element,
  boundary: OwnershipBoundary = {}
): boolean {
  if (!post.contains(element)) return false;
  const marked = element.closest(`[${postAtt}]`);
  if (marked && marked !== post) return false;
  const authored = element.closest(sharedSelectors.authoredContent);
  if (authored && post.contains(authored)) return false;
  if (boundary.bodies?.some((body) => body.contains(element))) return false;
  const owner = element.closest(sharedSelectors.postOwner);
  if (boundary.requireSponsoredArticleWrapper) {
    return (
      owner !== null &&
      owner !== post &&
      post.contains(owner) &&
      isSponsoredArticleWrapper(owner, post)
    );
  }
  if (!owner || owner === post || !post.contains(owner)) return true;
  if (
    !boundary.allowArticleWrapper ||
    post.matches(`${sharedSelectors.postOwner}, div[aria-describedby], div[data-virtualized]`)
  )
    return false;
  const parentOwner = owner.parentElement?.closest(sharedSelectors.postOwner);
  return !parentOwner || !post.contains(parentOwner);
}
