// SPDX-License-Identifier: GPL-3.0-only

import * as disclosureLabels from "../../src/core/filters/disclosure-labels";
import { postAtt } from "../../src/dom/attributes";
import { clearDirtyTracking } from "../../src/dom/dirty-check";
import { mopNewsFeed } from "../../src/feeds/news";
import { resetFeedProcessing } from "../../src/feeds/reset";
import { getSponsoredDiagnostics, isSponsored } from "../../src/feeds/shared/sponsored";
import { headerAd, headerPost, mountHeaderFeed } from "./header-disclosure-fixtures";
import { createNewsContext, requireElement } from "./news-fixtures";
import { getStructuralSponsoredKind } from "../../src/feeds/shared/sponsored-structure";
import { sponsoredStructure } from "./structural-disclosure-fixtures";
import { mountSvgDisclosure } from "./svg-disclosure-fixtures";

afterEach(() => {
  jest.restoreAllMocks();
  clearDirtyTracking();
  document.body.replaceChildren();
});

/** Keep ordinary and sponsored posts side by side to expose cross-post evidence leaks. */
function mountCandidate(markup: string): Element {
  return requireElement(mountHeaderFeed(markup, headerPost())[0]);
}

test.each([
  ["carousel", '<div data-type="hscroll-child"><img></div>'],
  ["video", "<video></video>"],
  ["single image", '<div data-ad-rendering-role="image"><img></div>'],
  ["text only", ""],
])("matches a %s ad from its header without consulting any label", (_kind, body) => {
  const matcher = jest.spyOn(disclosureLabels, "matchesSponsoredLabel");
  const ad = mountCandidate(headerAd({ body }));
  for (const state of [{ isNF: true }, { isGF: true }, { isSF: true }, { isVF: true }]) {
    expect(isSponsored(ad, state)).toBe(true);
    expect(getSponsoredDiagnostics(ad, state).matchedBy).toBe("header-disclosure");
  }
  expect(matcher).not.toHaveBeenCalled();
});

test.each(["", "/", "/ads/about/", "/ads/unknown-route/", "https://www.facebook.com/ads/about/"])(
  "accepts an empty or ads destination: %s",
  (destination) => {
    expect(getStructuralSponsoredKind(mountCandidate(headerAd({ destination })))).toBe("header");
  }
);

test.each([
  "/unknown-page/posts/123",
  "/groups/123/posts/456",
  "/adsmanager/",
  "/unknown-page/ads/about/",
  "https://facebook.com.attacker.invalid/ads/about/",
  "https://l.facebook.com/l.php",
])("leaves any other destination visible: %s", (destination) => {
  expect(getStructuralSponsoredKind(mountCandidate(headerAd({ destination })))).toBeNull();
});

test("leaves ordinary posts visible, including the longest live tracking, outbound links and action buttons", () => {
  const body = `<a href="https://l.facebook.com/l.php?u=https%3A%2F%2Fexample.org"><div data-ad-rendering-role="image"><img></div></a>
    <div data-ad-rendering-role="cta-"><a href="https://example.org">unknown-action</a></div>`;
  const posts = mountHeaderFeed(
    headerPost({ body, token: "x".repeat(254) }),
    headerPost(),
    headerAd()
  );
  expect(posts.map((post) => isSponsored(post, { isNF: true }))).toEqual([false, false, true]);
});

test.each(["article", "attachment"])(
  "a friend sharing an advertiser's post stays visible: %s",
  (kind) => {
    const shared = kind === "article" ? `<div role="article">${headerAd()}</div>` : headerAd();
    const friend = mountCandidate(headerPost({ token: "token-friend", body: shared }));
    expect(isSponsored(friend, { isNF: true })).toBe(false);
  }
);

test.each([
  ["author without a tag", headerAd({ authorTagged: false })],
  ["links without tokens", headerAd({ token: "" })],
  ["portrait link", headerAd({ label: "<img>" })],
])("rejects incomplete evidence: %s", (_kind, markup) => {
  expect(getStructuralSponsoredKind(mountCandidate(markup))).toBeNull();
});

test.each([
  "different token",
  "missing author role",
  "hidden",
  "inside the author name",
  "message",
  "body",
  "comment",
  "nested article",
])("rejects a link that is not the post's own generated line: %s", (change) => {
  const ad = mountCandidate(headerAd());
  const link = requireElement(ad.querySelector(".generated"));
  if (change === "different token") link.setAttribute("href", "?__cft__[0]=token-other");
  if (change === "missing author role")
    ad.querySelector("[data-ad-rendering-role]")?.removeAttribute("data-ad-rendering-role");
  if (change === "hidden") link.setAttribute("hidden", "");
  if (change === "inside the author name") requireElement(ad.querySelector("h4")).append(link);
  if (change === "message") requireElement(ad.querySelector(".message")).append(link);
  if (change === "body") requireElement(ad.querySelector(".body")).append(link);
  if (change === "comment" || change === "nested article") {
    const owner = ad.ownerDocument.createElement("div");
    owner.setAttribute("role", change === "comment" ? "comment" : "article");
    owner.append(link);
    requireElement(ad.querySelector(".header")).append(owner);
  }
  expect(getStructuralSponsoredKind(ad)).toBeNull();
});

test("a feed whose ordinary timestamps carry no tag keeps every post visible", () => {
  const posts = mountHeaderFeed(
    headerPost({ tagged: false, token: "one" }),
    headerPost({ tagged: false, token: "two" }),
    headerPost({ tagged: false, token: "three", destination: "/unknown-page/posts/1" })
  );
  expect(posts.some((post) => isSponsored(post, { isNF: true }))).toBe(false);
});

/** Give an ordinary link preview every creative signal of an ad, including tracking beyond the ad threshold. */
const longTrackedPreview = {
  token: "x".repeat(400),
  body: `<div data-ad-rendering-role="image"><img></div><div data-ad-rendering-role="cta-"><button>unknown-action</button></div>`,
};

test.each([
  ["before hovering", ""],
  ["after hovering", "/unknown-page/posts/123"],
])("tracking length cannot turn an ordinary link preview into an ad: %s", (_state, destination) => {
  const [post] = mountHeaderFeed(headerPost({ ...longTrackedPreview, destination }), headerAd());
  expect(getStructuralSponsoredKind(requireElement(post))).toBeNull();
  expect(isSponsored(requireElement(post), { isNF: true })).toBe(false);
});

test("a two-part header control cannot turn a long-tracked ordinary post into a paid disclosure", () => {
  const post = mountCandidate(headerPost(longTrackedPreview));
  requireElement(post.querySelector(".header")).insertAdjacentHTML(
    "beforeend",
    '<div role="button"><span>unknown-one</span><span>unknown-two</span></div>'
  );
  expect(getStructuralSponsoredKind(post)).toBeNull();
});

test.each([true, false])(
  "an untagged timestamp cannot qualify a long preview, author tag %s",
  (authorTagged) => {
    const ordinary = mountCandidate(
      headerPost({ ...longTrackedPreview, tagged: false, authorTagged })
    );
    expect(isSponsored(ordinary, { isNF: true })).toBe(false);
  }
);

test("the disclosure slot still identifies an older untagged creative", () => {
  const post = mountCandidate(headerAd({ ...longTrackedPreview, authorTagged: false }));
  expect(getStructuralSponsoredKind(post)).toBe("sponsored");
});

test("an older layout that tags its ad label is still caught by reading the label", () => {
  const post = mountSvgDisclosure("Sponsored");
  const label = requireElement(document.getElementById("disclosure"));
  label.setAttribute("href", `/?__cft__[0]=${"x".repeat(320)}&__tn__=x`);
  expect(getSponsoredDiagnostics(post, { isNF: true }).matchedBy).toBe("svg-disclosure");
});

test("the disclosure must lead its own metadata row immediately before the separator", () => {
  const ad = mountCandidate(headerAd());
  const metadata = requireElement(ad.querySelector(".metadata"));
  const separator = requireElement(metadata.querySelector(".separator"));
  separator.remove();
  expect(getStructuralSponsoredKind(ad)).toBeNull();
  metadata.append(separator);
  expect(getStructuralSponsoredKind(ad)).toBe("header");
  metadata.insertAdjacentHTML("afterbegin", "<span></span>");
  expect(getStructuralSponsoredKind(ad)).toBeNull();
});

test("a matching placeholder cannot override another tracked timestamp", () => {
  const post = mountCandidate(headerAd());
  requireElement(post.querySelector(".header")).insertAdjacentHTML(
    "beforeend",
    '<a role="link" target="_blank" href="/person/posts/1?__cft__[0]=tiny&__tn__=x"></a>'
  );
  expect(getStructuralSponsoredKind(post)).toBeNull();
});

test("scrambled Search disclosures work without another post or a label lookup", () => {
  const matcher = jest.spyOn(disclosureLabels, "matchesSponsoredLabel");
  const post = requireElement(
    mountHeaderFeed(headerAd({ label: '<span aria-label="unknown"><b>q</b><i>z</i></span>' }))[0]
  );
  expect(getSponsoredDiagnostics(post, { isSF: true }).matchedBy).toBe("header-disclosure");
  expect(matcher).not.toHaveBeenCalled();
});

test("the older creative layout keeps its own route when no timestamp is tagged", () => {
  const [ad, paid] = mountHeaderFeed(sponsoredStructure("sponsored"), sponsoredStructure("paid"));
  expect(getSponsoredDiagnostics(requireElement(ad), { isNF: true }).matchedBy).toBe(
    "creative-structure"
  );
  expect(isSponsored(requireElement(paid), { isNF: true })).toBe(false);
});

test("a proven paid disclosure keeps its setting even beside a sponsored link", () => {
  const token = "x".repeat(320);
  const ad = mountCandidate(sponsoredStructure("paid"));
  requireElement(ad.querySelector("#author")).setAttribute(
    "href",
    `/publisher?__cft__[0]=${token}&__tn__=x`
  );
  const row = requireElement(ad.querySelector("#disclosure")?.parentElement);
  row.insertAdjacentHTML(
    "afterend",
    `<div><span><span><a role="link" href="/ads/about/?__cft__[0]=${token}">Sponsored</a></span></span>
    <span><span><span></span><span aria-hidden="true"></span></span></span></div>`
  );
  expect(getStructuralSponsoredKind(ad)).toBe("paid");
  expect(isSponsored(ad, { isNF: true })).toBe(false);
});

test("an untracked header action does not compete with the metadata link", () => {
  const post = mountCandidate(headerAd());
  requireElement(post.querySelector(".header")).insertAdjacentHTML(
    "beforeend",
    '<a href="/"><svg><use></use></svg></a>'
  );
  expect(getStructuralSponsoredKind(post)).toBe("header");
});

test.each(["&__tn__=", "&__tn__=surface", "&__cft__[0]=duplicate", "&section_header_type=other"])(
  "rejects ambiguous disclosure parameters %s even on long creatives",
  (suffix) => {
    const ad = mountCandidate(headerAd(longTrackedPreview));
    const link = requireElement(ad.querySelector(".generated"));
    link.setAttribute("href", link.getAttribute("href") + suffix);
    expect(getStructuralSponsoredKind(ad)).toBeNull();
  }
);

test("the News sweep hides a solitary ad, leaves its new neighbour visible and restores the ad", () => {
  document.body.innerHTML = `<div role="navigation"></div><div role="main"><div id="ad" aria-posinset="1">${headerAd()}</div></div>`;
  const main = requireElement(document.querySelector('[role="main"]'));
  const ad = requireElement(document.getElementById("ad"));
  const context = createNewsContext({ options: { NF_SPONSORED: true } });
  context.state.isAF = true;
  mopNewsFeed(context);
  expect(ad.hasAttribute(postAtt)).toBe(true);
  main.insertAdjacentHTML("beforeend", `<div id="friend" aria-posinset="2">${headerPost()}</div>`);
  context.state.lastNewsPostSweepAt = 0;
  mopNewsFeed(context);
  expect(ad.hasAttribute(postAtt)).toBe(true);
  expect(document.getElementById("friend")?.hasAttribute(postAtt)).toBe(false);
  context.options.NF_SPONSORED = false;
  resetFeedProcessing(context.state);
  mopNewsFeed(context);
  expect(ad.hasAttribute(postAtt)).toBe(false);
});
