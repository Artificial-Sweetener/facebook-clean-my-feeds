// SPDX-License-Identifier: GPL-3.0-only

import { ownsPostElement } from "../../dom/ownership";
import { facebookUrl, getPostEvidence, PostEvidence } from "../../dom/post-evidence";
import { sharedSelectors } from "../../selectors/shared";
import { getNewsBlocks } from "./blocks";
import { isDisclosureLink, postToken, startsDisclosureRow } from "./sponsored-header";

/** Keep the independently selectable paid-disclaimer and ordinary-ad settings distinct. */
type StructuralSponsoredKind = "paid" | "header" | "sponsored" | null;
const cache = new WeakMap<PostEvidence, StructuralSponsoredKind>();

/**
 * Prefer the generated header disclosure and corroborate older layouts with their creative structure.
 * No heading, accessible name, SVG text or translated label is consulted. Missing structure
 * returns null so established localized detectors can still handle incomplete and older layouts.
 * @param post Feed item that owns the disclosure and any corroborating evidence.
 * @returns The structural disclosure family, cached only for the current DOM content version.
 */
export function getStructuralSponsoredKind(post: Element): StructuralSponsoredKind {
  const evidence = getPostEvidence(post);
  if (cache.has(evidence)) return cache.get(evidence) ?? null;
  const result = inspectStructure(post, evidence);
  cache.set(evidence, result);
  return result;
}

/** Require every signal to be rendered and owned, excluding comments, messages and nested shared posts. */
function isOwnedSignal(element: Element, post: Element, evidence: PostEvidence): boolean {
  return ownsPostElement(element, post) && evidence.isRendered(element);
}

/**
 * Compare only links from the post's own header. A timestamp, permalink or second
 * plausible metadata link makes the row ambiguous even if the post has an ad-like preview.
 * Only older, untagged headers need the additional creative and long-token evidence.
 * @param post Owning feed item whose authored content cannot supply disclosure controls.
 * @param evidence Per-version queries shared with localized fallbacks.
 * @returns The structural route or null if the evidence is incomplete or contradictory.
 */
function inspectStructure(post: Element, evidence: PostEvidence): StructuralSponsoredKind {
  const blocks = getNewsBlocks(post);
  const header = blocks[0];
  if (!header || blocks.length < 2) return null;
  const links = evidence
    .select(sharedSelectors.links, header)
    .filter((link) => isOwnedSignal(link, post, evidence));
  const author = links.find((link) => link.closest(sharedSelectors.profileName));
  if (!author) return null;
  const token = postToken(author);
  if (!token) return null;
  const metadata = links.filter(
    (link) =>
      !link.closest(sharedSelectors.profileName) && !link.querySelector(sharedSelectors.avatarMedia)
  );
  const disclosure = metadata.find((link) => isDisclosureLink(link, author, evidence));
  if (
    metadata.some(
      (link) =>
        link !== disclosure &&
        postToken(link) &&
        (facebookUrl(link)?.pathname === "/" ||
          link.matches(sharedSelectors.metadataLink) ||
          link.querySelector(sharedSelectors.svgLabelGeometry))
    )
  )
    return null;

  const authorUrl = facebookUrl(author);
  const headerMatch = disclosure && authorUrl?.searchParams.get("__tn__") ? "header" : null;
  if (token.length + "__cft__[0]=".length < 311 || authorUrl?.pathname.startsWith("/groups/"))
    return headerMatch;
  const paid = hasPaidControl(header, author, evidence);
  if (!paid && headerMatch) return headerMatch;
  if (!paid && !disclosure) return null;
  const corroborated = links.some(
    (link) =>
      link !== author &&
      postToken(link) === token &&
      !facebookUrl(link)?.pathname.startsWith("/groups/") &&
      (link === disclosure || link.querySelector(sharedSelectors.avatarMedia))
  );
  if (!corroborated) return headerMatch;
  const creative = blocks.slice(1).some((block) => {
    const cta = evidence
      .select(sharedSelectors.adCreativeCta, block)
      .some((element) => isOwnedSignal(element, post, evidence));
    return (
      cta &&
      evidence
        .select(sharedSelectors.adCreativeMedia, block)
        .some((media) => isOwnedSignal(media, post, evidence))
    );
  });
  if (!creative) return headerMatch;
  if (paid) return "paid";
  return disclosure &&
    evidence
      .select(sharedSelectors.svgLabelGeometry, disclosure)
      .some((graphic) => isOwnedSignal(graphic, post, evidence))
    ? "sponsored"
    : null;
}

/**
 * Keep payer disclosures under their own setting, even when the header also contains an ad link.
 * @param header Owned region above the post body.
 * @param author Profile link that anchors the metadata row.
 * @param evidence Visibility and ownership facts shared with the ordinary disclosure route.
 * @returns Whether a stateless two-part disclosure occupies the paid metadata slot.
 */
function hasPaidControl(header: Element, author: Element, evidence: PostEvidence): boolean {
  const post = evidence.post;
  return evidence.select(sharedSelectors.paidMetadataButton, header).some((button) => {
    if (
      !isOwnedSignal(button, post, evidence) ||
      !startsDisclosureRow(button, author, evidence) ||
      button.matches(sharedSelectors.statefulDisclosureControl) ||
      button.closest(sharedSelectors.authorMetadata) ||
      button.parentElement?.closest(sharedSelectors.interactive) ||
      button.querySelector(
        `${sharedSelectors.disclosureNonTextContent}, ${sharedSelectors.authoredContent}`
      )
    )
      return false;
    const parts = Array.from(button.children).filter((part) => evidence.isRendered(part));
    return (
      parts.length === 2 &&
      parts.every((part) => part.localName === "span" && isOwnedSignal(part, post, evidence))
    );
  });
}
