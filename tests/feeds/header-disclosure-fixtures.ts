// SPDX-License-Identifier: GPL-3.0-only

import { requireElement } from "./news-fixtures";

/** Vary only the header facts under test; defaults reproduce the ordinary Home metadata row. */
export interface HeaderPostShape {
  /** Opaque token shared by the author link and the generated line of the same post. */
  token?: string;
  /** Destination of the generated line before its tracking parameters; live feeds leave it empty until hovered. */
  destination?: string;
  /** Whether the generated line names its clicked surface, as every ordinary timestamp does. */
  tagged?: boolean;
  /** The timestamp has a separate wrapper even when Facebook omits its tracking tag. */
  disclosure?: boolean;
  /** Whether the author link names its clicked surface. */
  authorTagged?: boolean;
  /** Content of the generated line; ads and timestamps both draw their copy through SVG references or letters. */
  label?: string;
  /** Post body, kept free of every media and call-to-action role by default. */
  body?: string;
}

/**
 * Rebuild the author line and the generated line below it with copy absent from every locale catalog.
 * @param shape Header facts to vary; defaults describe an ordinary timestamp.
 * @returns Markup for one post body without its feed-item wrapper.
 */
export function headerPost(shape: HeaderPostShape = {}): string {
  const {
    token = "token-ordinary",
    destination = "",
    tagged = true,
    disclosure = false,
    authorTagged = true,
    label = "<svg><use></use></svg>",
    body = "<video></video>",
  } = shape;
  const author = `/unknown-page?__cft__[0]=${token}${authorTagged ? "&__tn__=-UC%2CP-R" : ""}`;
  const generated = `${destination}?__cft__[0]=${token}${tagged ? "&__tn__=%2CO%2CP-R" : ""}`;
  const link = `<a class="generated" role="link" target="_blank" href="${generated}">${label}</a>`;
  return `<div data-virtualized="false"><div class="header">
    <a class="avatar" href="/unknown-page?__cft__[0]=${token}&__tn__=%3C%2CP-R"><svg><image></image></svg></a>
    <div data-ad-rendering-role="profile_name"><h4><a class="author" href="${author}">unknown-author</a></h4></div>
    <div class="metadata"><span><span>${disclosure ? link : `<span>${link}</span>`}</span></span>
    <span class="separator"><span><span></span><span aria-hidden="true"></span></span></span></div></div>
    <div class="message" data-ad-rendering-role="story_message">unknown-message</div>
    <div class="body">${body}</div></div>`;
}

/** Model the disclosure's direct link and absent click-surface tag independently of its label. */
export function headerAd(shape: HeaderPostShape = {}): string {
  return headerPost({ token: "token-ad", tagged: false, disclosure: true, ...shape });
}

/**
 * Use a fresh main column so each case owns its links and any local SVG references.
 * @param posts Markup for each feed item in display order.
 * @returns The mounted feed items in the same order.
 */
export function mountHeaderFeed(...posts: string[]): Element[] {
  const page = document.implementation.createHTMLDocument();
  page.body.innerHTML = `<div role="main">${posts
    .map((post, index) => `<div aria-posinset="${index + 1}">${post}</div>`)
    .join("")}</div>`;
  return posts.map((_, index) =>
    requireElement(page.querySelector(`[aria-posinset="${index + 1}"]`))
  );
}
