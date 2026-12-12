// SPDX-License-Identifier: GPL-3.0-only

import * as disclosureLabels from "../../../src/core/filters/disclosure-labels";
import { getSponsoredDiagnostics, isSponsored } from "../../../src/feeds/shared/sponsored";

describe("feeds/shared/sponsored", () => {
  test("isSponsored requires a semantic disclosure as well as a cft link signature", () => {
    const post = document.createElement("div");
    post.innerHTML =
      '<div aria-posinset="1"><span><a href="/foo?__cft__[0]=aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa">Sponsored</a></span></div>';

    const state = { isNF: true };

    expect(isSponsored(post, state)).toBe(true);
  });

  test("isSponsored does not broaden cft detection to article roots", () => {
    const post = document.createElement("div");
    post.setAttribute("role", "article");
    post.innerHTML = `<span><a href="/foo?__cft__[0]=${"a".repeat(320)}">Sponsored</a></span>`;

    expect(isSponsored(post, { isNF: true })).toBe(false);
  });

  test("isSponsored does not broaden cft detection for an unrecognized wrapper", () => {
    const post = document.createElement("div");
    post.innerHTML = `<span><a href="/foo?__cft__[0]=${"a".repeat(320)}">Sponsored</a></span>`;

    expect(isSponsored(post, { isNF: true })).toBe(false);
  });

  test("isSponsored rejects short cft links in an article root", () => {
    const post = document.createElement("div");
    post.setAttribute("role", "article");
    post.innerHTML = '<span><a href="/foo?__cft__[0]=short">Sponsored</a></span>';

    expect(isSponsored(post, { isNF: true })).toBe(false);
  });

  test("getSponsoredDiagnostics exposes only structural cft details", () => {
    const post = document.createElement("div");
    post.innerHTML = `<div aria-posinset="1"><span><a href="/private-advertiser?__cft__[0]=${"secret".repeat(60)}">Sponsored</a></span></div>`;

    const diagnostics = getSponsoredDiagnostics(post, { isNF: true });

    expect(diagnostics).toEqual({
      matchedBy: "cft-link-signature",
      adsAboutLinkCount: 0,
      rootContainer: false,
      rootRoleArticle: false,
      rootAriaPosinset: false,
      rootAriaDescribedby: false,
      cftLinks: {
        minimumSignatureLength: 311,
        selectedSource: "nested-wrapper",
        selectedCount: 1,
        inspectedCount: 1,
        belowMinimumCount: 0,
        meetsMinimumCount: 1,
        rejectedForVolume: false,
      },
    });
    expect(JSON.stringify(diagnostics)).not.toContain("private-advertiser");
    expect(JSON.stringify(diagnostics)).not.toContain("secret");
  });

  test("isSponsored rejects plain sponsored labels without structural evidence", () => {
    const post = document.createElement("div");
    const wrapper = document.createElement("div");
    wrapper.id = "id1";
    const span1 = document.createElement("span");
    const link = document.createElement("a");
    link.setAttribute("role", "link");
    const spanText = document.createElement("span");
    spanText.textContent = "Sponsored";
    link.appendChild(spanText);
    span1.appendChild(link);
    wrapper.appendChild(span1);
    post.appendChild(wrapper);

    const state = { isNF: true };

    expect(isSponsored(post, state)).toBe(false);
  });

  test("isSponsored detects ads about links", () => {
    const post = document.createElement("div");
    const link = document.createElement("a");
    link.setAttribute("href", "/ads/about/?foo=bar");
    link.textContent = "Sponsored";
    post.appendChild(link);

    const state = { isNF: true };

    expect(isSponsored(post, state)).toBe(true);
  });

  test("isSponsored ignores aria-labelledby sponsored labels without an agnostic signal", () => {
    const post = document.createElement("div");
    const label = document.createElement("span");
    label.id = "sponsored-label";
    label.textContent = "Sponsored";
    document.body.appendChild(label);

    const labelled = document.createElement("span");
    labelled.setAttribute("aria-labelledby", "sponsored-label");
    post.appendChild(labelled);

    const state = { isNF: true };

    expect(isSponsored(post, state)).toBe(false);

    label.remove();
  });

  describe("virtualized native sponsored articles", () => {
    /** Reproduce the report's nested feed owner and disclosure without personal content. */
    function nestedPost(content: string, metadata = '{"ei":"sponsored_ad"}'): Element {
      const post = document.createElement("div");
      post.setAttribute("role", "article");
      post.setAttribute("aria-posinset", "2");
      post.innerHTML = `<div data-virtualized="false"><div><div><div><div><article data-ft='${metadata}'>${content}</article></div></div></div></div></div>`;
      return post;
    }

    const disclosure = '<a href="/ads/about/" aria-label="Unknown locale">Unknown</a>';

    test("observes localized matching on the legacy disclosure route", () => {
      const matcher = jest.spyOn(disclosureLabels, "matchesSponsoredLabel");
      try {
        const post = document.createElement("div");
        post.innerHTML = '<a href="/ads/about/" aria-label="Sponsored">Sponsored</a>';
        expect(isSponsored(post, { isNF: true })).toBe(true);
        expect(matcher).toHaveBeenCalled();
      } finally {
        matcher.mockRestore();
      }
    });

    test.each([
      '{"ei":"sponsored_ad"',
      '{"ei":"sponsored_ad"}',
      '{"other":true,"ei":"sponsored_ad"}',
    ])("recognizes native ad metadata independently of the disclosure label: %s", (metadata) => {
      const matcher = jest.spyOn(disclosureLabels, "matchesSponsoredLabel");
      try {
        const post = nestedPost(disclosure, metadata);
        expect(isSponsored(post, { isNF: true })).toBe(true);
        expect(getSponsoredDiagnostics(post, { isNF: true }).matchedBy).toBe(
          "ads-about-native-article"
        );
        expect(matcher).not.toHaveBeenCalled();
      } finally {
        matcher.mockRestore();
      }
    });

    test.each([
      `<blockquote>${disclosure}</blockquote>`,
      `<div role="comment">${disclosure}</div>`,
      `<div data-ad-preview="message">${disclosure}</div>`,
      `<article>${disclosure}</article>`,
      `<span hidden>${disclosure}</span>`,
      '<a href="https://example.test/ads/about/">Unknown</a>',
      '<a href="/ads/about/extra">Unknown</a>',
    ])("rejects unrelated or unrendered evidence: %s", (content) => {
      expect(isSponsored(nestedPost(content), { isNF: true })).toBe(false);
    });

    test.each([
      '{"nested":{"ei":"sponsored_ad"}}',
      '{"ei":"sponsored_ad_extra"}',
      '{"ei":"sponsored_ad",',
      '{"ei":"sponsored_ad"} invalid',
      '{"ei":"ordinary"}',
      "null",
      "",
    ])("rejects unrelated or invalid metadata: %s", (metadata) => {
      expect(isSponsored(nestedPost(disclosure, metadata), { isNF: true })).toBe(false);
    });

    test("requires the native ad marker on the article itself", () => {
      const post = nestedPost(disclosure);
      post.querySelector("article")?.removeAttribute("data-ft");
      expect(isSponsored(post, { isNF: true })).toBe(false);
    });

    test("rejects an independent owner between the feed item and native article", () => {
      const post = nestedPost(disclosure);
      post.querySelector("article")?.parentElement?.setAttribute("role", "article");
      expect(isSponsored(post, { isNF: true })).toBe(false);
    });

    test("requires the virtualized wrapper to be a direct child of the feed item", () => {
      const post = nestedPost(disclosure);
      const wrapper = post.firstElementChild;
      if (!wrapper) throw new Error("Expected virtualized wrapper");
      const intermediate = document.createElement("div");
      intermediate.appendChild(wrapper);
      post.appendChild(intermediate);
      expect(isSponsored(post, { isNF: true })).toBe(false);
    });

    test("does not promote an ordinary disclosure link to the native ad route", () => {
      const post = nestedPost("");
      post.insertAdjacentHTML("afterbegin", disclosure);
      expect(isSponsored(post, { isNF: true })).toBe(false);
    });

    test("requires the virtualized wrapper and the News Feed", () => {
      const post = nestedPost(disclosure);
      post.firstElementChild?.removeAttribute("data-virtualized");
      expect(isSponsored(post, { isNF: true })).toBe(false);
      expect(isSponsored(nestedPost(disclosure), { isGF: true })).toBe(false);
    });
  });

  test("isSponsored returns false when no agnostic signal exists", () => {
    const post = document.createElement("div");
    const state = { isNF: true };
    expect(isSponsored(post, state)).toBe(false);
  });
});
