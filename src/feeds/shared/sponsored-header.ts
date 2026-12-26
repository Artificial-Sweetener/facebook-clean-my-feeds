// SPDX-License-Identifier: GPL-3.0-only

import { ownsPostElement } from "../../dom/ownership";
import { facebookUrl, PostEvidence } from "../../dom/post-evidence";
import { sharedSelectors } from "../../selectors/shared";

/** Facebook repeats this opaque identifier across the links it generates for a single story. */
export function postToken(link: Element): string {
  const url = facebookUrl(link);
  if (!url || url.searchParams.has("section_header_type")) return "";
  const tokens = url.searchParams.getAll("__cft__[0]");
  return tokens.length === 1 ? tokens[0] || "" : "";
}

/**
 * Check the first metadata item beneath this author's name against its adjacent separator.
 * Home and Search both place the disclosure before a two-part separator with a decorative
 * second span. Ordinary timestamps have an extra wrapper. The paid disclosure occupies
 * that same first slot directly as a button. Reports #19 and #24 retain these relationships.
 * @param item Outermost wrapper of the candidate metadata item.
 * @param author Profile link whose row must immediately precede the item's row.
 * @param evidence Visibility and ownership boundary for this post version.
 * @returns Whether this item occupies the disclosure slot in the author's own metadata.
 */
export function startsDisclosureRow(
  item: Element,
  author: Element,
  evidence: PostEvidence
): boolean {
  const separator = item.nextElementSibling;
  if (
    item.previousElementSibling ||
    separator?.localName !== "span" ||
    !separator.querySelector(sharedSelectors.metadataSeparator) ||
    !ownsPostElement(separator, evidence.post) ||
    !evidence.isRendered(separator)
  )
    return false;
  let row = item.parentElement;
  while (row && row !== evidence.post && !row.contains(author)) {
    if (row.previousElementSibling?.contains(author)) return true;
    row = row.parentElement;
  }
  return false;
}

/**
 * Identify a generated disclosure without reading the rendered SVG or scrambled letters.
 * The href starts as a query alone and resolves under /ads/ on hover. The author and
 * disclosure share one story token, but only the author carries a click-surface tag.
 * A missing tag alone cannot distinguish timestamps on older layouts.
 * @param link Rendered header anchor outside the author's name and portrait.
 * @param author Rendered profile link from the same header.
 * @param evidence Post version used to validate the adjacent metadata separator.
 * @returns Whether this is a disclosure slot, including older feeds with untagged authors.
 */
export function isDisclosureLink(link: Element, author: Element, evidence: PostEvidence): boolean {
  const url = facebookUrl(link);
  const item = link.parentElement?.parentElement;
  return (
    !!url &&
    !!item &&
    (url.pathname === "/" || url.pathname.startsWith("/ads/")) &&
    !url.searchParams.has("__tn__") &&
    postToken(link) === postToken(author) &&
    link.matches(sharedSelectors.disclosureLink) &&
    startsDisclosureRow(item, author, evidence)
  );
}
