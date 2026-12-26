// ==UserScript==
// @name         FB - Clean my feeds (6.5.3)
// @description  Hide Sponsored and Suggested posts in FB's News Feed, Groups Feed, Watch Videos Feed and Marketplace Feed
// @namespace    https://greasyfork.org/en/users/1357440
// @supportURL   https://github.com/Artificial-Sweetener/facebook-clean-my-feeds/issues
// @version      6.5.3
// @author       Artificial Sweetener - Current Maintainer (https://github.com/Artificial-Sweetener/)
// @author       zbluebugz - Founder (https://github.com/zbluebugz/)
// @author       Quoc Viet Rtinh - Filter maintenance in 2025 (https://github.com/trinhquocviet/)
// @match        https://www.facebook.com/*
// @match        https://web.facebook.com/*
// @match        https://facebook.com/*
// @noframes
// @grant        GM.registerMenuCommand
// @grant        GM.info
// @grant        unsafeWindow
// @license      GPL-3.0-only; https://www.gnu.org/licenses/gpl-3.0.html
// @icon         data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCIgY29sb3I9IiMxZjIzMjgiPgogIDxzdHlsZT46cm9vdHtjb2xvcjojMWYyMzI4fUBtZWRpYShwcmVmZXJzLWNvbG9yLXNjaGVtZTpkYXJrKXs6cm9vdHtjb2xvcjojZjBmNmZjfX08L3N0eWxlPgogIDxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDQuOTk5MDEgMy43MjI1KSBzY2FsZSgwLjg4ODAxKSI+CiAgICA8ZyBmaWxsPSJjdXJyZW50Q29sb3IiIHRyYW5zZm9ybT0ic2NhbGUoLjA5NTA5NjU4MjQ2NjU2NzYpIj4KICAgICAgICA8cGF0aCBkPSJNNDc4IDE2QzQ5MS05IDUyMiAxMCA1MjAgMjNMNDI4IDIyMyAzOTEgMjA3WiIvPgogICAgICAgIDxwYXRoIGQ9Ik0zNjggMjI2UTM3NiAyMTEgMzkwIDIyMEw0MTkgMjMyUTQzMyAyMzcgNDI3IDI1MUw0MTMgMjgzIDM1MyAyNTdaIi8+CiAgICAgICAgPHBhdGggZD0iTTM1MiAyNjVDMzI4IDI2MiAzMDcgMjgwIDI4NCAzMDUgMjYzIDMyOSAyNDMgMzUwIDIyMSAzNjQgMjM1IDM3MSAyNDQgMzc3IDI1NCAzNjkgMjc0IDM1NiAyOTEgMzM3IDMwNSAzMjEgMjg5IDM1MSAyNzYgMzY4IDI1NyAzODIgMjcwIDM4NyAyODUgMzkwIDI5NiAzOTAgMzEwIDM5MCAzMzIgMzYxIDM0NCAzNDUgMzM2IDM2OCAzMjkgMzg2IDMyNCAzOTIgMzMzIDM5NCAzMzggMzk1IDM0MyAzODcgMzU1IDM2OSAzNjMgMzUxIDM3MCAzMzFMMzUyIDM5MSAzNzkgMzkwQzM4NiAzNTkgMzk1IDMyNCAzOTUgMjk5IDM5NCAyODEgMzgxIDI3OCAzNzYgMjg5TDM0NyAzMzNDMzU1IDMxMiAzNjcgMjg5IDM2NiAyODIgMzY1IDI3MiAzNTMgMjcyIDM0MyAyODJMMzA5IDMxNkMzMjEgMjk1IDMzNyAyNzggMzUyIDI2NVoiLz4KICAgICAgICA8cGF0aCBkPSJNNDAzIDI5MkM0MjUgMjk0IDQxMyAzMzYgNDE4IDM2MVE0MjAgMzc3IDQyNyAzODBMMzk5IDM4NkMzOTIgMzgyIDM5NyAzNDYgNDAyIDMxOFE0MDQgMzAzIDQwMyAyOTJaIi8+CiAgICAgICAgPHBhdGggZD0iTTI2NiAzMDlDMjAzIDMxOSAxNDUgMzM0IDE0NiAzNzQgMTQ3IDQxNCAyMjQgNDM4IDMxNiA0MzYgMzUwIDQzNiAzODAgNDMzIDM5OCA0MjYgNDAzIDQwOCA0MjMgNDAyIDQzOSA0MTAgNDYyIDQwNCA0ODAgMzg4IDQ3OCAzNjkgNDc2IDM1MCA0NTcgMzM2IDQ0NCAzMzEgNDI5IDMyMyA0MjYgMzQwIDQzNSAzNTAgNDUxIDM1OCA0NjMgMzcwIDQ0OCAzODQgNDIyIDQwNSAzMzQgNDE2IDI0NCA0MDcgMTk5IDQwMiAxNjkgMzkwIDE2OSAzNzUgMTY5IDM2NyAxNzIgMzU5IDE3OSAzNTUgMTk4IDM2OCAyMTUgMzYxIDIyNSAzNDkgMjQ1IDMzOSAyNTggMzI0IDI2NiAzMDlaIi8+CiAgICAgICAgPHBhdGggZD0iTTEzMCAzNjRRMTM2IDM2MyAxMzkgMzY3QzEzNyAzNzggMTQwIDM4OSAxNDQgMzk3IDEyNCA0MDQgMTE5IDM5NSAxMTkgMzgyIDExOSAzNzIgMTIxIDM2NiAxMzAgMzY0WiIvPgogICAgICAgIDxwYXRoIGQ9Ik0xNDAgNDA5IDE1NSA0MTBDMTQ3IDQ1MSAxNTcgNDg3IDE4MCA1MDFMMTc0IDUxNkMxNDIgNTAwIDEyNiA0NTkgMTQwIDQwOVoiLz4KICAgICAgICA8cGF0aCBkPSJNMTcwIDQyMUMyMjcgNDQ2IDMyNCA0NTMgMzkxIDQzOSAzNjYgNDc1IDMyMiA1MDMgMjY5IDUxMiAyNjMgNTA3IDI1NSA1MDUgMjQ3IDUwM0wxOTEgNDg5QzE3NSA0ODUgMTczIDQ3NyAxNzIgNDYxWiIvPgogICAgICAgIDxwYXRoIGQ9Ik0xOTQgNTAzQzE5OSA1MDAgMjEwIDUwNCAyMjIgNTA3TDI0NiA1MTRDMjU4IDUxNyAyNjIgNTI1IDI1NSA1MzYgMjUyIDU0MSAyNDcgNTQzIDIzOSA1NDFMMTk5IDUzMUMxODUgNTI3IDE4MCA1MjIgMTg2IDUxMVExODkgNTA1IDE5NCA1MDNaIi8+CiAgICAgICAgPHBhdGggZD0iTTI2OSA1MjVDMzI3IDUxOSAzNzQgNDg1IDQwNyA0NDkgNDAwIDQ0NCA0MDAgNDMyIDQwNyA0MjIgNDE2IDQxMCA0MzAgNDExIDQzOCA0MjIgNDQ3IDQzNyA0MzYgNDUyIDQyMyA0NTNMNDE1IDQ1MkMzNzggNDk5IDMyNyA1MzQgMjY3IDU0MloiLz4KICAgICAgICA8cGF0aCBkPSJNMTgzIDUzOEMyMDIgNTQ2IDI0MSA1NTkgMjUzIDU1M0wyNTkgNTUwQzM0MyA1NTAgMzk4IDUwNSA0MjYgNDY3IDQ0NCA0NjUgNDU0IDQ0OSA0NTIgNDMxTDQ1MSA0MjEgNDY0IDQxOEM0NjQgNDU2IDQ1MiA1NDIgNDQ0IDYwOSA0NDIgNjQ0IDQwNCA2NjYgMzMyIDY2NiAyNjcgNjY2IDIxMyA2NTQgMTk3IDYyNSAxOTIgNjE0IDE5MCA1ODcgMTgzIDUzOFoiLz4KICAgICAgPC9nPgogIDwvZz4KPC9zdmc+
// @icon64       data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCIgY29sb3I9IiMxZjIzMjgiPgogIDxzdHlsZT46cm9vdHtjb2xvcjojMWYyMzI4fUBtZWRpYShwcmVmZXJzLWNvbG9yLXNjaGVtZTpkYXJrKXs6cm9vdHtjb2xvcjojZjBmNmZjfX08L3N0eWxlPgogIDxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDQuOTk5MDEgMy43MjI1KSBzY2FsZSgwLjg4ODAxKSI+CiAgICA8ZyBmaWxsPSJjdXJyZW50Q29sb3IiIHRyYW5zZm9ybT0ic2NhbGUoLjA5NTA5NjU4MjQ2NjU2NzYpIj4KICAgICAgICA8cGF0aCBkPSJNNDc4IDE2QzQ5MS05IDUyMiAxMCA1MjAgMjNMNDI4IDIyMyAzOTEgMjA3WiIvPgogICAgICAgIDxwYXRoIGQ9Ik0zNjggMjI2UTM3NiAyMTEgMzkwIDIyMEw0MTkgMjMyUTQzMyAyMzcgNDI3IDI1MUw0MTMgMjgzIDM1MyAyNTdaIi8+CiAgICAgICAgPHBhdGggZD0iTTM1MiAyNjVDMzI4IDI2MiAzMDcgMjgwIDI4NCAzMDUgMjYzIDMyOSAyNDMgMzUwIDIyMSAzNjQgMjM1IDM3MSAyNDQgMzc3IDI1NCAzNjkgMjc0IDM1NiAyOTEgMzM3IDMwNSAzMjEgMjg5IDM1MSAyNzYgMzY4IDI1NyAzODIgMjcwIDM4NyAyODUgMzkwIDI5NiAzOTAgMzEwIDM5MCAzMzIgMzYxIDM0NCAzNDUgMzM2IDM2OCAzMjkgMzg2IDMyNCAzOTIgMzMzIDM5NCAzMzggMzk1IDM0MyAzODcgMzU1IDM2OSAzNjMgMzUxIDM3MCAzMzFMMzUyIDM5MSAzNzkgMzkwQzM4NiAzNTkgMzk1IDMyNCAzOTUgMjk5IDM5NCAyODEgMzgxIDI3OCAzNzYgMjg5TDM0NyAzMzNDMzU1IDMxMiAzNjcgMjg5IDM2NiAyODIgMzY1IDI3MiAzNTMgMjcyIDM0MyAyODJMMzA5IDMxNkMzMjEgMjk1IDMzNyAyNzggMzUyIDI2NVoiLz4KICAgICAgICA8cGF0aCBkPSJNNDAzIDI5MkM0MjUgMjk0IDQxMyAzMzYgNDE4IDM2MVE0MjAgMzc3IDQyNyAzODBMMzk5IDM4NkMzOTIgMzgyIDM5NyAzNDYgNDAyIDMxOFE0MDQgMzAzIDQwMyAyOTJaIi8+CiAgICAgICAgPHBhdGggZD0iTTI2NiAzMDlDMjAzIDMxOSAxNDUgMzM0IDE0NiAzNzQgMTQ3IDQxNCAyMjQgNDM4IDMxNiA0MzYgMzUwIDQzNiAzODAgNDMzIDM5OCA0MjYgNDAzIDQwOCA0MjMgNDAyIDQzOSA0MTAgNDYyIDQwNCA0ODAgMzg4IDQ3OCAzNjkgNDc2IDM1MCA0NTcgMzM2IDQ0NCAzMzEgNDI5IDMyMyA0MjYgMzQwIDQzNSAzNTAgNDUxIDM1OCA0NjMgMzcwIDQ0OCAzODQgNDIyIDQwNSAzMzQgNDE2IDI0NCA0MDcgMTk5IDQwMiAxNjkgMzkwIDE2OSAzNzUgMTY5IDM2NyAxNzIgMzU5IDE3OSAzNTUgMTk4IDM2OCAyMTUgMzYxIDIyNSAzNDkgMjQ1IDMzOSAyNTggMzI0IDI2NiAzMDlaIi8+CiAgICAgICAgPHBhdGggZD0iTTEzMCAzNjRRMTM2IDM2MyAxMzkgMzY3QzEzNyAzNzggMTQwIDM4OSAxNDQgMzk3IDEyNCA0MDQgMTE5IDM5NSAxMTkgMzgyIDExOSAzNzIgMTIxIDM2NiAxMzAgMzY0WiIvPgogICAgICAgIDxwYXRoIGQ9Ik0xNDAgNDA5IDE1NSA0MTBDMTQ3IDQ1MSAxNTcgNDg3IDE4MCA1MDFMMTc0IDUxNkMxNDIgNTAwIDEyNiA0NTkgMTQwIDQwOVoiLz4KICAgICAgICA8cGF0aCBkPSJNMTcwIDQyMUMyMjcgNDQ2IDMyNCA0NTMgMzkxIDQzOSAzNjYgNDc1IDMyMiA1MDMgMjY5IDUxMiAyNjMgNTA3IDI1NSA1MDUgMjQ3IDUwM0wxOTEgNDg5QzE3NSA0ODUgMTczIDQ3NyAxNzIgNDYxWiIvPgogICAgICAgIDxwYXRoIGQ9Ik0xOTQgNTAzQzE5OSA1MDAgMjEwIDUwNCAyMjIgNTA3TDI0NiA1MTRDMjU4IDUxNyAyNjIgNTI1IDI1NSA1MzYgMjUyIDU0MSAyNDcgNTQzIDIzOSA1NDFMMTk5IDUzMUMxODUgNTI3IDE4MCA1MjIgMTg2IDUxMVExODkgNTA1IDE5NCA1MDNaIi8+CiAgICAgICAgPHBhdGggZD0iTTI2OSA1MjVDMzI3IDUxOSAzNzQgNDg1IDQwNyA0NDkgNDAwIDQ0NCA0MDAgNDMyIDQwNyA0MjIgNDE2IDQxMCA0MzAgNDExIDQzOCA0MjIgNDQ3IDQzNyA0MzYgNDUyIDQyMyA0NTNMNDE1IDQ1MkMzNzggNDk5IDMyNyA1MzQgMjY3IDU0MloiLz4KICAgICAgICA8cGF0aCBkPSJNMTgzIDUzOEMyMDIgNTQ2IDI0MSA1NTkgMjUzIDU1M0wyNTkgNTUwQzM0MyA1NTAgMzk4IDUwNSA0MjYgNDY3IDQ0NCA0NjUgNDU0IDQ0OSA0NTIgNDMxTDQ1MSA0MjEgNDY0IDQxOEM0NjQgNDU2IDQ1MiA1NDIgNDQ0IDYwOSA0NDIgNjQ0IDQwNCA2NjYgMzMyIDY2NiAyNjcgNjY2IDIxMyA2NTQgMTk3IDYyNSAxOTIgNjE0IDE5MCA1ODcgMTgzIDUzOFoiLz4KICAgICAgPC9nPgogIDwvZz4KPC9zdmc+
// @run-at       document-start
// ==/UserScript==

"use strict";
(() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __esm = (fn, res) => function __init() {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  };
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };

  // src/i18n/locales/en.ts
  var catalog;
  var init_en = __esm({
    "src/i18n/locales/en.ts"() {
      "use strict";
      catalog = {
        DLG_REGEX_ERROR: "{field}, line {line}: invalid regular expression for {feed}. Correct it or turn off regex matching for that feed.",
        DLG_REGEX_IMPORT_ERROR: "Import rejected. Your current settings were kept.",
        DLG_REGEX_SAVED_ERROR: "An invalid saved regular expression was ignored. Other filters remain active.",
        LANGUAGE_DIRECTION: "ltr",
        SPONSORED: "Sponsored",
        NF_TABLIST_STORIES_REELS_ROOMS: '"Stories | Reels | Rooms" tabs list box',
        NF_STORIES: "Stories",
        NF_TOP_CARDS_PAGES: "Top Cards (for Pages)",
        NF_HIDE_VERIFIED_BADGE: "Hide verified badges",
        NF_FILTER_VERIFIED_BADGE: "Filter verified accounts",
        NF_AI_SIDE_PANELS: "AI in Side Panels",
        NF_SURVEY: "Survey",
        NF_FRIEND_REQUESTS: "Friend requests (right sidebar)",
        DLG_FRIEND_REQUESTS_DESC: "Hide the Friend requests panel in the right sidebar of News Feed.",
        NF_PEOPLE_YOU_MAY_KNOW: "People you may know",
        NF_PAID_PARTNERSHIP: "Paid partnership",
        NF_SPONSORED_PAID: "Sponsored · Paid for by ______",
        NF_SUGGESTIONS: "Suggestions / Recommendations",
        NF_FOLLOW: "Follow",
        NF_PARTICIPATE: "Participate / Join",
        NF_REELS_SHORT_VIDEOS: "Reels and short videos",
        NF_SHORT_REEL_VIDEO: "Reel/short video",
        NF_META_AI: "Try Meta AI",
        NF_META_AI_PROMPTS: "Meta AI prompt suggestions",
        NF_AI_INFO_POSTS: 'Posts labeled "AI info"',
        NF_EVENTS_YOU_MAY_LIKE: "Events you may like",
        NF_ANIMATED_GIFS_POSTS: "Animated GIFs",
        NF_ANIMATED_GIFS_PAUSE: "Pause animated GIFs",
        NF_SHARES: "# shares",
        NF_LIKES_MAXIMUM: "Maximum number of Likes",
        GF_PAID_PARTNERSHIP: "Paid partnership",
        GF_SUGGESTIONS: "Suggestions / Recommendations",
        GF_SHORT_REEL_VIDEO: "Reel/short video",
        GF_ANIMATED_GIFS_POSTS: "Animated GIFs",
        GF_ANIMATED_GIFS_PAUSE: "Pause animated GIFs",
        GF_SHARES: "# shares",
        VF_LIVE: "LIVE",
        VF_INSTAGRAM: "Instagram",
        VF_DUPLICATE_VIDEOS: "Duplicate video",
        VF_ANIMATED_GIFS_PAUSE: "Pause animated GIFs",
        PP_ANIMATED_GIFS_POSTS: "Animated GIFs",
        PP_ANIMATED_GIFS_PAUSE: "Pause animated GIFs",
        NF_BLOCKED_FEED: ["News Feed", "Groups Feed", "Videos Feed"],
        GF_BLOCKED_FEED: ["News Feed", "Groups Feed", "Videos Feed"],
        VF_BLOCKED_FEED: ["News Feed", "Groups Feed", "Videos Feed"],
        MP_BLOCKED_FEED: ["Marketplace Feed"],
        PP_BLOCKED_FEED: ["Profile page"],
        OTHER_INFO_BOX_CORONAVIRUS: "Coronavirus (information box)",
        OTHER_INFO_BOX_CLIMATE_SCIENCE: "Climate Science (information box)",
        OTHER_INFO_BOX_SUBSCRIBE: "Subscribe (information box)",
        REELS_TITLE: "Reels",
        DLG_REELS_DESC: "Playback controls and looping.",
        REELS_CONTROLS: "Show video controls",
        REELS_DISABLE_LOOPING: "Disable looping",
        DLG_TITLE: "Clean My Feeds",
        DLG_NF: "News Feed",
        DLG_NF_DESC: "Clean up suggestions and set how strict the feed feels.",
        DLG_GF: "Groups Feed",
        DLG_GF_DESC: "Tidy group feeds by trimming extras and noisy bits.",
        DLG_VF: "Videos Feed",
        DLG_VF_DESC: "Keep video feeds focused by reducing repeats and clutter.",
        DLG_MP: "Marketplace Feed",
        DLG_MP_DESC: "Filter listings by price and words you care about.",
        DLG_PP: "Profile / Page",
        DLG_PP_DESC: "Tune what shows on profiles and pages.",
        DLG_OTHER: "Supplementary Notes",
        DLG_OTHER_DESC: "Hide extra boxes you don’t want.",
        DLG_BLOCK_TEXT_FILTER_TITLE: "Text filter",
        DLG_BLOCK_NEW_LINE: "(Separate words or phrases with a line break, Regular Expressions are supported)",
        NF_BLOCKED_ENABLED: "Enabled",
        GF_BLOCKED_ENABLED: "Enabled",
        VF_BLOCKED_ENABLED: "Enabled",
        MP_BLOCKED_ENABLED: "Enabled",
        PP_BLOCKED_ENABLED: "Enabled",
        NF_BLOCKED_RE: "Regular Expressions (RegExp)",
        GF_BLOCKED_RE: "Regular Expressions (RegExp)",
        VF_BLOCKED_RE: "Regular Expressions (RegExp)",
        MP_BLOCKED_RE: "Regular Expressions (RegExp)",
        PP_BLOCKED_RE: "Regular Expressions (RegExp)",
        DLG_VERBOSITY: "Options for Hidden Posts",
        DLG_PREFERENCES: "Preferences",
        DLG_PREFERENCES_DESC: "Labels, placement, colors, and language.",
        DLG_REPORT_BUG: "Report a Bug",
        DLG_REPORT_BUG_DESC: "Generate a diagnostic report for issues.",
        DLG_REPORT_BUG_NOTICE: "Help us fix it:\n1. Scroll so the problematic post is visible.\n2. Click 'Generate report' then 'Copy report'.\n3. Click 'Open issues' and paste the report into a new issue.\n4. Add a short description of the problem.\n(We redact names/text, but please review before sharing!)",
        DLG_REPORT_BUG_GENERATE: "Generate report",
        DLG_REPORT_BUG_COPY: "Copy report",
        DLG_REPORT_BUG_OPEN_ISSUES: "Open issues",
        DLG_REPORT_BUG_STATUS_READY: "Report ready.",
        DLG_REPORT_BUG_STATUS_COPIED: "Report copied to clipboard.",
        DLG_REPORT_BUG_STATUS_FAILED: "Copy failed. Please copy manually.",
        DLG_VERBOSITY_CAPTION: "Show a label if a post is hidden",
        VERBOSITY_MESSAGE: [
          "no label",
          "Post hidden. Rule: ",
          " posts hidden",
          "7 posts hidden ~ (Groups Feed only)"
        ],
        VERBOSITY_MESSAGE_COLOUR: "Text colour",
        VERBOSITY_MESSAGE_BG_COLOUR: "Background colour",
        VERBOSITY_DEBUG: 'Highlight "hidden" posts',
        CMF_CUSTOMISATIONS: "Customisations",
        CMF_BTN_LOCATION: "Location of CMF button:",
        CMF_BTN_OPTION: [
          "bottom left",
          "top right",
          'disabled (use "Settings" in User Script Commands menu")'
        ],
        CMF_DIALOG_LANGUAGE_LABEL: "Clean My Feeds Language:",
        CMF_DIALOG_LANGUAGE: "English",
        CMF_DIALOG_LANGUAGE_DEFAULT: "Use site language",
        GM_MENU_SETTINGS: "Settings",
        CMF_DIALOG_LOCATION: "Location of this menu:",
        CMF_DIALOG_OPTION: ["left side", "right side"],
        CMF_BORDER_COLOUR: "Border colour",
        DLG_TIPS: "About",
        DLG_TIPS_DESC: "Project links and maintainer info.",
        DLG_TIPS_CONTENT: "",
        DLG_TIPS_STAR: "If it helps, a star on {github} would mean a lot.",
        DLG_TIPS_THREADS: "If you use Threads on desktop too, I maintain a filter for that as well: {threads}.",
        DLG_TIPS_FACEBOOK: "Come say hi on {facebook} page - I share my art and poetry there.",
        DLG_TIPS_SITE: "If you want to see what I'm up to around the web, {site} is the best place to start.",
        DLG_TIPS_CREDITS: "Special thanks to {zbluebugz} for the original project, and to {trinhquocviet} for helping maintain filters in 2025.",
        DLG_TIPS_MAINTAINER: "I hope this script helps you reclaim your feed. I promise to be your ally in the fight against stuff you don't want to see online.",
        DLG_TIPS_LINK_REPO: "GitHub",
        DLG_TIPS_LINK_FACEBOOK: "my Facebook",
        DLG_TIPS_LINK_SITE: "my website",
        DLG_TIPS_LINK_THREADS: "Bobbin Threads Filter",
        DLG_TIPS_THANKS: "",
        DLG_BUTTONS: ["Save", "Close", "Export", "Import", "Reset"],
        DLG_BUTTON_TOOLTIPS: [
          "Save changes to this browser. Clearing site data/private mode removes them.",
          "Export a backup file to keep settings safe and move between devices.",
          "Import a settings file to restore or move your setup.",
          "Reset all settings to defaults."
        ],
        DLG_FB_COLOUR_HINT: "Leave blank to use FB's colour scheme"
      };
    }
  });

  // src/i18n/locales/ar.ts
  var catalog2;
  var init_ar = __esm({
    "src/i18n/locales/ar.ts"() {
      "use strict";
      catalog2 = {
        DLG_REGEX_ERROR: "{field}، السطر {line}: تعبير نمطي غير صالح لـ {feed}. صحّحه أو عطّل المطابقة بالتعابير النمطية لهذه الخلاصة.",
        DLG_REGEX_IMPORT_ERROR: "تم رفض الاستيراد. احتُفظ بإعداداتك الحالية.",
        DLG_REGEX_SAVED_ERROR: "تم تجاهل تعبير نمطي محفوظ غير صالح. تظل عوامل التصفية الأخرى نشطة.",
        LANGUAGE_DIRECTION: "rtl",
        SPONSORED: "مُموَّل",
        NF_TABLIST_STORIES_REELS_ROOMS: '"القصص | ريلز | الغرف" مربع قائمة علامات تبويب',
        NF_STORIES: "القصص",
        NF_TOP_CARDS_PAGES: "بطاقات في الأعلى (للصفحات)",
        NF_META_AI: "جرّب Meta AI",
        NF_META_AI_PROMPTS: "اقتراحات مطالبات Meta AI",
        NF_AI_INFO_POSTS: 'منشورات تحمل تسمية "AI info"',
        NF_HIDE_VERIFIED_BADGE: "إخفاء الشارات الموثقة",
        NF_FILTER_VERIFIED_BADGE: "تصفية الحسابات الموثقة",
        NF_AI_SIDE_PANELS: "الذكاء الاصطناعي في اللوحات الجانبية",
        NF_SURVEY: "استبيان",
        NF_FRIEND_REQUESTS: "طلبات الصداقة (الشريط الجانبي الأيمن)",
        DLG_FRIEND_REQUESTS_DESC: "إخفاء لوحة طلبات الصداقة في الشريط الجانبي الأيمن لآخر الأخبار.",
        NF_PEOPLE_YOU_MAY_KNOW: "أشخاص قد تعرفهم",
        NF_PAID_PARTNERSHIP: "شراكة مدفوعة",
        NF_SPONSORED_PAID: "برعاية · مدفوعة بواسطة ______",
        NF_SUGGESTIONS: "الاقتراحات / التوصيات",
        NF_FOLLOW: "تابع",
        NF_PARTICIPATE: "المشاركة",
        NF_REELS_SHORT_VIDEOS: "ريلز ومقاطع الفيديو القصيرة",
        NF_SHORT_REEL_VIDEO: "بكرة / فيديو قصير",
        NF_EVENTS_YOU_MAY_LIKE: "أحداث قد تعجبك",
        NF_ANIMATED_GIFS_POSTS: "صور GIF المتحركة",
        NF_ANIMATED_GIFS_PAUSE: "وقفة ملفات GIF المتحركة",
        NF_SHARES: "# مشاركات",
        NF_LIKES_MAXIMUM: "الحد الأقصى لعدد الإعجابات",
        GF_PAID_PARTNERSHIP: "شراكة مدفوعة",
        GF_SUGGESTIONS: "الاقتراحات / التوصيات",
        GF_SHORT_REEL_VIDEO: "بكرة / فيديو قصير",
        GF_ANIMATED_GIFS_POSTS: "صور GIF المتحركة",
        GF_ANIMATED_GIFS_PAUSE: "وقفة ملفات GIF المتحركة",
        GF_SHARES: "# مشاركات",
        VF_LIVE: "مباشر",
        VF_INSTAGRAM: "Instagram",
        VF_DUPLICATE_VIDEOS: "فيديو مكرر",
        VF_ANIMATED_GIFS_PAUSE: "وقفة ملفات GIF المتحركة",
        PP_ANIMATED_GIFS_POSTS: "صور GIF المتحركة",
        PP_ANIMATED_GIFS_PAUSE: "وقفة ملفات GIF المتحركة",
        NF_BLOCKED_FEED: ["موجز الأخبار", "تغذية المجموعات", "تغذية الفيديو"],
        GF_BLOCKED_FEED: ["موجز الأخبار", "تغذية المجموعات", "تغذية الفيديو"],
        VF_BLOCKED_FEED: ["موجز الأخبار", "تغذية المجموعات", "تغذية الفيديو"],
        MP_BLOCKED_FEED: ["السوق تغذية"],
        PP_BLOCKED_FEED: "",
        OTHER_INFO_BOX_CORONAVIRUS: "فيروس كورونا (صندوق المعلومات)",
        OTHER_INFO_BOX_CLIMATE_SCIENCE: "علوم المناخ (صندوق المعلومات)",
        OTHER_INFO_BOX_SUBSCRIBE: "(صندوق المعلومات) الاشتراك",
        REELS_TITLE: "ريلز",
        DLG_REELS_DESC: "عناصر التحكم في التشغيل والتكرار.",
        REELS_CONTROLS: "عرض أدوات التحكم في الفيديو",
        REELS_DISABLE_LOOPING: "تعطيل التكرار",
        DLG_TITLE: "تنظيف خلاصاتي",
        DLG_NF: "الأخبار تغذية",
        DLG_NF_DESC: "تنظيف الاقتراحات وتحديد مدى صرامة الخلاصة.",
        DLG_GF: "مجموعات تغذية",
        DLG_GF_DESC: "تنظيف خلاصات المجموعات بإزالة الزوائد والضجيج.",
        DLG_VF: "الفيديو تغذية",
        DLG_VF_DESC: "اجعل خلاصة الفيديو أكثر تركيزًا بتقليل التكرار والازدحام.",
        DLG_MP: "السوق تغذية",
        DLG_MP_DESC: "تصفية القوائم حسب السعر والكلمات التي تهمك.",
        DLG_PP: "الملف الشخصي / الصفحة",
        DLG_PP_DESC: "اضبط ما يظهر في الملفات الشخصية والصفحات.",
        DLG_OTHER: "ملاحظات إضافية",
        DLG_OTHER_DESC: "إخفاء الصناديق الإضافية التي لا تريدها.",
        DLG_BLOCK_TEXT_FILTER_TITLE: "مرشح النص",
        DLG_BLOCK_NEW_LINE: "(افصل الكلمات أو العبارات بفاصل سطر، يتم دعم التعبيرات العادية)",
        NF_BLOCKED_ENABLED: "تمكين",
        GF_BLOCKED_ENABLED: "تمكين",
        VF_BLOCKED_ENABLED: "تمكين",
        MP_BLOCKED_ENABLED: "تمكين",
        PP_BLOCKED_ENABLED: "تمكين",
        NF_BLOCKED_RE: "التعبيرات العادية (RegExp)",
        GF_BLOCKED_RE: "التعبيرات العادية (RegExp)",
        VF_BLOCKED_RE: "التعبيرات العادية (RegExp)",
        MP_BLOCKED_RE: "التعبيرات العادية (RegExp)",
        PP_BLOCKED_RE: "التعبيرات العادية (RegExp)",
        DLG_VERBOSITY: "خيارات المشاركات المخفية",
        DLG_PREFERENCES: "التفضيلات",
        DLG_PREFERENCES_DESC: "التسميات، الموضع، الألوان، واللغة.",
        DLG_REPORT_BUG: "الإبلاغ عن خطأ",
        DLG_REPORT_BUG_DESC: "أنشئ تقريرًا تشخيصيًا للمشكلات.",
        DLG_REPORT_BUG_NOTICE: "ساعدنا في الإصلاح:\n1. مرر الشاشة حتى يظهر المنشور الذي به مشكلة.\n2. انقر على 'إنشاء التقرير' ثم 'نسخ التقرير'.\n3. انقر على 'فتح البلاغات' والصق التقرير في مشكلة جديدة.\n4. أضف وصفًا موجزًا للمشكلة.\n(نقوم بحجب الأسماء/النصوص، لكن يرجى المراجعة قبل المشاركة!)",
        DLG_REPORT_BUG_GENERATE: "إنشاء التقرير",
        DLG_REPORT_BUG_COPY: "نسخ التقرير",
        DLG_REPORT_BUG_OPEN_ISSUES: "فتح البلاغات",
        DLG_REPORT_BUG_STATUS_READY: "التقرير جاهز.",
        DLG_REPORT_BUG_STATUS_COPIED: "تم نسخ التقرير.",
        DLG_REPORT_BUG_STATUS_FAILED: "فشل النسخ. انسخ يدويًا.",
        DLG_VERBOSITY_CAPTION: "إظهار إشعار بعرض المقالات المخفية",
        VERBOSITY_MESSAGE: [
          "لا تسمية",
          "مشاركة واحدة مخفية. حكم: ",
          " المشاركات المخفية",
          "7 مشاركات مخفية ~ (فقط في تغذية المجموعات)"
        ],
        VERBOSITY_MESSAGE_COLOUR: "لون النص",
        VERBOSITY_MESSAGE_BG_COLOUR: "لون الخلفية",
        VERBOSITY_DEBUG: 'تسليط الضوء على المشاركات "المخفية"',
        CMF_CUSTOMISATIONS: "التخصيصات",
        CMF_BTN_LOCATION: "موقع زر CMF:",
        CMF_BTN_OPTION: [
          "أسفل اليسار",
          "أعلى اليمين",
          'معطل (استخدم "الإعدادات" في قائمة أوامر البرنامج النصي للمستخدم)'
        ],
        CMF_DIALOG_LANGUAGE_LABEL: "لغة Clean My Feeds:",
        CMF_DIALOG_LANGUAGE: "العربية",
        CMF_DIALOG_LANGUAGE_DEFAULT: "استخدم لغة الموقع",
        GM_MENU_SETTINGS: "الإعدادات",
        CMF_DIALOG_LOCATION: "موقع هذه القائمة:",
        CMF_DIALOG_OPTION: ["الجهه اليسرى", "الجانب الصحيح"],
        CMF_BORDER_COLOUR: "لون الحدود",
        DLG_TIPS: "حول",
        DLG_TIPS_DESC: "روابط المشروع ومعلومات المشرف.",
        DLG_TIPS_CONTENT: "",
        DLG_TIPS_STAR: "إذا كان هذا مفيدًا، فإن نجمة على {github} تعني الكثير.",
        DLG_TIPS_THREADS: "إذا كنت تستخدم Threads على سطح المكتب أيضًا، فأنا أُدير أداة تصفية له أيضًا: {threads}.",
        DLG_TIPS_FACEBOOK: "قل مرحبًا على {facebook} - أشارك هناك أعمالي الفنية وشعري.",
        DLG_TIPS_SITE: "إذا أردت معرفة ما أفعله على الويب، فـ{site} هو أفضل مكان للبدء.",
        DLG_TIPS_CREDITS: "شكر خاص لـ {zbluebugz} على المشروع الأصلي، ولـ {trinhquocviet} على المساعدة في صيانة الفلاتر في عام 2025.",
        DLG_TIPS_MAINTAINER_PREFIX: "من المُشرف:",
        DLG_TIPS_MAINTAINER: "آمل أن يساعدك هذا السكربت على استعادة تغذيتك. أعدك أن أكون حليفك في مواجهة الأشياء التي لا تريد رؤيتها على الإنترنت.",
        DLG_TIPS_LINK_REPO: "GitHub",
        DLG_TIPS_LINK_FACEBOOK: "صفحتي على فيسبوك",
        DLG_TIPS_LINK_SITE: "موقعي",
        DLG_TIPS_LINK_THREADS: "Bobbin Threads Filter",
        DLG_TIPS_THANKS: "",
        DLG_BUTTONS: ["حفظ", "قريب", "يصدّر", "يستورد", "إعادة تعيين"],
        DLG_BUTTON_TOOLTIPS: [
          "احفظ التغييرات في هذا المتصفح. مسح بيانات الموقع/التصفح الخاص يزيلها.",
          "صدّر ملفًا احتياطيًا لحفظ الإعدادات ونقلها بين الأجهزة.",
          "استورد ملف إعدادات لاستعادة أو نقل إعداداتك.",
          "أعد ضبط جميع الإعدادات إلى الافتراضي."
        ],
        DLG_FB_COLOUR_HINT: "اتركه فارغًا لاستخدام نظام ألوان FB"
      };
    }
  });

  // src/i18n/locales/bg.ts
  var catalog3;
  var init_bg = __esm({
    "src/i18n/locales/bg.ts"() {
      "use strict";
      catalog3 = {
        DLG_REGEX_ERROR: "{field}, ред {line}: невалиден регулярен израз за {feed}. Поправете го или изключете съпоставянето с регулярни изрази за тази емисия.",
        DLG_REGEX_IMPORT_ERROR: "Импортирането е отказано. Текущите ви настройки са запазени.",
        DLG_REGEX_SAVED_ERROR: "Невалиден запазен регулярен израз беше пренебрегнат. Останалите филтри остават активни.",
        LANGUAGE_DIRECTION: "ltr",
        SPONSORED: "Спонсорирано",
        NF_TABLIST_STORIES_REELS_ROOMS: "Списъчно поле на раздела „Истории | Макари | Стаи“",
        NF_STORIES: "Истории",
        NF_TOP_CARDS_PAGES: "Горни карти (за страници)",
        NF_META_AI: "Опитай Meta AI",
        NF_META_AI_PROMPTS: "Подсказки на Meta AI",
        NF_AI_INFO_POSTS: "Публикации с етикет „AI info“",
        NF_HIDE_VERIFIED_BADGE: "Скриване на потвърдени значки",
        NF_FILTER_VERIFIED_BADGE: "Филтриране на потвърдени акаунти",
        NF_AI_SIDE_PANELS: "AI в страничните панели",
        NF_SURVEY: "Анкета",
        NF_FRIEND_REQUESTS: "Покани за приятелство (дясна лента)",
        DLG_FRIEND_REQUESTS_DESC: "Скриване на панела с покани за приятелство в дясната лента на новинарския поток.",
        NF_PEOPLE_YOU_MAY_KNOW: "Хора, които може би познавате",
        NF_PAID_PARTNERSHIP: "Платено партньорство",
        NF_SPONSORED_PAID: "Спонсорирано · Платено от ______",
        NF_SUGGESTIONS: "Предложения / Препоръки",
        NF_FOLLOW: "Следвай",
        NF_PARTICIPATE: "Участвай",
        NF_REELS_SHORT_VIDEOS: "Ленти и кратки видеоклипове",
        NF_SHORT_REEL_VIDEO: "Рил/късо видео",
        NF_EVENTS_YOU_MAY_LIKE: "Събития, които може да ви харесат",
        NF_ANIMATED_GIFS_POSTS: "Анимирани GIF файлове",
        NF_ANIMATED_GIFS_PAUSE: "Пауза на анимирани GIF файлове",
        NF_SHARES: "# споделяния",
        NF_LIKES_MAXIMUM: "Максимален брой Харесвания",
        GF_PAID_PARTNERSHIP: "Платено партньорство",
        GF_SUGGESTIONS: "Предложения / Препоръки",
        GF_SHORT_REEL_VIDEO: "Рил/късо видео",
        GF_ANIMATED_GIFS_POSTS: "Анимирани GIF файлове",
        GF_ANIMATED_GIFS_PAUSE: "Пауза на анимирани GIF файлове",
        GF_SHARES: "# споделяния",
        VF_LIVE: "НА ЖИВО",
        VF_INSTAGRAM: "Instagram",
        VF_DUPLICATE_VIDEOS: "Дублирано видео",
        VF_ANIMATED_GIFS_PAUSE: "Пауза на анимирани GIF файлове",
        PP_ANIMATED_GIFS_POSTS: "Анимирани GIF файлове",
        PP_ANIMATED_GIFS_PAUSE: "Пауза на анимирани GIF файлове",
        NF_BLOCKED_FEED: ["Новинарски поток", "Поток с групи", "Поток с видеа"],
        GF_BLOCKED_FEED: ["Новинарски поток", "Поток с групи", "Поток с видеа"],
        VF_BLOCKED_FEED: ["Новинарски поток", "Поток с групи", "Поток с видеа"],
        MP_BLOCKED_FEED: ["Поток с Marketplace"],
        PP_BLOCKED_FEED: "",
        OTHER_INFO_BOX_CORONAVIRUS: "Коронавирус (информационна кутия)",
        OTHER_INFO_BOX_CLIMATE_SCIENCE: "Наука за климата (информационна кутия)",
        OTHER_INFO_BOX_SUBSCRIBE: "Абонирай се (информационна кутия)",
        REELS_TITLE: "Ленти",
        DLG_REELS_DESC: "Контроли за възпроизвеждане и цикличност.",
        REELS_CONTROLS: "Покажи контроли на видеото",
        REELS_DISABLE_LOOPING: "Изключване на повторението",
        DLG_TITLE: "Почисти моите емисии",
        DLG_NF: "Новинарски поток",
        DLG_NF_DESC: "Почистете предложенията и задайте колко стриктен да е потокът.",
        DLG_GF: "Поток с групи",
        DLG_GF_DESC: "Подредете потоците в групите, като махнете излишното и шума.",
        DLG_VF: "Поток с видеа",
        DLG_VF_DESC: "Фокусирайте видеопотока, като намалите повторенията и шума.",
        DLG_MP: "Поток с Marketplace",
        DLG_MP_DESC: "Филтрирайте обяви по цена и ключови думи.",
        DLG_PP: "Профил / Страница",
        DLG_PP_DESC: "Настройте какво се показва в профили и страници.",
        DLG_OTHER: "Допълнителни бележки",
        DLG_OTHER_DESC: "Скрийте допълнителните полета, които не искате.",
        DLG_BLOCK_TEXT_FILTER_TITLE: "Текстов филтър",
        DLG_BLOCK_NEW_LINE: "(Разделете думите или фразите с нов ред, регулярните изрази са поддържани)",
        NF_BLOCKED_ENABLED: "Активирано",
        GF_BLOCKED_ENABLED: "Активирано",
        VF_BLOCKED_ENABLED: "Активирано",
        MP_BLOCKED_ENABLED: "Активирано",
        PP_BLOCKED_ENABLED: "Активирано",
        NF_BLOCKED_RE: "Регулярни изрази (RegExp)",
        GF_BLOCKED_RE: "Регулярни изрази (RegExp)",
        VF_BLOCKED_RE: "Регулярни изрази (RegExp)",
        MP_BLOCKED_RE: "Регулярни изрази (RegExp)",
        PP_BLOCKED_RE: "Регулярни изрази (RegExp)",
        DLG_VERBOSITY: "Опции за скрити публикации",
        DLG_PREFERENCES: "Предпочитания",
        DLG_PREFERENCES_DESC: "Етикети, позиция, цветове и език.",
        DLG_REPORT_BUG: "Съобщи за бъг",
        DLG_REPORT_BUG_DESC: "Създай диагностичен отчет за проблеми.",
        DLG_REPORT_BUG_NOTICE: "Помогнете ни да го поправим:\n1. Превъртете, така че проблемният пост да е видим.\n2. Кликнете 'Създай отчет', след това 'Копирай отчета'.\n3. Кликнете 'Отвори проблемите' и поставете отчета в нов проблем.\n4. Добавете кратко описание на проблема.\n(Ние скриваме имената/текста, но моля прегледайте преди споделяне!)",
        DLG_REPORT_BUG_GENERATE: "Създай отчет",
        DLG_REPORT_BUG_COPY: "Копирай отчета",
        DLG_REPORT_BUG_OPEN_ISSUES: "Отвори проблемите",
        DLG_REPORT_BUG_STATUS_READY: "Отчетът е готов.",
        DLG_REPORT_BUG_STATUS_COPIED: "Отчетът е копиран.",
        DLG_REPORT_BUG_STATUS_FAILED: "Копирането не успя. Копирай ръчно.",
        DLG_VERBOSITY_CAPTION: "Показване на етикет, ако публикацията е скрита",
        VERBOSITY_MESSAGE: [
          "няма етикет",
          "Скрита публикация. Правило: ",
          " скрити публикации",
          "7 скрити публикации ~ (само за Груповия поток)"
        ],
        VERBOSITY_MESSAGE_COLOUR: "Цвят на текста",
        VERBOSITY_MESSAGE_BG_COLOUR: "Цвят на фона",
        VERBOSITY_DEBUG: "Открояване на скритите публикации",
        CMF_CUSTOMISATIONS: "Настройки",
        CMF_BTN_LOCATION: "Местоположение на бутона CMF:",
        CMF_BTN_OPTION: [
          "долу вляво",
          "горе вдясно",
          'деактивирано (използвайте "Настройки" в менюто с команди за потребителски сценарии)'
        ],
        CMF_DIALOG_LANGUAGE_LABEL: "Език на Clean My Feeds:",
        CMF_DIALOG_LANGUAGE: "Български",
        CMF_DIALOG_LANGUAGE_DEFAULT: "Използване на езика на сайта",
        GM_MENU_SETTINGS: "Настройки",
        CMF_DIALOG_LOCATION: "Местоположение на това меню:",
        CMF_DIALOG_OPTION: ["лява страна", "дясна страна"],
        CMF_BORDER_COLOUR: "Цвят на рамката",
        DLG_TIPS: "За проекта",
        DLG_TIPS_DESC: "Линкове към проекта и информация за поддръжника.",
        DLG_TIPS_CONTENT: "",
        DLG_TIPS_STAR: "Ако това помага, една звезда в {github} значи много.",
        DLG_TIPS_THREADS: "Ако ползваш Threads и на настолен компютър, поддържам филтър и за него: {threads}.",
        DLG_TIPS_FACEBOOK: "Кажи здрасти на {facebook} - там споделям изкуство и поезия.",
        DLG_TIPS_SITE: "Ако искаш да видиш какво правя из мрежата, {site} е най-доброто място да започнеш.",
        DLG_TIPS_CREDITS: "Специални благодарности на {zbluebugz} за оригиналния проект и на {trinhquocviet} за помощта с поддръжката на филтрите през 2025 г.",
        DLG_TIPS_MAINTAINER_PREFIX: "От поддръжника:",
        DLG_TIPS_MAINTAINER: "Надявам се този скрипт да ти помогне да си върнеш емисията. Обещавам да бъда твой съюзник в битката срещу нещата, които не искаш да виждаш онлайн.",
        DLG_TIPS_LINK_REPO: "GitHub",
        DLG_TIPS_LINK_FACEBOOK: "моя Facebook страница",
        DLG_TIPS_LINK_SITE: "моят сайт",
        DLG_TIPS_LINK_THREADS: "Bobbin Threads Filter",
        DLG_TIPS_THANKS: "",
        DLG_BUTTONS: ["Запази", "Затвори", "Експорт", "Импорт", "Нулиране"],
        DLG_BUTTON_TOOLTIPS: [
          "Запазва промените в този браузър. Изчистване на данни/инкогнито ги премахва.",
          "Експортира резервен файл за запазване и прехвърляне между устройства.",
          "Импортира файл с настройки за възстановяване или прехвърляне.",
          "Нулира всички настройки до подразбиране."
        ],
        DLG_FB_COLOUR_HINT: "Оставете празно, за да използвате цветовата схема на FB"
      };
    }
  });

  // src/i18n/locales/cs.ts
  var catalog4;
  var init_cs = __esm({
    "src/i18n/locales/cs.ts"() {
      "use strict";
      catalog4 = {
        DLG_REGEX_ERROR: "{field}, řádek {line}: neplatný regulární výraz pro {feed}. Opravte jej nebo pro tento kanál vypněte porovnávání pomocí regulárních výrazů.",
        DLG_REGEX_IMPORT_ERROR: "Import byl odmítnut. Vaše současná nastavení zůstala zachována.",
        DLG_REGEX_SAVED_ERROR: "Neplatný uložený regulární výraz byl vynechán. Ostatní filtry zůstávají aktivní.",
        LANGUAGE_DIRECTION: "ltr",
        SPONSORED: "Sponzorováno",
        NF_TABLIST_STORIES_REELS_ROOMS: 'Seznam karet "Stories | Reels | Místnosti"',
        NF_STORIES: "Stories",
        NF_TOP_CARDS_PAGES: "Horní karty (pro stránky)",
        NF_META_AI: "Vyzkoušejte Meta AI",
        NF_META_AI_PROMPTS: "Návrhy promptů Meta AI",
        NF_AI_INFO_POSTS: "Příspěvky označené „AI info“",
        NF_HIDE_VERIFIED_BADGE: "Skrýt ověřené odznaky",
        NF_FILTER_VERIFIED_BADGE: "Filtrovat ověřené účty",
        NF_AI_SIDE_PANELS: "AI v postranních panelech",
        NF_SURVEY: "Průzkum",
        NF_FRIEND_REQUESTS: "Žádosti o přátelství (pravý panel)",
        DLG_FRIEND_REQUESTS_DESC: "Skrýt panel žádostí o přátelství vpravo v kanálu příspěvků.",
        NF_PEOPLE_YOU_MAY_KNOW: "Koho možná znáte",
        NF_PAID_PARTNERSHIP: "Placené partnerství",
        NF_SPONSORED_PAID: "Sponzorováno · Platí za to ______",
        NF_SUGGESTIONS: "Návrhy / Doporučení",
        NF_FOLLOW: "Sledovat",
        NF_PARTICIPATE: "Participovat",
        NF_REELS_SHORT_VIDEOS: "Sekvence a krátká videa",
        NF_SHORT_REEL_VIDEO: "Naviják/krátké video",
        NF_EVENTS_YOU_MAY_LIKE: "Události, které se vám mohou líbit",
        NF_ANIMATED_GIFS_POSTS: "Animované GIFy",
        NF_ANIMATED_GIFS_PAUSE: "Pozastavit animované GIFy",
        NF_SHARES: "# sdílení",
        NF_LIKES_MAXIMUM: "Maximální počet hodnocení Líbí se mi",
        GF_PAID_PARTNERSHIP: "Placené partnerství",
        GF_SUGGESTIONS: "Návrhy / Doporučení",
        GF_SHORT_REEL_VIDEO: "Naviják/krátké video",
        GF_ANIMATED_GIFS_POSTS: "Animované GIFy",
        GF_ANIMATED_GIFS_PAUSE: "Pozastavit animované GIFy",
        GF_SHARES: "# sdílení",
        VF_LIVE: "ŽIVĚ",
        VF_INSTAGRAM: "Instagram",
        VF_DUPLICATE_VIDEOS: "Duplikované video",
        VF_ANIMATED_GIFS_PAUSE: "Pozastavit animované GIFy",
        PP_ANIMATED_GIFS_POSTS: "Animované GIFy",
        PP_ANIMATED_GIFS_PAUSE: "Pozastavit animované GIFy",
        NF_BLOCKED_FEED: ["Informační kanál", "Skupinový kanál", "Video kanál"],
        GF_BLOCKED_FEED: ["Informační kanál", "Skupinový kanál", "Video kanál"],
        VF_BLOCKED_FEED: ["Informační kanál", "Skupinový kanál", "Video kanál"],
        MP_BLOCKED_FEED: ["Marketplace kanál"],
        PP_BLOCKED_FEED: "",
        OTHER_INFO_BOX_CORONAVIRUS: "Coronavirus (informační box)",
        OTHER_INFO_BOX_CLIMATE_SCIENCE: "Klimatická věda (informační box)",
        OTHER_INFO_BOX_SUBSCRIBE: "Odebírat (informační box)",
        REELS_TITLE: "Reels",
        DLG_REELS_DESC: "Ovládání přehrávání a opakování.",
        REELS_CONTROLS: "Zobrazit ovládání videa",
        REELS_DISABLE_LOOPING: "Vypnout smyčení",
        DLG_TITLE: "Vyčistěte mé kanály",
        DLG_NF: "Informační kanál",
        DLG_NF_DESC: "Vyčistěte návrhy a nastavte, jak přísný má být feed.",
        DLG_GF: "Skupinový kanál",
        DLG_GF_DESC: "Upravte skupinové feedy odstraněním balastu a šumu.",
        DLG_VF: "Video kanál",
        DLG_VF_DESC: "Udržte video feed přehledný omezením opakování a nepořádku.",
        DLG_MP: "Marketplace kanál",
        DLG_MP_DESC: "Filtrujte nabídky podle ceny a klíčových slov.",
        DLG_PP: "Profil / Stránka",
        DLG_PP_DESC: "Upravte, co se zobrazuje na profilech a stránkách.",
        DLG_OTHER: "Doplňkové poznámky",
        DLG_OTHER_DESC: "Skryjte extra boxy, které nechcete.",
        DLG_BLOCK_TEXT_FILTER_TITLE: "Textový filtr",
        DLG_BLOCK_NEW_LINE: "(Oddělte slova nebo fráze pomocí nového řádku, regulární výrazy jsou podporovány)",
        NF_BLOCKED_ENABLED: "Zapnuto",
        GF_BLOCKED_ENABLED: "Zapnuto",
        VF_BLOCKED_ENABLED: "Zapnuto",
        MP_BLOCKED_ENABLED: "Zapnuto",
        PP_BLOCKED_ENABLED: "Zapnuto",
        NF_BLOCKED_RE: "Reguläre Ausdrücke (RegExp)",
        GF_BLOCKED_RE: "Reguläre Ausdrücke (RegExp)",
        VF_BLOCKED_RE: "Reguläre Ausdrücke (RegExp)",
        MP_BLOCKED_RE: "Reguläre Ausdrücke (RegExp)",
        PP_BLOCKED_RE: "Reguläre Ausdrücke (RegExp)",
        DLG_VERBOSITY: "Možnosti skrytých příspěvků",
        DLG_PREFERENCES: "Předvolby",
        DLG_PREFERENCES_DESC: "Štítky, umístění, barvy a jazyk.",
        DLG_REPORT_BUG: "Nahlásit chybu",
        DLG_REPORT_BUG_DESC: "Vytvoř diagnostickou zprávu k problému.",
        DLG_REPORT_BUG_NOTICE: "Pomozte nám to opravit:\n1. Posuňte zobrazení tak, aby byl problémový příspěvek viditelný.\n2. Klikněte na 'Vytvořit zprávu' a poté na 'Kopírovat zprávu'.\n3. Klikněte na 'Otevřít hlášení' a vložte zprávu do nového hlášení.\n4. Přidejte stručný popis problému.\n(Jména/text redigujeme, ale před sdílením zkontrolujte!)",
        DLG_REPORT_BUG_GENERATE: "Vytvořit zprávu",
        DLG_REPORT_BUG_COPY: "Kopírovat zprávu",
        DLG_REPORT_BUG_OPEN_ISSUES: "Otevřít hlášení",
        DLG_REPORT_BUG_STATUS_READY: "Zpráva je připravena.",
        DLG_REPORT_BUG_STATUS_COPIED: "Zpráva zkopírována.",
        DLG_REPORT_BUG_STATUS_FAILED: "Kopírování se nezdařilo. Zkopíruj ručně.",
        DLG_VERBOSITY_CAPTION: "Zobrazit popisek, pokud je příspěvek skrytý",
        VERBOSITY_MESSAGE: [
          "žádný popisek",
          "Příspěvek byl skryt. Pravidlo: ",
          " příspěvků skrytých",
          "7 příspěvků skrytých ~ (pouze ve skupinovém zpravodaji)"
        ],
        VERBOSITY_MESSAGE_COLOUR: "Barva textu",
        VERBOSITY_MESSAGE_BG_COLOUR: "Barva pozadí",
        VERBOSITY_DEBUG: "Zvýrazněte „skryté“ příspěvky",
        CMF_CUSTOMISATIONS: "Přizpůsobení",
        CMF_BTN_LOCATION: "Umístění tlačítka CMF:",
        CMF_BTN_OPTION: [
          "vlevo dole",
          "vpravo nahoře",
          'zakázáno (použijte "Nastavení" v nabídce Příkazy uživatelského skriptu)'
        ],
        CMF_DIALOG_LANGUAGE_LABEL: "Jazyk Clean My Feeds:",
        CMF_DIALOG_LANGUAGE: "Čeština",
        CMF_DIALOG_LANGUAGE_DEFAULT: "Použít jazyk webu",
        GM_MENU_SETTINGS: "Nastavení",
        CMF_DIALOG_LOCATION: "Umístění tohoto menu:",
        CMF_DIALOG_OPTION: ["levá strana", "pravá strana"],
        CMF_BORDER_COLOUR: "Barva ohraničení",
        DLG_TIPS: "O projektu",
        DLG_TIPS_DESC: "Odkazy na projekt a informace o správci.",
        DLG_TIPS_CONTENT: "",
        DLG_TIPS_STAR: "Pokud to pomáhá, hvězda na {github} pro mě hodně znamená.",
        DLG_TIPS_THREADS: "Pokud používáš Threads i na počítači, spravuji pro něj také filtr: {threads}.",
        DLG_TIPS_FACEBOOK: "Pozdrav na {facebook} - sdílím tam své umění a poezii.",
        DLG_TIPS_SITE: "Chceš-li vidět, co dělám na webu, {site} je nejlepší start.",
        DLG_TIPS_CREDITS: "Speciální poděkování {zbluebugz} za původní projekt a {trinhquocviet} za pomoc s údržbou filtrů v roce 2025.",
        DLG_TIPS_MAINTAINER_PREFIX: "Od správce:",
        DLG_TIPS_MAINTAINER: "Doufám, že vám tento skript pomůže získat zpět váš feed. Slibuji, že budu vaším spojencem v boji proti věcem, které nechcete vidět online.",
        DLG_TIPS_LINK_REPO: "GitHub",
        DLG_TIPS_LINK_FACEBOOK: "můj Facebook",
        DLG_TIPS_LINK_SITE: "můj web",
        DLG_TIPS_LINK_THREADS: "Bobbin Threads Filter",
        DLG_TIPS_THANKS: "",
        DLG_BUTTONS: ["Uložit", "Zavřít", "Export", "Import", "Resetovat"],
        DLG_BUTTON_TOOLTIPS: [
          "Uloží změny v tomto prohlížeči. Smazání dat/inkognito je odstraní.",
          "Exportuje záložní soubor pro uchování a přenos mezi zařízeními.",
          "Importuje soubor s nastavením pro obnovení nebo přenos.",
          "Obnoví všechna nastavení na výchozí."
        ],
        DLG_FB_COLOUR_HINT: "Chcete-li použít barevné schéma FB, nechte prázdné"
      };
    }
  });

  // src/i18n/locales/de.ts
  var catalog5;
  var init_de = __esm({
    "src/i18n/locales/de.ts"() {
      "use strict";
      catalog5 = {
        DLG_REGEX_ERROR: "{field}, Zeile {line}: ungültiger regulärer Ausdruck für {feed}. Korrigiere ihn oder deaktiviere reguläre Ausdrücke für diesen Feed.",
        DLG_REGEX_IMPORT_ERROR: "Import abgelehnt. Deine bisherigen Einstellungen bleiben erhalten.",
        DLG_REGEX_SAVED_ERROR: "Ein ungültiger gespeicherter regulärer Ausdruck wurde übersprungen. Andere Filter bleiben aktiv.",
        LANGUAGE_DIRECTION: "ltr",
        SPONSORED: "Gesponsert",
        SPONSORED_EXTRA: "Anzeige",
        NF_TABLIST_STORIES_REELS_ROOMS: 'Listenfeld der Registerkarte "Stories | Reels | Rooms"',
        NF_STORIES: "Stories",
        NF_TOP_CARDS_PAGES: "Top-Karten (für Seiten)",
        NF_META_AI: "Meta AI ausprobieren",
        NF_META_AI_PROMPTS: "Meta AI Prompt-Vorschläge",
        NF_AI_INFO_POSTS: "Beiträge mit „AI info“-Kennzeichnung",
        NF_HIDE_VERIFIED_BADGE: "Verifizierte Abzeichen ausblenden",
        NF_FILTER_VERIFIED_BADGE: "Verifizierte Konten filtern",
        NF_AI_SIDE_PANELS: "KI in Seitenleisten",
        NF_SURVEY: "Umfrage",
        NF_FRIEND_REQUESTS: "Freundschaftsanfragen (rechte Seitenleiste)",
        DLG_FRIEND_REQUESTS_DESC: "Blendet den Bereich für Freundschaftsanfragen in der rechten Seitenleiste des Feeds aus.",
        NF_PEOPLE_YOU_MAY_KNOW: "Personen, die du kennen könntest",
        NF_PAID_PARTNERSHIP: "Bezahlte Werbepartnerschaft",
        NF_SPONSORED_PAID: "Gesponsert · Finanziert von ______",
        NF_SUGGESTIONS: "Vorschläge / Empfehlungen",
        NF_FOLLOW: "Folgen",
        NF_PARTICIPATE: "Teilnehmen",
        NF_REELS_SHORT_VIDEOS: "Reels und Kurzvideos",
        NF_SHORT_REEL_VIDEO: "Reel/kurzes Video",
        NF_EVENTS_YOU_MAY_LIKE: "Veranstaltungen, die Ihnen gefallen könnten",
        NF_ANIMATED_GIFS_POSTS: "Animierte GIFs",
        NF_ANIMATED_GIFS_PAUSE: "Animierte GIFs pausieren",
        NF_SHARES: "# Mal geteilt",
        NF_LIKES_MAXIMUM: "Maximale Anzahl an Likes",
        GF_PAID_PARTNERSHIP: "Bezahlte Werbepartnerschaft",
        GF_SUGGESTIONS: "Vorschläge / Empfehlungen",
        GF_SHORT_REEL_VIDEO: "Reel/kurzes Video",
        GF_ANIMATED_GIFS_POSTS: "Animierte GIFs",
        GF_ANIMATED_GIFS_PAUSE: "Animierte GIFs pausieren",
        GF_SHARES: "# Mal geteilt",
        VF_LIVE: "LIVE",
        VF_INSTAGRAM: "Instagram",
        VF_DUPLICATE_VIDEOS: "Dupliziertes Video",
        VF_ANIMATED_GIFS_PAUSE: "Animierte GIFs pausieren",
        PP_ANIMATED_GIFS_POSTS: "Animierte GIFs",
        PP_ANIMATED_GIFS_PAUSE: "Animierte GIFs pausieren",
        NF_BLOCKED_FEED: ["Newsfeed", "Gruppen-Feed", "Video-Feed"],
        GF_BLOCKED_FEED: ["Newsfeed", "Gruppen-Feed", "Video-Feed"],
        VF_BLOCKED_FEED: ["Newsfeed", "Gruppen-Feed", "Video-Feed"],
        MP_BLOCKED_FEED: ["Marktplatz-Feed"],
        PP_BLOCKED_FEED: "",
        OTHER_INFO_BOX_CORONAVIRUS: "Coronavirus (Infobox)",
        OTHER_INFO_BOX_CLIMATE_SCIENCE: "Klimawissenschaft (Infobox)",
        OTHER_INFO_BOX_SUBSCRIBE: "Abonnieren (Infobox)",
        REELS_TITLE: "Reels",
        DLG_REELS_DESC: "Wiedergabe- und Loop-Steuerung.",
        REELS_CONTROLS: "Video-Steuerung anzeigen",
        REELS_DISABLE_LOOPING: "Wiederholung deaktivieren",
        DLG_TITLE: "Bereinige meine Feeds",
        DLG_NF: "Newsfeed",
        DLG_NF_DESC: "Vorschläge aufräumen und festlegen, wie streng der Feed ist.",
        DLG_GF: "Gruppen-Feed",
        DLG_GF_DESC: "Gruppenfeeds aufräumen, Extras und Lärm reduzieren.",
        DLG_VF: "Video-Feed",
        DLG_VF_DESC: "Video-Feed fokussieren, Wiederholungen und Unordnung reduzieren.",
        DLG_MP: "Marktplatz-Feed",
        DLG_MP_DESC: "Angebote nach Preis und Schlüsselwörtern filtern.",
        DLG_PP: "Profil / Seite",
        DLG_PP_DESC: "Anpassen, was in Profilen und Seiten erscheint.",
        DLG_OTHER: "Zusätzliche Hinweise",
        DLG_OTHER_DESC: "Blenden Sie zusätzliche Kästen aus, die Sie nicht möchten.",
        DLG_BLOCK_TEXT_FILTER_TITLE: "Textfilter",
        DLG_BLOCK_NEW_LINE: "(Trennen Sie Wörter oder Phrasen mit einem Zeilenumbruch, reguläre Ausdrücke werden unterstützt)",
        NF_BLOCKED_ENABLED: "Ermöglichte",
        GF_BLOCKED_ENABLED: "Ermöglichte",
        VF_BLOCKED_ENABLED: "Ermöglichte",
        MP_BLOCKED_ENABLED: "Ermöglichte",
        PP_BLOCKED_ENABLED: "Ermöglichte",
        NF_BLOCKED_RE: "Reguläre Ausdrücke (RegExp)",
        GF_BLOCKED_RE: "Reguläre Ausdrücke (RegExp)",
        VF_BLOCKED_RE: "Reguläre Ausdrücke (RegExp)",
        MP_BLOCKED_RE: "Reguläre Ausdrücke (RegExp)",
        PP_BLOCKED_RE: "Reguläre Ausdrücke (RegExp)",
        DLG_VERBOSITY: "Optionen für ausgeblendete Beiträge",
        DLG_PREFERENCES: "Einstellungen",
        DLG_PREFERENCES_DESC: "Labels, Position, Farben und Sprache.",
        DLG_REPORT_BUG: "Fehler melden",
        DLG_REPORT_BUG_DESC: "Erstelle einen Diagnosebericht für Probleme.",
        DLG_REPORT_BUG_NOTICE: "Hilf uns, es zu beheben:\n1. Scrolle so, dass der problematische Beitrag sichtbar ist.\n2. Klicke auf 'Bericht erstellen' und dann auf 'Bericht kopieren'.\n3. Klicke auf 'Issues öffnen' und füge den Bericht in ein neues Issue ein.\n4. Füge eine kurze Beschreibung des Problems hinzu.\n(Wir schwärzen Namen/Texte, aber bitte vor dem Teilen überprüfen!)",
        DLG_REPORT_BUG_GENERATE: "Bericht erstellen",
        DLG_REPORT_BUG_COPY: "Bericht kopieren",
        DLG_REPORT_BUG_OPEN_ISSUES: "Issues öffnen",
        DLG_REPORT_BUG_STATUS_READY: "Bericht bereit.",
        DLG_REPORT_BUG_STATUS_COPIED: "Bericht in die Zwischenablage kopiert.",
        DLG_REPORT_BUG_STATUS_FAILED: "Kopieren fehlgeschlagen. Bitte manuell kopieren.",
        DLG_VERBOSITY_CAPTION: "Ein Label anzeigen, wenn ein Beitrag ausgeblendet ist",
        VERBOSITY_MESSAGE: [
          "kein Label",
          "Beitrag ausgeblendet. Regel: ",
          " Beiträge versteckt",
          "7 Beiträge versteckt ~ (nur Gruppen-Feed)"
        ],
        VERBOSITY_MESSAGE_COLOUR: "Textfarbe",
        VERBOSITY_MESSAGE_BG_COLOUR: "Hintergrundfarbe",
        VERBOSITY_DEBUG: 'Markieren Sie "versteckte" Beiträge',
        CMF_CUSTOMISATIONS: "Anpassungen",
        CMF_BTN_LOCATION: "Position der CMF-Schaltfläche:",
        CMF_BTN_OPTION: [
          "unten links",
          "oben rechts",
          'deaktiviert (verwenden Sie "Einstellungen" im Menü "Benutzerskriptbefehle")'
        ],
        CMF_DIALOG_LANGUAGE_LABEL: "Sprache von Clean My Feeds:",
        CMF_DIALOG_LANGUAGE: "Deutsch",
        CMF_DIALOG_LANGUAGE_DEFAULT: "Website-Sprache verwenden",
        GM_MENU_SETTINGS: "Einstellungen",
        CMF_DIALOG_LOCATION: "Position dieses Menüs:",
        CMF_DIALOG_OPTION: ["linke Seite", "rechte Seite"],
        CMF_BORDER_COLOUR: "Farbe der Umrandung",
        DLG_TIPS: "Info",
        DLG_TIPS_DESC: "Projektlinks und Infos zum Maintainer.",
        DLG_TIPS_CONTENT: "",
        DLG_TIPS_STAR: "Wenn das hilft, bedeutet mir ein Stern auf {github} viel.",
        DLG_TIPS_THREADS: "Wenn du Threads auch am Desktop nutzt, pflege ich dafür ebenfalls einen Filter: {threads}.",
        DLG_TIPS_FACEBOOK: "Sag gern Hallo auf {facebook} - dort teile ich Kunst und Poesie.",
        DLG_TIPS_SITE: "Wenn du sehen willst, was ich im Netz mache, ist meine {site} der beste Start.",
        DLG_TIPS_CREDITS: "Besonderer Dank an {zbluebugz} für das ursprüngliche Projekt und an {trinhquocviet} für die Hilfe bei der Filterpflege im Jahr 2025.",
        DLG_TIPS_MAINTAINER_PREFIX: "Vom Maintainer:",
        DLG_TIPS_MAINTAINER: "Ich hoffe, dieses Skript hilft dir, deinen Feed zurückzuholen. Ich verspreche, dein Verbündeter im Kampf gegen Dinge zu sein, die du online nicht sehen willst.",
        DLG_TIPS_LINK_REPO: "GitHub",
        DLG_TIPS_LINK_FACEBOOK: "meine Facebook-Seite",
        DLG_TIPS_LINK_SITE: "meine Website",
        DLG_TIPS_LINK_THREADS: "Bobbin Threads Filter",
        DLG_TIPS_THANKS: "",
        DLG_BUTTONS: ["Speichern", "Schließen", "Exportieren", "Importieren", "Zurücksetzen"],
        DLG_BUTTON_TOOLTIPS: [
          "Speichert Änderungen in diesem Browser. Löschen von Daten/Inkognito entfernt sie.",
          "Exportiert eine Sicherungsdatei zum Behalten und Übertragen.",
          "Importiert eine Einstellungsdatei zum Wiederherstellen oder Übertragen.",
          "Setzt alle Einstellungen auf Standard zurück."
        ],
        DLG_FB_COLOUR_HINT: "Leer lassen, um das Farbschema von FB zu verwenden"
      };
    }
  });

  // src/i18n/locales/el.ts
  var catalog6;
  var init_el = __esm({
    "src/i18n/locales/el.ts"() {
      "use strict";
      catalog6 = {
        DLG_REGEX_ERROR: "{field}, γραμμή {line}: μη έγκυρη κανονική έκφραση για {feed}. Διορθώστε την ή απενεργοποιήστε την αντιστοίχιση κανονικών εκφράσεων για αυτή τη ροή.",
        DLG_REGEX_IMPORT_ERROR: "Η εισαγωγή απορρίφθηκε. Οι τρέχουσες ρυθμίσεις σας διατηρήθηκαν.",
        DLG_REGEX_SAVED_ERROR: "Μια μη έγκυρη αποθηκευμένη κανονική έκφραση παραλείφθηκε. Τα υπόλοιπα φίλτρα παραμένουν ενεργά.",
        LANGUAGE_DIRECTION: "ltr",
        SPONSORED: "Χορηγούμενη",
        NF_TABLIST_STORIES_REELS_ROOMS: 'Λίστα καρτελών "Ιστορίες | Reels | Δωμάτια"',
        NF_STORIES: "Ιστορίες",
        NF_TOP_CARDS_PAGES: "Κορυφαίες κάρτες (για Σελίδες)",
        NF_META_AI: "Δοκιμάστε το Meta AI",
        NF_META_AI_PROMPTS: "Προτάσεις prompt του Meta AI",
        NF_AI_INFO_POSTS: 'Δημοσιεύσεις με ετικέτα "AI info"',
        NF_HIDE_VERIFIED_BADGE: "Απόκρυψη επαληθευμένων σημάτων",
        NF_FILTER_VERIFIED_BADGE: "Φιλτράρισμα επαληθευμένων λογαριασμών",
        NF_AI_SIDE_PANELS: "AI στα πλευρικά πάνελ",
        NF_SURVEY: "Τοπογράφηση",
        NF_FRIEND_REQUESTS: "Αιτήματα φιλίας (δεξιά πλευρική στήλη)",
        DLG_FRIEND_REQUESTS_DESC: "Απόκρυψη του πλαισίου αιτημάτων φιλίας στη δεξιά πλευρική στήλη της ροής.",
        NF_PEOPLE_YOU_MAY_KNOW: "Άτομα που ίσως γνωρίζετε",
        NF_PAID_PARTNERSHIP: "Πληρωμένη συνεργασία",
        NF_SPONSORED_PAID: "Χορηγούμενο · Πληρωμένο από ______",
        NF_SUGGESTIONS: "Προτάσεις / Συστάσεις",
        NF_FOLLOW: "Ακολούθησε",
        NF_PARTICIPATE: "Συμμετέχω",
        NF_REELS_SHORT_VIDEOS: "Reel και σύντομα βίντεο",
        NF_SHORT_REEL_VIDEO: "Ριλς/μικρό βίντεο",
        NF_EVENTS_YOU_MAY_LIKE: "Εκδηλώσεις που μπορεί να σας αρέσουν",
        NF_ANIMATED_GIFS_POSTS: "Κινούμενες εικόνες GIF",
        NF_ANIMATED_GIFS_PAUSE: "Παύση κινούμενων GIF",
        NF_SHARES: "# μερίδια",
        NF_LIKES_MAXIMUM: 'Μέγιστα "Μου αρέσει"',
        GF_PAID_PARTNERSHIP: "Πληρωμένη συνεργασία",
        GF_SUGGESTIONS: "Προτάσεις / Συστάσεις",
        GF_SHORT_REEL_VIDEO: "Ριλς/μικρό βίντεο",
        GF_ANIMATED_GIFS_POSTS: "Κινούμενες εικόνες GIF",
        GF_ANIMATED_GIFS_PAUSE: "Παύση κινούμενων GIF",
        GF_SHARES: "# μερίδια",
        VF_LIVE: "ΖΩΝΤΑΝΑ",
        VF_INSTAGRAM: "Instagram",
        VF_DUPLICATE_VIDEOS: "Διπλότυπο βίντεο",
        VF_ANIMATED_GIFS_PAUSE: "Παύση κινούμενων GIF",
        PP_ANIMATED_GIFS_POSTS: "Κινούμενες εικόνες GIF",
        PP_ANIMATED_GIFS_PAUSE: "Παύση κινούμενων GIF",
        NF_BLOCKED_FEED: ["Ροή ειδήσεων", "Ροή ομάδων", "Ροή βίντεο"],
        GF_BLOCKED_FEED: ["Ροή ειδήσεων", "Ροή ομάδων", "Ροή βίντεο"],
        VF_BLOCKED_FEED: ["Ροή ειδήσεων", "Ροή ομάδων", "Ροή βίντεο"],
        MP_BLOCKED_FEED: ["Ροή Marketplace"],
        PP_BLOCKED_FEED: "",
        OTHER_INFO_BOX_CORONAVIRUS: "Κορονοϊός (πλαίσιο πληροφοριών)",
        OTHER_INFO_BOX_CLIMATE_SCIENCE: "Επιστήμη του κλίματος (πλαίσιο πληροφοριών)",
        OTHER_INFO_BOX_SUBSCRIBE: "Εγγραφή (πλαίσιο πληροφοριών)",
        REELS_TITLE: "Reel",
        DLG_REELS_DESC: "Έλεγχοι αναπαραγωγής και επανάληψης.",
        REELS_CONTROLS: "Εμφάνιση χειριστηρίων βίντεο",
        REELS_DISABLE_LOOPING: "Απενεργοποίηση επανάληψης",
        DLG_TITLE: "Καθαρισμός των ροών μου",
        DLG_NF: "Ροή ειδήσεων",
        DLG_NF_DESC: "Καθαρίστε τις προτάσεις και ορίστε πόσο αυστηρή θα είναι η ροή.",
        DLG_GF: "Ροή ομάδων",
        DLG_GF_DESC: "Τακτοποιήστε τις ροές ομάδων μειώνοντας τα περιττά και το θόρυβο.",
        DLG_VF: "Ροή βίντεο",
        DLG_VF_DESC: "Κρατήστε τη ροή βίντεο καθαρή μειώνοντας επαναλήψεις και ακαταστασία.",
        DLG_MP: "Ροή Marketplace",
        DLG_MP_DESC: "Φιλτράρετε αγγελίες με βάση τιμή και λέξεις.",
        DLG_PP: "Προφίλ / Σελίδα",
        DLG_PP_DESC: "Ρυθμίστε τι εμφανίζεται σε προφίλ και σελίδες.",
        DLG_OTHER: "Συμπληρωματικές σημειώσεις",
        DLG_OTHER_DESC: "Κρύψτε επιπλέον πλαίσια που δεν θέλετε.",
        DLG_BLOCK_TEXT_FILTER_TITLE: "Φίλτρο κειμένου",
        DLG_BLOCK_NEW_LINE: "(Διαχωρίστε λέξεις ή φράσεις με αλλαγή γραμμής, υποστηρίζονται κανονικές εκφράσεις)",
        NF_BLOCKED_ENABLED: "Ενεργοποιημένο",
        GF_BLOCKED_ENABLED: "Ενεργοποιημένο",
        VF_BLOCKED_ENABLED: "Ενεργοποιημένο",
        MP_BLOCKED_ENABLED: "Ενεργοποιημένο",
        PP_BLOCKED_ENABLED: "Ενεργοποιημένο",
        NF_BLOCKED_RE: "Κανονικές Εκφράσεις (RegExp)",
        GF_BLOCKED_RE: "Κανονικές Εκφράσεις (RegExp)",
        VF_BLOCKED_RE: "Κανονικές Εκφράσεις (RegExp)",
        MP_BLOCKED_RE: "Κανονικές Εκφράσεις (RegExp)",
        PP_BLOCKED_RE: "Κανονικές Εκφράσεις (RegExp)",
        DLG_VERBOSITY: "Επιλογές για κρυφές αναρτήσεις",
        DLG_PREFERENCES: "Προτιμήσεις",
        DLG_PREFERENCES_DESC: "Ετικέτες, θέση, χρώματα και γλώσσα.",
        DLG_REPORT_BUG: "Αναφορά σφάλματος",
        DLG_REPORT_BUG_DESC: "Δημιούργησε διαγνωστική αναφορά για προβλήματα.",
        DLG_REPORT_BUG_NOTICE: "Βοηθήστε μας να το διορθώσουμε:\n1. Κάντε κύλιση ώστε να είναι ορατή η προβληματική δημοσίευση.\n2. Κάντε κλικ στο 'Δημιουργία αναφοράς' και μετά στο 'Αντιγραφή αναφοράς'.\n3. Κάντε κλικ στο 'Άνοιγμα θεμάτων' και επικολλήστε την αναφορά σε ένα νέο θέμα.\n4. Προσθέστε μια σύντομη περιγραφή του προβλήματος.\n(Αποκρύπτουμε ονόματα/κείμενο, αλλά παρακαλούμε ελέγξτε πριν την κοινοποίηση!)",
        DLG_REPORT_BUG_GENERATE: "Δημιουργία αναφοράς",
        DLG_REPORT_BUG_COPY: "Αντιγραφή αναφοράς",
        DLG_REPORT_BUG_OPEN_ISSUES: "Άνοιγμα θεμάτων",
        DLG_REPORT_BUG_STATUS_READY: "Η αναφορά είναι έτοιμη.",
        DLG_REPORT_BUG_STATUS_COPIED: "Η αναφορά αντιγράφηκε.",
        DLG_REPORT_BUG_STATUS_FAILED: "Αποτυχία αντιγραφής. Αντέγραψε χειροκίνητα.",
        DLG_VERBOSITY_CAPTION: "Εμφάνιση ετικέτας αν μια δημοσίευση είναι κρυμμένη",
        VERBOSITY_MESSAGE: [
          "χωρίς ετικέτα",
          "Δημοσίευση κρυμμένη. Κανόνας: ",
          " δημοσιεύσεις κρυμμένες",
          "7 δημοσιεύσεις κρυμμένες ~ (μόνο στην τροφοδοσία των ομάδων)"
        ],
        VERBOSITY_MESSAGE_COLOUR: "Χρώμα κειμένου",
        VERBOSITY_MESSAGE_BG_COLOUR: "Χρώμα φόντου",
        VERBOSITY_DEBUG: 'Επισήμανση "κρυφών αναρτήσεων"',
        CMF_CUSTOMISATIONS: "Προσαρμογές",
        CMF_BTN_LOCATION: "Τοποθεσία του κουμπιού CMF:",
        CMF_BTN_OPTION: [
          "κάτω αριστερά",
          "πάνω δεξιά",
          'απενεργοποιημένο (χρησιμοποιήστε "Ρυθμίσεις" στο μενού "Εντολές σεναρίου χρήστη")'
        ],
        CMF_DIALOG_LANGUAGE_LABEL: "Γλώσσα του Clean My Feeds:",
        CMF_DIALOG_LANGUAGE: "Ελληνικά",
        CMF_DIALOG_LANGUAGE_DEFAULT: "Χρήση γλώσσας ιστότοπου",
        GM_MENU_SETTINGS: "Ρυθμίσεις",
        CMF_DIALOG_LOCATION: "Τοποθεσία αυτού του μενού:",
        CMF_DIALOG_OPTION: ["αριστερή πλευρά", "δεξιά πλευρά"],
        CMF_BORDER_COLOUR: "Χρώμα περιγράμματος",
        DLG_TIPS: "Σχετικά",
        DLG_TIPS_DESC: "Σύνδεσμοι έργου και πληροφορίες συντηρητή.",
        DLG_TIPS_CONTENT: "",
        DLG_TIPS_STAR: "Αν βοηθάει, ένα αστέρι στο {github} σημαίνει πολλά.",
        DLG_TIPS_THREADS: "Αν χρησιμοποιείς και το Threads σε υπολογιστή, διατηρώ και γι’ αυτό ένα φίλτρο: {threads}.",
        DLG_TIPS_FACEBOOK: "Πες γεια στη {facebook} - εκεί μοιράζομαι τέχνη και ποίηση.",
        DLG_TIPS_SITE: "Αν θέλεις να δεις τι κάνω γενικά στο διαδίκτυο, το {site} είναι το καλύτερο σημείο.",
        DLG_TIPS_CREDITS: "Ιδιαίτερες ευχαριστίες στον {zbluebugz} για το αρχικό project και στον {trinhquocviet} για τη βοήθεια στη συντήρηση των φίλτρων το 2025.",
        DLG_TIPS_MAINTAINER_PREFIX: "Από τον συντηρητή:",
        DLG_TIPS_MAINTAINER: "Ελπίζω αυτό το σκριπτ να σε βοηθήσει να πάρεις πίσω το feed σου. Υπόσχομαι να είμαι σύμμαχός σου στη μάχη ενάντια σε όσα δεν θέλεις να βλέπεις online.",
        DLG_TIPS_LINK_REPO: "GitHub",
        DLG_TIPS_LINK_FACEBOOK: "σελίδα μου στο Facebook",
        DLG_TIPS_LINK_SITE: "ιστότοπό μου",
        DLG_TIPS_LINK_THREADS: "Bobbin Threads Filter",
        DLG_TIPS_THANKS: "",
        DLG_BUTTONS: ["Αποθήκευση", "Κλείσιμο", "Εξαγωγή", "Εισαγωγή", "Επαναφορά"],
        DLG_BUTTON_TOOLTIPS: [
          "Αποθηκεύει τις αλλαγές σε αυτόν τον browser. Εκκαθάριση/ιδιωτική περιήγηση τις χάνει.",
          "Εξάγει αρχείο backup για ασφάλεια και μεταφορά σε συσκευές.",
          "Εισάγει αρχείο ρυθμίσεων για επαναφορά ή μεταφορά.",
          "Επαναφέρει όλες τις ρυθμίσεις στα προεπιλεγμένα."
        ],
        DLG_FB_COLOUR_HINT: "Αφήστε κενό για να χρησιμοποιήσετε το χρωματικό σχήμα του FB"
      };
    }
  });

  // src/i18n/locales/es.ts
  var catalog7;
  var init_es = __esm({
    "src/i18n/locales/es.ts"() {
      "use strict";
      catalog7 = {
        DLG_REGEX_ERROR: "{field}, línea {line}: expresión regular no válida para {feed}. Corrígela o desactiva las expresiones regulares para ese feed.",
        DLG_REGEX_IMPORT_ERROR: "Se rechazó la importación. Se conservaron tus ajustes actuales.",
        DLG_REGEX_SAVED_ERROR: "Se omitió una expresión regular guardada que no era válida. Los demás filtros siguen activos.",
        LANGUAGE_DIRECTION: "ltr",
        SPONSORED: "Publicidad",
        NF_TABLIST_STORIES_REELS_ROOMS: 'Cuadro de lista de la pestaña "Historias | Reels | Salas"',
        NF_STORIES: "Historias",
        NF_TOP_CARDS_PAGES: "Tarjetas principales (para páginas)",
        NF_META_AI: "Probar Meta AI",
        NF_META_AI_PROMPTS: "Sugerencias de prompts de Meta AI",
        NF_AI_INFO_POSTS: 'Publicaciones etiquetadas como "AI info"',
        NF_HIDE_VERIFIED_BADGE: "Ocultar insignias verificadas",
        NF_FILTER_VERIFIED_BADGE: "Filtrar cuentas verificadas",
        NF_AI_SIDE_PANELS: "IA en paneles laterales",
        NF_SURVEY: "Encuesta",
        NF_FRIEND_REQUESTS: "Solicitudes de amistad (barra lateral derecha)",
        DLG_FRIEND_REQUESTS_DESC: "Oculta el panel de solicitudes de amistad de la barra lateral derecha del inicio.",
        NF_PEOPLE_YOU_MAY_KNOW: "Personas que quizá conozcas",
        NF_PAID_PARTNERSHIP: "Colaboración pagada",
        NF_SPONSORED_PAID: "Publicidad · Pagado por ______",
        NF_SUGGESTIONS: "Sugerencias / Recomendaciones",
        NF_FOLLOW: "Seguir",
        NF_PARTICIPATE: "Participar",
        NF_REELS_SHORT_VIDEOS: "Reels y vídeos cortos",
        NF_SHORT_REEL_VIDEO: "Reel/video corto",
        NF_EVENTS_YOU_MAY_LIKE: "Eventos que te pueden gustar",
        NF_ANIMATED_GIFS_POSTS: "GIF animados",
        NF_ANIMATED_GIFS_PAUSE: "Pausar GIF animados",
        NF_SHARES: "# veces compartida",
        NF_LIKES_MAXIMUM: "Número máximo de Me gusta",
        GF_PAID_PARTNERSHIP: "Colaboración pagada",
        GF_SUGGESTIONS: "Sugerencias / Recomendaciones",
        GF_SHORT_REEL_VIDEO: "Reel/video corto",
        GF_ANIMATED_GIFS_POSTS: "GIF animados",
        GF_ANIMATED_GIFS_PAUSE: "Pausar GIF animados",
        GF_SHARES: "# veces compartida",
        VF_LIVE: "EN DIRECTO",
        VF_INSTAGRAM: "Instagram",
        VF_DUPLICATE_VIDEOS: "Video duplicado",
        VF_ANIMATED_GIFS_PAUSE: "Pausar GIF animados",
        PP_ANIMATED_GIFS_POSTS: "GIF animados",
        PP_ANIMATED_GIFS_PAUSE: "Pausar GIF animados",
        NF_BLOCKED_FEED: ["Feed de noticias", "Feed de grupos", "Feed de videos"],
        GF_BLOCKED_FEED: ["Feed de noticias", "Feed de grupos", "Feed de videos"],
        VF_BLOCKED_FEED: ["Feed de noticias", "Feed de grupos", "Feed de videos"],
        MP_BLOCKED_FEED: ["Feed de Marketplace"],
        PP_BLOCKED_FEED: "",
        OTHER_INFO_BOX_CORONAVIRUS: "Coronavirus (cuadro de información)",
        OTHER_INFO_BOX_CLIMATE_SCIENCE: "Ciencia del clima (cuadro de información)",
        OTHER_INFO_BOX_SUBSCRIBE: "Suscribir (cuadro de información)",
        REELS_TITLE: "Reels",
        DLG_REELS_DESC: "Controles de reproducción y bucle.",
        REELS_CONTROLS: "Mostrar controles de video",
        REELS_DISABLE_LOOPING: "Desactivar bucle",
        DLG_TITLE: "Limpia mis feeds",
        DLG_NF: "Feed de noticias",
        DLG_NF_DESC: "Limpia sugerencias y define lo estricto del feed.",
        DLG_GF: "Feed de grupos",
        DLG_GF_DESC: "Ordena los feeds de grupos recortando extras y ruido.",
        DLG_VF: "Feed de vídeos",
        DLG_VF_DESC: "Mantén el feed de videos enfocado reduciendo repeticiones y desorden.",
        DLG_MP: "Feed de Marketplace",
        DLG_MP_DESC: "Filtra anuncios por precio y palabras clave.",
        DLG_PP: "Perfil / Página",
        DLG_PP_DESC: "Ajusta lo que se muestra en perfiles y páginas.",
        DLG_OTHER: "Notas complementarias",
        DLG_OTHER_DESC: "Oculta cuadros extra que no quieras.",
        DLG_BLOCK_TEXT_FILTER_TITLE: "Filtro de texto",
        DLG_BLOCK_NEW_LINE: "(Separe palabras o frases con un salto de línea, se admiten expresiones regulares)",
        NF_BLOCKED_ENABLED: "Habilitadas",
        GF_BLOCKED_ENABLED: "Habilitadas",
        VF_BLOCKED_ENABLED: "Habilitadas",
        MP_BLOCKED_ENABLED: "Habilitadas",
        PP_BLOCKED_ENABLED: "Habilitadas",
        NF_BLOCKED_RE: "Expresiones regulares (RegExp)",
        GF_BLOCKED_RE: "Expresiones regulares (RegExp)",
        VF_BLOCKED_RE: "Expresiones regulares (RegExp)",
        MP_BLOCKED_RE: "Expresiones regulares (RegExp)",
        PP_BLOCKED_RE: "Expresiones regulares (RegExp)",
        DLG_VERBOSITY: "Opciones para publicaciones ocultas",
        DLG_PREFERENCES: "Preferencias",
        DLG_PREFERENCES_DESC: "Etiquetas, ubicación, colores e idioma.",
        DLG_REPORT_BUG: "Reportar un error",
        DLG_REPORT_BUG_DESC: "Genera un informe de diagnóstico para problemas.",
        DLG_REPORT_BUG_NOTICE: "Ayúdanos a arreglarlo:\n1. Desplázate para que la publicación problemática sea visible.\n2. Haz clic en 'Generar informe' y luego en 'Copiar informe'.\n3. Haz clic en 'Abrir incidencias' y pega el informe en una nueva incidencia.\n4. Añade una breve descripción del problema.\n(Ocultamos nombres/texto, ¡pero por favor revisa antes de compartir!)",
        DLG_REPORT_BUG_GENERATE: "Generar informe",
        DLG_REPORT_BUG_COPY: "Copiar informe",
        DLG_REPORT_BUG_OPEN_ISSUES: "Abrir incidencias",
        DLG_REPORT_BUG_STATUS_READY: "Informe listo.",
        DLG_REPORT_BUG_STATUS_COPIED: "Informe copiado al portapapeles.",
        DLG_REPORT_BUG_STATUS_FAILED: "Error al copiar. Copia manualmente.",
        DLG_VERBOSITY_CAPTION: "Mostrar una etiqueta si una publicación está oculta",
        VERBOSITY_MESSAGE: [
          "sin etiqueta",
          "Publicación oculta. Regla: ",
          " publicaciones ocultas",
          "7 publicaciones ocultas ~ (solo en el Feed de Grupos)"
        ],
        VERBOSITY_MESSAGE_COLOUR: "Color del texto",
        VERBOSITY_MESSAGE_BG_COLOUR: "Color de fondo",
        VERBOSITY_DEBUG: 'Destacar publicaciones "ocultas"',
        CMF_CUSTOMISATIONS: "Personalizaciones",
        CMF_BTN_LOCATION: "Ubicación del botón CMF:",
        CMF_BTN_OPTION: [
          "abajo a la izquierda",
          "arriba a la derecha",
          'deshabilitado (use "Configuración" en el menú Comandos de script de usuario)'
        ],
        CMF_DIALOG_LANGUAGE_LABEL: "Idioma de Clean My Feeds:",
        CMF_DIALOG_LANGUAGE: "Español",
        CMF_DIALOG_LANGUAGE_DEFAULT: "Usar idioma del sitio",
        GM_MENU_SETTINGS: "Configuración",
        CMF_DIALOG_LOCATION: "Ubicación de este menú:",
        CMF_DIALOG_OPTION: ["lado izquierdo", "lado derecho"],
        CMF_BORDER_COLOUR: "Color de borde",
        DLG_TIPS: "Acerca de",
        DLG_TIPS_DESC: "Enlaces del proyecto e info del mantenedor.",
        DLG_TIPS_CONTENT: "",
        DLG_TIPS_STAR: "Si te ayuda, una estrella en {github} significa mucho.",
        DLG_TIPS_THREADS: "Si también usas Threads en el escritorio, mantengo un filtro para eso: {threads}.",
        DLG_TIPS_FACEBOOK: "Pásate por {facebook} - allí comparto mi arte y poesía.",
        DLG_TIPS_SITE: "Si quieres ver qué hago por la web, {site} es el mejor lugar para empezar.",
        DLG_TIPS_CREDITS: "Un agradecimiento especial a {zbluebugz} por el proyecto original y a {trinhquocviet} por ayudar con el mantenimiento de filtros en 2025.",
        DLG_TIPS_MAINTAINER_PREFIX: "Del mantenedor:",
        DLG_TIPS_MAINTAINER: "Espero que este script te ayude a recuperar tu feed. Prometo ser tu aliado en la lucha contra lo que no quieres ver en línea.",
        DLG_TIPS_LINK_REPO: "GitHub",
        DLG_TIPS_LINK_FACEBOOK: "mi Facebook",
        DLG_TIPS_LINK_SITE: "mi sitio web",
        DLG_TIPS_LINK_THREADS: "Bobbin Threads Filter",
        DLG_TIPS_THANKS: "",
        DLG_BUTTONS: ["Guardar", "Cerrar", "Exportar", "Importar", "Reajustar"],
        DLG_BUTTON_TOOLTIPS: [
          "Guarda cambios en este navegador. Borrar datos/modo privado los elimina.",
          "Exporta un archivo de respaldo para conservar y mover entre dispositivos.",
          "Importa un archivo de ajustes para restaurar o trasladar.",
          "Restablece todos los ajustes a valores predeterminados."
        ],
        DLG_FB_COLOUR_HINT: "Dejar en blanco para usar el esquema de color de FB"
      };
    }
  });

  // src/i18n/locales/fi.ts
  var catalog8;
  var init_fi = __esm({
    "src/i18n/locales/fi.ts"() {
      "use strict";
      catalog8 = {
        DLG_REGEX_ERROR: "{field}, rivi {line}: virheellinen säännöllinen lauseke syötteelle {feed}. Korjaa se tai poista säännöllisten lausekkeiden käyttö tästä syötteestä.",
        DLG_REGEX_IMPORT_ERROR: "Tuonti hylättiin. Nykyiset asetuksesi säilytettiin.",
        DLG_REGEX_SAVED_ERROR: "Virheellinen tallennettu säännöllinen lauseke ohitettiin. Muut suodattimet ovat edelleen käytössä.",
        LANGUAGE_DIRECTION: "ltr",
        SPONSORED: "Sponsoroitu",
        NF_TABLIST_STORIES_REELS_ROOMS: '"Tarinat | Reels | Rooms" -välilehtien luetteloruutu',
        NF_STORIES: "Tarinat",
        NF_TOP_CARDS_PAGES: "Yläkortit (sivuja varten)",
        NF_META_AI: "Kokeile Meta AI:ta",
        NF_META_AI_PROMPTS: "Meta AI -kehote-ehdotukset",
        NF_AI_INFO_POSTS: 'Julkaisut, joissa on "AI info" -merkintä',
        NF_HIDE_VERIFIED_BADGE: "Piilota varmennusmerkit",
        NF_FILTER_VERIFIED_BADGE: "Suodata varmennetut tilit",
        NF_AI_SIDE_PANELS: "Tekoäly sivupaneeleissa",
        NF_SURVEY: "Kysely",
        NF_FRIEND_REQUESTS: "Kaveripyynnöt (oikea sivupalkki)",
        DLG_FRIEND_REQUESTS_DESC: "Piilota uutisvirran oikean sivupalkin kaveripyyntöpaneeli.",
        NF_PEOPLE_YOU_MAY_KNOW: "Ihmiset, jotka saatat tuntea",
        NF_PAID_PARTNERSHIP: "Maksettu kumppanuus",
        NF_SPONSORED_PAID: "Sponsoroitu · Maksaja ______",
        NF_SUGGESTIONS: "Ehdotuksia / Suosituksia",
        NF_FOLLOW: "Seuraa",
        NF_PARTICIPATE: "Osallistua",
        NF_REELS_SHORT_VIDEOS: "Keloja ja lyhyitä videoita",
        NF_SHORT_REEL_VIDEO: "Kela/lyhyt video",
        NF_EVENTS_YOU_MAY_LIKE: "Tapahtumat, joista saatat pitää",
        NF_ANIMATED_GIFS_POSTS: "Animoidut GIF-kuvat",
        NF_ANIMATED_GIFS_PAUSE: "Pysäytä animoidut GIF-kuvat",
        NF_SHARES: "# jakoa",
        NF_LIKES_MAXIMUM: "Maksimimäärä tykkäyksiä",
        GF_PAID_PARTNERSHIP: "Maksettu kumppanuus",
        GF_SUGGESTIONS: "Ehdotuksia / Suosituksia",
        GF_SHORT_REEL_VIDEO: "Keloja ja lyhyitä videoita",
        GF_ANIMATED_GIFS_POSTS: "Animoidut GIF-kuvat",
        GF_ANIMATED_GIFS_PAUSE: "Pysäytä animoidut GIF-kuvat",
        GF_SHARES: "# jakoa",
        VF_LIVE: "LIVE",
        VF_INSTAGRAM: "Instagram",
        VF_DUPLICATE_VIDEOS: "Kaksoisvideo",
        VF_ANIMATED_GIFS_PAUSE: "Pysäytä animoidut GIF-kuvat",
        PP_ANIMATED_GIFS_POSTS: "Animoidut GIF-kuvat",
        PP_ANIMATED_GIFS_PAUSE: "Pysäytä animoidut GIF-kuvat",
        NF_BLOCKED_FEED: ["Uutissyöte", "Ryhmäsyöte", "Videosyöte"],
        GF_BLOCKED_FEED: ["Uutissyöte", "Ryhmäsyöte", "Videosyöte"],
        VF_BLOCKED_FEED: ["Uutissyöte", "Ryhmäsyöte", "Videosyöte"],
        MP_BLOCKED_FEED: ["Marketplace-syöte"],
        PP_BLOCKED_FEED: "",
        OTHER_INFO_BOX_CORONAVIRUS: "Koronavirus (tietolaatikko)",
        OTHER_INFO_BOX_CLIMATE_SCIENCE: "Ilmastotiede (tietolaatikko)",
        OTHER_INFO_BOX_SUBSCRIBE: "Rekisteröidy (tietolaatikko)",
        REELS_TITLE: "Reels",
        DLG_REELS_DESC: "Toiston ja silmukoinnin ohjaimet.",
        REELS_CONTROLS: "Näytä videon hallintaelementit",
        REELS_DISABLE_LOOPING: "Poista toisto",
        DLG_TITLE: "Puhdista syötteeni",
        DLG_NF: "Uutisvirta",
        DLG_NF_DESC: "Siivoa ehdotukset ja määritä, kuinka tiukka syöte on.",
        DLG_GF: "Ryhmäsyöte",
        DLG_GF_DESC: "Siisti ryhmäsyötteet karsimalla turhaa ja melua.",
        DLG_VF: "Videosyöte",
        DLG_VF_DESC: "Pidä videosyöte selkeänä vähentämällä toistoa ja hälyä.",
        DLG_MP: "Marketplace-syöte",
        DLG_MP_DESC: "Suodata ilmoituksia hinnan ja avainsanojen mukaan.",
        DLG_PP: "Profiili / Sivu",
        DLG_PP_DESC: "Säädä mitä profiileissa ja sivuilla näytetään.",
        DLG_OTHER: "Lisähuomiot",
        DLG_OTHER_DESC: "Piilota ylimääräiset laatikot, joita et halua.",
        DLG_BLOCK_TEXT_FILTER_TITLE: "Tekstisuodatin",
        DLG_BLOCK_NEW_LINE: "(Erota sanat tai lauseet rivinvaihdolla, säännölliset lausekkeet ovat tuettuja)",
        NF_BLOCKED_ENABLED: "Ota vaihtoehto käyttöön",
        GF_BLOCKED_ENABLED: "Ota vaihtoehto käyttöön",
        VF_BLOCKED_ENABLED: "Ota vaihtoehto käyttöön",
        MP_BLOCKED_ENABLED: "Ota vaihtoehto käyttöön",
        PP_BLOCKED_ENABLED: "Ota vaihtoehto käyttöön",
        NF_BLOCKED_RE: "Säännölliset lausekkeet (RegExp)",
        GF_BLOCKED_RE: "Säännölliset lausekkeet (RegExp)",
        VF_BLOCKED_RE: "Säännölliset lausekkeet (RegExp)",
        MP_BLOCKED_RE: "Säännölliset lausekkeet (RegExp)",
        PP_BLOCKED_RE: "Säännölliset lausekkeet (RegExp)",
        DLG_VERBOSITY: "Vaihtoehdot piilotetuille viesteille",
        DLG_PREFERENCES: "Asetukset",
        DLG_PREFERENCES_DESC: "Tunnisteet, sijainti, värit ja kieli.",
        DLG_REPORT_BUG: "Ilmoita virhe",
        DLG_REPORT_BUG_DESC: "Luo diagnoosiraportti ongelmista.",
        DLG_REPORT_BUG_NOTICE: "Auta meitä korjaamaan se:\n1. Vieritä niin, että ongelmallinen julkaisu on näkyvissä.\n2. Napsauta 'Luo raportti' ja sitten 'Kopioi raportti'.\n3. Napsauta 'Avaa tiketit' ja liitä raportti uuteen tikettiin.\n4. Lisää lyhyt kuvaus ongelmasta.\n(Muokkaamme nimet/tekstin pois, mutta tarkista ennen jakamista!)",
        DLG_REPORT_BUG_GENERATE: "Luo raportti",
        DLG_REPORT_BUG_COPY: "Kopioi raportti",
        DLG_REPORT_BUG_OPEN_ISSUES: "Avaa tiketit",
        DLG_REPORT_BUG_STATUS_READY: "Raportti valmis.",
        DLG_REPORT_BUG_STATUS_COPIED: "Raportti kopioitu leikepöydälle.",
        DLG_REPORT_BUG_STATUS_FAILED: "Kopiointi epäonnistui. Kopioi käsin.",
        DLG_VERBOSITY_CAPTION: "Näytä merkki, jos artikkeli on piilotettu",
        VERBOSITY_MESSAGE: [
          "ei tunnistetta",
          "Viesti piilotettu. Sääntö: ",
          " viestiä piilotettu",
          "7 viestiä piilotettu ~ (vain Ryhmien syötteessä)"
        ],
        VERBOSITY_MESSAGE_COLOUR: "Tekstin väri",
        VERBOSITY_MESSAGE_BG_COLOUR: "Taustaväri",
        VERBOSITY_DEBUG: 'Korosta "piilotetut" postaus',
        CMF_CUSTOMISATIONS: "Räätälöinnit",
        CMF_BTN_LOCATION: "CMF-painikkeen sijainti:",
        CMF_BTN_OPTION: [
          "alhaalla vasemmalla",
          "ylhäällä oikealle",
          'pois käytöstä (käytä "Asetukset" User Script Commands -valikossa)'
        ],
        CMF_DIALOG_LANGUAGE_LABEL: "Clean My Feeds -kieli:",
        CMF_DIALOG_LANGUAGE: "Suomi",
        CMF_DIALOG_LANGUAGE_DEFAULT: "Käytä sivuston kieltä",
        GM_MENU_SETTINGS: "Asetukset",
        CMF_DIALOG_LOCATION: "Tämän valikon sijainti:",
        CMF_DIALOG_OPTION: ["vasen puoli", "oikea puoli"],
        CMF_BORDER_COLOUR: "Reunuksen väri",
        DLG_TIPS: "Tietoa",
        DLG_TIPS_DESC: "Projektin linkit ja ylläpitäjän tiedot.",
        DLG_TIPS_CONTENT: "",
        DLG_TIPS_STAR: "Jos tästä on apua, {github}-tähti merkitsee paljon.",
        DLG_TIPS_THREADS: "Jos käytät myös Threadsia työpöydällä, ylläpidän siihenkin suodatinta: {threads}.",
        DLG_TIPS_FACEBOOK: "Tule moikkaamaan {facebook} - jaan siellä taidetta ja runoutta.",
        DLG_TIPS_SITE: "Jos haluat nähdä mitä puuhailen verkossa, {site} on paras paikka aloittaa.",
        DLG_TIPS_CREDITS: "Erityiskiitos {zbluebugz}:lle alkuperäisestä projektista ja {trinhquocviet}:lle avusta suodattimien ylläpidossa vuonna 2025.",
        DLG_TIPS_MAINTAINER_PREFIX: "Ylläpitäjältä:",
        DLG_TIPS_MAINTAINER: "Toivon, että tämä skripti auttaa sinua saamaan feedisi takaisin. Lupaan olla liittolaisesi taistelussa sitä vastaan, mitä et halua nähdä verkossa.",
        DLG_TIPS_LINK_REPO: "GitHub",
        DLG_TIPS_LINK_FACEBOOK: "Facebook-sivuni",
        DLG_TIPS_LINK_SITE: "sivuni",
        DLG_TIPS_LINK_THREADS: "Bobbin Threads Filter",
        DLG_TIPS_THANKS: "",
        DLG_BUTTONS: ["Tallentaa", "Sulkea", "Vienti", "Tuonti", "Nollaa"],
        DLG_BUTTON_TOOLTIPS: [
          "Tallentaa muutokset tähän selaimeen. Tietojen tyhjennys/yksityinen tila poistaa ne.",
          "Vie varmuuskopiotiedoston asetusten säilyttämiseen ja siirtoon.",
          "Tuo asetustiedoston palautusta tai siirtoa varten.",
          "Palauttaa kaikki asetukset oletuksiin."
        ],
        DLG_FB_COLOUR_HINT: "Jätä tyhjäksi käyttääksesi FB:n värimaailmaa"
      };
    }
  });

  // src/i18n/locales/fr.ts
  var catalog9;
  var init_fr = __esm({
    "src/i18n/locales/fr.ts"() {
      "use strict";
      catalog9 = {
        DLG_REGEX_ERROR: "{field}, ligne {line} : expression régulière non valide pour {feed}. Corrigez-la ou désactivez les expressions régulières pour ce fil.",
        DLG_REGEX_IMPORT_ERROR: "Importation refusée. Vos réglages actuels ont été conservés.",
        DLG_REGEX_SAVED_ERROR: "Une expression régulière enregistrée non valide a été ignorée. Les autres filtres restent actifs.",
        LANGUAGE_DIRECTION: "ltr",
        SPONSORED: "Sponsorisé",
        NF_TABLIST_STORIES_REELS_ROOMS: `Zone de liste de l'onglet "Stories | Reels | Salons"`,
        NF_STORIES: "Stories",
        NF_TOP_CARDS_PAGES: "Cartes principales (pour les Pages)",
        NF_META_AI: "Essayer Meta AI",
        NF_META_AI_PROMPTS: "Suggestions de prompts Meta AI",
        NF_AI_INFO_POSTS: 'Publications portant le libellé "AI info"',
        NF_HIDE_VERIFIED_BADGE: "Masquer les badges vérifiés",
        NF_FILTER_VERIFIED_BADGE: "Filtrer les comptes vérifiés",
        NF_AI_SIDE_PANELS: "IA dans les panneaux latéraux",
        NF_SURVEY: "Enquête",
        NF_FRIEND_REQUESTS: "Invitations (barre latérale droite)",
        DLG_FRIEND_REQUESTS_DESC: "Masquer le panneau des invitations dans la barre latérale droite du fil d’actualité.",
        NF_PEOPLE_YOU_MAY_KNOW: "Connaissez-vous...",
        NF_PAID_PARTNERSHIP: "Partenariat rémunéré",
        NF_SPONSORED_PAID: "Sponsorisé · Financé par ______",
        NF_SUGGESTIONS: "Suggestions / Recommandations",
        NF_FOLLOW: "Suivre",
        NF_PARTICIPATE: "Participer",
        NF_REELS_SHORT_VIDEOS: "Reels et vidéos courtes",
        NF_SHORT_REEL_VIDEO: "Bobine/courte vidéo",
        NF_EVENTS_YOU_MAY_LIKE: "Évènements qui pourraient vous intéresser",
        NF_ANIMATED_GIFS_POSTS: "GIF animés",
        NF_ANIMATED_GIFS_PAUSE: "Mettre en pause les GIF animés",
        NF_SHARES: "# partages",
        NF_LIKES_MAXIMUM: "Nombre maximum de J'aime",
        GF_PAID_PARTNERSHIP: "Partenariat rémunéré",
        GF_SUGGESTIONS: "Suggestions / Recommandations",
        GF_SHORT_REEL_VIDEO: "Bobine/courte vidéo",
        GF_ANIMATED_GIFS_POSTS: "GIF animés",
        GF_ANIMATED_GIFS_PAUSE: "Mettre en pause les GIF animés",
        GF_SHARES: "# partages",
        VF_LIVE: "EN DIRECT",
        VF_INSTAGRAM: "Instagram",
        VF_DUPLICATE_VIDEOS: "Vidéo en double",
        VF_ANIMATED_GIFS_PAUSE: "Mettre en pause les GIF animés",
        PP_ANIMATED_GIFS_POSTS: "GIF animés",
        PP_ANIMATED_GIFS_PAUSE: "Mettre en pause les GIF animés",
        NF_BLOCKED_FEED: ["Fil de nouvelles", "Flux de groupes", "Flux de vidéos"],
        GF_BLOCKED_FEED: ["Fil de nouvelles", "Flux de groupes", "Flux de vidéos"],
        VF_BLOCKED_FEED: ["Fil de nouvelles", "Flux de groupes", "Flux de vidéos"],
        MP_BLOCKED_FEED: ["Flux de la place de marché"],
        PP_BLOCKED_FEED: "",
        OTHER_INFO_BOX_CORONAVIRUS: "Coronavirus (encadré d'information)",
        OTHER_INFO_BOX_CLIMATE_SCIENCE: "Science du climat (encadré d'information)",
        OTHER_INFO_BOX_SUBSCRIBE: "S’abonner (encadré d'information)",
        REELS_TITLE: "Reels",
        DLG_REELS_DESC: "Contrôles de lecture et de boucle.",
        REELS_CONTROLS: "Afficher les contrôles vidéo",
        REELS_DISABLE_LOOPING: "Désactiver la boucle",
        DLG_TITLE: "Nettoyer mes flux",
        DLG_NF: "Fil de nouvelles",
        DLG_NF_DESC: "Nettoyez les suggestions et définissez le niveau de sévérité du fil.",
        DLG_GF: "Flux de groupes",
        DLG_GF_DESC: "Allégez les fils de groupes en retirant le superflu et le bruit.",
        DLG_VF: "Flux de vidéos",
        DLG_VF_DESC: "Gardez le fil vidéo clair en réduisant répétitions et encombrement.",
        DLG_MP: "Flux de la place de marché",
        DLG_MP_DESC: "Filtrez les annonces par prix et mots-clés.",
        DLG_PP: "Profil / Page",
        DLG_PP_DESC: "Réglez ce qui s’affiche sur les profils et les pages.",
        DLG_OTHER: "Notes complémentaires",
        DLG_OTHER_DESC: "Masquez les encarts supplémentaires que vous ne voulez pas.",
        DLG_BLOCK_TEXT_FILTER_TITLE: "Filtre de texte",
        DLG_BLOCK_NEW_LINE: "(Séparez les mots ou les phrases par un saut de ligne, les expressions régulières sont prises en charge)",
        NF_BLOCKED_ENABLED: "Activé",
        GF_BLOCKED_ENABLED: "Activé",
        VF_BLOCKED_ENABLED: "Activé",
        MP_BLOCKED_ENABLED: "Activé",
        PP_BLOCKED_ENABLED: "Activé",
        NF_BLOCKED_RE: "Expressions régulières (RegExp)",
        GF_BLOCKED_RE: "Expressions régulières (RegExp)",
        VF_BLOCKED_RE: "Expressions régulières (RegExp)",
        MP_BLOCKED_RE: "Expressions régulières (RegExp)",
        PP_BLOCKED_RE: "Expressions régulières (RegExp)",
        DLG_VERBOSITY: "Options pour les publications cachées",
        DLG_PREFERENCES: "Préférences",
        DLG_PREFERENCES_DESC: "Libellés, emplacement, couleurs et langue.",
        DLG_REPORT_BUG: "Signaler un bug",
        DLG_REPORT_BUG_DESC: "Générer un rapport de diagnostic.",
        DLG_REPORT_BUG_NOTICE: "Aidez-nous à corriger le problème :\n1. Faites défiler pour que la publication problématique soit visible.\n2. Cliquez sur 'Générer le rapport' puis sur 'Copier le rapport'.\n3. Cliquez sur 'Ouvrir les issues' et collez le rapport dans une nouvelle issue.\n4. Ajoutez une brève description du problème.\n(Nous masquons les noms/textes, mais veuillez vérifier avant de partager !)",
        DLG_REPORT_BUG_GENERATE: "Générer le rapport",
        DLG_REPORT_BUG_COPY: "Copier le rapport",
        DLG_REPORT_BUG_OPEN_ISSUES: "Ouvrir les issues",
        DLG_REPORT_BUG_STATUS_READY: "Rapport prêt.",
        DLG_REPORT_BUG_STATUS_COPIED: "Rapport copié dans le presse-papiers.",
        DLG_REPORT_BUG_STATUS_FAILED: "Échec de la copie. Copiez manuellement.",
        DLG_VERBOSITY_CAPTION: "Afficher un libellé si une publication est masquée",
        VERBOSITY_MESSAGE: [
          "pas de libellé",
          "Poste caché. Règle: ",
          " posts cachés",
          "7 posts cachés ~ (uniquement dans le flux de groupes)"
        ],
        VERBOSITY_MESSAGE_COLOUR: "Couleur du texte",
        VERBOSITY_MESSAGE_BG_COLOUR: "Couleur de fond",
        VERBOSITY_DEBUG: "Mettez en surbrillance les messages « cachés »",
        CMF_CUSTOMISATIONS: "Personnalisations",
        CMF_BTN_LOCATION: "Emplacement du bouton CMF :",
        CMF_BTN_OPTION: [
          "en bas à gauche",
          "en haut à droite",
          'désactivé (utilisez "Paramètres" dans le menu Commandes de script utilisateur)'
        ],
        CMF_DIALOG_LANGUAGE_LABEL: "Langue de Clean My Feeds :",
        CMF_DIALOG_LANGUAGE: "Français",
        CMF_DIALOG_LANGUAGE_DEFAULT: "Utiliser la langue du site",
        GM_MENU_SETTINGS: "Paramètres",
        CMF_DIALOG_LOCATION: "Emplacement de ce menu :",
        CMF_DIALOG_OPTION: ["côté gauche", "côté droit"],
        CMF_BORDER_COLOUR: "Couleur de bordure",
        DLG_TIPS: "À propos",
        DLG_TIPS_DESC: "Liens du projet et infos du mainteneur.",
        DLG_TIPS_CONTENT: "",
        DLG_TIPS_STAR: "Si cela vous aide, une étoile sur {github} compte beaucoup.",
        DLG_TIPS_THREADS: "Si vous utilisez aussi Threads sur ordinateur, j’entretiens aussi un filtre pour ça : {threads}.",
        DLG_TIPS_FACEBOOK: "Passez dire bonjour sur {facebook} - j'y partage mon art et ma poésie.",
        DLG_TIPS_SITE: "Si vous voulez voir ce que je fais sur le web, {site} est le meilleur point de départ.",
        DLG_TIPS_CREDITS: "Remerciements particuliers à {zbluebugz} pour le projet original, et à {trinhquocviet} pour son aide dans la maintenance des filtres en 2025.",
        DLG_TIPS_MAINTAINER_PREFIX: "De la part du mainteneur :",
        DLG_TIPS_MAINTAINER: "J’espère que ce script vous aidera à reprendre votre fil. Je promets d’être votre allié dans la lutte contre ce que vous ne voulez pas voir en ligne.",
        DLG_TIPS_LINK_REPO: "GitHub",
        DLG_TIPS_LINK_FACEBOOK: "ma page Facebook",
        DLG_TIPS_LINK_SITE: "mon site",
        DLG_TIPS_LINK_THREADS: "Bobbin Threads Filter",
        DLG_TIPS_THANKS: "",
        DLG_BUTTONS: ["Sauvegarder", "Fermer", "Exporter", "Importer", "Réinitialiser"],
        DLG_BUTTON_TOOLTIPS: [
          "Enregistre les changements dans ce navigateur. Effacer les données/privé les supprime.",
          "Exporte un fichier de sauvegarde pour conserver et déplacer entre appareils.",
          "Importe un fichier de réglages pour restaurer ou transférer.",
          "Réinitialise tous les réglages par défaut."
        ],
        DLG_FB_COLOUR_HINT: "Laissez vide pour utiliser le jeu de couleurs de FB"
      };
    }
  });

  // src/i18n/locales/he.ts
  var catalog10;
  var init_he = __esm({
    "src/i18n/locales/he.ts"() {
      "use strict";
      catalog10 = {
        DLG_REGEX_ERROR: "{field}, שורה {line}: ביטוי רגולרי לא תקין עבור {feed}. יש לתקן אותו או לכבות התאמה באמצעות ביטויים רגולריים בפיד הזה.",
        DLG_REGEX_IMPORT_ERROR: "הייבוא נדחה. ההגדרות הנוכחיות נשמרו.",
        DLG_REGEX_SAVED_ERROR: "ביטוי רגולרי שמור ולא תקין דולג. המסננים האחרים נשארים פעילים.",
        LANGUAGE_DIRECTION: "rtl",
        SPONSORED: "ממומן",
        NF_TABLIST_STORIES_REELS_ROOMS: 'תיבת רשימה של כרטיסיות "סטוריז | Reels | חדרים"',
        NF_STORIES: "סטוריז ",
        NF_TOP_CARDS_PAGES: "כרטיסים מובילים (לדפים)",
        NF_META_AI: "נסה את Meta AI",
        NF_META_AI_PROMPTS: "הצעות פרומפטים של Meta AI",
        NF_AI_INFO_POSTS: 'פוסטים המסומנים ב-"AI info"',
        NF_HIDE_VERIFIED_BADGE: "הסתר תגי אימות",
        NF_FILTER_VERIFIED_BADGE: "סנן חשבונות מאומתים",
        NF_AI_SIDE_PANELS: "בינה מלאכותית בלוחות הצד",
        NF_SURVEY: "סקר",
        NF_FRIEND_REQUESTS: "בקשות חברות (סרגל צד ימני)",
        DLG_FRIEND_REQUESTS_DESC: "הסתרת חלונית בקשות החברות בסרגל הצד הימני של הפיד.",
        NF_PEOPLE_YOU_MAY_KNOW: "אנשים שאולי אתה מכיר",
        NF_PAID_PARTNERSHIP: "שותפות בתשלום",
        NF_SPONSORED_PAID: "ממומן · שולם על ידי ______",
        NF_SUGGESTIONS: "הצעות / המלצות",
        NF_FOLLOW: "עקוב",
        NF_PARTICIPATE: "השתתף",
        NF_REELS_SHORT_VIDEOS: "סרטוני Reels וקטעי וידאו קצרים",
        NF_SHORT_REEL_VIDEO: "סליל/סרטון קצר",
        NF_EVENTS_YOU_MAY_LIKE: "אירועים שאולי תאהבו",
        NF_ANIMATED_GIFS_POSTS: "קובצי GIF מונפשים",
        NF_ANIMATED_GIFS_PAUSE: "השהה קובצי GIF מונפ",
        NF_SHARES: "# שיתופים",
        NF_LIKES_MAXIMUM: "מספר לייקים מקסימלי",
        GF_PAID_PARTNERSHIP: "שותפות בתשלום",
        GF_SUGGESTIONS: "הצעות / המלצות",
        GF_SHORT_REEL_VIDEO: "סליל/סרטון קצר",
        GF_ANIMATED_GIFS_POSTS: "קובצי GIF מונפשים",
        GF_ANIMATED_GIFS_PAUSE: "השהה קובצי GIF מונפ",
        GF_SHARES: "# שיתופים",
        VF_LIVE: "שידור חי",
        VF_INSTAGRAM: "Instagram",
        VF_DUPLICATE_VIDEOS: "וידאו כפול",
        VF_ANIMATED_GIFS_PAUSE: "השהה קובצי GIF מונפ",
        PP_ANIMATED_GIFS_POSTS: "קובצי GIF מונפשים",
        PP_ANIMATED_GIFS_PAUSE: "השהה קובצי GIF מונפ",
        NF_BLOCKED_FEED: ["ניוז פיד", "פיד קבוצות", "צפה בפיד סרטונים"],
        GF_BLOCKED_FEED: ["ניוז פיד", "פיד קבוצות", "צפה בפיד סרטונים"],
        VF_BLOCKED_FEED: ["ניוז פיד", "פיד קבוצות", "צפה בפיד סרטונים"],
        MP_BLOCKED_FEED: ["זירת מסחר"],
        PP_BLOCKED_FEED: "",
        OTHER_INFO_BOX_CORONAVIRUS: "וירוס קורונה (תיבת מידע)",
        OTHER_INFO_BOX_CLIMATE_SCIENCE: "מדע האקלים (תיבת מידע)",
        OTHER_INFO_BOX_SUBSCRIBE: "הירשם (תיבת מידע)",
        REELS_TITLE: "Reels",
        DLG_REELS_DESC: "בקרות הפעלה ולולאה.",
        REELS_CONTROLS: "הצג אפשרויות בקרת וידאו",
        REELS_DISABLE_LOOPING: "השבת לולאה",
        DLG_TITLE: "תנקה את הזנות שלי",
        DLG_NF: "ניוז פיד",
        DLG_NF_DESC: "נקה הצעות וקבע כמה קפדני יהיה הפיד.",
        DLG_GF: "פיד קבוצות",
        DLG_GF_DESC: "סדר פידים של קבוצות על-ידי צמצום תוספות ורעש.",
        DLG_VF: "צפה בפיד הסרטונים",
        DLG_VF_DESC: "שמור על פיד הווידאו ממוקד עם פחות חזרות ועומס.",
        DLG_MP: "זירת מסחר",
        DLG_MP_DESC: "סנן מודעות לפי מחיר ומילות מפתח.",
        DLG_PP: "פרופיל / דף",
        DLG_PP_DESC: "התאם מה מוצג בפרופילים ובדפים.",
        DLG_OTHER: "הערות נוספות",
        DLG_OTHER_DESC: "הסתר תיבות נוספות שאינך רוצה.",
        DLG_BLOCK_TEXT_FILTER_TITLE: "מסנן טקסט",
        DLG_BLOCK_NEW_LINE: "(הפרד מילים או ביטויים עם ירידת שורה, ביטויים רגולריים נתמכים)",
        NF_BLOCKED_ENABLED: "מופעל",
        GF_BLOCKED_ENABLED: "מופעל",
        VF_BLOCKED_ENABLED: "מופעל",
        MP_BLOCKED_ENABLED: "מופעל",
        PP_BLOCKED_ENABLED: "מופעל",
        NF_BLOCKED_RE: "ביטויים רגולריים (RegExp)",
        GF_BLOCKED_RE: "ביטויים רגולריים (RegExp)",
        VF_BLOCKED_RE: "ביטויים רגולריים (RegExp)",
        MP_BLOCKED_RE: "ביטויים רגולריים (RegExp)",
        PP_BLOCKED_RE: "ביטויים רגולריים (RegExp)",
        DLG_VERBOSITY: "אפשרויות לפוסטים מוסתרים",
        DLG_PREFERENCES: "העדפות",
        DLG_PREFERENCES_DESC: "תוויות, מיקום, צבעים ושפה.",
        DLG_REPORT_BUG: "דווח על באג",
        DLG_REPORT_BUG_DESC: "צור דוח אבחון לבעיות.",
        DLG_REPORT_BUG_NOTICE: "עזרו לנו לתקן את זה:\n1. גלול כך שהפוסט הבעייתי יהיה גלוי.\n2. לחץ על 'צור דוח' ואז 'העתק דוח'.\n3. לחץ על 'פתח תקלות' והדבק את הדוח לתקלה חדשה.\n4. הוסף תיאור קצר של הבעיה.\n(אנו מסתירים שמות/טקסט, אך אנא בדוק לפני השיתוף!)",
        DLG_REPORT_BUG_GENERATE: "צור דוח",
        DLG_REPORT_BUG_COPY: "העתק דוח",
        DLG_REPORT_BUG_OPEN_ISSUES: "פתח תקלות",
        DLG_REPORT_BUG_STATUS_READY: "הדוח מוכן.",
        DLG_REPORT_BUG_STATUS_COPIED: "הדוח הועתק ללוח.",
        DLG_REPORT_BUG_STATUS_FAILED: "ההעתקה נכשלה. העתק ידנית.",
        DLG_VERBOSITY_CAPTION: "הצג תוית אם מאמר מוסתר",
        VERBOSITY_MESSAGE: [
          "אין תווית",
          "פוסט אחד מוסתר. כלל: ",
          " פוסטים מוסתרים",
          "7 פוסטים מוסתרים ~ (רק בסדר חברים)"
        ],
        VERBOSITY_MESSAGE_COLOUR: "צבע טקסט",
        VERBOSITY_MESSAGE_BG_COLOUR: "צבע הרקע",
        VERBOSITY_DEBUG: 'הדגש פוסטים "מוסתרים"',
        CMF_CUSTOMISATIONS: "התאמות אישיות",
        CMF_BTN_LOCATION: "מיקום כפתור CMF:",
        CMF_BTN_OPTION: [
          "שמאל למטה",
          "ימינה למעלה",
          'מושבת (השתמש ב"הגדרות" בתפריט פקודות סקריפט משתמש)'
        ],
        CMF_DIALOG_LANGUAGE_LABEL: "שפת Clean My Feeds:",
        CMF_DIALOG_LANGUAGE: "עִבְרִית",
        CMF_DIALOG_LANGUAGE_DEFAULT: "השתמש בשפת האתר",
        GM_MENU_SETTINGS: "ההגדרות",
        CMF_DIALOG_LOCATION: "מיקום התפריט הזה:",
        CMF_DIALOG_OPTION: ["צד שמאל", "צד ימין"],
        CMF_BORDER_COLOUR: "צבע גבול",
        DLG_TIPS: "אודות",
        DLG_TIPS_DESC: "קישורי הפרויקט ומידע על המתחזק.",
        DLG_TIPS_CONTENT: "",
        DLG_TIPS_STAR: "אם זה עוזר, כוכב ב-{github} שווה הרבה.",
        DLG_TIPS_THREADS: "אם גם אתם משתמשים ב-Threads במחשב, אני מתחזק גם מסנן בשביל זה: {threads}.",
        DLG_TIPS_FACEBOOK: "בואו להגיד שלום ב-{facebook} - שם אני משתף אמנות ושירה.",
        DLG_TIPS_SITE: "אם רוצים לראות מה אני עושה ברחבי הרשת, {site} הוא המקום הכי טוב להתחיל.",
        DLG_TIPS_CREDITS: "תודה מיוחדת ל-{zbluebugz} על הפרויקט המקורי, ול-{trinhquocviet} על העזרה בתחזוקת הפילטרים בשנת 2025.",
        DLG_TIPS_MAINTAINER_PREFIX: "מהמתחזק:",
        DLG_TIPS_MAINTAINER: "אני מקווה שהסקריפט הזה יעזור לך להחזיר לעצמך את הפיד. אני מבטיח להיות בן ברית במאבק נגד דברים שלא תרצה לראות ברשת.",
        DLG_TIPS_LINK_REPO: "GitHub",
        DLG_TIPS_LINK_FACEBOOK: "עמוד הפייסבוק שלי",
        DLG_TIPS_LINK_SITE: "האתר שלי",
        DLG_TIPS_LINK_THREADS: "Bobbin Threads Filter",
        DLG_TIPS_THANKS: "",
        DLG_BUTTONS: ["שמור", "סגור", "ייצא", "ייבא", "איפוס"],
        DLG_BUTTON_TOOLTIPS: [
          "שומר שינויים בדפדפן הזה. ניקוי נתונים/גלישה פרטית מסירים אותם.",
          "מייצא קובץ גיבוי לשמירה והעברה בין מכשירים.",
          "מייבא קובץ הגדרות לשחזור או להעברה.",
          "מאפס את כל ההגדרות לברירת מחדל."
        ],
        DLG_FB_COLOUR_HINT: "השאר ריק כדי להשתמש בערכת הצבעים של FB"
      };
    }
  });

  // src/i18n/locales/id.ts
  var catalog11;
  var init_id = __esm({
    "src/i18n/locales/id.ts"() {
      "use strict";
      catalog11 = {
        DLG_REGEX_ERROR: "{field}, baris {line}: ekspresi reguler tidak valid untuk {feed}. Perbaiki atau nonaktifkan pencocokan ekspresi reguler untuk feed tersebut.",
        DLG_REGEX_IMPORT_ERROR: "Impor ditolak. Pengaturan Anda saat ini tetap tersimpan.",
        DLG_REGEX_SAVED_ERROR: "Ekspresi reguler tersimpan yang tidak valid diabaikan. Filter lain tetap aktif.",
        LANGUAGE_DIRECTION: "ltr",
        SPONSORED: "Bersponsor",
        NF_TABLIST_STORIES_REELS_ROOMS: 'Kotak daftar tab "Cerita | Reels | Forum"',
        NF_STORIES: "Cerita",
        NF_TOP_CARDS_PAGES: "Kartu teratas (untuk Halaman)",
        NF_META_AI: "Coba Meta AI",
        NF_META_AI_PROMPTS: "Saran prompt Meta AI",
        NF_AI_INFO_POSTS: 'Postingan berlabel "AI info"',
        NF_HIDE_VERIFIED_BADGE: "Sembunyikan lencana terverifikasi",
        NF_FILTER_VERIFIED_BADGE: "Filter akun terverifikasi",
        NF_AI_SIDE_PANELS: "AI di panel samping",
        NF_SURVEY: "Survei",
        NF_FRIEND_REQUESTS: "Permintaan pertemanan (bilah sisi kanan)",
        DLG_FRIEND_REQUESTS_DESC: "Sembunyikan panel permintaan pertemanan di bilah sisi kanan Kabar Beranda.",
        NF_PEOPLE_YOU_MAY_KNOW: "Orang yang Mungkin Anda Kenal",
        NF_PAID_PARTNERSHIP: "Kemitraan berbayar",
        NF_SPONSORED_PAID: "Disponsori · Dibayar oleh ______",
        NF_SUGGESTIONS: "Saran / Rekomendasi",
        NF_FOLLOW: "Ikuti",
        NF_PARTICIPATE: "Berpartisipasi",
        NF_REELS_SHORT_VIDEOS: "Reels dan Video Pendek",
        NF_SHORT_REEL_VIDEO: "Reel/video pendek",
        NF_EVENTS_YOU_MAY_LIKE: "Acara yang mungkin Anda sukai",
        NF_ANIMATED_GIFS_POSTS: "GIF animasi",
        NF_ANIMATED_GIFS_PAUSE: "Jeda GIF animasi",
        NF_SHARES: "# Kali dibagikan",
        NF_LIKES_MAXIMUM: "Jumlah maksimum Suka",
        GF_PAID_PARTNERSHIP: "Kemitraan berbayar",
        GF_SUGGESTIONS: "Saran / Rekomendasi",
        GF_SHORT_REEL_VIDEO: "Reel/video pendek",
        GF_ANIMATED_GIFS_POSTS: "GIF animasi",
        GF_ANIMATED_GIFS_PAUSE: "Jeda GIF animasi",
        GF_SHARES: "# Kali dibagikan",
        VF_LIVE: "LANGSUNG",
        VF_INSTAGRAM: "Instagram",
        VF_DUPLICATE_VIDEOS: "Video duplikat",
        VF_ANIMATED_GIFS_PAUSE: "Jeda GIF animasi",
        PP_ANIMATED_GIFS_POSTS: "GIF animasi",
        PP_ANIMATED_GIFS_PAUSE: "Jeda GIF animasi",
        NF_BLOCKED_FEED: ["Umpan Berita", "Umpan Grup", "Umpan Video"],
        GF_BLOCKED_FEED: ["Umpan Berita", "Umpan Grup", "Umpan Video"],
        VF_BLOCKED_FEED: ["Umpan Berita", "Umpan Grup", "Umpan Video"],
        MP_BLOCKED_FEED: ["Umpan Marketplace"],
        PP_BLOCKED_FEED: "",
        OTHER_INFO_BOX_CORONAVIRUS: "Virus Corona (kotak informasi)",
        OTHER_INFO_BOX_CLIMATE_SCIENCE: "Ilmu iklim (kotak informasi)",
        OTHER_INFO_BOX_SUBSCRIBE: "Berlangganan (kotak informasi)",
        REELS_TITLE: "Reels",
        DLG_REELS_DESC: "Kontrol pemutaran dan pengulangan.",
        REELS_CONTROLS: "Tampilkan kontrol video",
        REELS_DISABLE_LOOPING: "Nonaktifkan pengulangan",
        DLG_TITLE: "Bersihkan feed saya",
        DLG_NF: "Umpan Berita",
        DLG_NF_DESC: "Bersihkan saran dan tentukan seberapa ketat feed.",
        DLG_GF: "Umpan Grup",
        DLG_GF_DESC: "Rapikan feed grup dengan mengurangi hal yang berlebihan dan bising.",
        DLG_VF: "Umpan Video",
        DLG_VF_DESC: "Jaga feed video tetap fokus dengan mengurangi pengulangan dan kekacauan.",
        DLG_MP: "Umpan Marketplace",
        DLG_MP_DESC: "Saring listing berdasarkan harga dan kata kunci.",
        DLG_PP: "Profil / Halaman",
        DLG_PP_DESC: "Atur apa yang tampil di profil dan halaman.",
        DLG_OTHER: "Catatan tambahan",
        DLG_OTHER_DESC: "Sembunyikan kotak tambahan yang tidak Anda inginkan.",
        DLG_BLOCK_TEXT_FILTER_TITLE: "Filter teks",
        DLG_BLOCK_NEW_LINE: "(Pisahkan kata atau frasa dengan jeda baris, Ekspresi Reguler didukung)",
        NF_BLOCKED_ENABLED: "Diaktifkan",
        GF_BLOCKED_ENABLED: "Diaktifkan",
        VF_BLOCKED_ENABLED: "Diaktifkan",
        MP_BLOCKED_ENABLED: "Diaktifkan",
        PP_BLOCKED_ENABLED: "Diaktifkan",
        NF_BLOCKED_RE: "Ekspresi Reguler (RegExp)",
        GF_BLOCKED_RE: "Ekspresi Reguler (RegExp)",
        VF_BLOCKED_RE: "Ekspresi Reguler (RegExp)",
        MP_BLOCKED_RE: "Ekspresi Reguler (RegExp)",
        PP_BLOCKED_RE: "Ekspresi Reguler (RegExp)",
        DLG_VERBOSITY: "Opsi untuk Postingan Tersembunyi",
        DLG_PREFERENCES: "Preferensi",
        DLG_PREFERENCES_DESC: "Label, penempatan, warna, dan bahasa.",
        DLG_REPORT_BUG: "Laporkan bug",
        DLG_REPORT_BUG_DESC: "Buat laporan diagnostik untuk masalah.",
        DLG_REPORT_BUG_NOTICE: "Bantu kami memperbaikinya:\n1. Gulir agar postingan yang bermasalah terlihat.\n2. Klik 'Buat laporan' lalu 'Salin laporan'.\n3. Klik 'Buka isu' dan tempel laporan ke dalam isu baru.\n4. Tambahkan deskripsi singkat tentang masalahnya.\n(Kami menyamarkan nama/teks, tetapi harap tinjau sebelum membagikan!)",
        DLG_REPORT_BUG_GENERATE: "Buat laporan",
        DLG_REPORT_BUG_COPY: "Salin laporan",
        DLG_REPORT_BUG_OPEN_ISSUES: "Buka isu",
        DLG_REPORT_BUG_STATUS_READY: "Laporan siap.",
        DLG_REPORT_BUG_STATUS_COPIED: "Laporan disalin ke clipboard.",
        DLG_REPORT_BUG_STATUS_FAILED: "Gagal menyalin. Salin manual.",
        DLG_VERBOSITY_CAPTION: "Tampilkan label jika kiriman disembunyikan",
        VERBOSITY_MESSAGE: [
          "tanpa label",
          "Pos disembunyikan. Aturan: ",
          " postingan disembunyikan",
          "7 postingan disembunyikan ~ (hanya di Feed Grup)"
        ],
        VERBOSITY_MESSAGE_COLOUR: "Warna teks",
        VERBOSITY_MESSAGE_BG_COLOUR: "Warna latar belakang",
        VERBOSITY_DEBUG: 'Sorot postingan "tersembunyi"',
        CMF_CUSTOMISATIONS: "Kustomisasi",
        CMF_BTN_LOCATION: "Lokasi tombol CMF:",
        CMF_BTN_OPTION: [
          "kiri bawah",
          "kanan atas",
          'dinonaktifkan (gunakan "Pengaturan" di menu Perintah Skrip Pengguna)'
        ],
        CMF_DIALOG_LANGUAGE_LABEL: "Bahasa Clean My Feeds:",
        CMF_DIALOG_LANGUAGE: "Bahasa Indonesia",
        CMF_DIALOG_LANGUAGE_DEFAULT: "Gunakan bahasa situs",
        GM_MENU_SETTINGS: "Pengaturan",
        CMF_DIALOG_LOCATION: "Lokasi menu ini:",
        CMF_DIALOG_OPTION: ["sisi kiri", "sisi kanan"],
        CMF_BORDER_COLOUR: "Warna perbatasan",
        DLG_TIPS: "Tentang",
        DLG_TIPS_DESC: "Tautan proyek dan info pengelola.",
        DLG_TIPS_CONTENT: "",
        DLG_TIPS_STAR: "Jika ini membantu, bintang di {github} sangat berarti.",
        DLG_TIPS_THREADS: "Kalau Anda juga memakai Threads di desktop, saya juga mengelola filter untuk itu: {threads}.",
        DLG_TIPS_FACEBOOK: "Sapa di {facebook} - saya berbagi karya seni dan puisi di sana.",
        DLG_TIPS_SITE: "Jika ingin melihat apa yang saya lakukan di web, {site} adalah tempat terbaik untuk mulai.",
        DLG_TIPS_CREDITS: "Terima kasih khusus kepada {zbluebugz} untuk proyek asli, dan kepada {trinhquocviet} karena membantu merawat filter pada tahun 2025.",
        DLG_TIPS_MAINTAINER_PREFIX: "Dari pengelola:",
        DLG_TIPS_MAINTAINER: "Saya harap skrip ini membantu Anda merebut kembali feed Anda. Saya berjanji menjadi sekutu Anda melawan hal-hal yang tidak ingin Anda lihat online.",
        DLG_TIPS_LINK_REPO: "GitHub",
        DLG_TIPS_LINK_FACEBOOK: "Facebook saya",
        DLG_TIPS_LINK_SITE: "situs saya",
        DLG_TIPS_LINK_THREADS: "Bobbin Threads Filter",
        DLG_TIPS_THANKS: "",
        DLG_BUTTONS: ["Simpan", "Tutup", "Ekspor", "Impor", "Reset"],
        DLG_BUTTON_TOOLTIPS: [
          "Menyimpan perubahan di browser ini. Hapus data/privat menghapusnya.",
          "Ekspor file cadangan untuk menyimpan dan memindahkan antar perangkat.",
          "Impor file pengaturan untuk memulihkan atau memindahkan.",
          "Atur ulang semua pengaturan ke default."
        ],
        DLG_FB_COLOUR_HINT: "Biarkan kosong untuk menggunakan skema warna FB"
      };
    }
  });

  // src/i18n/locales/it.ts
  var catalog12;
  var init_it = __esm({
    "src/i18n/locales/it.ts"() {
      "use strict";
      catalog12 = {
        DLG_REGEX_ERROR: "{field}, riga {line}: espressione regolare non valida per {feed}. Correggila o disattiva le espressioni regolari per quel feed.",
        DLG_REGEX_IMPORT_ERROR: "Importazione rifiutata. Le impostazioni attuali sono state mantenute.",
        DLG_REGEX_SAVED_ERROR: "Un’espressione regolare salvata non valida è stata ignorata. Gli altri filtri restano attivi.",
        LANGUAGE_DIRECTION: "ltr",
        SPONSORED: "Sponsorizzato",
        NF_TABLIST_STORIES_REELS_ROOMS: 'Casella di riepilogo della scheda "Storie | Reels | Stanze"',
        NF_STORIES: "Storie",
        NF_TOP_CARDS_PAGES: "Schede principali (per Pagine)",
        NF_META_AI: "Prova Meta AI",
        NF_META_AI_PROMPTS: "Suggerimenti di prompt di Meta AI",
        NF_AI_INFO_POSTS: 'Post contrassegnati con "AI info"',
        NF_HIDE_VERIFIED_BADGE: "Nascondi badge verificati",
        NF_FILTER_VERIFIED_BADGE: "Filtra account verificati",
        NF_AI_SIDE_PANELS: "IA nei pannelli laterali",
        NF_SURVEY: "Sondaggio",
        NF_FRIEND_REQUESTS: "Richieste di amicizia (barra laterale destra)",
        DLG_FRIEND_REQUESTS_DESC: "Nascondi il riquadro delle richieste di amicizia nella barra laterale destra del feed.",
        NF_PEOPLE_YOU_MAY_KNOW: "Persone che potresti conoscere",
        NF_PAID_PARTNERSHIP: "Partnership pubblicizzata",
        NF_SPONSORED_PAID: "Sponsorizzato · Finanziato da ______",
        NF_SUGGESTIONS: "Suggerimenti / Raccomandazioni",
        NF_FOLLOW: "Segui",
        NF_PARTICIPATE: "Partecipare",
        NF_REELS_SHORT_VIDEOS: "Reel e video brevi",
        NF_SHORT_REEL_VIDEO: "Bobina/breve video",
        NF_EVENTS_YOU_MAY_LIKE: "Eventi che potrebbero piacerti",
        NF_ANIMATED_GIFS_POSTS: "GIF animate",
        NF_ANIMATED_GIFS_PAUSE: "Metti in pausa le GIF animate",
        NF_SHARES: "Condivisioni: #",
        NF_LIKES_MAXIMUM: "Numero massimo di Mi piace",
        GF_PAID_PARTNERSHIP: "Partnership pubblicizzata",
        GF_SUGGESTIONS: "Suggerimenti / Raccomandazioni",
        GF_SHORT_REEL_VIDEO: "Bobina/breve video",
        GF_ANIMATED_GIFS_POSTS: "GIF animate",
        GF_ANIMATED_GIFS_PAUSE: "Metti in pausa le GIF animate",
        GF_SHARES: "Condivisioni: #",
        VF_LIVE: "IN DIRETTA",
        VF_INSTAGRAM: "Instagram",
        VF_DUPLICATE_VIDEOS: "Video duplicato",
        VF_ANIMATED_GIFS_PAUSE: "Metti in pausa le GIF animate",
        PP_ANIMATED_GIFS_POSTS: "GIF animate",
        PP_ANIMATED_GIFS_PAUSE: "Metti in pausa le GIF animate",
        NF_BLOCKED_FEED: ["Feed di notizie", "Feed di gruppo", "Feed di video"],
        GF_BLOCKED_FEED: ["Feed di notizie", "Feed di gruppo", "Feed di video"],
        VF_BLOCKED_FEED: ["Feed di notizie", "Feed di gruppo", "Feed di video"],
        MP_BLOCKED_FEED: ["Feed id Marketplace"],
        PP_BLOCKED_FEED: "",
        OTHER_INFO_BOX_CORONAVIRUS: "Coronavirus (casella informativa)",
        OTHER_INFO_BOX_CLIMATE_SCIENCE: "Scienza del clima (casella informativa)",
        OTHER_INFO_BOX_SUBSCRIBE: "Iscriviti (casella informativa)",
        REELS_TITLE: "Reels",
        DLG_REELS_DESC: "Controlli di riproduzione e loop.",
        REELS_CONTROLS: "Mostra controlli video",
        REELS_DISABLE_LOOPING: "Disattiva ripetizione",
        DLG_TITLE: "Pulisci i miei feed",
        DLG_NF: "Feed di notizie",
        DLG_NF_DESC: "Ripulisci i suggerimenti e imposta quanto è severo il feed.",
        DLG_GF: "Feed di gruppo",
        DLG_GF_DESC: "Riordina i feed dei gruppi riducendo extra e rumore.",
        DLG_VF: "Feed di video",
        DLG_VF_DESC: "Rendi il feed video più pulito riducendo ripetizioni e disordine.",
        DLG_MP: "Feed id Marketplace",
        DLG_MP_DESC: "Filtra gli annunci per prezzo e parole chiave.",
        DLG_PP: "Profilo / Pagina",
        DLG_PP_DESC: "Regola cosa appare su profili e pagine.",
        DLG_OTHER: "Note aggiuntive",
        DLG_OTHER_DESC: "Nascondi riquadri extra che non vuoi.",
        DLG_BLOCK_TEXT_FILTER_TITLE: "Filtro di testo",
        DLG_BLOCK_NEW_LINE: "(Separa parole o frasi con un'interruzione di riga, le espressioni regolari sono supportate)",
        NF_BLOCKED_ENABLED: "Abilita opzione",
        GF_BLOCKED_ENABLED: "Abilita opzione",
        VF_BLOCKED_ENABLED: "Abilita opzione",
        MP_BLOCKED_ENABLED: "Abilita opzione",
        PP_BLOCKED_ENABLED: "Abilita opzione",
        NF_BLOCKED_RE: "Espressioni regolari (RegExp)",
        GF_BLOCKED_RE: "Espressioni regolari (RegExp)",
        VF_BLOCKED_RE: "Espressioni regolari (RegExp)",
        MP_BLOCKED_RE: "Espressioni regolari (RegExp)",
        PP_BLOCKED_RE: "Espressioni regolari (RegExp)",
        DLG_VERBOSITY: "Opzioni per post nascosti",
        DLG_PREFERENCES: "Preferenze",
        DLG_PREFERENCES_DESC: "Etichette, posizione, colori e lingua.",
        DLG_REPORT_BUG: "Segnala un bug",
        DLG_REPORT_BUG_DESC: "Genera un report diagnostico.",
        DLG_REPORT_BUG_NOTICE: "Aiutaci a risolvere il problema:\n1. Scorri in modo che il post problematico sia visibile.\n2. Clicca su 'Genera report' poi su 'Copia report'.\n3. Clicca su 'Apri segnalazioni' e incolla il report in una nuova segnalazione.\n4. Aggiungi una breve descrizione del problema.\n(Oscuriamo nomi/testo, ma controlla prima di condividere!)",
        DLG_REPORT_BUG_GENERATE: "Genera report",
        DLG_REPORT_BUG_COPY: "Copia report",
        DLG_REPORT_BUG_OPEN_ISSUES: "Apri segnalazioni",
        DLG_REPORT_BUG_STATUS_READY: "Report pronto.",
        DLG_REPORT_BUG_STATUS_COPIED: "Report copiato negli appunti.",
        DLG_REPORT_BUG_STATUS_FAILED: "Copia non riuscita. Copia manualmente.",
        DLG_VERBOSITY_CAPTION: "Mostrare un'etichetta se un post è nascosto",
        VERBOSITY_MESSAGE: [
          "nessuna etichetta",
          "Post nascosto. Regola: ",
          " post nascosti",
          "7 post nascosti ~ (solo nel Feed di Gruppi)"
        ],
        VERBOSITY_MESSAGE_COLOUR: "Colore del testo",
        VERBOSITY_MESSAGE_BG_COLOUR: "Colore di sfondo",
        VERBOSITY_DEBUG: 'Evidenzia i post "nascosti"',
        CMF_CUSTOMISATIONS: "Personalizzazioni",
        CMF_BTN_LOCATION: "Posizione del pulsante CMF:",
        CMF_BTN_OPTION: [
          "in basso a sinistra",
          "in alto a destra",
          'disabilitato (usa "Impostazioni" nel menu Comandi script utente)'
        ],
        CMF_DIALOG_LANGUAGE_LABEL: "Lingua di Clean My Feeds:",
        CMF_DIALOG_LANGUAGE: "Italiano",
        CMF_DIALOG_LANGUAGE_DEFAULT: "Usa la lingua del sito",
        GM_MENU_SETTINGS: "Impostazioni",
        CMF_DIALOG_LOCATION: "Posizione di questo menu:",
        CMF_DIALOG_OPTION: ["lato sinistro", "lato destro"],
        CMF_BORDER_COLOUR: "Colore del bordo",
        DLG_TIPS: "Info",
        DLG_TIPS_DESC: "Link al progetto e info del maintainer.",
        DLG_TIPS_CONTENT: "",
        DLG_TIPS_STAR: "Se ti è utile, una stella su {github} significa molto.",
        DLG_TIPS_THREADS: "Se usi Threads anche da desktop, mantengo anche un filtro per quello: {threads}.",
        DLG_TIPS_FACEBOOK: "Passa a salutarmi su {facebook} - lì condivido la mia arte e poesia.",
        DLG_TIPS_SITE: "Se vuoi vedere cosa faccio in giro per il web, {site} è il posto migliore da cui partire.",
        DLG_TIPS_CREDITS: "Un grazie speciale a {zbluebugz} per il progetto originale e a {trinhquocviet} per l'aiuto con la manutenzione dei filtri nel 2025.",
        DLG_TIPS_MAINTAINER_PREFIX: "Dal maintainer:",
        DLG_TIPS_MAINTAINER: "Spero che questo script ti aiuti a riprenderti il tuo feed. Prometto di essere il tuo alleato nella lotta contro ciò che non vuoi vedere online.",
        DLG_TIPS_LINK_REPO: "GitHub",
        DLG_TIPS_LINK_FACEBOOK: "la mia pagina Facebook",
        DLG_TIPS_LINK_SITE: "il mio sito",
        DLG_TIPS_LINK_THREADS: "Bobbin Threads Filter",
        DLG_TIPS_THANKS: "",
        DLG_BUTTONS: ["Salva", "Chiudi", "Esportare", "Importare", "Ripristina"],
        DLG_BUTTON_TOOLTIPS: [
          "Salva le modifiche in questo browser. Cancellare dati/privato le rimuove.",
          "Esporta un file di backup per conservarle e spostarle tra dispositivi.",
          "Importa un file di impostazioni per ripristinare o trasferire.",
          "Reimposta tutte le impostazioni ai valori predefiniti."
        ],
        DLG_FB_COLOUR_HINT: "Lascia vuoto per usare la combinazione di colori di FB"
      };
    }
  });

  // src/i18n/locales/ja.ts
  var catalog13;
  var init_ja = __esm({
    "src/i18n/locales/ja.ts"() {
      "use strict";
      catalog13 = {
        DLG_REGEX_ERROR: "{field}の{line}行目：{feed}で使用する正規表現が無効です。修正するか、そのフィードの正規表現による照合をオフにしてください。",
        DLG_REGEX_IMPORT_ERROR: "インポートを拒否しました。現在の設定は保持されています。",
        DLG_REGEX_SAVED_ERROR: "保存済みの無効な正規表現をスキップしました。他のフィルターは引き続き有効です。",
        LANGUAGE_DIRECTION: "ltr",
        SPONSORED: "広告",
        NF_TABLIST_STORIES_REELS_ROOMS: "「Stories | Reels | Rooms」タブのリストボックス",
        NF_STORIES: "Stories",
        NF_TOP_CARDS_PAGES: "トップカード（ページ向け）",
        NF_META_AI: "Meta AI を試す",
        NF_META_AI_PROMPTS: "Meta AI のプロンプト候補",
        NF_AI_INFO_POSTS: "「AI info」ラベル付きの投稿",
        NF_HIDE_VERIFIED_BADGE: "認証バッジを非表示",
        NF_FILTER_VERIFIED_BADGE: "認証済みアカウントをフィルター",
        NF_AI_SIDE_PANELS: "サイドパネルのAI",
        NF_SURVEY: "アンケート",
        NF_FRIEND_REQUESTS: "友達リクエスト（右サイドバー）",
        DLG_FRIEND_REQUESTS_DESC: "ニュースフィードの右サイドバーにある友達リクエストのパネルを非表示にします。",
        NF_PEOPLE_YOU_MAY_KNOW: "あなたが知っているかもしれない人々",
        NF_PAID_PARTNERSHIP: "有償パートナーシップ",
        NF_SPONSORED_PAID: "後援 · ______ による支払い",
        NF_SUGGESTIONS: "提案/推奨事項",
        NF_FOLLOW: "フォロー",
        NF_PARTICIPATE: "参加する",
        NF_REELS_SHORT_VIDEOS: "リールとショート動画",
        NF_SHORT_REEL_VIDEO: "リール/ショートビデオ",
        NF_EVENTS_YOU_MAY_LIKE: "おすすめのイベント",
        NF_ANIMATED_GIFS_POSTS: "アニメーション GIF",
        NF_ANIMATED_GIFS_PAUSE: "アニメーション GIF を一時停止する",
        NF_SHARES: "シェア#件",
        NF_LIKES_MAXIMUM: "「いいね！」の最大数",
        GF_PAID_PARTNERSHIP: "有償パートナーシップ",
        GF_SUGGESTIONS: "提案/推奨事項",
        GF_SHORT_REEL_VIDEO: "リールとショートビデオ",
        GF_ANIMATED_GIFS_POSTS: "アニメーション GIF",
        GF_ANIMATED_GIFS_PAUSE: "アニメーション GIF を一時停止する",
        GF_SHARES: "シェア#件",
        VF_LIVE: "ライブ",
        VF_INSTAGRAM: "Instagram",
        VF_DUPLICATE_VIDEOS: "重複する動画",
        VF_ANIMATED_GIFS_PAUSE: "アニメーション GIF を一時停止する",
        PP_ANIMATED_GIFS_POSTS: "アニメーション GIF",
        PP_ANIMATED_GIFS_PAUSE: "アニメーション GIF を一時停止する",
        NF_BLOCKED_FEED: ["ニュースフィード", "グループ フィード", "動画フィード"],
        GF_BLOCKED_FEED: ["ニュースフィード", "グループ フィード", "動画フィード"],
        VF_BLOCKED_FEED: ["ニュースフィード", "グループ フィード", "動画フィード"],
        MP_BLOCKED_FEED: ["マーケットプレイス フィード"],
        PP_BLOCKED_FEED: "",
        OTHER_INFO_BOX_CORONAVIRUS: "コロナウイルス（インフォメーションボックス）",
        OTHER_INFO_BOX_CLIMATE_SCIENCE: "気候科学（情報ボックス）",
        OTHER_INFO_BOX_SUBSCRIBE: "購読する（情報ボックス）",
        REELS_TITLE: "リール動画",
        DLG_REELS_DESC: "再生とループのコントロール。",
        REELS_CONTROLS: "ビデオコントロールを表示",
        REELS_DISABLE_LOOPING: "ループの無効化",
        DLG_TITLE: "フィードをクリーンアップ",
        DLG_NF: "ニュースフィード",
        DLG_NF_DESC: "おすすめを整理し、フィードの厳しさを調整します。",
        DLG_GF: "グループ フィード",
        DLG_GF_DESC: "グループのフィードを整理して余計なものやノイズを減らします。",
        DLG_VF: "動画フィード",
        DLG_VF_DESC: "動画フィードの重複やノイズを減らして見やすくします。",
        DLG_MP: "マーケットプレイス フィード",
        DLG_MP_DESC: "価格やキーワードで出品を絞り込みます。",
        DLG_PP: "プロフィール / ページ",
        DLG_PP_DESC: "プロフィールやページに表示される内容を調整します。",
        DLG_OTHER: "補足メモ",
        DLG_OTHER_DESC: "不要な追加ボックスを非表示にします。",
        DLG_BLOCK_TEXT_FILTER_TITLE: "テキストフィルター",
        DLG_BLOCK_NEW_LINE: "(単語やフレーズを改行で区切ってください。正規表現がサポートされています)",
        NF_BLOCKED_ENABLED: "有効化",
        GF_BLOCKED_ENABLED: "有効化",
        VF_BLOCKED_ENABLED: "有効化",
        MP_BLOCKED_ENABLED: "有効化",
        PP_BLOCKED_ENABLED: "有効化",
        NF_BLOCKED_RE: "正規表現 (RegExp)",
        GF_BLOCKED_RE: "正規表現 (RegExp)",
        VF_BLOCKED_RE: "正規表現 (RegExp)",
        MP_BLOCKED_RE: "正規表現 (RegExp)",
        PP_BLOCKED_RE: "正規表現 (RegExp)",
        DLG_VERBOSITY: "非表示投稿のオプション",
        DLG_PREFERENCES: "設定",
        DLG_PREFERENCES_DESC: "ラベル、配置、色、言語。",
        DLG_REPORT_BUG: "バグを報告",
        DLG_REPORT_BUG_DESC: "問題の診断レポートを作成します。",
        DLG_REPORT_BUG_NOTICE: "修正にご協力ください：\n1. 問題のある投稿が表示されるようにスクロールします。\n2. 'レポート作成'をクリックし、次に'レポートをコピー'をクリックします。\n3. 'Issue を開く'をクリックし、新しいIssueにレポートを貼り付けます。\n4. 問題の短い説明を追加してください。\n(名前やテキストは伏せ字にしますが、共有前に確認してください！)",
        DLG_REPORT_BUG_GENERATE: "レポート作成",
        DLG_REPORT_BUG_COPY: "レポートをコピー",
        DLG_REPORT_BUG_OPEN_ISSUES: "Issue を開く",
        DLG_REPORT_BUG_STATUS_READY: "レポートが用意できました。",
        DLG_REPORT_BUG_STATUS_COPIED: "レポートをコピーしました。",
        DLG_REPORT_BUG_STATUS_FAILED: "コピーに失敗しました。手動でコピーしてください。",
        DLG_VERBOSITY_CAPTION: "投稿が非表示の場合にラベルを表示する",
        VERBOSITY_MESSAGE: [
          "ラベルなし",
          "投稿を非表示にしました。 ルール： ",
          " 件の投稿が非表示",
          "7件の投稿が非表示 ~ (グループフィードのみ)"
        ],
        VERBOSITY_MESSAGE_COLOUR: "テキストの色",
        VERBOSITY_MESSAGE_BG_COLOUR: "背景色",
        VERBOSITY_DEBUG: "「非表示」の投稿を強調表示する",
        CMF_CUSTOMISATIONS: "カスタマイズ",
        CMF_BTN_LOCATION: "CMFボタンの位置:",
        CMF_BTN_OPTION: [
          "下左",
          "上右",
          "無効 ([ユーザー スクリプト コマンド] メニューの [設定] を使用)"
        ],
        CMF_DIALOG_LANGUAGE_LABEL: "Clean My Feedsの言語:",
        CMF_DIALOG_LANGUAGE: "日本語",
        CMF_DIALOG_LANGUAGE_DEFAULT: "サイトの言語を使用",
        GM_MENU_SETTINGS: "設定",
        CMF_DIALOG_LOCATION: "このメニューの位置:",
        CMF_DIALOG_OPTION: ["左側", "右側"],
        CMF_BORDER_COLOUR: "ボーダーカラー",
        DLG_TIPS: "概要",
        DLG_TIPS_DESC: "プロジェクトリンクとメンテナ情報。",
        DLG_TIPS_CONTENT: "",
        DLG_TIPS_STAR: "役に立ったら {github} のスターが励みになります。",
        DLG_TIPS_THREADS: "Threads をデスクトップでも使っているなら、そちら向けのフィルターもメンテナンスしています: {threads}。",
        DLG_TIPS_FACEBOOK: "{facebook}で声をかけてください - そこでアートと詩を共有しています。",
        DLG_TIPS_SITE: "活動をまとめて見たいなら、{site}がいちばんの入口です。",
        DLG_TIPS_CREDITS: "元のプロジェクトの {zbluebugz} と、2025年にフィルター保守を手伝ってくれた {trinhquocviet} に特別な感謝を。",
        DLG_TIPS_MAINTAINER_PREFIX: "メンテナより：",
        DLG_TIPS_MAINTAINER: "このスクリプトがあなたのフィードを取り戻す助けになれば嬉しいです。オンラインで見たくないものと戦うあなたの味方でいると約束します。",
        DLG_TIPS_LINK_REPO: "GitHub",
        DLG_TIPS_LINK_FACEBOOK: "私のFacebook",
        DLG_TIPS_LINK_SITE: "私のサイト",
        DLG_TIPS_LINK_THREADS: "Bobbin Threads Filter",
        DLG_TIPS_THANKS: "",
        DLG_BUTTONS: ["セーブ", "クローズ", "輸出する", "輸入", "リセット"],
        DLG_BUTTON_TOOLTIPS: [
          "このブラウザに保存します。データ削除/プライベートで消えます。",
          "バックアップ用ファイルを書き出し、端末間で移行できます。",
          "設定ファイルを読み込み、復元または移行します。",
          "すべての設定を初期化します。"
        ],
        DLG_FB_COLOUR_HINT: "空白のままにすると、FB の配色が使用されます"
      };
    }
  });

  // src/i18n/locales/lv.ts
  var catalog14;
  var init_lv = __esm({
    "src/i18n/locales/lv.ts"() {
      "use strict";
      catalog14 = {
        DLG_REGEX_ERROR: "{field}, {line}. rinda: nederīga regulārā izteiksme plūsmai {feed}. Izlabojiet to vai izslēdziet regulāro izteiksmju izmantošanu šai plūsmai.",
        DLG_REGEX_IMPORT_ERROR: "Importēšana noraidīta. Pašreizējie iestatījumi tika saglabāti.",
        DLG_REGEX_SAVED_ERROR: "Nederīga saglabāta regulārā izteiksme tika izlaista. Pārējie filtri paliek aktīvi.",
        LANGUAGE_DIRECTION: "ltr",
        SPONSORED: "Apmaksāta reklāma",
        NF_TABLIST_STORIES_REELS_ROOMS: 'Cilnes "Stāsti | Video rullīši | Rooms" sarakstlodziņš',
        NF_STORIES: "Stāsti",
        NF_TOP_CARDS_PAGES: "Augšējās kartītes (lapām)",
        NF_META_AI: "Izmēģiniet Meta AI",
        NF_META_AI_PROMPTS: "Meta AI uzvedņu ieteikumi",
        NF_AI_INFO_POSTS: 'Ziņas ar atzīmi "AI info"',
        NF_HIDE_VERIFIED_BADGE: "Slēpt verificētās nozīmītes",
        NF_FILTER_VERIFIED_BADGE: "Filtrēt verificētos kontus",
        NF_AI_SIDE_PANELS: "AI sānu paneļos",
        NF_SURVEY: "Aptauja",
        NF_FRIEND_REQUESTS: "Draudzības uzaicinājumi (labā sānjosla)",
        DLG_FRIEND_REQUESTS_DESC: "Paslēpt draudzības uzaicinājumu paneli ziņu plūsmas labajā sānjoslā.",
        NF_PEOPLE_YOU_MAY_KNOW: "Cilvēki, kurus tu varētu pazīt",
        NF_PAID_PARTNERSHIP: "Apmaksāta sadarbība",
        NF_SPONSORED_PAID: "Apmaksāta reklāma · Apmaksā ______",
        NF_SUGGESTIONS: "Ieteikumi",
        NF_FOLLOW: "Sekot",
        NF_PARTICIPATE: "Piedalīties",
        NF_REELS_SHORT_VIDEOS: "Reels un īsi videoklipi",
        NF_SHORT_REEL_VIDEO: "Ruļļa/īss video",
        NF_EVENTS_YOU_MAY_LIKE: "Notikumi, kas jums varētu patikt",
        NF_ANIMATED_GIFS_POSTS: "Animētos GIF",
        NF_ANIMATED_GIFS_PAUSE: "Apturiet animētos GIF",
        NF_SHARES: "# dalījās",
        NF_LIKES_MAXIMUM: "Maksimālais atzīmju Patīk skaits",
        GF_PAID_PARTNERSHIP: "Apmaksāta sadarbība",
        GF_SUGGESTIONS: "Ieteikumi",
        GF_SHORT_REEL_VIDEO: "Ruļļa/īss video",
        GF_ANIMATED_GIFS_POSTS: "Animētos GIF",
        GF_ANIMATED_GIFS_PAUSE: "Apturiet animētos GIF",
        GF_SHARES: "# dalījās",
        VF_LIVE: "TIEŠRAIDE",
        VF_INSTAGRAM: "Instagram",
        VF_DUPLICATE_VIDEOS: "Dublētais video",
        VF_ANIMATED_GIFS_PAUSE: "Apturiet animētos GIF",
        PP_ANIMATED_GIFS_POSTS: "Animētos GIF",
        PP_ANIMATED_GIFS_PAUSE: "Apturiet animētos GIF",
        NF_BLOCKED_FEED: ["Ziņu plūsma", "Grupu plūsma", "Video plūsma"],
        GF_BLOCKED_FEED: ["Ziņu plūsma", "Grupu plūsma", "Video plūsma"],
        VF_BLOCKED_FEED: ["Ziņu plūsma", "Grupu plūsma", "Video plūsma"],
        MP_BLOCKED_FEED: ["Marketplace"],
        PP_BLOCKED_FEED: "",
        OTHER_INFO_BOX_CORONAVIRUS: "Koronavīruss (informācijas lodziņš)",
        OTHER_INFO_BOX_CLIMATE_SCIENCE: "Klimata zinātne (informācijas lodziņš)",
        OTHER_INFO_BOX_SUBSCRIBE: "Abonēt (informācijas lodziņš)",
        REELS_TITLE: "Reels",
        DLG_REELS_DESC: "Atskaņošanas un cikla kontrole.",
        REELS_CONTROLS: "Rādīt video vadīklus",
        REELS_DISABLE_LOOPING: "Atspējot cilpotošanu",
        DLG_TITLE: "Tīrīt manas plūsmas",
        DLG_NF: "Ziņu plūsma",
        DLG_NF_DESC: "Sakārto ieteikumus un nosaki, cik stingrai jābūt plūsmai.",
        DLG_GF: "Grupu plūsma",
        DLG_GF_DESC: "Sakārto grupu plūsmas, mazinot lieko un troksni.",
        DLG_VF: "Video plūsma",
        DLG_VF_DESC: "Uzturi video plūsmu fokusētu, samazinot atkārtojumus un jucekli.",
        DLG_MP: "Marketplace",
        DLG_MP_DESC: "Filtrē sludinājumus pēc cenas un atslēgvārdiem.",
        DLG_PP: "Profils / Lapa",
        DLG_PP_DESC: "Pielāgo, kas redzams profilos un lapās.",
        DLG_OTHER: "Papildu piezīmes",
        DLG_OTHER_DESC: "Paslēp papildu lodziņus, kurus nevēlaties.",
        DLG_BLOCK_TEXT_FILTER_TITLE: "Teksta filtrs",
        DLG_BLOCK_NEW_LINE: "(Atdaliet vārdus vai frāzes ar rindkopu pārtraukumu, regulārie izteicieni tiek atbalstīti)",
        NF_BLOCKED_ENABLED: "Iespējots",
        GF_BLOCKED_ENABLED: "Iespējots",
        VF_BLOCKED_ENABLED: "Iespējots",
        MP_BLOCKED_ENABLED: "Iespējots",
        PP_BLOCKED_ENABLED: "Iespējots",
        NF_BLOCKED_RE: "Regulārās izteiksmes (RegExp)",
        GF_BLOCKED_RE: "Regulārās izteiksmes (RegExp)",
        VF_BLOCKED_RE: "Regulārās izteiksmes (RegExp)",
        MP_BLOCKED_RE: "Regulārās izteiksmes (RegExp)",
        PP_BLOCKED_RE: "Regulārās izteiksmes (RegExp)",
        DLG_VERBOSITY: "Slēpto ierakstu iespējas",
        DLG_PREFERENCES: "Iestatījumi",
        DLG_PREFERENCES_DESC: "Etiķetes, novietojums, krāsas un valoda.",
        DLG_REPORT_BUG: "Ziņot par kļūdu",
        DLG_REPORT_BUG_DESC: "Izveido diagnostikas atskaiti problēmām.",
        DLG_REPORT_BUG_NOTICE: "Palīdzi mums to salabot:\n1. Ritiniet, lai problemātiskais ieraksts būtu redzams.\n2. Noklikšķiniet uz 'Izveidot atskaiti', tad 'Kopēt atskaiti'.\n3. Noklikšķiniet uz 'Atvērt pieteikumus' un ielīmējiet atskaiti jaunā pieteikumā.\n4. Pievienojiet īsu problēmas aprakstu.\n(Mēs rediģējam vārdus/tekstu, bet lūdzu pārskatiet pirms kopīgošanas!)",
        DLG_REPORT_BUG_GENERATE: "Izveidot atskaiti",
        DLG_REPORT_BUG_COPY: "Kopēt atskaiti",
        DLG_REPORT_BUG_OPEN_ISSUES: "Atvērt pieteikumus",
        DLG_REPORT_BUG_STATUS_READY: "Atskaite ir gatava.",
        DLG_REPORT_BUG_STATUS_COPIED: "Atskaite nokopēta starpliktuvē.",
        DLG_REPORT_BUG_STATUS_FAILED: "Kopēšana neizdevās. Kopē manuāli.",
        DLG_VERBOSITY_CAPTION: "Rādīt etiķeti, ja raksts ir paslēpts",
        VERBOSITY_MESSAGE: [
          "nav nekāda ziņojuma",
          "Ziņa ir paslēpta. Noteikums: ",
          " ziņas ir paslēptas",
          "7 ziņas paslēptas ~ (tikai Grupu plūsmē)"
        ],
        VERBOSITY_MESSAGE_COLOUR: "Teksta krāsa",
        VERBOSITY_MESSAGE_BG_COLOUR: "Fona krāsa",
        VERBOSITY_DEBUG: 'Izceliet "slēptos" rakstus',
        CMF_CUSTOMISATIONS: "Personalizēšana",
        CMF_BTN_LOCATION: "CMF pogas atrašanās vieta:",
        CMF_BTN_OPTION: [
          "apakšējā kreisajā stūrī",
          "augšējā labajā stūrī",
          "atspējota (lietotāja skripta komandu izvēlnē izmantojiet sadaļu Iestatījumi)"
        ],
        CMF_DIALOG_LANGUAGE_LABEL: "Clean My Feeds valoda:",
        CMF_DIALOG_LANGUAGE: "Latviešu",
        CMF_DIALOG_LANGUAGE_DEFAULT: "Izmantot vietnes valodu",
        GM_MENU_SETTINGS: "Iestatījumi",
        CMF_DIALOG_LOCATION: "Šīs izvēlnes atrašanās vieta:",
        CMF_DIALOG_OPTION: ["kreisā puse", "labā puse"],
        CMF_BORDER_COLOUR: "Apmales krāsa",
        DLG_TIPS: "Par",
        DLG_TIPS_DESC: "Projekta saites un uzturētāja info.",
        DLG_TIPS_CONTENT: "",
        DLG_TIPS_STAR: "Ja tas palīdz, {github} zvaigzne man nozīmē daudz.",
        DLG_TIPS_THREADS: "Ja lieto Threads arī datorā, es uzturu filtru arī tam: {threads}.",
        DLG_TIPS_FACEBOOK: "Ienāc uz {facebook} - tur dalos ar mākslu un dzeju.",
        DLG_TIPS_SITE: "Ja gribi redzēt, ar ko nodarbojos tīmeklī, {site} ir labākā vieta, kur sākt.",
        DLG_TIPS_CREDITS: "Īpašs paldies {zbluebugz} par oriģinālo projektu un {trinhquocviet} par palīdzību filtru uzturēšanā 2025. gadā.",
        DLG_TIPS_MAINTAINER_PREFIX: "No uzturētāja:",
        DLG_TIPS_MAINTAINER: "Ceru, ka šis skripts palīdzēs atgūt savu plūsmu. Es apsolu būt tavs sabiedrotais cīņā pret to, ko nevēlies redzēt tiešsaistē.",
        DLG_TIPS_LINK_REPO: "GitHub",
        DLG_TIPS_LINK_FACEBOOK: "mana Facebook lapa",
        DLG_TIPS_LINK_SITE: "mana vietne",
        DLG_TIPS_LINK_THREADS: "Bobbin Threads Filter",
        DLG_TIPS_THANKS: "",
        DLG_BUTTONS: ["Saglabājiet", "Aizveriet", "Eksportēt", "Importēt", "Atiestatīt"],
        DLG_BUTTON_TOOLTIPS: [
          "Saglabā izmaiņas šajā pārlūkā. Datu tīrīšana/privātais režīms tās dzēš.",
          "Eksportē rezerves failu saglabāšanai un pārnesei starp ierīcēm.",
          "Importē iestatījumu failu atjaunošanai vai pārnesei.",
          "Atiestata visus iestatījumus uz noklusējumu."
        ],
        DLG_FB_COLOUR_HINT: "Atstājiet tukšu, lai izmantotu FB krāsu shēmu"
      };
    }
  });

  // src/i18n/locales/nl.ts
  var catalog15;
  var init_nl = __esm({
    "src/i18n/locales/nl.ts"() {
      "use strict";
      catalog15 = {
        DLG_REGEX_ERROR: "{field}, regel {line}: ongeldige reguliere expressie voor {feed}. Corrigeer deze of schakel reguliere expressies voor die feed uit.",
        DLG_REGEX_IMPORT_ERROR: "Import geweigerd. Je huidige instellingen zijn behouden.",
        DLG_REGEX_SAVED_ERROR: "Een ongeldige opgeslagen reguliere expressie is overgeslagen. Andere filters blijven actief.",
        LANGUAGE_DIRECTION: "ltr",
        SPONSORED: "Gesponsord",
        NF_TABLIST_STORIES_REELS_ROOMS: 'Keuzelijst tabblad "Verhalen | Reels | Ruimtes"',
        NF_STORIES: "Verhalen",
        NF_TOP_CARDS_PAGES: "Topkaarten (voor Pagina's)",
        NF_META_AI: "Probeer Meta AI",
        NF_META_AI_PROMPTS: "Meta AI-promptsuggesties",
        NF_AI_INFO_POSTS: 'Berichten met het label "AI info"',
        NF_HIDE_VERIFIED_BADGE: "Geverifieerde badges verbergen",
        NF_FILTER_VERIFIED_BADGE: "Geverifieerde accounts filteren",
        NF_AI_SIDE_PANELS: "AI in zijpanelen",
        NF_SURVEY: "Vragenlijst",
        NF_FRIEND_REQUESTS: "Vriendschapsverzoeken (rechterzijbalk)",
        DLG_FRIEND_REQUESTS_DESC: "Verberg het paneel met vriendschapsverzoeken in de rechterzijbalk van het nieuwsoverzicht.",
        NF_PEOPLE_YOU_MAY_KNOW: "Mensen die je misschien kent",
        NF_PAID_PARTNERSHIP: "Betaald partnerschap",
        NF_SPONSORED_PAID: "Gesponsord · Betaald door ______",
        NF_SUGGESTIONS: "Suggesties / Aanbevelingen",
        NF_FOLLOW: "Volgen",
        NF_PARTICIPATE: "Deelnemen",
        NF_REELS_SHORT_VIDEOS: "Reels en korte video's",
        NF_SHORT_REEL_VIDEO: "Spoel/korte video",
        NF_EVENTS_YOU_MAY_LIKE: "Evenementen die je misschien leuk vindt",
        NF_ANIMATED_GIFS_POSTS: "Geanimeerde GIF's",
        NF_ANIMATED_GIFS_PAUSE: "Geanimeerde GIF's pauzeren",
        NF_SHARES: "# keer gedeeld",
        NF_LIKES_MAXIMUM: "Maximaal aantal likes",
        GF_PAID_PARTNERSHIP: "Betaald partnerschap",
        GF_SUGGESTIONS: "Suggesties / Aanbevelingen",
        GF_SHORT_REEL_VIDEO: "Spoel/korte video",
        GF_ANIMATED_GIFS_POSTS: "Geanimeerde GIF's",
        GF_ANIMATED_GIFS_PAUSE: "Geanimeerde GIF's pauzeren",
        GF_SHARES: "# keer gedeeld",
        VF_LIVE: "LIVE",
        VF_INSTAGRAM: "Instagram",
        VF_DUPLICATE_VIDEOS: "Dubbel video",
        VF_ANIMATED_GIFS_PAUSE: "Geanimeerde GIF's pauzeren",
        PP_ANIMATED_GIFS_POSTS: "Geanimeerde GIF's",
        PP_ANIMATED_GIFS_PAUSE: "Geanimeerde GIF's pauzeren",
        NF_BLOCKED_FEED: ["Nieuwsfeed", "Groepsfeed", "Videofeed"],
        GF_BLOCKED_FEED: ["Nieuwsfeed", "Groepsfeed", "Videofeed"],
        VF_BLOCKED_FEED: ["Nieuwsfeed", "Groepsfeed", "Videofeed"],
        MP_BLOCKED_FEED: ["Marktplaatsfeed"],
        PP_BLOCKED_FEED: "",
        OTHER_INFO_BOX_CORONAVIRUS: "Coronavirus (informatiebox)",
        OTHER_INFO_BOX_CLIMATE_SCIENCE: "Klimaatwetenschap (informatiebox)",
        OTHER_INFO_BOX_SUBSCRIBE: "Abonneren (informatievak)",
        REELS_TITLE: "Reels",
        DLG_REELS_DESC: "Afspeel- en lusbediening.",
        REELS_CONTROLS: "Toon video bedieningselementen",
        REELS_DISABLE_LOOPING: "Herhalen uitschakelen",
        DLG_TITLE: "Schoon mijn feeds",
        DLG_NF: "Nieuwsfeed",
        DLG_NF_DESC: "Ruim suggesties op en bepaal hoe streng de feed is.",
        DLG_GF: "Groepsfeed",
        DLG_GF_DESC: "Maak groepsfeeds rustiger door extra’s en ruis te verminderen.",
        DLG_VF: "Videofeed",
        DLG_VF_DESC: "Houd de videofeed overzichtelijk door herhaling en rommel te beperken.",
        DLG_MP: "Marktplaatsfeed",
        DLG_MP_DESC: "Filter aanbiedingen op prijs en trefwoorden.",
        DLG_PP: "Profiel / Pagina",
        DLG_PP_DESC: "Stel in wat er op profielen en pagina’s verschijnt.",
        DLG_OTHER: "Aanvullende notities",
        DLG_OTHER_DESC: "Verberg extra vakken die je niet wilt.",
        DLG_BLOCK_TEXT_FILTER_TITLE: "Tekstfilter",
        DLG_BLOCK_NEW_LINE: "(Scheid woorden of zinnen met een regeleinde, reguliere expressies worden ondersteund)",
        NF_BLOCKED_ENABLED: "Ingeschakeld",
        GF_BLOCKED_ENABLED: "Ingeschakeld",
        VF_BLOCKED_ENABLED: "Ingeschakeld",
        MP_BLOCKED_ENABLED: "Ingeschakeld",
        PP_BLOCKED_ENABLED: "Ingeschakeld",
        NF_BLOCKED_RE: "Reguliere expressies (RegExp)",
        GF_BLOCKED_RE: "Reguliere expressies (RegExp)",
        VF_BLOCKED_RE: "Reguliere expressies (RegExp)",
        MP_BLOCKED_RE: "Reguliere expressies (RegExp)",
        PP_BLOCKED_RE: "Reguliere expressies (RegExp)",
        DLG_VERBOSITY: "Opties voor verborgen berichten",
        DLG_PREFERENCES: "Voorkeuren",
        DLG_PREFERENCES_DESC: "Labels, plaatsing, kleuren en taal.",
        DLG_REPORT_BUG: "Bug melden",
        DLG_REPORT_BUG_DESC: "Maak een diagnostisch rapport voor problemen.",
        DLG_REPORT_BUG_NOTICE: "Help ons het te repareren:\n1. Scroll zodat het problematische bericht zichtbaar is.\n2. Klik op 'Rapport maken' en vervolgens op 'Rapport kopiëren'.\n3. Klik op 'Issues openen' en plak het rapport in een nieuwe issue.\n4. Voeg een korte beschrijving van het probleem toe.\n(We redigeren namen/tekst, maar controleer dit voordat je het deelt!)",
        DLG_REPORT_BUG_GENERATE: "Rapport maken",
        DLG_REPORT_BUG_COPY: "Rapport kopiëren",
        DLG_REPORT_BUG_OPEN_ISSUES: "Issues openen",
        DLG_REPORT_BUG_STATUS_READY: "Rapport klaar.",
        DLG_REPORT_BUG_STATUS_COPIED: "Rapport gekopieerd naar klembord.",
        DLG_REPORT_BUG_STATUS_FAILED: "Kopiëren mislukt. Kopieer handmatig.",
        DLG_VERBOSITY_CAPTION: "Toon een label als een artikel verborgen is",
        VERBOSITY_MESSAGE: [
          "geen label",
          "Post verborgen. Regel: ",
          " posts verborgen",
          "7 posts verborgen ~ (alleen in Groepen Feed)"
        ],
        VERBOSITY_MESSAGE_COLOUR: "Tekstkleur",
        VERBOSITY_MESSAGE_BG_COLOUR: "Achtergrondkleur",
        VERBOSITY_DEBUG: 'Highlight "verborgen" artikelen',
        CMF_CUSTOMISATIONS: "Personalisaties",
        CMF_BTN_LOCATION: "Locatie van de CMF-knop:",
        CMF_BTN_OPTION: [
          "linksonder",
          "rechtsboven",
          'uitgeschakeld (gebruik "Instellingen" in het menu Gebruikersscriptopdrachten)'
        ],
        CMF_DIALOG_LANGUAGE_LABEL: "Taal van Clean My Feeds:",
        CMF_DIALOG_LANGUAGE: "Nederlands",
        CMF_DIALOG_LANGUAGE_DEFAULT: "Site-taal gebruiken",
        GM_MENU_SETTINGS: "Instellingen",
        CMF_DIALOG_LOCATION: "Locatie van dit menu:",
        CMF_DIALOG_OPTION: ["linkerkant", "rechterkant"],
        CMF_BORDER_COLOUR: "Randkleur",
        DLG_TIPS: "Over",
        DLG_TIPS_DESC: "Projectlinks en info over de beheerder.",
        DLG_TIPS_CONTENT: "",
        DLG_TIPS_STAR: "Als dit helpt, betekent een ster op {github} veel.",
        DLG_TIPS_THREADS: "Als je Threads ook op desktop gebruikt, onderhoud ik daar ook een filter voor: {threads}.",
        DLG_TIPS_FACEBOOK: "Zeg hallo op {facebook} - daar deel ik mijn kunst en poëzie.",
        DLG_TIPS_SITE: "Als je wilt zien wat ik online doe, is {site} de beste plek om te beginnen.",
        DLG_TIPS_CREDITS: "Speciale dank aan {zbluebugz} voor het originele project, en aan {trinhquocviet} voor de hulp bij het onderhouden van filters in 2025.",
        DLG_TIPS_MAINTAINER_PREFIX: "Van de maintainer:",
        DLG_TIPS_MAINTAINER: "Ik hoop dat dit script je helpt je feed terug te krijgen. Ik beloof je bondgenoot te zijn in de strijd tegen dingen die je online niet wilt zien.",
        DLG_TIPS_LINK_REPO: "GitHub",
        DLG_TIPS_LINK_FACEBOOK: "mijn Facebook-pagina",
        DLG_TIPS_LINK_SITE: "mijn website",
        DLG_TIPS_LINK_THREADS: "Bobbin Threads Filter",
        DLG_TIPS_THANKS: "",
        DLG_BUTTONS: ["Opslaan", "Sluiten", "Exporteren", "Importeren", "Reset"],
        DLG_BUTTON_TOOLTIPS: [
          "Slaat wijzigingen op in deze browser. Gegevens wissen/privé verwijdert ze.",
          "Exporteert een back-upbestand om te bewaren en te verplaatsen.",
          "Importeert een instellingenbestand om te herstellen of over te zetten.",
          "Herstelt alle instellingen naar standaard."
        ],
        DLG_FB_COLOUR_HINT: "Laat leeg om het kleurenschema van FB te gebruiken"
      };
    }
  });

  // src/i18n/locales/pl.ts
  var catalog16;
  var init_pl = __esm({
    "src/i18n/locales/pl.ts"() {
      "use strict";
      catalog16 = {
        DLG_REGEX_ERROR: "{field}, wiersz {line}: nieprawidłowe wyrażenie regularne dla {feed}. Popraw je lub wyłącz dopasowywanie wyrażeń regularnych dla tego kanału.",
        DLG_REGEX_IMPORT_ERROR: "Import został odrzucony. Zachowano bieżące ustawienia.",
        DLG_REGEX_SAVED_ERROR: "Pominięto nieprawidłowe zapisane wyrażenie regularne. Pozostałe filtry nadal działają.",
        LANGUAGE_DIRECTION: "ltr",
        SPONSORED: "Sponsorowane",
        NF_TABLIST_STORIES_REELS_ROOMS: 'Pole listy zakładki "Relacje | Reels | Pokoje"',
        NF_STORIES: "Relacje",
        NF_TOP_CARDS_PAGES: "Górne karty (dla stron)",
        NF_META_AI: "Wypróbuj Meta AI",
        NF_META_AI_PROMPTS: "Sugestie promptów Meta AI",
        NF_AI_INFO_POSTS: 'Posty oznaczone "AI info"',
        NF_HIDE_VERIFIED_BADGE: "Ukryj zweryfikowane odznaki",
        NF_FILTER_VERIFIED_BADGE: "Filtruj zweryfikowane konta",
        NF_AI_SIDE_PANELS: "AI w panelach bocznych",
        NF_SURVEY: "Badanie",
        NF_FRIEND_REQUESTS: "Zaproszenia do znajomych (prawy panel)",
        DLG_FRIEND_REQUESTS_DESC: "Ukryj sekcję zaproszeń do znajomych w prawym panelu aktualności.",
        NF_PEOPLE_YOU_MAY_KNOW: "Osoby, które możesz znać",
        NF_PAID_PARTNERSHIP: "Post sponsorowany",
        NF_SPONSORED_PAID: "Sponsorowane · Opłacona przez ______",
        NF_SUGGESTIONS: "Sugestie / Zalecenia",
        NF_FOLLOW: "Obserwuj",
        NF_PARTICIPATE: "Uczestniczyć",
        NF_REELS_SHORT_VIDEOS: "Rolki i krótkie filmy",
        NF_SHORT_REEL_VIDEO: "Reel/krótki film",
        NF_EVENTS_YOU_MAY_LIKE: "Wydarzenia, które mogą Ci się spodobać",
        NF_ANIMATED_GIFS_POSTS: "Animowane GIF-y",
        NF_ANIMATED_GIFS_PAUSE: "Wstrzymaj animowane GIF-y",
        NF_SHARES: "# udostępnienia",
        NF_LIKES_MAXIMUM: 'Maksymalna ilość "Lubię to!"',
        GF_PAID_PARTNERSHIP: "Post sponsorowany",
        GF_SUGGESTIONS: "Sugestie / Zalecenia",
        GF_SHORT_REEL_VIDEO: "Reel/krótki film",
        GF_ANIMATED_GIFS_POSTS: "Animowane GIF-y",
        GF_ANIMATED_GIFS_PAUSE: "Wstrzymaj animowane GIF-y",
        GF_SHARES: "# udostępnienia",
        VF_LIVE: "NA ŻYWO",
        VF_INSTAGRAM: "Instagram",
        VF_DUPLICATE_VIDEOS: "Duplikat wideo",
        VF_ANIMATED_GIFS_PAUSE: "Wstrzymaj animowane GIF-y",
        PP_ANIMATED_GIFS_POSTS: "Animowane GIF-y",
        PP_ANIMATED_GIFS_PAUSE: "Wstrzymaj animowane GIF-y",
        NF_BLOCKED_FEED: ["Kanał aktualności", "Kanał grup", "Kanał wideo"],
        GF_BLOCKED_FEED: ["Kanał aktualności", "Kanał grup", "Kanał wideo"],
        VF_BLOCKED_FEED: ["Kanał aktualności", "Kanał grup", "Kanał wideo"],
        MP_BLOCKED_FEED: ["Kanał Marketplace"],
        PP_BLOCKED_FEED: "",
        OTHER_INFO_BOX_CORONAVIRUS: "Koronawirus (skrzynka informacyjna)",
        OTHER_INFO_BOX_CLIMATE_SCIENCE: "Nauka o klimacie (skrzynka informacyjna)",
        OTHER_INFO_BOX_SUBSCRIBE: "Subskrybuj (pole informacyjne)",
        REELS_TITLE: "Reels",
        DLG_REELS_DESC: "Sterowanie odtwarzaniem i pętlą.",
        REELS_CONTROLS: "Pokaż sterowanie wideo",
        REELS_DISABLE_LOOPING: "Wyłącz pętlę",
        DLG_TITLE: "Wyczyść moje kanały",
        DLG_NF: "Kanał aktualności",
        DLG_NF_DESC: "Uporządkuj sugestie i ustaw, jak restrykcyjny ma być kanał.",
        DLG_GF: "Kanał grup",
        DLG_GF_DESC: "Uporządkuj kanały grup, ograniczając dodatki i szum.",
        DLG_VF: "Kanał wideo",
        DLG_VF_DESC: "Utrzymaj przejrzysty kanał wideo, ograniczając powtórki i bałagan.",
        DLG_MP: "Kanał Marketplace",
        DLG_MP_DESC: "Filtruj oferty według ceny i słów kluczowych.",
        DLG_PP: "Profil / Strona",
        DLG_PP_DESC: "Dostosuj, co pojawia się na profilach i stronach.",
        DLG_OTHER: "Dodatkowe notatki",
        DLG_OTHER_DESC: "Ukryj dodatkowe pola, których nie chcesz.",
        DLG_BLOCK_TEXT_FILTER_TITLE: "Filtr tekstu",
        DLG_BLOCK_NEW_LINE: "(Oddziel słowa lub frazy za pomocą znaku nowej linii, wyrażenia regularne są obsługiwane)",
        NF_BLOCKED_ENABLED: "Włączone",
        GF_BLOCKED_ENABLED: "Włączone",
        VF_BLOCKED_ENABLED: "Włączone",
        MP_BLOCKED_ENABLED: "Włączone",
        PP_BLOCKED_ENABLED: "Włączone",
        NF_BLOCKED_RE: "Wyrażenia regularne (RegExp)",
        GF_BLOCKED_RE: "Wyrażenia regularne (RegExp)",
        VF_BLOCKED_RE: "Wyrażenia regularne (RegExp)",
        MP_BLOCKED_RE: "Wyrażenia regularne (RegExp)",
        PP_BLOCKED_RE: "Wyrażenia regularne (RegExp)",
        DLG_VERBOSITY: "Opcje dla ukrytych postów",
        DLG_PREFERENCES: "Preferencje",
        DLG_PREFERENCES_DESC: "Etykiety, położenie, kolory i język.",
        DLG_REPORT_BUG: "Zgłoś błąd",
        DLG_REPORT_BUG_DESC: "Utwórz raport diagnostyczny.",
        DLG_REPORT_BUG_NOTICE: "Pomóż nam to naprawić:\n1. Przewiń, aby dany post był widoczny.\n2. Kliknij „Generuj raport”, a następnie „Kopiuj raport”.\n3. Kliknij „Otwórz zgłoszenia” i wklej raport do nowego zgłoszenia.\n4. Dodaj krótki opis problemu.\n(Ukrywamy nazwiska/tekst, ale sprawdź przed udostępnieniem!)",
        DLG_REPORT_BUG_GENERATE: "Utwórz raport",
        DLG_REPORT_BUG_COPY: "Kopiuj raport",
        DLG_REPORT_BUG_OPEN_ISSUES: "Otwórz zgłoszenia",
        DLG_REPORT_BUG_STATUS_READY: "Raport gotowy.",
        DLG_REPORT_BUG_STATUS_COPIED: "Raport skopiowany do schowka.",
        DLG_REPORT_BUG_STATUS_FAILED: "Nie udało się skopiować. Skopiuj ręcznie.",
        DLG_VERBOSITY_CAPTION: "Pokaż etykietę, jeśli artykuł jest ukryty",
        VERBOSITY_MESSAGE: [
          "brak etykiety",
          "Ukryto 1 post. Reguła: ",
          " posty ukryte",
          "7 posty ukryte ~ (tylko w Kanałach Grup)"
        ],
        VERBOSITY_MESSAGE_COLOUR: "Kolor tekstu",
        VERBOSITY_MESSAGE_BG_COLOUR: "Kolor tła",
        VERBOSITY_DEBUG: "Wyróżnij „ukryte” posty",
        CMF_CUSTOMISATIONS: "Personalizacja",
        CMF_BTN_LOCATION: "Lokalizacja przycisku CMF:",
        CMF_BTN_OPTION: [
          "lewy dolny róg",
          "prawy górny róg",
          'wyłączone (użyj "Ustawienia" w menu Polecenia skryptu użytkownika)'
        ],
        CMF_DIALOG_LANGUAGE_LABEL: "Język Clean My Feeds:",
        CMF_DIALOG_LANGUAGE: "Polski",
        CMF_DIALOG_LANGUAGE_DEFAULT: "Użyj języka witryny",
        GM_MENU_SETTINGS: "Ustawienia",
        CMF_DIALOG_LOCATION: "Lokalizacja tego menu:",
        CMF_DIALOG_OPTION: ["lewa strona", "prawa strona"],
        CMF_BORDER_COLOUR: "Kolor obramowania",
        DLG_TIPS: "O projekcie",
        DLG_TIPS_DESC: "Linki do projektu i informacje o opiekunie.",
        DLG_TIPS_CONTENT: "",
        DLG_TIPS_STAR: "Jeśli to pomaga, gwiazdka na {github} wiele dla mnie znaczy.",
        DLG_TIPS_THREADS: "Jeśli korzystasz z Threads także na komputerze, utrzymuję też filtr do tego: {threads}.",
        DLG_TIPS_FACEBOOK: "Wpadnij na {facebook} - dzielę się tam sztuką i poezją.",
        DLG_TIPS_SITE: "Jeśli chcesz zobaczyć, co robię w sieci, {site} to najlepszy start.",
        DLG_TIPS_CREDITS: "Specjalne podziękowania dla {zbluebugz} za oryginalny projekt oraz dla {trinhquocviet} za pomoc w utrzymaniu filtrów w 2025 roku.",
        DLG_TIPS_MAINTAINER_PREFIX: "Od opiekuna:",
        DLG_TIPS_MAINTAINER: "Mam nadzieję, że ten skrypt pomoże ci odzyskać feed. Obiecuję być twoim sojusznikiem w walce z tym, czego nie chcesz widzieć online.",
        DLG_TIPS_LINK_REPO: "GitHub",
        DLG_TIPS_LINK_FACEBOOK: "moja strona na Facebooku",
        DLG_TIPS_LINK_SITE: "moja strona",
        DLG_TIPS_LINK_THREADS: "Bobbin Threads Filter",
        DLG_TIPS_THANKS: "",
        DLG_BUTTONS: ["Zapisz", "Zamknij", "Eksport", "Import", "Przeskładać"],
        DLG_BUTTON_TOOLTIPS: [
          "Zapisuje zmiany w tej przeglądarce. Czyszczenie danych/tryb prywatny usuwa je.",
          "Eksportuje plik kopii zapasowej do zachowania i przenoszenia.",
          "Importuje plik ustawień do przywrócenia lub przeniesienia.",
          "Resetuje wszystkie ustawienia do domyślnych."
        ],
        DLG_FB_COLOUR_HINT: "Pozostaw puste, aby użyć schematu kolorów FB"
      };
    }
  });

  // src/i18n/locales/pt.ts
  var catalog17;
  var init_pt = __esm({
    "src/i18n/locales/pt.ts"() {
      "use strict";
      catalog17 = {
        DLG_REGEX_ERROR: "{field}, linha {line}: expressão regular inválida para {feed}. Corrija-a ou desative a correspondência por expressões regulares nesse feed.",
        DLG_REGEX_IMPORT_ERROR: "Importação rejeitada. As configurações atuais foram mantidas.",
        DLG_REGEX_SAVED_ERROR: "Uma expressão regular salva inválida foi ignorada. Os outros filtros continuam ativos.",
        LANGUAGE_DIRECTION: "ltr",
        SPONSORED: "Patrocinado",
        NF_TABLIST_STORIES_REELS_ROOMS: 'Caixa de listagem da guia "Stories | Vídeos do Reels | Salas"',
        NF_STORIES: "Stories",
        NF_TOP_CARDS_PAGES: "Cartões principais (para Páginas)",
        NF_META_AI: "Experimente o Meta AI",
        NF_META_AI_PROMPTS: "Sugestões de prompts do Meta AI",
        NF_AI_INFO_POSTS: 'Publicações marcadas como "AI info"',
        NF_HIDE_VERIFIED_BADGE: "Ocultar selos verificados",
        NF_FILTER_VERIFIED_BADGE: "Filtrar contas verificadas",
        NF_AI_SIDE_PANELS: "IA nos painéis laterais",
        NF_SURVEY: "Enquete",
        NF_FRIEND_REQUESTS: "Solicitações de amizade (barra lateral direita)",
        DLG_FRIEND_REQUESTS_DESC: "Ocultar o painel de solicitações de amizade na barra lateral direita do Feed de Notícias.",
        NF_PEOPLE_YOU_MAY_KNOW: "Pessoas que talvez conheças",
        NF_PAID_PARTNERSHIP: "Parceria paga",
        NF_SPONSORED_PAID: "Patrocinado · Financiado por ______",
        NF_SUGGESTIONS: "Sugestões / Recomendações",
        NF_FOLLOW: "Seguir",
        NF_PARTICIPATE: "Participar",
        NF_REELS_SHORT_VIDEOS: "Vídeos do Reels e vídeos de curta duração",
        NF_SHORT_REEL_VIDEO: "Rolo/vídeo curto",
        NF_EVENTS_YOU_MAY_LIKE: "Eventos que você pode gostar",
        NF_ANIMATED_GIFS_POSTS: "GIFs animados",
        NF_ANIMATED_GIFS_PAUSE: "Pausar GIFs animados",
        NF_SHARES: "# partilhas",
        NF_LIKES_MAXIMUM: "Número máximo de curtidas",
        GF_PAID_PARTNERSHIP: "Parceria paga",
        GF_SUGGESTIONS: "Sugestões / Recomendações",
        GF_SHORT_REEL_VIDEO: "Rolo/vídeo curto",
        GF_ANIMATED_GIFS_POSTS: "GIFs animados",
        GF_ANIMATED_GIFS_PAUSE: "Pausar GIFs animados",
        GF_SHARES: "# partilhas",
        VF_LIVE: "DIRETO",
        VF_INSTAGRAM: "Instagram",
        VF_DUPLICATE_VIDEOS: "Vídeo duplicado",
        VF_ANIMATED_GIFS_PAUSE: "Pausar GIFs animados",
        PP_ANIMATED_GIFS_POSTS: "GIFs animados",
        PP_ANIMATED_GIFS_PAUSE: "Pausar GIFs animados",
        NF_BLOCKED_FEED: ["Feed de notícias", "Feed de grupos", "Feed de vídeos"],
        GF_BLOCKED_FEED: ["Feed de notícias", "Feed de grupos", "Feed de vídeos"],
        VF_BLOCKED_FEED: ["Feed de notícias", "Feed de grupos", "Feed de vídeos"],
        MP_BLOCKED_FEED: ["Feed de mercado"],
        PP_BLOCKED_FEED: "",
        OTHER_INFO_BOX_CORONAVIRUS: "Coronavírus (caixa de informações)",
        OTHER_INFO_BOX_CLIMATE_SCIENCE: "Ciência do Clima (caixa de informações)",
        OTHER_INFO_BOX_SUBSCRIBE: "Assine (caixa de informações)",
        REELS_TITLE: "Reels",
        DLG_REELS_DESC: "Controles de reprodução e loop.",
        REELS_CONTROLS: "Mostrar controles do vídeo",
        REELS_DISABLE_LOOPING: "Desativar repetição",
        DLG_TITLE: "Limpe meus feeds",
        DLG_NF: "Feed de notícias",
        DLG_NF_DESC: "Limpe sugestões e defina o quão rígido é o feed.",
        DLG_GF: "Feed de grupos",
        DLG_GF_DESC: "Organize os feeds de grupos reduzindo extras e ruído.",
        DLG_VF: "Feed de vídeos",
        DLG_VF_DESC: "Mantenha o feed de vídeos focado reduzindo repetições e bagunça.",
        DLG_MP: "Feed de mercado",
        DLG_MP_DESC: "Filtre anúncios por preço e palavras-chave.",
        DLG_PP: "Perfil / Página",
        DLG_PP_DESC: "Ajuste o que aparece em perfis e páginas.",
        DLG_OTHER: "Notas suplementares",
        DLG_OTHER_DESC: "Oculte caixas extras que você não quer.",
        DLG_BLOCK_TEXT_FILTER_TITLE: "Filtro de texto",
        DLG_BLOCK_NEW_LINE: "(Separe palavras ou frases com uma quebra de linha, expressões regulares são suportadas)",
        NF_BLOCKED_ENABLED: "Habilidoso",
        GF_BLOCKED_ENABLED: "Habilidoso",
        VF_BLOCKED_ENABLED: "Habilidoso",
        MP_BLOCKED_ENABLED: "Habilidoso",
        PP_BLOCKED_ENABLED: "Habilidoso",
        NF_BLOCKED_RE: "Expressões regulares (RegExp)",
        GF_BLOCKED_RE: "Expressões regulares (RegExp)",
        VF_BLOCKED_RE: "Expressões regulares (RegExp)",
        MP_BLOCKED_RE: "Expressões regulares (RegExp)",
        PP_BLOCKED_RE: "Expressões regulares (RegExp)",
        DLG_VERBOSITY: "Opções para postagens ocultas",
        DLG_PREFERENCES: "Preferências",
        DLG_PREFERENCES_DESC: "Rótulos, posição, cores e idioma.",
        DLG_REPORT_BUG: "Reportar bug",
        DLG_REPORT_BUG_DESC: "Gere um relatório de diagnóstico.",
        DLG_REPORT_BUG_NOTICE: "Ajude-nos a corrigir:\n1. Role para que a postagem problemática fique visível.\n2. Clique em 'Gerar relatório' e depois em 'Copiar relatório'.\n3. Clique em 'Abrir issues' e cole o relatório em uma nova issue.\n4. Adicione uma breve descrição do problema.\n(Ocultamos nomes/texto, mas revise antes de compartilhar!)",
        DLG_REPORT_BUG_GENERATE: "Gerar relatório",
        DLG_REPORT_BUG_COPY: "Copiar relatório",
        DLG_REPORT_BUG_OPEN_ISSUES: "Abrir issues",
        DLG_REPORT_BUG_STATUS_READY: "Relatório pronto.",
        DLG_REPORT_BUG_STATUS_COPIED: "Relatório copiado para a área de transferência.",
        DLG_REPORT_BUG_STATUS_FAILED: "Falha ao copiar. Copie manualmente.",
        DLG_VERBOSITY_CAPTION: "Mostrar um rótulo se uma postagem estiver oculta",
        VERBOSITY_MESSAGE: [
          "sem rótulo",
          "Postagem oculta. Regra: ",
          " postagens ocultas",
          "7 postagens ocultas ~ (apenas no Feed de Grupos)"
        ],
        VERBOSITY_MESSAGE_COLOUR: "Cor do texto",
        VERBOSITY_MESSAGE_BG_COLOUR: "Cor de fundo",
        VERBOSITY_DEBUG: 'Destacar postagens "ocultas"',
        CMF_CUSTOMISATIONS: "Personalizações",
        CMF_BTN_LOCATION: "Localização do botão CMF:",
        CMF_BTN_OPTION: [
          "inferior esquerdo",
          "superior direito",
          'desativado (use "Configurações" no menu Comandos de script do usuário)'
        ],
        CMF_DIALOG_LANGUAGE_LABEL: "Idioma do Clean My Feeds:",
        CMF_DIALOG_LANGUAGE: "Português",
        CMF_DIALOG_LANGUAGE_DEFAULT: "Usar idioma do site",
        GM_MENU_SETTINGS: "Configurações",
        CMF_DIALOG_LOCATION: "Localização deste menu:",
        CMF_DIALOG_OPTION: ["lado esquerdo", "lado direito"],
        CMF_BORDER_COLOUR: "Cor da borda",
        DLG_TIPS: "Sobre",
        DLG_TIPS_DESC: "Links do projeto e info do mantenedor.",
        DLG_TIPS_CONTENT: "",
        DLG_TIPS_STAR: "Se isso ajudar, uma estrela no {github} significa muito.",
        DLG_TIPS_THREADS: "Se você também usa o Threads no desktop, eu também mantenho um filtro para isso: {threads}.",
        DLG_TIPS_FACEBOOK: "Diga oi na {facebook} - lá compartilho minha arte e poesia.",
        DLG_TIPS_SITE: "Se quiser ver o que ando fazendo pela web, {site} é o melhor lugar para começar.",
        DLG_TIPS_CREDITS: "Agradecimento especial a {zbluebugz} pelo projeto original e a {trinhquocviet} pela ajuda na manutenção dos filtros em 2025.",
        DLG_TIPS_MAINTAINER_PREFIX: "Do mantenedor:",
        DLG_TIPS_MAINTAINER: "Espero que este script ajude você a recuperar o seu feed. Prometo ser seu aliado na luta contra o que você não quer ver online.",
        DLG_TIPS_LINK_REPO: "GitHub",
        DLG_TIPS_LINK_FACEBOOK: "minha página do Facebook",
        DLG_TIPS_LINK_SITE: "meu site",
        DLG_TIPS_LINK_THREADS: "Bobbin Threads Filter",
        DLG_TIPS_THANKS: "",
        DLG_BUTTONS: ["Salvar", "Fechar", "Exportar", "Importar", "Redefinir"],
        DLG_BUTTON_TOOLTIPS: [
          "Salva mudanças neste navegador. Limpar dados/modo privado remove.",
          "Exporta um arquivo de backup para manter e mover entre dispositivos.",
          "Importa um arquivo de configurações para restaurar ou transferir.",
          "Redefine todas as configurações para o padrão."
        ],
        DLG_FB_COLOUR_HINT: "Deixe em branco para usar o esquema de cores do FB"
      };
    }
  });

  // src/i18n/locales/ru.ts
  var catalog18;
  var init_ru = __esm({
    "src/i18n/locales/ru.ts"() {
      "use strict";
      catalog18 = {
        DLG_REGEX_ERROR: "{field}, строка {line}: недопустимое регулярное выражение для {feed}. Исправьте его или отключите регулярные выражения для этой ленты.",
        DLG_REGEX_IMPORT_ERROR: "Импорт отклонён. Текущие настройки сохранены.",
        DLG_REGEX_SAVED_ERROR: "Недопустимое сохранённое регулярное выражение пропущено. Остальные фильтры продолжают работать.",
        LANGUAGE_DIRECTION: "ltr",
        SPONSORED: "Реклама",
        NF_TABLIST_STORIES_REELS_ROOMS: 'Список вкладок "Истории | Reels | Комнаты"',
        NF_STORIES: "Истории",
        NF_TOP_CARDS_PAGES: "Верхние карточки (для Страниц)",
        NF_META_AI: "Попробуйте Meta AI",
        NF_META_AI_PROMPTS: "Подсказки запросов Meta AI",
        NF_AI_INFO_POSTS: 'Публикации с меткой "AI info"',
        NF_HIDE_VERIFIED_BADGE: "Скрыть значки подтверждения",
        NF_FILTER_VERIFIED_BADGE: "Фильтровать подтвержденные аккаунты",
        NF_AI_SIDE_PANELS: "ИИ в боковых панелях",
        NF_SURVEY: "Опрос",
        NF_FRIEND_REQUESTS: "Запросы в друзья (правая панель)",
        DLG_FRIEND_REQUESTS_DESC: "Скрывать блок запросов в друзья на правой панели ленты новостей.",
        NF_PEOPLE_YOU_MAY_KNOW: "Люди, которых вы можете знать",
        NF_PAID_PARTNERSHIP: "Платное партнерство",
        NF_SPONSORED_PAID: "Реклама · Оплачено ______",
        NF_SUGGESTIONS: "Предложения / Рекомендации",
        NF_FOLLOW: "Подписаться",
        NF_PARTICIPATE: "Участвовать",
        NF_REELS_SHORT_VIDEOS: "Reels и короткие видео",
        NF_SHORT_REEL_VIDEO: "Reels/короткое видео",
        NF_EVENTS_YOU_MAY_LIKE: "Мероприятия, которые вам могут понравиться",
        NF_ANIMATED_GIFS_POSTS: "Анимированные GIF-файлы",
        NF_ANIMATED_GIFS_PAUSE: "Приостановить анимированные GIF",
        NF_SHARES: "# поделились",
        NF_LIKES_MAXIMUM: "Максимальное количество «Нравится»",
        GF_PAID_PARTNERSHIP: "Платное партнерство",
        GF_SUGGESTIONS: "Предложения / Рекомендации",
        GF_SHORT_REEL_VIDEO: "Reel/короткое видео",
        GF_ANIMATED_GIFS_POSTS: "Анимированные GIF-файлы",
        GF_ANIMATED_GIFS_PAUSE: "Приостановить анимированные GIF",
        GF_SHARES: "# поделились",
        VF_LIVE: "В ЭФИРЕ",
        VF_INSTAGRAM: "Instagram",
        VF_DUPLICATE_VIDEOS: "Дубликат видео",
        VF_ANIMATED_GIFS_PAUSE: "Приостановить анимированные GIF",
        PP_ANIMATED_GIFS_POSTS: "Анимированные GIF-файлы",
        PP_ANIMATED_GIFS_PAUSE: "Приостановить анимированные GIF",
        NF_BLOCKED_FEED: ["Лента новостей", "Лента групп", "Лента видео"],
        GF_BLOCKED_FEED: ["Лента новостей", "Лента групп", "Лента видео"],
        VF_BLOCKED_FEED: ["Лента новостей", "Лента групп", "Лента видео"],
        MP_BLOCKED_FEED: ["Лента Marketplace"],
        PP_BLOCKED_FEED: "",
        OTHER_INFO_BOX_CORONAVIRUS: "Коронавирус (информационное окно)",
        OTHER_INFO_BOX_CLIMATE_SCIENCE: "Наука о климате (информационное окно)",
        OTHER_INFO_BOX_SUBSCRIBE: "Подписаться (информационное окно)",
        REELS_TITLE: "Видео Reels",
        DLG_REELS_DESC: "Управление воспроизведением и циклом.",
        REELS_CONTROLS: "Показать элементы управления видео",
        REELS_DISABLE_LOOPING: "Отключить повторение",
        DLG_TITLE: "Очистить мои новостные ленты",
        DLG_NF: "Лента новостей",
        DLG_NF_DESC: "Уберите лишние рекомендации и задайте строгость ленты.",
        DLG_GF: "Лента групп",
        DLG_GF_DESC: "Приведите ленты групп в порядок, убрав лишнее и шум.",
        DLG_VF: "Лента видео",
        DLG_VF_DESC: "Сделайте ленту видео чище, уменьшая повторы и шум.",
        DLG_MP: "Лента Marketplace",
        DLG_MP_DESC: "Фильтруйте объявления по цене и ключевым словам.",
        DLG_PP: "Профиль / Страница",
        DLG_PP_DESC: "Настройте, что показывается в профилях и страницах.",
        DLG_OTHER: "Дополнительные заметки",
        DLG_OTHER_DESC: "Скройте дополнительные блоки, которые вам не нужны.",
        DLG_BLOCK_TEXT_FILTER_TITLE: "Текстовый фильтр",
        DLG_BLOCK_NEW_LINE: "(Разделяйте слова или фразы с помощью разрыва строки, поддерживаются регулярные выражения)",
        NF_BLOCKED_ENABLED: "Включено",
        GF_BLOCKED_ENABLED: "Включено",
        VF_BLOCKED_ENABLED: "Включено",
        MP_BLOCKED_ENABLED: "Включено",
        PP_BLOCKED_ENABLED: "Включено",
        NF_BLOCKED_RE: "Регулярные выражения (RegExp)",
        GF_BLOCKED_RE: "Регулярные выражения (RegExp)",
        VF_BLOCKED_RE: "Регулярные выражения (RegExp)",
        MP_BLOCKED_RE: "Регулярные выражения (RegExp)",
        PP_BLOCKED_RE: "Регулярные выражения (RegExp)",
        DLG_VERBOSITY: "Настройки скрытых публикаций",
        DLG_PREFERENCES: "Настройки",
        DLG_PREFERENCES_DESC: "Метки, расположение, цвета и язык.",
        DLG_REPORT_BUG: "Сообщить об ошибке",
        DLG_REPORT_BUG_DESC: "Создайте диагностический отчёт.",
        DLG_REPORT_BUG_NOTICE: "Помогите нам исправить это:\n1. Прокрутите так, чтобы проблемный пост был виден.\n2. Нажмите «Создать отчёт», затем «Копировать отчёт».\n3. Нажмите «Открыть задачи» и вставьте отчёт в новую задачу.\n4. Добавьте краткое описание проблемы.\n(Мы скрываем имена/текст, но пожалуйста, проверьте перед отправкой!)",
        DLG_REPORT_BUG_GENERATE: "Создать отчёт",
        DLG_REPORT_BUG_COPY: "Копировать отчёт",
        DLG_REPORT_BUG_OPEN_ISSUES: "Открыть задачи",
        DLG_REPORT_BUG_STATUS_READY: "Отчёт готов.",
        DLG_REPORT_BUG_STATUS_COPIED: "Отчёт скопирован в буфер.",
        DLG_REPORT_BUG_STATUS_FAILED: "Не удалось скопировать. Скопируйте вручную.",
        DLG_VERBOSITY_CAPTION: "Показать ярлык, если запись скрыта",
        VERBOSITY_MESSAGE: [
          "нет ярлыка",
          "Пост скрыт. Правило: ",
          " постов скрыто",
          "7 постов скрыто ~ (только в Ленте Групп)"
        ],
        VERBOSITY_MESSAGE_COLOUR: "Цвет текста",
        VERBOSITY_MESSAGE_BG_COLOUR: "Цвет фона",
        VERBOSITY_DEBUG: "Выделить «скрытые» посты",
        CMF_CUSTOMISATIONS: "Настройки",
        CMF_BTN_LOCATION: "Расположение кнопки CMF:",
        CMF_BTN_OPTION: [
          "внизу слева",
          "вверху справа",
          "отключено (используйте «Настройки» в меню «Пользовательские команды скрипта»)"
        ],
        CMF_DIALOG_LANGUAGE_LABEL: "Язык Clean My Feeds:",
        CMF_DIALOG_LANGUAGE: "Русский",
        CMF_DIALOG_LANGUAGE_DEFAULT: "Использовать язык сайта",
        GM_MENU_SETTINGS: "Настройки",
        CMF_DIALOG_LOCATION: "Расположение этого меню:",
        CMF_DIALOG_OPTION: ["левая сторона", "правая сторона"],
        CMF_BORDER_COLOUR: "Цвет границы",
        DLG_TIPS: "О проекте",
        DLG_TIPS_DESC: "Ссылки проекта и информация о сопровождающем.",
        DLG_TIPS_CONTENT: "",
        DLG_TIPS_STAR: "Если это помогает, звезда на {github} очень многое для меня значит.",
        DLG_TIPS_THREADS: "Если вы тоже пользуетесь Threads на компьютере, я поддерживаю и для него фильтр: {threads}.",
        DLG_TIPS_FACEBOOK: "Загляните на {facebook} - там я делюсь искусством и поэзией.",
        DLG_TIPS_SITE: "Если хотите увидеть, чем я занимаюсь в сети, {site} — лучшее место начать.",
        DLG_TIPS_CREDITS: "Особая благодарность {zbluebugz} за оригинальный проект и {trinhquocviet} за помощь с поддержкой фильтров в 2025 году.",
        DLG_TIPS_MAINTAINER_PREFIX: "От сопровождающего:",
        DLG_TIPS_MAINTAINER: "Надеюсь, этот скрипт поможет вам вернуть свою ленту. Я обещаю быть вашим союзником в борьбе с тем, что вы не хотите видеть в сети.",
        DLG_TIPS_LINK_REPO: "GitHub",
        DLG_TIPS_LINK_FACEBOOK: "мою страницу на Facebook",
        DLG_TIPS_LINK_SITE: "мой сайт",
        DLG_TIPS_LINK_THREADS: "Bobbin Threads Filter",
        DLG_TIPS_THANKS: "",
        DLG_BUTTONS: ["Сохранить", "Закрыть", "Экспорт", "Импорт", "Сброс"],
        DLG_BUTTON_TOOLTIPS: [
          "Сохраняет изменения в этом браузере. Очистка данных/инкогнито удалит их.",
          "Экспортирует файл-резерв для сохранения и переноса между устройствами.",
          "Импортирует файл настроек для восстановления или переноса.",
          "Сбрасывает все настройки к значениям по умолчанию."
        ],
        DLG_FB_COLOUR_HINT: "Оставьте пустым, чтобы использовать цветовую схему FB"
      };
    }
  });

  // src/i18n/locales/tr.ts
  var catalog19;
  var init_tr = __esm({
    "src/i18n/locales/tr.ts"() {
      "use strict";
      catalog19 = {
        DLG_REGEX_ERROR: "{field}, satır {line}: {feed} için geçersiz düzenli ifade. İfadeyi düzeltin veya bu akış için düzenli ifade eşleştirmesini kapatın.",
        DLG_REGEX_IMPORT_ERROR: "İçe aktarma reddedildi. Mevcut ayarlarınız korundu.",
        DLG_REGEX_SAVED_ERROR: "Kaydedilmiş geçersiz bir düzenli ifade atlandı. Diğer filtreler etkin kalır.",
        LANGUAGE_DIRECTION: "ltr",
        SPONSORED: "Sponsorlu",
        NF_TABLIST_STORIES_REELS_ROOMS: '"Hikayeler | Makaralar | Odalar" sekmeleri liste kutusu',
        NF_STORIES: "Hikayeler",
        NF_TOP_CARDS_PAGES: "Üst kartlar (Sayfalar için)",
        NF_META_AI: "Meta AI'yi dene",
        NF_META_AI_PROMPTS: "Meta AI istem önerileri",
        NF_AI_INFO_POSTS: '"AI info" etiketi taşıyan gönderiler',
        NF_HIDE_VERIFIED_BADGE: "Doğrulanmış rozetleri gizle",
        NF_FILTER_VERIFIED_BADGE: "Doğrulanmış hesapları filtrele",
        NF_AI_SIDE_PANELS: "Yan panellerde Yapay Zeka",
        NF_SURVEY: "Anket",
        NF_FRIEND_REQUESTS: "Arkadaşlık istekleri (sağ kenar çubuğu)",
        DLG_FRIEND_REQUESTS_DESC: "Haber Kaynağı’nın sağ kenar çubuğundaki arkadaşlık istekleri panelini gizle.",
        NF_PEOPLE_YOU_MAY_KNOW: "Tanıyor olabileceğin kişiler",
        NF_PAID_PARTNERSHIP: "ücretli ortaklık",
        NF_SPONSORED_PAID: "Sponsorlu · ______ tarafından ödendi",
        NF_SUGGESTIONS: "Öneriler",
        NF_FOLLOW: "Takip Et",
        NF_PARTICIPATE: "Katılmak",
        NF_REELS_SHORT_VIDEOS: "Makaralar ve kısa videolar",
        NF_SHORT_REEL_VIDEO: "makara/kısa video",
        NF_EVENTS_YOU_MAY_LIKE: "İlgini çekebilecek etkinlikler",
        NF_ANIMATED_GIFS_POSTS: "Animasyonlu GIF'ler",
        NF_ANIMATED_GIFS_PAUSE: "Hareketli GIF'leri duraklat",
        NF_SHARES: "# Paylaşım",
        NF_LIKES_MAXIMUM: "Maksimum Beğeni sayısı",
        GF_PAID_PARTNERSHIP: "ücretli ortaklık",
        GF_SUGGESTIONS: "Öneriler",
        GF_SHORT_REEL_VIDEO: "makara/kısa video",
        GF_ANIMATED_GIFS_POSTS: "Animasyonlu GIF'ler",
        GF_ANIMATED_GIFS_PAUSE: "Hareketli GIF'leri duraklat",
        GF_SHARES: "# Paylaşım",
        VF_LIVE: "CANLI",
        VF_INSTAGRAM: "Instagram",
        VF_DUPLICATE_VIDEOS: "Çift video",
        VF_ANIMATED_GIFS_PAUSE: "Hareketli GIF'leri duraklat",
        PP_ANIMATED_GIFS_POSTS: "Animasyonlu GIF'ler",
        PP_ANIMATED_GIFS_PAUSE: "Hareketli GIF'leri duraklat",
        NF_BLOCKED_FEED: ["Haber akışı", "Gruplar Feed'i", "Video Beslemelerini İzle"],
        GF_BLOCKED_FEED: ["Haber akışı", "Gruplar Feed'i", "Video Beslemelerini İzle"],
        VF_BLOCKED_FEED: ["Haber akışı", "Gruplar Feed'i", "Video Beslemelerini İzle"],
        MP_BLOCKED_FEED: ["Pazar Yeri Feed'i"],
        PP_BLOCKED_FEED: "",
        OTHER_INFO_BOX_CORONAVIRUS: "Koronavirüs (bilgi kutusu)",
        OTHER_INFO_BOX_CLIMATE_SCIENCE: "İklim Bilimi (bilgi kutusu)",
        OTHER_INFO_BOX_SUBSCRIBE: "Abone ol (bilgi kutusu)",
        REELS_TITLE: "Reels",
        DLG_REELS_DESC: "Oynatma ve döngü kontrolleri.",
        REELS_CONTROLS: "Video kontrollerini göster",
        REELS_DISABLE_LOOPING: "Döngüyü devre dışı bırak",
        DLG_TITLE: "Feed'lerimi temizle",
        DLG_NF: "Haber akışı",
        DLG_NF_DESC: "Önerileri temizleyin ve akışın ne kadar sıkı olacağını ayarlayın.",
        DLG_GF: "Gruplar Feed'i",
        DLG_GF_DESC: "Grup akışlarını düzenleyerek fazlalıkları ve gürültüyü azaltın.",
        DLG_VF: "Video Beslemelerini İzle",
        DLG_VF_DESC: "Video akışını tekrar ve karmaşayı azaltarak odaklı tutun.",
        DLG_MP: "Pazar Yeri Feed'i",
        DLG_MP_DESC: "İlanları fiyat ve anahtar kelimelere göre filtreleyin.",
        DLG_PP: "Profil / Sayfa",
        DLG_PP_DESC: "Profil ve sayfalarda görünenleri ayarlayın.",
        DLG_OTHER: "Ek Notlar",
        DLG_OTHER_DESC: "İstemediğiniz ek kutuları gizleyin.",
        DLG_BLOCK_TEXT_FILTER_TITLE: "Metin filtresi",
        DLG_BLOCK_NEW_LINE: "(Kelimeleri veya ifadeleri satır sonu ile ayırın, Düzenli İfadeler desteklenir)",
        NF_BLOCKED_ENABLED: "Etkinleştirildi",
        GF_BLOCKED_ENABLED: "Etkinleştirildi",
        VF_BLOCKED_ENABLED: "Etkinleştirildi",
        MP_BLOCKED_ENABLED: "Etkinleştirildi",
        PP_BLOCKED_ENABLED: "Etkinleştirildi",
        NF_BLOCKED_RE: "Düzenli İfadeler (RegExp)",
        GF_BLOCKED_RE: "Düzenli İfadeler (RegExp)",
        VF_BLOCKED_RE: "Düzenli İfadeler (RegExp)",
        MP_BLOCKED_RE: "Düzenli İfadeler (RegExp)",
        PP_BLOCKED_RE: "Düzenli İfadeler (RegExp)",
        DLG_VERBOSITY: "Gizli Gönderi Seçenekleri",
        DLG_PREFERENCES: "Tercihler",
        DLG_PREFERENCES_DESC: "Etiketler, konum, renkler ve dil.",
        DLG_REPORT_BUG: "Hata bildir",
        DLG_REPORT_BUG_DESC: "Sorunlar için tanılama raporu oluştur.",
        DLG_REPORT_BUG_NOTICE: "Düzeltmemize yardım edin:\n1. Sorunlu gönderi görünür olacak şekilde kaydırın.\n2. 'Rapor oluştur'a ve ardından 'Raporu kopyala'ya tıklayın.\n3. 'Sorunları aç'a tıklayın ve raporu yeni bir soruna yapıştırın.\n4. Sorunun kısa bir açıklamasını ekleyin.\n(İsimleri/metinleri gizliyoruz, ancak paylaşmadan önce lütfen kontrol edin!)",
        DLG_REPORT_BUG_GENERATE: "Rapor oluştur",
        DLG_REPORT_BUG_COPY: "Raporu kopyala",
        DLG_REPORT_BUG_OPEN_ISSUES: "Sorunları aç",
        DLG_REPORT_BUG_STATUS_READY: "Rapor hazır.",
        DLG_REPORT_BUG_STATUS_COPIED: "Rapor panoya kopyalandı.",
        DLG_REPORT_BUG_STATUS_FAILED: "Kopyalama başarısız. Elle kopyalayın.",
        DLG_VERBOSITY_CAPTION: "Bir gönderi gizlenmişse bir etiket göster",
        VERBOSITY_MESSAGE: [
          "etiket yok",
          "Gönderi gizlendi. Kural: ",
          " gönderi gizlendi",
          "7 gönderi gizlendi ~ (yalnızca Grup Beslemesi)"
        ],
        VERBOSITY_MESSAGE_COLOUR: "Metin rengi",
        VERBOSITY_MESSAGE_BG_COLOUR: "Arka plan rengi",
        VERBOSITY_DEBUG: '"Gizli" gönderileri vurgulayın',
        CMF_CUSTOMISATIONS: "özelleştirmeler",
        CMF_BTN_LOCATION: "CMF düğmesinin konumu:",
        CMF_BTN_OPTION: [
          "sol alt",
          "sağ üst",
          'devre dışı (Kullanıcı Komut Dosyası Komutları menüsünde "Ayarlar"ı kullanın)'
        ],
        CMF_DIALOG_LANGUAGE_LABEL: "Clean My Feeds dili:",
        CMF_DIALOG_LANGUAGE: "Türkçe",
        CMF_DIALOG_LANGUAGE_DEFAULT: "Site dilini kullan",
        GM_MENU_SETTINGS: "Ayarlar",
        CMF_DIALOG_LOCATION: "Bu menünün konumu:",
        CMF_DIALOG_OPTION: ["sol yan", "sağ yan"],
        CMF_BORDER_COLOUR: "Kenarlık rengi",
        DLG_TIPS: "Hakkında",
        DLG_TIPS_DESC: "Proje bağlantıları ve bakım sorumlusu bilgisi.",
        DLG_TIPS_CONTENT: "",
        DLG_TIPS_STAR: "Bu işe yararsa, {github} üzerinde bir yıldız çok şey ifade eder.",
        DLG_TIPS_THREADS: "Threads'i masaüstünde de kullanıyorsanız, onun için de bakımını yaptığım bir filtre var: {threads}.",
        DLG_TIPS_FACEBOOK: "{facebook} uğrayıp selam verin - orada sanatımı ve şiirimi paylaşıyorum.",
        DLG_TIPS_SITE: "Webde neler yaptığımı görmek isterseniz, {site} en iyi başlangıç.",
        DLG_TIPS_CREDITS: "Orijinal proje için {zbluebugz}'a ve 2025 yılında filtre bakımına yardımcı olduğu için {trinhquocviet}'e özel teşekkürler.",
        DLG_TIPS_MAINTAINER_PREFIX: "Geliştiriciden:",
        DLG_TIPS_MAINTAINER: "Bu betiğin feed’inizi geri almanıza yardımcı olmasını umuyorum. İnternette görmek istemediğiniz şeylere karşı müttefikiniz olacağıma söz veriyorum.",
        DLG_TIPS_LINK_REPO: "GitHub",
        DLG_TIPS_LINK_FACEBOOK: "Facebook sayfam",
        DLG_TIPS_LINK_SITE: "web sitem",
        DLG_TIPS_LINK_THREADS: "Bobbin Threads Filter",
        DLG_TIPS_THANKS: "",
        DLG_BUTTONS: ["Kaydetmek", "Kapat", "İhracat", "İçe aktarmak", "Sıfırla"],
        DLG_BUTTON_TOOLTIPS: [
          "Değişiklikleri bu tarayıcıya kaydeder. Veri temizleme/gizli mod siler.",
          "Ayarları korumak ve taşımak için yedek dosyası dışa aktarır.",
          "Ayar dosyasını içe aktarır; geri yükleme veya taşıma için.",
          "Tüm ayarları varsayılana döndürür."
        ],
        DLG_FB_COLOUR_HINT: "FB'un renk düzenini kullanmak için boş bırakın"
      };
    }
  });

  // src/i18n/locales/uk.ts
  var catalog20;
  var init_uk = __esm({
    "src/i18n/locales/uk.ts"() {
      "use strict";
      catalog20 = {
        DLG_REGEX_ERROR: "{field}, рядок {line}: некоректний регулярний вираз для {feed}. Виправте його або вимкніть регулярні вирази для цієї стрічки.",
        DLG_REGEX_IMPORT_ERROR: "Імпорт відхилено. Поточні налаштування збережено.",
        DLG_REGEX_SAVED_ERROR: "Некоректний збережений регулярний вираз пропущено. Інші фільтри залишаються активними.",
        LANGUAGE_DIRECTION: "ltr",
        SPONSORED: "Спонсорована",
        NF_TABLIST_STORIES_REELS_ROOMS: "Поле списку вкладок «Історії | Reels | Кімнати»",
        NF_STORIES: "Історії",
        NF_TOP_CARDS_PAGES: "Верхні картки (для Сторінок)",
        NF_META_AI: "Спробувати Meta AI",
        NF_META_AI_PROMPTS: "Підказки запитів Meta AI",
        NF_AI_INFO_POSTS: 'Дописи з міткою "AI info"',
        NF_HIDE_VERIFIED_BADGE: "Приховати значки підтвердження",
        NF_FILTER_VERIFIED_BADGE: "Фільтрувати підтверджені облікові записи",
        NF_AI_SIDE_PANELS: "ШІ в бічних панелях",
        NF_SURVEY: "Опитування",
        NF_FRIEND_REQUESTS: "Запити на дружбу (права панель)",
        DLG_FRIEND_REQUESTS_DESC: "Приховувати блок запитів на дружбу на правій панелі стрічки новин.",
        NF_PEOPLE_YOU_MAY_KNOW: "Люди, яких Ви можете знати",
        NF_PAID_PARTNERSHIP: "Оплачуване партнерство",
        NF_SPONSORED_PAID: "Спонсоровано · Оплачено ______",
        NF_SUGGESTIONS: "Пропозиції / Рекомендації",
        NF_FOLLOW: "Слідуйте",
        NF_PARTICIPATE: "Беріть участь",
        NF_REELS_SHORT_VIDEOS: "Відео Reels і короткі відео",
        NF_SHORT_REEL_VIDEO: "Reel/коротке відео",
        NF_EVENTS_YOU_MAY_LIKE: "Події, які можуть вам сподобатися",
        NF_ANIMATED_GIFS_POSTS: "Анімовані GIF-файли",
        NF_ANIMATED_GIFS_PAUSE: "Призупинити анімовані GIF-файли",
        NF_SHARES: "# Поширити",
        NF_LIKES_MAXIMUM: "Максимальна кількість «Подобається».",
        GF_PAID_PARTNERSHIP: "Оплачуване партнерство",
        GF_SUGGESTIONS: "Пропозиції / Рекомендації",
        GF_SHORT_REEL_VIDEO: "Reel/коротке відео",
        GF_ANIMATED_GIFS_POSTS: "Анімовані GIF-файли",
        GF_ANIMATED_GIFS_PAUSE: "Призупинити анімовані GIF-файли",
        GF_SHARES: "# Поширити",
        VF_LIVE: "ЕФІР",
        VF_INSTAGRAM: "Instagram",
        VF_DUPLICATE_VIDEOS: "Дубльоване відео",
        VF_ANIMATED_GIFS_PAUSE: "Призупинити анімовані GIF-файли",
        PP_ANIMATED_GIFS_POSTS: "Анімовані GIF-файли",
        PP_ANIMATED_GIFS_PAUSE: "Призупинити анімовані GIF-файли",
        NF_BLOCKED_FEED: ["Стрічка новин", "Стрічка Групи", "Стрічка відео"],
        GF_BLOCKED_FEED: ["Стрічка новин", "Стрічка Групи", "Стрічка відео"],
        VF_BLOCKED_FEED: ["Стрічка новин", "Стрічка Групи", "Стрічка відео"],
        MP_BLOCKED_FEED: ["Стрічка Marketplace"],
        PP_BLOCKED_FEED: "",
        OTHER_INFO_BOX_CORONAVIRUS: "Коронавірус (інформаційне вікно)",
        OTHER_INFO_BOX_CLIMATE_SCIENCE: "Наука про клімат (інформаційне вікно)",
        OTHER_INFO_BOX_SUBSCRIBE: "Підписатися (інформаційне вікно)",
        REELS_TITLE: "Reels",
        DLG_REELS_DESC: "Керування відтворенням і циклом.",
        REELS_CONTROLS: "Відображення елементів керування відео",
        REELS_DISABLE_LOOPING: "Вимкнути повторення",
        DLG_TITLE: "Очистити мої стрічки",
        DLG_NF: "Стрічка новин",
        DLG_NF_DESC: "Приберіть рекомендації та задайте суворість стрічки.",
        DLG_GF: "Стрічка Групи",
        DLG_GF_DESC: "Упорядкуйте стрічки груп, прибравши зайве й шум.",
        DLG_VF: "Стрічка відео",
        DLG_VF_DESC: "Зробіть відеострічку чистішою, зменшивши повтори й безлад.",
        DLG_MP: "Стрічка Marketplace",
        DLG_MP_DESC: "Фільтруйте оголошення за ціною та ключовими словами.",
        DLG_PP: "Профіль / Сторінка",
        DLG_PP_DESC: "Налаштуйте, що показується в профілях і сторінках.",
        DLG_OTHER: "Додаткові нотатки",
        DLG_OTHER_DESC: "Сховайте зайві блоки, які не хочете.",
        DLG_BLOCK_TEXT_FILTER_TITLE: "Текстовий фільтр",
        DLG_BLOCK_NEW_LINE: "(Розділяйте слова або фрази розривом рядка, регулярні вирази підтримуються)",
        NF_BLOCKED_ENABLED: "Увімкнено",
        GF_BLOCKED_ENABLED: "Увімкнено",
        VF_BLOCKED_ENABLED: "Увімкнено",
        MP_BLOCKED_ENABLED: "Увімкнено",
        PP_BLOCKED_ENABLED: "Увімкнено",
        NF_BLOCKED_RE: "Регулярні вирази (RegExp)",
        GF_BLOCKED_RE: "Регулярні вирази (RegExp)",
        VF_BLOCKED_RE: "Регулярні вирази (RegExp)",
        MP_BLOCKED_RE: "Регулярні вирази (RegExp)",
        PP_BLOCKED_RE: "Регулярні вирази (RegExp)",
        DLG_VERBOSITY: "Параметри прихованих дописів",
        DLG_PREFERENCES: "Налаштування",
        DLG_PREFERENCES_DESC: "Мітки, розташування, кольори та мова.",
        DLG_REPORT_BUG: "Повідомити про помилку",
        DLG_REPORT_BUG_DESC: "Створіть діагностичний звіт.",
        DLG_REPORT_BUG_NOTICE: "Допоможіть нам це виправити:\n1. Прокрутіть так, щоб проблемний допис було видно.\n2. Натисніть «Створити звіт», а потім «Копіювати звіт».\n3. Натисніть «Відкрити звернення» та вставте звіт у нове звернення.\n4. Додайте короткий опис проблеми.\n(Ми приховуємо імена/текст, але, будь ласка, перевірте перед надсиланням!)",
        DLG_REPORT_BUG_GENERATE: "Створити звіт",
        DLG_REPORT_BUG_COPY: "Копіювати звіт",
        DLG_REPORT_BUG_OPEN_ISSUES: "Відкрити звернення",
        DLG_REPORT_BUG_STATUS_READY: "Звіт готовий.",
        DLG_REPORT_BUG_STATUS_COPIED: "Звіт скопійовано до буфера.",
        DLG_REPORT_BUG_STATUS_FAILED: "Не вдалося скопіювати. Скопіюйте вручну.",
        DLG_VERBOSITY_CAPTION: "Відображати мітку, якщо публікація прихована",
        VERBOSITY_MESSAGE: [
          "жодної мітки",
          "Допис прихований. Правило: ",
          " дописи приховано",
          "7 дописи приховано ~ (лише в стрічці Груп)"
        ],
        VERBOSITY_MESSAGE_COLOUR: "Колір тексту",
        VERBOSITY_MESSAGE_BG_COLOUR: "Колір фону",
        VERBOSITY_DEBUG: "«Виділяти «приховані» дописи»",
        CMF_CUSTOMISATIONS: "Налаштування",
        CMF_BTN_LOCATION: "Розташування кнопки CMF:",
        CMF_BTN_OPTION: [
          "внизу ліворуч",
          "вгорі праворуч",
          "вимкнено (використовуйте «Параметри» в меню команд сценарію користувача»)"
        ],
        CMF_DIALOG_LANGUAGE_LABEL: "Мова Clean My Feeds:",
        CMF_DIALOG_LANGUAGE: "Українська",
        CMF_DIALOG_LANGUAGE_DEFAULT: "Використовувати мову сайту",
        GM_MENU_SETTINGS: "Параметри",
        CMF_DIALOG_LOCATION: "Розташування цього меню:",
        CMF_DIALOG_OPTION: ["ліва сторона", "права сторона"],
        CMF_BORDER_COLOUR: "Колір кордону",
        DLG_TIPS: "Про проєкт",
        DLG_TIPS_DESC: "Посилання проєкту та інформація про супровідника.",
        DLG_TIPS_CONTENT: "",
        DLG_TIPS_STAR: "Якщо це допомагає, зірка на {github} дуже багато для мене означає.",
        DLG_TIPS_THREADS: "Якщо ви теж користуєтеся Threads на комп’ютері, я підтримую фільтр і для нього: {threads}.",
        DLG_TIPS_FACEBOOK: "Завітайте на {facebook} - там я ділюся мистецтвом і поезією.",
        DLG_TIPS_SITE: "Якщо хочете побачити, чим я займаюся в мережі, {site} — найкраще місце почати.",
        DLG_TIPS_CREDITS: "Окрема подяка {zbluebugz} за оригінальний проєкт і {trinhquocviet} за допомогу з підтримкою фільтрів у 2025 році.",
        DLG_TIPS_MAINTAINER_PREFIX: "Від супровідника:",
        DLG_TIPS_MAINTAINER: "Сподіваюся, цей скрипт допоможе вам повернути свою стрічку. Обіцяю бути вашим союзником у боротьбі з тим, що ви не хочете бачити онлайн.",
        DLG_TIPS_LINK_REPO: "GitHub",
        DLG_TIPS_LINK_FACEBOOK: "мою сторінку у Facebook",
        DLG_TIPS_LINK_SITE: "мій сайт",
        DLG_TIPS_LINK_THREADS: "Bobbin Threads Filter",
        DLG_TIPS_THANKS: "",
        DLG_BUTTONS: ["Зберегти", "Закрити", "Експорт", "Імпорт", "Скинути"],
        DLG_BUTTON_TOOLTIPS: [
          "Зберігає зміни в цьому браузері. Очищення даних/інкогніто їх видалить.",
          "Експортує файл-резерв для збереження і перенесення між пристроями.",
          "Імпортує файл налаштувань для відновлення або перенесення.",
          "Скидає всі налаштування до типових."
        ],
        DLG_FB_COLOUR_HINT: "Залиште порожнім, щоб використовувати колірну схему FB"
      };
    }
  });

  // src/i18n/locales/vi.ts
  var catalog21;
  var init_vi = __esm({
    "src/i18n/locales/vi.ts"() {
      "use strict";
      catalog21 = {
        DLG_REGEX_ERROR: "{field}, dòng {line}: biểu thức chính quy không hợp lệ cho {feed}. Hãy sửa hoặc tắt chế độ khớp bằng biểu thức chính quy cho bảng tin đó.",
        DLG_REGEX_IMPORT_ERROR: "Đã từ chối nhập. Các cài đặt hiện tại của bạn được giữ nguyên.",
        DLG_REGEX_SAVED_ERROR: "Đã bỏ qua một biểu thức chính quy đã lưu không hợp lệ. Các bộ lọc khác vẫn hoạt động.",
        LANGUAGE_DIRECTION: "ltr",
        SPONSORED: "Được tài trợ",
        NF_TABLIST_STORIES_REELS_ROOMS: 'Hộp danh sách tab "Tin | Reels | Phòng họp mặt"',
        NF_STORIES: "Tin",
        NF_TOP_CARDS_PAGES: "Thẻ trên cùng (cho Trang)",
        NF_META_AI: "Thử Meta AI",
        NF_META_AI_PROMPTS: "Gợi ý prompt của Meta AI",
        NF_AI_INFO_POSTS: 'Bài viết có nhãn "AI info"',
        NF_HIDE_VERIFIED_BADGE: "Ẩn huy hiệu đã xác minh",
        NF_FILTER_VERIFIED_BADGE: "Lọc tài khoản đã xác minh",
        NF_AI_SIDE_PANELS: "AI ở bảng bên",
        NF_SURVEY: "Khảo sát",
        NF_FRIEND_REQUESTS: "Lời mời kết bạn (thanh bên phải)",
        DLG_FRIEND_REQUESTS_DESC: "Ẩn khung lời mời kết bạn ở thanh bên phải của Bảng tin.",
        NF_PEOPLE_YOU_MAY_KNOW: "Những người bạn có thể biết",
        NF_PAID_PARTNERSHIP: "Mối quan hệ tài trợ",
        NF_SPONSORED_PAID: "Được tài trợ · Tài trợ bởi ______",
        NF_SUGGESTIONS: "Đề xuất / Khuyến nghị",
        NF_FOLLOW: "Theo dõi",
        NF_PARTICIPATE: "Tham gia",
        NF_REELS_SHORT_VIDEOS: "Reels và video ngắn",
        NF_SHORT_REEL_VIDEO: "Reel / video ngắn",
        NF_EVENTS_YOU_MAY_LIKE: "Sự kiện bạn có thể thích",
        NF_ANIMATED_GIFS_POSTS: "GIF động",
        NF_ANIMATED_GIFS_PAUSE: "Tạm dừng các ảnh GIF động",
        NF_SHARES: "# lượt chia sẻ",
        NF_LIKES_MAXIMUM: "Số lượt thích tối đa",
        GF_PAID_PARTNERSHIP: "Mối quan hệ tài trợ",
        GF_SUGGESTIONS: "Đề xuất / Khuyến nghị",
        GF_SHORT_REEL_VIDEO: "Reel / video ngắn",
        GF_ANIMATED_GIFS_POSTS: "GIF động",
        GF_ANIMATED_GIFS_PAUSE: "Tạm dừng các ảnh GIF động",
        GF_SHARES: "# lượt chia sẻ",
        VF_LIVE: "TRỰC TIẾP",
        VF_INSTAGRAM: "Instagram",
        VF_DUPLICATE_VIDEOS: "Video trùng lặp",
        VF_ANIMATED_GIFS_PAUSE: "Tạm dừng các ảnh GIF động",
        PP_ANIMATED_GIFS_POSTS: "GIF động",
        PP_ANIMATED_GIFS_PAUSE: "Tạm dừng các ảnh GIF động",
        NF_BLOCKED_FEED: ["Nguồn cấp tin tức", "Nguồn cấp dữ liệu Nhóm", "Nguồn cấp dữ liệu video"],
        GF_BLOCKED_FEED: ["Nguồn cấp tin tức", "Nguồn cấp dữ liệu Nhóm", "Nguồn cấp dữ liệu video"],
        VF_BLOCKED_FEED: ["Nguồn cấp tin tức", "Nguồn cấp dữ liệu Nhóm", "Nguồn cấp dữ liệu video"],
        MP_BLOCKED_FEED: ["Nguồn cấp dữ liệu Marketplace"],
        PP_BLOCKED_FEED: "",
        OTHER_INFO_BOX_CORONAVIRUS: "Virus corona (hộp thông tin)",
        OTHER_INFO_BOX_CLIMATE_SCIENCE: "Khoa học khí hậu (hộp thông tin)",
        OTHER_INFO_BOX_SUBSCRIBE: "Đăng kí (hộp thông tin)",
        REELS_TITLE: "Reels",
        DLG_REELS_DESC: "Điều khiển phát và lặp.",
        REELS_CONTROLS: "Hiển thị điều khiển video",
        REELS_DISABLE_LOOPING: "Tắt lặp lại",
        DLG_TITLE: "Làm sạch nguồn cấp dữ liệu của tôi",
        DLG_NF: "Nguồn cấp tin tức",
        DLG_NF_DESC: "Dọn gợi ý và đặt mức độ nghiêm khắc của bảng tin.",
        DLG_GF: "Nguồn cấp dữ liệu Nhóm",
        DLG_GF_DESC: "Dọn gọn bảng tin nhóm bằng cách giảm phần thừa và nhiễu.",
        DLG_VF: "Nguồn cấp dữ liệu video",
        DLG_VF_DESC: "Giữ bảng tin video gọn bằng cách giảm lặp lại và lộn xộn.",
        DLG_MP: "Nguồn cấp dữ liệu Marketplace",
        DLG_MP_DESC: "Lọc danh sách theo giá và từ khóa.",
        DLG_PP: "Hồ sơ / Trang",
        DLG_PP_DESC: "Chỉnh những gì hiển thị trên hồ sơ và trang.",
        DLG_OTHER: "Ghi chú bổ sung",
        DLG_OTHER_DESC: "Ẩn các hộp bổ sung mà bạn không muốn.",
        DLG_BLOCK_TEXT_FILTER_TITLE: "Bộ lọc văn bản",
        DLG_BLOCK_NEW_LINE: "(Ngăn cách từ hoặc cụm từ bằng dấu xuống dòng, Biểu thức chính quy được hỗ trợ)",
        NF_BLOCKED_ENABLED: "Đã kích hoạt",
        GF_BLOCKED_ENABLED: "Đã kích hoạt",
        VF_BLOCKED_ENABLED: "Đã kích hoạt",
        MP_BLOCKED_ENABLED: "Đã kích hoạt",
        PP_BLOCKED_ENABLED: "Đã kích hoạt",
        NF_BLOCKED_RE: "Biểu thức chính quy (RegExp)",
        GF_BLOCKED_RE: "Biểu thức chính quy (RegExp)",
        VF_BLOCKED_RE: "Biểu thức chính quy (RegExp)",
        MP_BLOCKED_RE: "Biểu thức chính quy (RegExp)",
        PP_BLOCKED_RE: "Biểu thức chính quy (RegExp)",
        DLG_VERBOSITY: "Tùy chọn cho bài đăng ẩn",
        DLG_PREFERENCES: "Tùy chọn",
        DLG_PREFERENCES_DESC: "Nhãn, vị trí, màu sắc và ngôn ngữ.",
        DLG_REPORT_BUG: "Báo lỗi",
        DLG_REPORT_BUG_DESC: "Tạo báo cáo chẩn đoán cho sự cố.",
        DLG_REPORT_BUG_NOTICE: "Hãy giúp chúng tôi sửa lỗi:\n1. Cuộn để bài viết bị lỗi hiển thị.\n2. Nhấp vào 'Tạo báo cáo' rồi 'Sao chép báo cáo'.\n3. Nhấp vào 'Mở issues' và dán báo cáo vào issue mới.\n4. Thêm mô tả ngắn về vấn đề.\n(Chúng tôi ẩn tên/văn bản, nhưng vui lòng kiểm tra trước khi chia sẻ!)",
        DLG_REPORT_BUG_GENERATE: "Tạo báo cáo",
        DLG_REPORT_BUG_COPY: "Sao chép báo cáo",
        DLG_REPORT_BUG_OPEN_ISSUES: "Mở issues",
        DLG_REPORT_BUG_STATUS_READY: "Báo cáo đã sẵn sàng.",
        DLG_REPORT_BUG_STATUS_COPIED: "Đã sao chép báo cáo.",
        DLG_REPORT_BUG_STATUS_FAILED: "Không thể sao chép. Vui lòng sao chép thủ công.",
        DLG_VERBOSITY_CAPTION: "Hiển thị một nhãn nếu một bài đăng bị ẩn",
        VERBOSITY_MESSAGE: [
          "không có nhãn",
          "Bài bị ẩn. Quy tắc: ",
          " bài viết ẩn",
          "7 bài viết ẩn ~ (chỉ áp dụng cho Bảng tin Nhóm)"
        ],
        VERBOSITY_MESSAGE_COLOUR: "Màu văn bản",
        VERBOSITY_MESSAGE_BG_COLOUR: "Màu nền",
        VERBOSITY_DEBUG: 'Đánh dấu các bài đăng "ẩn"',
        CMF_CUSTOMISATIONS: "Các tùy chỉnh",
        CMF_BTN_LOCATION: "Vị trí nút CMF:",
        CMF_BTN_OPTION: [
          "dưới cùng bên trái",
          "trên cùng bên phải",
          'bị vô hiệu hóa (sử dụng "Cài đặt" trong menu Lệnh của Tập lệnh Người dùng)'
        ],
        CMF_DIALOG_LANGUAGE_LABEL: "Ngôn ngữ Clean My Feeds:",
        CMF_DIALOG_LANGUAGE: "Tiếng Việt",
        CMF_DIALOG_LANGUAGE_DEFAULT: "Sử dụng ngôn ngữ trang web",
        GM_MENU_SETTINGS: "Cài đặt",
        CMF_DIALOG_LOCATION: "Vị trí menu này:",
        CMF_DIALOG_OPTION: ["bên trái", "bên phải"],
        CMF_BORDER_COLOUR: "Màu viền",
        DLG_TIPS: "Giới thiệu",
        DLG_TIPS_DESC: "Liên kết dự án và thông tin người bảo trì.",
        DLG_TIPS_CONTENT: "",
        DLG_TIPS_STAR: "Nếu thấy hữu ích, một ngôi sao trên {github} có ý nghĩa rất lớn.",
        DLG_TIPS_THREADS: "Nếu bạn cũng dùng Threads trên máy tính, mình cũng duy trì một bộ lọc cho nó: {threads}.",
        DLG_TIPS_FACEBOOK: "Ghé {facebook} - mình chia sẻ nghệ thuật và thơ ở đó.",
        DLG_TIPS_SITE: "Nếu muốn xem mình làm gì trên web, {site} là nơi bắt đầu tốt nhất.",
        DLG_TIPS_CREDITS: "Xin cảm ơn đặc biệt tới {zbluebugz} cho dự án gốc và {trinhquocviet} vì đã giúp duy trì bộ lọc trong năm 2025.",
        DLG_TIPS_MAINTAINER_PREFIX: "Từ người bảo trì:",
        DLG_TIPS_MAINTAINER: "Mình hy vọng script này giúp bạn giành lại bảng tin. Mình hứa sẽ là đồng minh của bạn trong cuộc chiến với những thứ bạn không muốn thấy trên mạng.",
        DLG_TIPS_LINK_REPO: "GitHub",
        DLG_TIPS_LINK_FACEBOOK: "trang Facebook của mình",
        DLG_TIPS_LINK_SITE: "trang web của mình",
        DLG_TIPS_LINK_THREADS: "Bobbin Threads Filter",
        DLG_TIPS_THANKS: "",
        DLG_BUTTONS: ["Lưu", "Đóng", "Xuất", "Nhập", "Đặt lại"],
        DLG_BUTTON_TOOLTIPS: [
          "Lưu thay đổi trong trình duyệt này. Xóa dữ liệu/chế độ riêng tư sẽ mất.",
          "Xuất tệp sao lưu để giữ và chuyển giữa thiết bị/trình duyệt.",
          "Nhập tệp cài đặt để khôi phục hoặc chuyển.",
          "Đặt lại tất cả cài đặt về mặc định."
        ],
        DLG_FB_COLOUR_HINT: "Để trống để sử dụng bảng màu của FB"
      };
    }
  });

  // src/i18n/locales/zh-Hans.ts
  var catalog22;
  var init_zh_Hans = __esm({
    "src/i18n/locales/zh-Hans.ts"() {
      "use strict";
      catalog22 = {
        DLG_REGEX_ERROR: "{field}，第 {line} 行：用于{feed}的正则表达式无效。请修正，或关闭该动态流的正则表达式匹配。",
        DLG_REGEX_IMPORT_ERROR: "导入已被拒绝。已保留当前设置。",
        DLG_REGEX_SAVED_ERROR: "已忽略一条无效的已保存正则表达式。其他过滤规则仍然有效。",
        LANGUAGE_DIRECTION: "ltr",
        SPONSORED: "赞助内容",
        NF_TABLIST_STORIES_REELS_ROOMS: "“快拍|Reels|畅聊室”选项卡列表框",
        NF_STORIES: "故事",
        NF_TOP_CARDS_PAGES: "顶部卡片（用于页面）",
        NF_META_AI: "试用 Meta AI",
        NF_META_AI_PROMPTS: "Meta AI 提示建议",
        NF_AI_INFO_POSTS: "带有“AI info”标签的帖子",
        NF_HIDE_VERIFIED_BADGE: "隐藏已验证徽章",
        NF_FILTER_VERIFIED_BADGE: "过滤已验证帐户",
        NF_AI_SIDE_PANELS: "侧边栏中的 AI",
        NF_SURVEY: "调查",
        NF_FRIEND_REQUESTS: "好友请求（右侧边栏）",
        DLG_FRIEND_REQUESTS_DESC: "隐藏动态消息右侧边栏中的好友请求面板。",
        NF_PEOPLE_YOU_MAY_KNOW: "你可能认识的人",
        NF_PAID_PARTNERSHIP: "付费合伙",
        NF_SPONSORED_PAID: "赞助 · 由 ______ 付费",
        NF_SUGGESTIONS: "建议",
        NF_FOLLOW: "关注",
        NF_PARTICIPATE: "参与",
        NF_REELS_SHORT_VIDEOS: "卷轴和短视频",
        NF_SHORT_REEL_VIDEO: "卷轴/短视频",
        NF_EVENTS_YOU_MAY_LIKE: "您可能喜欢的活动",
        NF_ANIMATED_GIFS_POSTS: "动图 GIF",
        NF_ANIMATED_GIFS_PAUSE: "暂停动画 GIF",
        NF_SHARES: "#次分享",
        NF_LIKES_MAXIMUM: "最大点赞数",
        GF_PAID_PARTNERSHIP: "有偿合作",
        GF_SUGGESTIONS: "建议/建议",
        GF_SHORT_REEL_VIDEO: "卷轴和短视频",
        GF_ANIMATED_GIFS_POSTS: "动图 GIF",
        GF_ANIMATED_GIFS_PAUSE: "暂停动画 GIF",
        GF_SHARES: "#次分享",
        VF_LIVE: "现场直播",
        VF_INSTAGRAM: "Instagram",
        VF_DUPLICATE_VIDEOS: "重复视频",
        VF_ANIMATED_GIFS_PAUSE: "暂停动画 GIF",
        PP_ANIMATED_GIFS_POSTS: "动图 GIF",
        PP_ANIMATED_GIFS_PAUSE: "暂停动画 GIF",
        NF_BLOCKED_FEED: ["新闻提要", "组提要", "视频提要"],
        GF_BLOCKED_FEED: ["新闻提要", "组提要", "视频提要"],
        VF_BLOCKED_FEED: ["新闻提要", "组提要", "视频提要"],
        MP_BLOCKED_FEED: ["市场提要"],
        PP_BLOCKED_FEED: "",
        OTHER_INFO_BOX_CORONAVIRUS: "冠状病毒（信息框）",
        OTHER_INFO_BOX_CLIMATE_SCIENCE: "气候科学（信息框）",
        OTHER_INFO_BOX_SUBSCRIBE: "订阅（信息框）",
        REELS_TITLE: "Reels",
        DLG_REELS_DESC: "播放控制和循环播放。",
        REELS_CONTROLS: "显示视频控制",
        REELS_DISABLE_LOOPING: "禁用循环",
        DLG_TITLE: "清理我的提要",
        DLG_NF: "新闻提要",
        DLG_NF_DESC: "清理建议并设置动态消息的严格程度。",
        DLG_GF: "群组提要",
        DLG_GF_DESC: "通过减少多余内容和噪音来整理群组动态。",
        DLG_VF: "视频提要",
        DLG_VF_DESC: "通过减少重复和杂乱内容，保持视频动态的专注。",
        DLG_MP: "市场提要",
        DLG_MP_DESC: "按价格和您关心的关键词过滤列表。",
        DLG_PP: "个人资料 / 页面",
        DLG_PP_DESC: "调整个人资料和页面上显示的内容。",
        DLG_OTHER: "其他说明",
        DLG_OTHER_DESC: "隐藏您不需要的额外框。",
        DLG_BLOCK_TEXT_FILTER_TITLE: "文本过滤器",
        DLG_BLOCK_NEW_LINE: "(使用换行符分隔单词或短语，支持正则表达式)",
        NF_BLOCKED_ENABLED: "启用",
        GF_BLOCKED_ENABLED: "启用",
        VF_BLOCKED_ENABLED: "启用",
        MP_BLOCKED_ENABLED: "启用",
        PP_BLOCKED_ENABLED: "启用",
        NF_BLOCKED_RE: "正则表达式 (RegExp)",
        GF_BLOCKED_RE: "正则表达式 (RegExp)",
        VF_BLOCKED_RE: "正则表达式 (RegExp)",
        MP_BLOCKED_RE: "正则表达式 (RegExp)",
        PP_BLOCKED_RE: "正则表达式 (RegExp)",
        DLG_VERBOSITY: "隐藏帖子选项",
        DLG_PREFERENCES: "偏好设置",
        DLG_PREFERENCES_DESC: "标签、位置、颜色和语言。",
        DLG_VERBOSITY_CAPTION: "如果文章被隐藏，则显示标签",
        DLG_REPORT_BUG: "报告错误",
        DLG_REPORT_BUG_DESC: "生成问题诊断报告。",
        DLG_REPORT_BUG_NOTICE: "帮助我们修复它：\n1. 滚动页面以使有问题的帖子可见。\n2. 点击“生成报告”，然后点击“复制报告”。\n3. 点击“打开 Issue”并将报告粘贴到新的 Issue 中。\n4. 添加简短的问题描述。\n(我们会隐藏姓名/文本，但在分享前请务必检查！)",
        DLG_REPORT_BUG_GENERATE: "生成报告",
        DLG_REPORT_BUG_COPY: "复制报告",
        DLG_REPORT_BUG_OPEN_ISSUES: "打开 Issue",
        DLG_REPORT_BUG_STATUS_READY: "报告就绪。",
        DLG_REPORT_BUG_STATUS_COPIED: "报告已复制到剪贴板。",
        DLG_REPORT_BUG_STATUS_FAILED: "复制失败。请手动复制。",
        VERBOSITY_MESSAGE: [
          "没有标签",
          "帖子已隐藏。规则：",
          " 个帖子已隐藏",
          "7个帖子已隐藏 ~ (仅适用于群组动态)"
        ],
        VERBOSITY_MESSAGE_COLOUR: "文字颜色",
        VERBOSITY_MESSAGE_BG_COLOUR: "背景颜色",
        VERBOSITY_DEBUG: "突出显示“隐藏”的帖子",
        CMF_CUSTOMISATIONS: "定制化",
        CMF_BTN_LOCATION: "CMF 按钮位置：",
        CMF_BTN_OPTION: ["左下方", "右上", "禁用（使用用户脚本命令菜单中的“设置”）"],
        CMF_DIALOG_LANGUAGE_LABEL: "Clean My Feeds 语言：",
        CMF_DIALOG_LANGUAGE: "中文（简体）",
        CMF_DIALOG_LANGUAGE_DEFAULT: "使用网站语言",
        GM_MENU_SETTINGS: "设置",
        CMF_DIALOG_LOCATION: "此菜单的位置：",
        CMF_DIALOG_OPTION: ["左边", "右边"],
        CMF_BORDER_COLOUR: "边框颜色",
        DLG_TIPS: "关于",
        DLG_TIPS_DESC: "项目链接和维护者信息。",
        DLG_TIPS_CONTENT: "",
        DLG_TIPS_STAR: "如果有帮助，在 {github} 点个星对我意义很大。",
        DLG_TIPS_THREADS: "如果你也在桌面端使用 Threads，我也在维护一个适用于它的过滤器：{threads}。",
        DLG_TIPS_FACEBOOK: "欢迎到{facebook}打个招呼 - 我在那里分享艺术和诗歌。",
        DLG_TIPS_SITE: "想看看我在网上都在做什么，{site}是最好的起点。",
        DLG_TIPS_CREDITS: "特别感谢 {zbluebugz} 的原始项目，也感谢 {trinhquocviet} 在 2025 年帮助维护过滤器。",
        DLG_TIPS_MAINTAINER: "希望这个脚本能帮你找回清爽的动态消息。我承诺将是你对抗不想看到的网络内容的盟友。",
        DLG_TIPS_LINK_REPO: "GitHub",
        DLG_TIPS_LINK_FACEBOOK: "我的 Facebook",
        DLG_TIPS_LINK_SITE: "我的网站",
        DLG_TIPS_LINK_THREADS: "Bobbin Threads Filter",
        DLG_TIPS_THANKS: "",
        DLG_BUTTONS: ["节省", "关", "出口", "进口", "重置"],
        DLG_BUTTON_TOOLTIPS: [
          "保存到此浏览器。清除站点数据/隐私模式会丢失。",
          "导出备份文件，用于保留设置并在设备间迁移。",
          "导入设置文件以恢复或迁移。",
          "将所有设置重置为默认值。"
        ],
        DLG_FB_COLOUR_HINT: "留空以使用 FB 的配色方案"
      };
    }
  });

  // src/i18n/locales/zh-Hant.ts
  var catalog23;
  var init_zh_Hant = __esm({
    "src/i18n/locales/zh-Hant.ts"() {
      "use strict";
      catalog23 = {
        DLG_REGEX_ERROR: "{field}，第 {line} 行：用於{feed}的正規表示式無效。請修正，或關閉該動態消息的正規表示式比對。",
        DLG_REGEX_IMPORT_ERROR: "已拒絕匯入。目前的設定已保留。",
        DLG_REGEX_SAVED_ERROR: "已略過一條無效的已儲存正規表示式。其他篩選規則仍然有效。",
        LANGUAGE_DIRECTION: "ltr",
        SPONSORED: "贊助",
        NF_TABLIST_STORIES_REELS_ROOMS: '"限時動態 | Reels | 包廂" 分頁列表框',
        NF_STORIES: "故事",
        NF_TOP_CARDS_PAGES: "頂部卡片（用於頁面）",
        NF_HIDE_VERIFIED_BADGE: "隱藏已驗證徽章",
        NF_FILTER_VERIFIED_BADGE: "過濾已驗證帳戶",
        NF_AI_SIDE_PANELS: "側邊欄中的 AI",
        NF_META_AI: "試用 Meta AI",
        NF_META_AI_PROMPTS: "Meta AI 提示建議",
        NF_AI_INFO_POSTS: "帶有「AI info」標籤的貼文",
        NF_SURVEY: "調查",
        NF_FRIEND_REQUESTS: "交友邀請（右側欄）",
        DLG_FRIEND_REQUESTS_DESC: "隱藏動態消息右側欄中的交友邀請面板。",
        NF_PEOPLE_YOU_MAY_KNOW: "你可能認識的人",
        NF_PAID_PARTNERSHIP: "付費合作",
        NF_SPONSORED_PAID: "贊助 · 出資者：______",
        NF_SUGGESTIONS: "建議/推薦",
        NF_FOLLOW: "追蹤",
        NF_PARTICIPATE: "參與",
        NF_REELS_SHORT_VIDEOS: "Reels 和短影片",
        NF_SHORT_REEL_VIDEO: "Reel/短影片",
        NF_EVENTS_YOU_MAY_LIKE: "你可能感興趣的活動",
        NF_ANIMATED_GIFS_POSTS: "動態 GIF",
        NF_ANIMATED_GIFS_PAUSE: "暫停 GIF 動畫",
        NF_SHARES: "#次分享",
        NF_LIKES_MAXIMUM: "最大按讚數",
        GF_PAID_PARTNERSHIP: "付費合作",
        GF_SUGGESTIONS: "建議/推薦",
        GF_SHORT_REEL_VIDEO: "Reel/短影片",
        GF_ANIMATED_GIFS_POSTS: "動態 GIF",
        GF_ANIMATED_GIFS_PAUSE: "暫停 GIF 動畫",
        GF_SHARES: "#次分享",
        VF_LIVE: "現場直播",
        VF_INSTAGRAM: "Instagram",
        VF_DUPLICATE_VIDEOS: "重複視頻",
        VF_ANIMATED_GIFS_PAUSE: "暫停 GIF 動畫",
        PP_ANIMATED_GIFS_POSTS: "動態 GIF",
        PP_ANIMATED_GIFS_PAUSE: "暫停 GIF 動畫",
        NF_BLOCKED_FEED: ["新聞動態消息", "群組動態消息", "影片動態消息"],
        GF_BLOCKED_FEED: ["新聞動態消息", "群組動態消息", "影片動態消息"],
        VF_BLOCKED_FEED: ["新聞動態消息", "群組動態消息", "影片動態消息"],
        MP_BLOCKED_FEED: ["Marketplace 動態消息"],
        PP_BLOCKED_FEED: "",
        OTHER_INFO_BOX_CORONAVIRUS: "武漢肺炎病毒（資訊框）",
        OTHER_INFO_BOX_CLIMATE_SCIENCE: "氣候科學（資訊框）",
        OTHER_INFO_BOX_SUBSCRIBE: "訂閱（資訊框）",
        REELS_TITLE: "Reels",
        DLG_REELS_DESC: "播放控制和循環播放。",
        REELS_CONTROLS: "顯示影片控制",
        REELS_DISABLE_LOOPING: "停用循環",
        DLG_TITLE: "清理我的動態消息",
        DLG_NF: "新聞動態消息",
        DLG_NF_DESC: "清理建議並設定動態消息的嚴格程度。",
        DLG_GF: "群組動態消息",
        DLG_GF_DESC: "透過減少多餘內容和噪音來整理群組動態。",
        DLG_VF: "影片動態消息",
        DLG_VF_DESC: "透過減少重複和雜亂內容，保持影片動態的專注。",
        DLG_MP: "Marketplace 動態消息",
        DLG_MP_DESC: "按價格和您關心的關鍵字過濾列表。",
        DLG_PP: "個人檔案 / 頁面",
        DLG_PP_DESC: "調整個人檔案和頁面上顯示的內容。",
        DLG_OTHER: "其他說明",
        DLG_OTHER_DESC: "隱藏您不需要的額外框。",
        DLG_BLOCK_TEXT_FILTER_TITLE: "文字過濾器",
        DLG_BLOCK_NEW_LINE: "(使用換行符分隔單詞或短語，支持正則表達式)",
        NF_BLOCKED_ENABLED: "啟用",
        GF_BLOCKED_ENABLED: "啟用",
        VF_BLOCKED_ENABLED: "啟用",
        MP_BLOCKED_ENABLED: "啟用",
        PP_BLOCKED_ENABLED: "啟用",
        NF_BLOCKED_RE: "正則表達式 (RegExp)",
        GF_BLOCKED_RE: "正則表達式 (RegExp)",
        VF_BLOCKED_RE: "正則表達式 (RegExp)",
        MP_BLOCKED_RE: "正則表達式 (RegExp)",
        PP_BLOCKED_RE: "正則表達式 (RegExp)",
        DLG_VERBOSITY: "隱藏帖子選項",
        DLG_PREFERENCES: "偏好設定",
        DLG_PREFERENCES_DESC: "標籤、位置、顏色和語言。",
        DLG_VERBOSITY_CAPTION: "如果文章被隱藏，則顯示標籤",
        DLG_REPORT_BUG: "回報錯誤",
        DLG_REPORT_BUG_DESC: "產生問題診斷報告。",
        DLG_REPORT_BUG_NOTICE: "協助我們修復它：\n1. 捲動頁面以使有問題的貼文可見。\n2. 點擊「生成報告」，然後點擊「複製報告」。\n3. 點擊「開啟 Issue」並將報告貼上到新的 Issue 中。\n4. 新增簡短的問題描述。\n(我們會隱藏姓名/文字，但在分享前請務必檢查！)",
        DLG_REPORT_BUG_GENERATE: "生成報告",
        DLG_REPORT_BUG_COPY: "複製報告",
        DLG_REPORT_BUG_OPEN_ISSUES: "開啟 Issue",
        DLG_REPORT_BUG_STATUS_READY: "報告就緒。",
        DLG_REPORT_BUG_STATUS_COPIED: "報告已複製到剪貼簿。",
        DLG_REPORT_BUG_STATUS_FAILED: "複製失敗。請手動複製。",
        VERBOSITY_MESSAGE: [
          "沒有標籤",
          "帖子已隱藏。規則：",
          " 個帖子已隱藏",
          "7個帖子已隱藏 ~ (僅適用於群組動態)"
        ],
        VERBOSITY_MESSAGE_COLOUR: "文字顏色",
        VERBOSITY_MESSAGE_BG_COLOUR: "背景顏色",
        VERBOSITY_DEBUG: "強調顯示「隱藏」的貼文",
        CMF_CUSTOMISATIONS: "客製化",
        CMF_BTN_LOCATION: "CMF 按鈕位置：",
        CMF_BTN_OPTION: ["左下方", "右上方", "禁用（在用户脚本命令菜单中使用“设置”）"],
        CMF_DIALOG_LANGUAGE_LABEL: "Clean My Feeds 語言：",
        CMF_DIALOG_LANGUAGE: "中文（繁體）",
        CMF_DIALOG_LANGUAGE_DEFAULT: "使用網站語言",
        GM_MENU_SETTINGS: "設置",
        CMF_DIALOG_LOCATION: "此選單的位置：",
        CMF_DIALOG_OPTION: ["左邊", "右邊"],
        CMF_BORDER_COLOUR: "邊框顏色",
        DLG_TIPS: "關於",
        DLG_TIPS_DESC: "專案連結和維護者資訊。",
        DLG_TIPS_CONTENT: "",
        DLG_TIPS_STAR: "如果有幫助，在 {github} 點個星對我意義很大。",
        DLG_TIPS_THREADS: "如果你也在桌面版使用 Threads，我也有在維護一個適用於它的過濾器：{threads}。",
        DLG_TIPS_FACEBOOK: "歡迎到{facebook}打個招呼 - 我在那裡分享藝術和詩。",
        DLG_TIPS_SITE: "想看看我在網路上都在做什麼，{site}是最好的起點。",
        DLG_TIPS_CREDITS: "特別感謝 {zbluebugz} 的原始專案，也感謝 {trinhquocviet} 在 2025 年協助維護過濾器。",
        DLG_TIPS_MAINTAINER: "希望這個腳本能幫你找回清爽的動態消息。我承諾將是你對抗不想看到的網路內容的盟友。",
        DLG_TIPS_LINK_REPO: "GitHub",
        DLG_TIPS_LINK_FACEBOOK: "我的 Facebook",
        DLG_TIPS_LINK_SITE: "我的網站",
        DLG_TIPS_LINK_THREADS: "Bobbin Threads Filter",
        DLG_TIPS_THANKS: "",
        DLG_BUTTONS: ["儲存", "關閉", "匯出", "匯入", "重設"],
        DLG_BUTTON_TOOLTIPS: [
          "儲存在此瀏覽器。清除網站資料/私密模式會遺失。",
          "匯出備份檔以保留設定並在裝置間移轉。",
          "匯入設定檔以還原或移轉。",
          "將所有設定重設為預設值。"
        ],
        DLG_FB_COLOUR_HINT: "留空以使用 FB 的配色方案"
      };
    }
  });

  // src/i18n/index.ts
  function isLocaleCode(language) {
    return Object.prototype.hasOwnProperty.call(translations, language);
  }
  function getTranslation(language) {
    return isLocaleCode(language) ? translations[language] : void 0;
  }
  var translations;
  var init_i18n = __esm({
    "src/i18n/index.ts"() {
      "use strict";
      init_en();
      init_ar();
      init_bg();
      init_cs();
      init_de();
      init_el();
      init_es();
      init_fi();
      init_fr();
      init_he();
      init_id();
      init_it();
      init_ja();
      init_lv();
      init_nl();
      init_pl();
      init_pt();
      init_ru();
      init_tr();
      init_uk();
      init_vi();
      init_zh_Hans();
      init_zh_Hant();
      translations = {
        en: catalog,
        ar: catalog2,
        bg: catalog3,
        cs: catalog4,
        de: catalog5,
        el: catalog6,
        es: catalog7,
        fi: catalog8,
        fr: catalog9,
        he: catalog10,
        id: catalog11,
        it: catalog12,
        ja: catalog13,
        lv: catalog14,
        nl: catalog15,
        pl: catalog16,
        pt: catalog17,
        ru: catalog18,
        tr: catalog19,
        uk: catalog20,
        vi: catalog21,
        "zh-Hans": catalog22,
        "zh-Hant": catalog23
      };
    }
  });

  // src/core/options/defaults.ts
  var defaults;
  var init_defaults = __esm({
    "src/core/options/defaults.ts"() {
      "use strict";
      defaults = {
        SPONSORED: true,
        NF_TABLIST_STORIES_REELS_ROOMS: false,
        NF_STORIES: false,
        NF_SURVEY: true,
        NF_PEOPLE_YOU_MAY_KNOW: false,
        NF_FRIEND_REQUESTS: false,
        NF_PAID_PARTNERSHIP: true,
        NF_SPONSORED_PAID: true,
        NF_SUGGESTIONS: true,
        NF_FOLLOW: true,
        NF_PARTICIPATE: true,
        NF_REELS_SHORT_VIDEOS: false,
        NF_SHORT_REEL_VIDEO: false,
        NF_META_AI: true,
        NF_META_AI_PROMPTS: true,
        NF_AI_INFO_POSTS: false,
        NF_EVENTS_YOU_MAY_LIKE: true,
        NF_ANIMATED_GIFS_POSTS: false,
        NF_ANIMATED_GIFS_PAUSE: false,
        NF_SHARES: false,
        NF_LIKES_MAXIMUM: false,
        NF_TOP_CARDS_PAGES: false,
        NF_HIDE_VERIFIED_BADGE: false,
        NF_FILTER_VERIFIED_BADGE: false,
        NF_AI_SIDE_PANELS: false,
        GF_PAID_PARTNERSHIP: true,
        GF_SUGGESTIONS: false,
        GF_SHORT_REEL_VIDEO: false,
        GF_ANIMATED_GIFS_POSTS: false,
        GF_ANIMATED_GIFS_PAUSE: false,
        GF_SHARES: false,
        VF_LIVE: false,
        VF_INSTAGRAM: false,
        VF_DUPLICATE_VIDEOS: false,
        VF_ANIMATED_GIFS_PAUSE: false,
        PP_ANIMATED_GIFS_POSTS: false,
        PP_ANIMATED_GIFS_PAUSE: false,
        NF_BLOCKED_FEED: ["1", "0", "0"],
        GF_BLOCKED_FEED: ["0", "1", "0"],
        VF_BLOCKED_FEED: ["0", "0", "1"],
        MP_BLOCKED_FEED: ["1", "0", "0"],
        PP_BLOCKED_FEED: ["1", "0", "0"],
        OTHER_INFO_BOX_CORONAVIRUS: false,
        OTHER_INFO_BOX_CLIMATE_SCIENCE: false,
        OTHER_INFO_BOX_SUBSCRIBE: false,
        REELS_CONTROLS: true,
        REELS_DISABLE_LOOPING: true,
        NF_BLOCKED_ENABLED: false,
        GF_BLOCKED_ENABLED: false,
        VF_BLOCKED_ENABLED: false,
        MP_BLOCKED_ENABLED: false,
        PP_BLOCKED_ENABLED: false,
        NF_BLOCKED_RE: false,
        GF_BLOCKED_RE: false,
        VF_BLOCKED_RE: false,
        MP_BLOCKED_RE: false,
        PP_BLOCKED_RE: false,
        DLG_VERBOSITY: "0",
        VERBOSITY_DEBUG: false,
        VERBOSITY_MESSAGE_BG_COLOUR: "LightGrey",
        CMF_BTN_OPTION: "1",
        CMF_DIALOG_OPTION: "0",
        CMF_BORDER_COLOUR: "OrangeRed"
      };
    }
  });

  // src/core/options/schema.ts
  function isDefaultKey(key) {
    return Object.prototype.hasOwnProperty.call(defaults, key);
  }
  var optionKeys;
  var init_schema = __esm({
    "src/core/options/schema.ts"() {
      "use strict";
      init_defaults();
      optionKeys = Object.keys(defaults);
    }
  });

  // src/core/options/apply-defaults.ts
  function applyOptionDefaults(options, keyWords) {
    var _a, _b;
    let hideAnInfoBox = false;
    if (!Object.prototype.hasOwnProperty.call(options, "NF_SPONSORED")) {
      options.NF_SPONSORED = defaults.SPONSORED;
    }
    if (!Object.prototype.hasOwnProperty.call(options, "GF_SPONSORED")) {
      options.GF_SPONSORED = defaults.SPONSORED;
    }
    if (!Object.prototype.hasOwnProperty.call(options, "VF_SPONSORED")) {
      options.VF_SPONSORED = defaults.SPONSORED;
    }
    if (!Object.prototype.hasOwnProperty.call(options, "MP_SPONSORED")) {
      options.MP_SPONSORED = defaults.SPONSORED;
    }
    for (const key of Object.keys(keyWords)) {
      if (key.startsWith("NF_") && !key.startsWith("NF_BLOCKED")) {
        if (!Object.prototype.hasOwnProperty.call(options, key)) {
          options[key] = isDefaultKey(key) ? defaults[key] : void 0;
        }
      } else if (key.startsWith("GF_") && !key.startsWith("GF_BLOCKED")) {
        if (!Object.prototype.hasOwnProperty.call(options, key)) {
          options[key] = isDefaultKey(key) ? defaults[key] : void 0;
        }
      } else if (key.startsWith("VF_") && !key.startsWith("VF_BLOCKED")) {
        if (!Object.prototype.hasOwnProperty.call(options, key)) {
          options[key] = isDefaultKey(key) ? defaults[key] : void 0;
        }
      } else if (key.startsWith("MP_") && !key.startsWith("MP_BLOCKED")) {
        if (!Object.prototype.hasOwnProperty.call(options, key)) {
          options[key] = isDefaultKey(key) ? defaults[key] : void 0;
        }
      } else if (key.startsWith("PP_") && !key.startsWith("PP_BLOCKED")) {
        if (!Object.prototype.hasOwnProperty.call(options, key)) {
          options[key] = isDefaultKey(key) ? defaults[key] : void 0;
        }
      } else if (key.startsWith("OTHER_INFO")) {
        if (!Object.prototype.hasOwnProperty.call(options, key)) {
          options[key] = isDefaultKey(key) ? defaults[key] : void 0;
        }
        if (options[key]) {
          hideAnInfoBox = true;
        }
      }
    }
    if (!Object.prototype.hasOwnProperty.call(options, "NF_BLOCKED_ENABLED")) {
      options.NF_BLOCKED_ENABLED = defaults.NF_BLOCKED_ENABLED;
    }
    if (!Object.prototype.hasOwnProperty.call(options, "NF_BLOCKED_FEED")) {
      options.NF_BLOCKED_FEED = defaults.NF_BLOCKED_FEED;
    }
    if (!Object.prototype.hasOwnProperty.call(options, "NF_BLOCKED_TEXT")) {
      options.NF_BLOCKED_TEXT = "";
    }
    if (!Object.prototype.hasOwnProperty.call(options, "GF_BLOCKED_ENABLED")) {
      options.GF_BLOCKED_ENABLED = defaults.GF_BLOCKED_ENABLED;
    }
    if (!Object.prototype.hasOwnProperty.call(options, "GF_BLOCKED_FEED")) {
      options.GF_BLOCKED_FEED = defaults.GF_BLOCKED_FEED;
    }
    if (!Object.prototype.hasOwnProperty.call(options, "GF_BLOCKED_TEXT")) {
      options.GF_BLOCKED_TEXT = "";
    }
    if (!Object.prototype.hasOwnProperty.call(options, "VF_BLOCKED_ENABLED")) {
      options.VF_BLOCKED_ENABLED = defaults.VF_BLOCKED_ENABLED;
    }
    if (!Object.prototype.hasOwnProperty.call(options, "VF_BLOCKED_FEED")) {
      options.VF_BLOCKED_FEED = defaults.VF_BLOCKED_FEED;
    }
    if (!Object.prototype.hasOwnProperty.call(options, "VF_BLOCKED_TEXT")) {
      options.VF_BLOCKED_TEXT = "";
    }
    if (!Object.prototype.hasOwnProperty.call(options, "MP_BLOCKED_ENABLED")) {
      options.MP_BLOCKED_ENABLED = defaults.MP_BLOCKED_ENABLED;
    }
    if (!Object.prototype.hasOwnProperty.call(options, "MP_BLOCKED_FEED")) {
      options.MP_BLOCKED_FEED = defaults.MP_BLOCKED_FEED;
    }
    if (!Object.prototype.hasOwnProperty.call(options, "MP_BLOCKED_TEXT")) {
      options.MP_BLOCKED_TEXT = "";
    }
    if (!Object.prototype.hasOwnProperty.call(options, "MP_BLOCKED_TEXT_DESCRIPTION")) {
      options.MP_BLOCKED_TEXT_DESCRIPTION = "";
    }
    if (!Object.prototype.hasOwnProperty.call(options, "PP_BLOCKED_ENABLED")) {
      options.PP_BLOCKED_ENABLED = defaults.PP_BLOCKED_ENABLED;
    }
    if (!Object.prototype.hasOwnProperty.call(options, "PP_BLOCKED_FEED")) {
      options.PP_BLOCKED_FEED = defaults.PP_BLOCKED_FEED;
    }
    if (!Object.prototype.hasOwnProperty.call(options, "PP_BLOCKED_TEXT")) {
      options.PP_BLOCKED_TEXT = "";
    }
    if (!Object.prototype.hasOwnProperty.call(options, "VERBOSITY_LEVEL")) {
      options.VERBOSITY_LEVEL = defaults.DLG_VERBOSITY;
    }
    if (!Object.prototype.hasOwnProperty.call(options, "VERBOSITY_MESSAGE_COLOUR")) {
      options.VERBOSITY_MESSAGE_COLOUR = "";
    }
    if (!Object.prototype.hasOwnProperty.call(options, "VERBOSITY_MESSAGE_BG_COLOUR") || options.VERBOSITY_MESSAGE_BG_COLOUR === void 0 || options.VERBOSITY_MESSAGE_BG_COLOUR.toString() === "") {
      options.VERBOSITY_MESSAGE_BG_COLOUR = defaults.VERBOSITY_MESSAGE_BG_COLOUR;
    }
    if (!Object.prototype.hasOwnProperty.call(options, "VERBOSITY_DEBUG") || options.VERBOSITY_DEBUG === void 0 || options.VERBOSITY_DEBUG.toString() === "") {
      options.VERBOSITY_DEBUG = defaults.VERBOSITY_DEBUG;
    }
    normalizeEnumOption(options, "VERBOSITY_LEVEL", ["0", "1", "2"], defaults.DLG_VERBOSITY);
    normalizeEnumOption(options, "CMF_BTN_OPTION", ["0", "1", "2"], defaults.CMF_BTN_OPTION);
    normalizeEnumOption(options, "CMF_DIALOG_OPTION", ["0", "1"], defaults.CMF_DIALOG_OPTION);
    if (!Object.prototype.hasOwnProperty.call(options, "CMF_BORDER_COLOUR") || ((_a = options.CMF_BORDER_COLOUR) == null ? void 0 : _a.toString()) === void 0 || ((_b = options.CMF_BORDER_COLOUR) == null ? void 0 : _b.toString()) === "") {
      options.CMF_BORDER_COLOUR = defaults.CMF_BORDER_COLOUR;
    }
    if (!Object.prototype.hasOwnProperty.call(options, "NF_LIKES_MAXIMUM_COUNT")) {
      options.NF_LIKES_MAXIMUM_COUNT = "";
    }
    return hideAnInfoBox;
  }
  function normalizeEnumOption(options, key, validValues, defaultValue) {
    if (!Object.prototype.hasOwnProperty.call(options, key)) {
      options[key] = defaultValue;
      return;
    }
    const value = options[key];
    if (value === void 0 || value === null) {
      options[key] = defaultValue;
      return;
    }
    const normalized = value.toString();
    options[key] = validValues.includes(normalized) ? normalized : defaultValue;
  }
  var init_apply_defaults = __esm({
    "src/core/options/apply-defaults.ts"() {
      "use strict";
      init_defaults();
      init_schema();
    }
  });

  // src/core/options/constants.ts
  var SEPARATOR;
  var init_constants = __esm({
    "src/core/options/constants.ts"() {
      "use strict";
      SEPARATOR = "İİ";
    }
  });

  // src/core/options/build-filters.ts
  function enabledText(enabled, value) {
    return enabled === true ? value != null ? value : "" : "";
  }
  function appendText(current2, extra, separator) {
    return extra.length > 0 ? current2 + (current2.length > 0 ? separator : "") + extra : current2;
  }
  function splitText(enabled, value, separator) {
    return enabled ? value.split(separator) : [];
  }
  function buildFilters(options, separator = SEPARATOR) {
    var _a, _b, _c, _d, _e, _f;
    const nfText = enabledText(options.NF_BLOCKED_ENABLED, options.NF_BLOCKED_TEXT);
    const gfText = enabledText(options.GF_BLOCKED_ENABLED, options.GF_BLOCKED_TEXT);
    const vfText = enabledText(options.VF_BLOCKED_ENABLED, options.VF_BLOCKED_TEXT);
    const mpText = enabledText(options.MP_BLOCKED_ENABLED, options.MP_BLOCKED_TEXT);
    const mpDescription = enabledText(
      options.MP_BLOCKED_ENABLED,
      options.MP_BLOCKED_TEXT_DESCRIPTION
    );
    const ppText = enabledText(options.PP_BLOCKED_ENABLED, options.PP_BLOCKED_TEXT);
    let nfList = options.NF_BLOCKED_ENABLED ? nfText : "";
    let gfList = options.GF_BLOCKED_ENABLED ? gfText : "";
    let vfList = options.VF_BLOCKED_ENABLED ? vfText : "";
    if (options.NF_BLOCKED_ENABLED) {
      if (options.GF_BLOCKED_ENABLED && ((_a = options.GF_BLOCKED_FEED) == null ? void 0 : _a[0]) === "1")
        nfList = appendText(nfList, gfText, separator);
      if (options.VF_BLOCKED_ENABLED && ((_b = options.VF_BLOCKED_FEED) == null ? void 0 : _b[0]) === "1")
        nfList = appendText(nfList, vfText, separator);
    }
    if (options.GF_BLOCKED_ENABLED) {
      if (options.NF_BLOCKED_ENABLED && ((_c = options.NF_BLOCKED_FEED) == null ? void 0 : _c[1]) === "1")
        gfList = appendText(gfList, nfText, separator);
      if (options.VF_BLOCKED_ENABLED && ((_d = options.VF_BLOCKED_FEED) == null ? void 0 : _d[1]) === "1")
        gfList = appendText(gfList, vfText, separator);
    }
    if (options.VF_BLOCKED_ENABLED) {
      if (options.NF_BLOCKED_ENABLED && ((_e = options.NF_BLOCKED_FEED) == null ? void 0 : _e[2]) === "1")
        vfList = appendText(vfList, nfText, separator);
      if (options.GF_BLOCKED_ENABLED && ((_f = options.GF_BLOCKED_FEED) == null ? void 0 : _f[2]) === "1")
        vfList = appendText(vfList, gfText, separator);
    }
    const nfEnabled = Boolean(options.NF_BLOCKED_ENABLED && nfList.length > 0);
    const gfEnabled = Boolean(options.GF_BLOCKED_ENABLED && gfList.length > 0);
    const vfEnabled = Boolean(options.VF_BLOCKED_ENABLED && vfList.length > 0);
    const mpEnabled = Boolean(
      options.MP_BLOCKED_ENABLED && (mpText.length > 0 || mpDescription.length > 0)
    );
    const ppEnabled = Boolean(options.PP_BLOCKED_ENABLED && ppText.length > 0);
    const nf = splitText(nfEnabled, nfList, separator);
    const gf = splitText(gfEnabled, gfList, separator);
    const vf = splitText(vfEnabled, vfList, separator);
    const mp = splitText(mpEnabled, mpText, separator);
    const mpDesc = splitText(mpEnabled, mpDescription, separator);
    const pp = splitText(ppEnabled, ppText, separator);
    return {
      NF_BLOCKED_ENABLED: nfEnabled,
      NF_BLOCKED_TEXT: nf,
      NF_BLOCKED_TEXT_LC: nf.map((text) => text.toLowerCase()),
      GF_BLOCKED_ENABLED: gfEnabled,
      GF_BLOCKED_TEXT: gf,
      GF_BLOCKED_TEXT_LC: gf.map((text) => text.toLowerCase()),
      VF_BLOCKED_ENABLED: vfEnabled,
      VF_BLOCKED_TEXT: vf,
      VF_BLOCKED_TEXT_LC: vf.map((text) => text.toLowerCase()),
      MP_BLOCKED_ENABLED: mpEnabled,
      MP_BLOCKED_TEXT: mp,
      MP_BLOCKED_TEXT_LC: mp.map((text) => text.toLowerCase()),
      MP_BLOCKED_TEXT_DESCRIPTION: mpDesc,
      MP_BLOCKED_TEXT_DESCRIPTION_LC: mpDesc.map((text) => text.toLowerCase()),
      PP_BLOCKED_ENABLED: ppEnabled,
      PP_BLOCKED_TEXT: pp,
      PP_BLOCKED_TEXT_LC: pp.map((text) => text.toLowerCase())
    };
  }
  var init_build_filters = __esm({
    "src/core/options/build-filters.ts"() {
      "use strict";
      init_constants();
    }
  });

  // src/core/options/validate.ts
  function isRecord(value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
  }
  function isStoredOptions(value) {
    if (!isRecord(value)) return false;
    for (const key of booleanKeys) {
      if (key === "VERBOSITY_DEBUG" && (value[key] === void 0 || value[key] === "")) continue;
      if (key in value && typeof value[key] !== "boolean") return false;
    }
    for (const key of stringKeys) {
      if (key === "CMF_DIALOG_LANGUAGE") continue;
      if (key === "VERBOSITY_MESSAGE_BG_COLOUR" && value[key] === void 0) continue;
      if (key in value && typeof value[key] !== "string") return false;
    }
    for (const key of arrayKeys) {
      const entry = value[key];
      if (key in value && (!Array.isArray(entry) || !entry.every((item) => typeof item === "string")))
        return false;
    }
    for (const key of [...radioKeys, "CMF_DIALOG_LANGUAGE"]) {
      const entry = value[key];
      if (entry !== void 0 && entry !== null && typeof entry !== "string" && typeof entry !== "number" && typeof entry !== "boolean")
        return false;
    }
    return true;
  }
  function decodeStoredOptions(value) {
    return isStoredOptions(value) ? value : void 0;
  }
  function isHydratedOptions(value) {
    if (!isStoredOptions(value)) return false;
    return hydratedKeys.every(
      (key) => Object.prototype.hasOwnProperty.call(value, key) && value[key] !== void 0
    ) && radioKeys.every((key) => typeof value[key] === "string") && typeof value.CMF_DIALOG_LANGUAGE === "string" && typeof value.VERBOSITY_DEBUG === "boolean";
  }
  var booleanKeys, arrayKeys, stringKeys, radioKeys, hydratedKeys;
  var init_validate = __esm({
    "src/core/options/validate.ts"() {
      "use strict";
      booleanKeys = [
        "SPONSORED",
        "NF_TABLIST_STORIES_REELS_ROOMS",
        "NF_STORIES",
        "NF_SURVEY",
        "NF_PEOPLE_YOU_MAY_KNOW",
        "NF_FRIEND_REQUESTS",
        "NF_PAID_PARTNERSHIP",
        "NF_SPONSORED_PAID",
        "NF_SUGGESTIONS",
        "NF_FOLLOW",
        "NF_PARTICIPATE",
        "NF_REELS_SHORT_VIDEOS",
        "NF_SHORT_REEL_VIDEO",
        "NF_META_AI",
        "NF_META_AI_PROMPTS",
        "NF_AI_INFO_POSTS",
        "NF_EVENTS_YOU_MAY_LIKE",
        "NF_ANIMATED_GIFS_POSTS",
        "NF_ANIMATED_GIFS_PAUSE",
        "NF_SHARES",
        "NF_LIKES_MAXIMUM",
        "NF_TOP_CARDS_PAGES",
        "NF_HIDE_VERIFIED_BADGE",
        "NF_FILTER_VERIFIED_BADGE",
        "NF_AI_SIDE_PANELS",
        "GF_PAID_PARTNERSHIP",
        "GF_SUGGESTIONS",
        "GF_SHORT_REEL_VIDEO",
        "GF_ANIMATED_GIFS_POSTS",
        "GF_ANIMATED_GIFS_PAUSE",
        "GF_SHARES",
        "VF_LIVE",
        "VF_INSTAGRAM",
        "VF_DUPLICATE_VIDEOS",
        "VF_ANIMATED_GIFS_PAUSE",
        "PP_ANIMATED_GIFS_POSTS",
        "PP_ANIMATED_GIFS_PAUSE",
        "OTHER_INFO_BOX_CORONAVIRUS",
        "OTHER_INFO_BOX_CLIMATE_SCIENCE",
        "OTHER_INFO_BOX_SUBSCRIBE",
        "REELS_CONTROLS",
        "REELS_DISABLE_LOOPING",
        "NF_BLOCKED_ENABLED",
        "GF_BLOCKED_ENABLED",
        "VF_BLOCKED_ENABLED",
        "MP_BLOCKED_ENABLED",
        "PP_BLOCKED_ENABLED",
        "NF_BLOCKED_RE",
        "GF_BLOCKED_RE",
        "VF_BLOCKED_RE",
        "MP_BLOCKED_RE",
        "PP_BLOCKED_RE",
        "VERBOSITY_DEBUG",
        "NF_SPONSORED",
        "GF_SPONSORED",
        "VF_SPONSORED",
        "MP_SPONSORED"
      ];
      arrayKeys = [
        "NF_BLOCKED_FEED",
        "GF_BLOCKED_FEED",
        "VF_BLOCKED_FEED",
        "MP_BLOCKED_FEED",
        "PP_BLOCKED_FEED"
      ];
      stringKeys = [
        "DLG_VERBOSITY",
        "VERBOSITY_MESSAGE_BG_COLOUR",
        "CMF_BORDER_COLOUR",
        "VERBOSITY_MESSAGE_COLOUR",
        "CMF_DIALOG_LANGUAGE",
        "NF_LIKES_MAXIMUM_COUNT",
        "NF_BLOCKED_TEXT",
        "GF_BLOCKED_TEXT",
        "VF_BLOCKED_TEXT",
        "MP_BLOCKED_TEXT",
        "MP_BLOCKED_TEXT_DESCRIPTION",
        "PP_BLOCKED_TEXT"
      ];
      radioKeys = ["VERBOSITY_LEVEL", "CMF_BTN_OPTION", "CMF_DIALOG_OPTION"];
      hydratedKeys = [
        "NF_TABLIST_STORIES_REELS_ROOMS",
        "NF_STORIES",
        "NF_SURVEY",
        "NF_PEOPLE_YOU_MAY_KNOW",
        "NF_FRIEND_REQUESTS",
        "NF_PAID_PARTNERSHIP",
        "NF_SPONSORED_PAID",
        "NF_SUGGESTIONS",
        "NF_FOLLOW",
        "NF_PARTICIPATE",
        "NF_REELS_SHORT_VIDEOS",
        "NF_SHORT_REEL_VIDEO",
        "NF_META_AI",
        "NF_META_AI_PROMPTS",
        "NF_AI_INFO_POSTS",
        "NF_EVENTS_YOU_MAY_LIKE",
        "NF_ANIMATED_GIFS_POSTS",
        "NF_ANIMATED_GIFS_PAUSE",
        "NF_SHARES",
        "NF_LIKES_MAXIMUM",
        "NF_TOP_CARDS_PAGES",
        "NF_HIDE_VERIFIED_BADGE",
        "NF_FILTER_VERIFIED_BADGE",
        "NF_AI_SIDE_PANELS",
        "GF_PAID_PARTNERSHIP",
        "GF_SUGGESTIONS",
        "GF_SHORT_REEL_VIDEO",
        "GF_ANIMATED_GIFS_POSTS",
        "GF_ANIMATED_GIFS_PAUSE",
        "GF_SHARES",
        "VF_LIVE",
        "VF_INSTAGRAM",
        "VF_DUPLICATE_VIDEOS",
        "VF_ANIMATED_GIFS_PAUSE",
        "PP_ANIMATED_GIFS_POSTS",
        "PP_ANIMATED_GIFS_PAUSE",
        "OTHER_INFO_BOX_CORONAVIRUS",
        "OTHER_INFO_BOX_CLIMATE_SCIENCE",
        "OTHER_INFO_BOX_SUBSCRIBE",
        "NF_BLOCKED_ENABLED",
        "GF_BLOCKED_ENABLED",
        "VF_BLOCKED_ENABLED",
        "MP_BLOCKED_ENABLED",
        "PP_BLOCKED_ENABLED",
        "VERBOSITY_DEBUG",
        "NF_SPONSORED",
        "GF_SPONSORED",
        "VF_SPONSORED",
        "MP_SPONSORED",
        "NF_BLOCKED_FEED",
        "GF_BLOCKED_FEED",
        "VF_BLOCKED_FEED",
        "MP_BLOCKED_FEED",
        "PP_BLOCKED_FEED",
        "VERBOSITY_LEVEL",
        "CMF_BTN_OPTION",
        "CMF_DIALOG_OPTION",
        "VERBOSITY_MESSAGE_BG_COLOUR",
        "CMF_BORDER_COLOUR",
        "VERBOSITY_MESSAGE_COLOUR",
        "CMF_DIALOG_LANGUAGE",
        "NF_LIKES_MAXIMUM_COUNT",
        "NF_BLOCKED_TEXT",
        "GF_BLOCKED_TEXT",
        "VF_BLOCKED_TEXT",
        "MP_BLOCKED_TEXT",
        "MP_BLOCKED_TEXT_DESCRIPTION",
        "PP_BLOCKED_TEXT"
      ];
    }
  });

  // src/core/options/hydrate.ts
  function cloneKeywords(language) {
    return { ...translations.en, ...language ? getTranslation(language) : void 0 };
  }
  function resolveLanguage(options, siteLanguage) {
    const language = siteLanguage || "en";
    if (!Object.prototype.hasOwnProperty.call(options, "CMF_DIALOG_LANGUAGE")) {
      return isLocaleCode(language) ? language : "en";
    }
    const configured = options.CMF_DIALOG_LANGUAGE || "en";
    return typeof configured === "string" && isLocaleCode(configured) ? configured : language;
  }
  function hydrateOptions(storedOptions = {}, siteLanguage = "en") {
    const options = { ...storedOptions };
    const language = resolveLanguage(options, siteLanguage);
    options.CMF_DIALOG_LANGUAGE = language;
    const keyWords = cloneKeywords(language);
    const hideAnInfoBox = applyOptionDefaults(options, keyWords);
    const hydratedOptions = options;
    if (!isHydratedOptions(hydratedOptions)) {
      throw new TypeError("Settings contain malformed option values");
    }
    return {
      options: hydratedOptions,
      filters: buildFilters(hydratedOptions),
      language,
      hideAnInfoBox,
      keyWords
    };
  }
  var init_hydrate = __esm({
    "src/core/options/hydrate.ts"() {
      "use strict";
      init_i18n();
      init_apply_defaults();
      init_build_filters();
      init_validate();
      init_apply_defaults();
      init_build_filters();
      init_validate();
    }
  });

  // src/core/options/regex-validation.ts
  function sourceRules(options, source, field = `${source}_BLOCKED_TEXT`) {
    var _a;
    if (options[`${source}_BLOCKED_ENABLED`] !== true) return [];
    const text = (_a = options[field]) != null ? _a : "";
    return text.length ? text.split(SEPARATOR).map((pattern, index) => ({ field, line: index + 1, pattern })) : [];
  }
  function effectiveRules(options, destination) {
    var _a;
    if (options[`${destination}_BLOCKED_ENABLED`] !== true) return [];
    const own = sourceRules(options, destination);
    if (destination === "MP")
      return [...own, ...sourceRules(options, "MP", "MP_BLOCKED_TEXT_DESCRIPTION")];
    if (destination === "PP") return own;
    const destinationIndex = sharedFeeds.indexOf(destination);
    for (const source of sharedFeeds) {
      if (source !== destination && ((_a = options[`${source}_BLOCKED_FEED`]) == null ? void 0 : _a[destinationIndex]) === "1") {
        own.push(...sourceRules(options, source));
      }
    }
    return own;
  }
  function isValidExpression(pattern) {
    try {
      new RegExp(pattern, "i");
      return true;
    } catch (error) {
      if (error instanceof SyntaxError) return false;
      throw error;
    }
  }
  function resolveRegexFilters(options) {
    const filters = buildFilters(options);
    const issues = [];
    for (const destination of regexFeeds) {
      if (options[`${destination}_BLOCKED_RE`] !== true) continue;
      const validRules = [];
      for (const rule of effectiveRules(options, destination)) {
        if (isValidExpression(rule.pattern)) validRules.push(rule);
        else issues.push({ field: rule.field, line: rule.line, destination });
      }
      const validPatterns = validRules.filter((rule) => destination !== "MP" || rule.field === "MP_BLOCKED_TEXT").map((rule) => rule.pattern);
      filters[`${destination}_BLOCKED_TEXT`] = validPatterns;
      filters[`${destination}_BLOCKED_TEXT_LC`] = validPatterns.map(
        (pattern) => pattern.toLowerCase()
      );
      if (destination === "MP") {
        const descriptions = validRules.filter((rule) => rule.field === "MP_BLOCKED_TEXT_DESCRIPTION").map((rule) => rule.pattern);
        filters.MP_BLOCKED_TEXT_DESCRIPTION = descriptions;
        filters.MP_BLOCKED_TEXT_DESCRIPTION_LC = descriptions.map((pattern) => pattern.toLowerCase());
      }
      filters[`${destination}_BLOCKED_ENABLED`] = validRules.length > 0;
    }
    return { filters, issues };
  }
  function getRegexValidationIssues(options) {
    return resolveRegexFilters(options).issues;
  }
  var InvalidRegexOptionsError, regexFeeds, sharedFeeds;
  var init_regex_validation = __esm({
    "src/core/options/regex-validation.ts"() {
      "use strict";
      init_build_filters();
      init_constants();
      InvalidRegexOptionsError = class extends Error {
        /** Keep user-facing translation at the UI boundary while exposing safe field/line diagnostics. */
        constructor(issues) {
          super("Settings contain invalid regular expressions");
          this.issues = issues;
          this.name = "InvalidRegexOptionsError";
        }
      };
      regexFeeds = ["NF", "GF", "VF", "PP", "MP"];
      sharedFeeds = ["NF", "GF", "VF"];
    }
  });

  // src/vendor/idb-keyval.ts
  function promisifyRequest(request) {
    return new Promise((resolve, reject) => {
      if ("result" in request) {
        request.onsuccess = () => resolve(request.result);
      } else {
        request.oncomplete = () => resolve(void 0);
        request.onabort = () => reject(request.error);
      }
      request.onerror = () => reject(request.error);
    });
  }
  function waitForSafariIndexedDB() {
    const safari = typeof indexedDB !== "undefined" && !("userAgentData" in navigator && navigator.userAgentData) && /Safari\//.test(navigator.userAgent) && !/Chrom(e|ium)\//.test(navigator.userAgent) && typeof indexedDB.databases === "function";
    if (!safari) return Promise.resolve();
    let timer;
    return new Promise((resolve) => {
      let attempts = 0;
      let finished = false;
      const finish = () => {
        if (finished) return;
        finished = true;
        if (timer !== void 0) clearTimeout(timer);
        resolve();
      };
      const probe = () => {
        if (finished) return;
        if (attempts >= 10) {
          finish();
          return;
        }
        attempts += 1;
        timer = setTimeout(probe, 100);
        try {
          void indexedDB.databases().then(finish, finish);
        } catch (e) {
          finish();
        }
      };
      probe();
    });
  }
  function createStore(databaseName, storeName) {
    const database = waitForSafariIndexedDB().then(() => {
      const request = indexedDB.open(databaseName);
      request.onupgradeneeded = () => {
        request.result.createObjectStore(storeName);
      };
      return promisifyRequest(request);
    });
    return (mode, callback) => database.then((db) => callback(db.transaction(storeName, mode).objectStore(storeName)));
  }
  function getDefaultStore() {
    defaultStore != null ? defaultStore : defaultStore = createStore("keyval-store", "keyval");
    return defaultStore;
  }
  function get(key, customStore = getDefaultStore()) {
    return customStore("readonly", (store) => promisifyRequest(store.get(key)));
  }
  function set(key, value, customStore = getDefaultStore()) {
    return customStore("readwrite", (store) => {
      store.put(value, key);
      return promisifyRequest(store.transaction);
    });
  }
  function del(key, customStore = getDefaultStore()) {
    return customStore("readwrite", (store) => {
      store.delete(key);
      return promisifyRequest(store.transaction);
    });
  }
  var defaultStore;
  var init_idb_keyval = __esm({
    "src/vendor/idb-keyval.ts"() {
      "use strict";
      /*!
       * Owned TypeScript adaptation of idb-keyval, preserving the bundled adapter's API.
       * Original: https://github.com/jakearchibald/idb-keyval
       * Copyright 2016, Jake Archibald
       *
       * Licensed under the Apache License, Version 2.0 (the "License");
       * you may not use this file except in compliance with the License.
       * You may obtain a copy of the License at
       * http://www.apache.org/licenses/LICENSE-2.0
       * Unless required by applicable law or agreed to in writing, software
       * distributed under the License is distributed on an "AS IS" BASIS,
       * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
       * See the License for the specific language governing permissions and
       * limitations under the License.
       *
       * CMF adaptation: explicit unknown storage values and transaction/request handlers;
       * retains the original eager-open and Safari indexedDB.databases workaround.
       */
    }
  });

  // src/storage/idb.ts
  function getOptions() {
    return get(DB_KEY, optionsStore);
  }
  function setOptions(options) {
    return set(DB_KEY, options, optionsStore);
  }
  function deleteOptions() {
    return del(DB_KEY, optionsStore);
  }
  var DB_NAME, DB_STORE, DB_KEY, optionsStore;
  var init_idb = __esm({
    "src/storage/idb.ts"() {
      "use strict";
      init_idb_keyval();
      DB_NAME = "dbCMF";
      DB_STORE = "Mopping";
      DB_KEY = "Options";
      optionsStore = createStore(DB_NAME, DB_STORE);
    }
  });

  // src/application/options-service.ts
  function replaceContents(target, source) {
    Object.keys(target).forEach((key) => Reflect.deleteProperty(target, key));
    Object.assign(target, source);
  }
  function validateCandidate(incoming) {
    var _a;
    const decoded = decodeStoredOptions(incoming);
    if (!decoded) throw new TypeError("Settings contain malformed option values");
    const hydrated = hydrateOptions(decoded, ((_a = document.documentElement) == null ? void 0 : _a.lang) || "en");
    const resolved = resolveRegexFilters(hydrated.options);
    if (resolved.issues.length > 0) throw new InvalidRegexOptionsError(resolved.issues);
    hydrated.filters = resolved.filters;
    return hydrated;
  }
  function createOptionsService(context, effects) {
    const { state } = context;
    return {
      /**
       * Persist settings, synchronize shared models, and report required UI rebuilds.
       * @param pending Draft settings or null to save the currently installed model.
       * @param source Origin controls language rebuilding while preserving existing save semantics.
       * @returns Whether localization or toggle placement must be rebuilt after the save.
       * @throws TypeError for malformed settings or InvalidRegexOptionsError before any mutation.
       * Storage failures propagate unchanged after retaining the historical model-update ordering.
       */
      async saveOptions(pending, source) {
        var _a, _b;
        const previousLocation = ((_a = state.options.CMF_BTN_OPTION) == null ? void 0 : _a.toString()) || defaults.CMF_BTN_OPTION;
        const incoming = pending || state.options;
        const languageChanged = source === "reset" || source === "dialog" && state.language !== incoming.CMF_DIALOG_LANGUAGE;
        const hydrated = validateCandidate(incoming);
        replaceContents(state.options, hydrated.options);
        replaceContents(state.filters, hydrated.filters);
        state.language = hydrated.language;
        state.hideAnInfoBox = hydrated.hideAnInfoBox;
        replaceContents(context.options, hydrated.options);
        replaceContents(context.filters, hydrated.filters);
        replaceContents(context.keyWords, hydrated.keyWords);
        await setOptions(JSON.stringify(state.options));
        effects.applyOptions();
        return {
          languageChanged,
          buttonLocationChanged: previousLocation !== (((_b = hydrated.options.CMF_BTN_OPTION) == null ? void 0 : _b.toString()) || defaults.CMF_BTN_OPTION)
        };
      },
      /**
       * Validate the retained settings before clearing storage, then let the later save resolve language.
       * Invalid legacy expressions must not erase persisted settings or mutate the current language.
       */
      async resetOptions() {
        validateCandidate({ ...state.options, CMF_DIALOG_LANGUAGE: "" });
        await deleteOptions();
        state.options.CMF_DIALOG_LANGUAGE = "";
      }
    };
  }
  var init_options_service = __esm({
    "src/application/options-service.ts"() {
      "use strict";
      init_hydrate();
      init_regex_validation();
      init_defaults();
      init_idb();
    }
  });

  // src/core/rules/feed-rules.ts
  var pathInfo;
  var init_feed_rules = __esm({
    "src/core/rules/feed-rules.ts"() {
      "use strict";
      pathInfo = {
        OTHER_INFO_BOX_CORONAVIRUS: "/coronavirus_info/",
        OTHER_INFO_BOX_CLIMATE_SCIENCE: "/climatescienceinfo/",
        OTHER_INFO_BOX_SUBSCRIBE: "/support/"
      };
    }
  });

  // src/dom/content-version.ts
  function invalidateContentVersion(post) {
    const scope = scopes.get(post.ownerDocument);
    if (scope == null ? void 0 : scope.versions.has(post)) scope.versions.set(post, ++nextVersion);
  }
  function ignoreContentAttributes(attributes) {
    for (const attribute of attributes) if (attribute) ignoredAttributes.add(attribute);
  }
  function invalidate(scope, document2, records) {
    if (!records.length) return;
    const changed = /* @__PURE__ */ new Set();
    for (const record2 of records) {
      const presentationOnly = record2.type === "attributes" && ignoredAttributes.has(record2.attributeName || "");
      let node = record2.target;
      while (node) {
        if (node instanceof Element && scope.versions.has(node) && !(presentationOnly && node === record2.target))
          changed.add(node);
        node = node.parentNode;
      }
      if (record2.type === "attributes" && !presentationOnly) {
        for (const post of scope.versions.keys()) {
          if (record2.target !== post && record2.target.contains(post)) changed.add(post);
        }
      }
      if (record2.type === "childList") {
        const moved = [...record2.addedNodes, ...record2.removedNodes];
        for (const post of scope.versions.keys()) {
          if (moved.some((node2) => node2.contains(post))) changed.add(post);
        }
      }
    }
    for (const [id, reference] of scope.references) {
      const target = document2.getElementById(id);
      if (target !== reference.target || records.some(
        (record2) => !!target && (target.contains(record2.target) || record2.target.contains(target))
      )) {
        for (const post of reference.posts) changed.add(post);
      }
      reference.target = target;
    }
    for (const post of changed) scope.versions.set(post, ++nextVersion);
  }
  function getContentVersion(post) {
    var _a;
    if (!post.isConnected || typeof MutationObserver === "undefined") return null;
    const document2 = post.ownerDocument;
    let scope = scopes.get(document2);
    if (!scope) {
      const versions = /* @__PURE__ */ new Map();
      const references2 = /* @__PURE__ */ new Map();
      const observer = new MutationObserver((records) => {
        const current2 = scopes.get(document2);
        if (current2) invalidate(current2, document2, records);
      });
      const onLoad = (event) => {
        let node = event.target instanceof Node ? event.target : null;
        while (node) {
          if (node instanceof Element && versions.has(node)) versions.set(node, ++nextVersion);
          node = node.parentNode;
        }
      };
      scope = { observer, onLoad, versions, references: references2 };
      document2.addEventListener("load", onLoad, true);
      observer.observe(document2, {
        subtree: true,
        childList: true,
        attributes: true,
        characterData: true
      });
      scopes.set(document2, scope);
    }
    invalidate(scope, document2, scope.observer.takeRecords());
    if (!scope.versions.has(post)) scope.versions.set(post, ++nextVersion);
    return (_a = scope.versions.get(post)) != null ? _a : null;
  }
  function trackLabelReference(post, id) {
    const scope = scopes.get(post.ownerDocument);
    if (!scope || !post.isConnected) return;
    let reference = scope.references.get(id);
    if (!reference) {
      reference = { target: post.ownerDocument.getElementById(id), posts: /* @__PURE__ */ new Set() };
      scope.references.set(id, reference);
    }
    reference.posts.add(post);
  }
  function forgetLabelReferences(post) {
    const scope = scopes.get(post.ownerDocument);
    if (!scope) return;
    for (const [id, reference] of scope.references) {
      reference.posts.delete(post);
      if (!reference.posts.size) scope.references.delete(id);
    }
  }
  function pruneContentVersions() {
    for (const [document2, scope] of scopes) {
      for (const post of scope.versions.keys()) {
        if (post.isConnected) continue;
        scope.versions.delete(post);
        forgetLabelReferences(post);
      }
      if (!scope.versions.size) {
        scope.observer.disconnect();
        document2.removeEventListener("load", scope.onLoad, true);
        scopes.delete(document2);
      }
    }
  }
  function clearContentVersions() {
    for (const [document2, scope] of scopes) {
      scope.observer.disconnect();
      document2.removeEventListener("load", scope.onLoad, true);
    }
    scopes.clear();
  }
  function contentStamp(post) {
    var _a;
    return (_a = getContentVersion(post)) != null ? _a : `${post.getAttribute("aria-posinset") || ""}|${post.innerHTML}`;
  }
  var scopes, ignoredAttributes, nextVersion;
  var init_content_version = __esm({
    "src/dom/content-version.ts"() {
      "use strict";
      scopes = /* @__PURE__ */ new Map();
      ignoredAttributes = /* @__PURE__ */ new Set([
        "cmfr",
        "cmfcpid",
        "cmfcf",
        "cmftsb",
        "cmfsmp",
        "cmfrv",
        "cmfmc"
      ]);
      nextVersion = 0;
    }
  });

  // src/utils/random.ts
  function generateRandomString(length = 13) {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    const strArray = [chars.charAt(Math.floor(Math.random() * 52))];
    for (let i = 1; i < length; i += 1) {
      strArray.push(chars.charAt(Math.floor(Math.random() * chars.length)));
    }
    return strArray.join("");
  }
  var init_random = __esm({
    "src/utils/random.ts"() {
      "use strict";
    }
  });

  // src/dom/attributes.ts
  function initializeRuntimeAttributes(state) {
    if (!state) {
      return;
    }
    state.hideAtt = generateRandomString();
    state.hideWithNoCaptionAtt = generateRandomString();
    state.showAtt = generateRandomString();
    state.cssHideEl = generateRandomString();
    state.cssHideNumberOfShares = generateRandomString();
    state.cssHideVerifiedBadge = generateRandomString();
  }
  var postAtt, postAttCPID, postPropDS, postAttChildFlag, postAttTab, postAttMPSkip, rvAtt, mainColumnAtt;
  var init_attributes = __esm({
    "src/dom/attributes.ts"() {
      "use strict";
      init_random();
      postAtt = "cmfr";
      postAttCPID = "cmfcpid";
      postPropDS = "cmfDusted";
      postAttChildFlag = "cmfcf";
      postAttTab = "cmftsb";
      postAttMPSkip = "cmfsmp";
      rvAtt = "cmfrv";
      mainColumnAtt = "cmfmc";
    }
  });

  // src/dom/post-trace.ts
  function installPostTraceSink(next) {
    sink = next;
    return () => {
      if (sink === next) sink = null;
    };
  }
  function beginPostTrace(post, trigger) {
    try {
      return (sink == null ? void 0 : sink(post, trigger)) || null;
    } catch (e) {
      return null;
    }
  }
  function finishPostTrace(trace, action, rule = null) {
    try {
      trace == null ? void 0 : trace.complete(action, rule);
    } catch (e) {
    }
  }
  var sink;
  var init_post_trace = __esm({
    "src/dom/post-trace.ts"() {
      "use strict";
      sink = null;
    }
  });

  // src/core/diagnostics/dom-snapshot.ts
  var snapshotLimits;
  var init_dom_snapshot = __esm({
    "src/core/diagnostics/dom-snapshot.ts"() {
      "use strict";
      snapshotLimits = {
        nodes: 6e3,
        nodesPerRegion: 1600,
        depth: 64,
        regions: 12,
        labelCharacters: 180,
        totalLabelCharacters: 16e3,
        discoveryNodes: 12e3,
        references: 128,
        attributes: 24e3
      };
    }
  });

  // src/selectors/shared.ts
  var sharedSelectors;
  var init_shared = __esm({
    "src/selectors/shared.ts"() {
      "use strict";
      sharedSelectors = {
        dialog: 'div[role="dialog"]',
        postOwner: 'article, [role="article"], div[aria-posinset]',
        feedStory: '[data-focus="feed_story"], [role="article"][aria-posinset]',
        textEntry: 'input, textarea, select, [contenteditable]:not([contenteditable="false"]), [role="textbox"]',
        commentContent: '[data-commentid], [data-testid^="UFI2Comment/"], [role="comment"]',
        profileName: '[data-ad-rendering-role="profile_name"]',
        disclosureLink: 'span:first-child > span:only-child > a[role="link"]:only-child',
        metadataLink: 'a[role="link"][target="_blank"]',
        metadataSeparator: ':scope > span > span + span[aria-hidden="true"]',
        authorMetadata: '[data-ad-rendering-role="profile_name"], h4, h5',
        storyMessage: '[data-ad-rendering-role="story_message"]',
        interactive: 'a, button, [role="button"], [role="link"]',
        adCreativeCta: '[data-ad-rendering-role^="cta-"]',
        adCreativeMedia: '[data-ad-rendering-role="image"] img, [data-ad-rendering-role="image"] video',
        paidMetadataButton: 'button:not([aria-haspopup]), [role="button"]:not([aria-haspopup])',
        statefulDisclosureControl: '[aria-pressed], [aria-expanded], [aria-controls], [aria-disabled="true"], [disabled]',
        svgDefinition: "defs, symbol, clipPath, mask, marker, pattern",
        disclosureNonTextContent: 'a, button, [role="button"], [role="link"], svg, img, video',
        avatarMedia: "img, image, video",
        svgLabelGeometry: "svg use, svg text",
        svgShapes: "path, use, image, circle, rect, polygon, polyline, ellipse, line",
        links: "a[href]",
        images: "img",
        authoredContent: 'p, blockquote, [data-ad-preview="message"], [data-ad-comet-preview="message"], [data-ad-rendering-role="story_message"], [data-ad-rendering-role="creative_body"], [contenteditable="true"], [data-commentid], [data-testid^="UFI2Comment/"], [role="comment"]'
      };
    }
  });

  // src/selectors/diagnostics.ts
  var diagnosticSelectors;
  var init_diagnostics = __esm({
    "src/selectors/diagnostics.ts"() {
      "use strict";
      init_shared();
      diagnosticSelectors = {
        authored: `${sharedSelectors.authoredContent}, [role="log"], [role="paragraph"], [data-ad-rendering-role^="title"], [data-ad-rendering-role^="description"]`,
        filterCaption: "details[cmfr] > summary, h6[cmftsb]",
        editable: 'textarea, input, [role="textbox"], [contenteditable]:not([contenteditable="false"]), [data-lexical-editor]',
        personalIdentity: '[data-hovercard], [data-profileid], [data-userid], a[href*="/events/birthdays"] b, a[href*="/events/birthdays"] strong',
        control: 'a, button, [role="button"], [role="link"], [role="menuitem"], [role="tab"], [role="checkbox"], [role="switch"], [role="option"]',
        heading: 'h1, h2, h3, h4, h5, h6, [role="heading"]',
        excluded: "script, style, noscript, template, iframe, embed, canvas, foreignObject",
        post: '[aria-posinset], [role="article"]',
        profile: sharedSelectors.profileName,
        labelReference: "[aria-labelledby], [aria-describedby], svg use"
      };
    }
  });

  // src/diagnostics/sensitive-regions.ts
  function facebookDestination(element) {
    try {
      const url = new URL(element.getAttribute("href") || "", "https://www.facebook.com/");
      return /^https?:$/.test(url.protocol) && /(^|\.)facebook\.com$/.test(url.hostname) ? url : null;
    } catch (e) {
      return null;
    }
  }
  function isIdentityLink(link) {
    var _a;
    const url = facebookDestination(link);
    if (!url) return false;
    const path = url.pathname;
    if (/^\/profile\.php\/?$/.test(path)) return true;
    if (/^\/groups\/[^/]+(?:\/user\/[^/]+)?\/?$/.test(path))
      return !/^\/groups\/(?:discover|feed|joins|create)\/?$/.test(path);
    if (/^\/stories\/[^/]+/.test(path)) return !/^\/stories\/create\/?$/.test(path);
    if (/^\/friends\/(?:requests|suggestions)/.test(path))
      return url.searchParams.has("profile_id") || link.querySelector("img") !== null;
    const segments = path.split("/").filter(Boolean);
    if (segments.length !== 1) return false;
    const authorHeading = link.closest("h4, h5") && link.closest(diagnosticSelectors.post);
    const avatar = link.querySelector("img, svg image");
    if (avatar) return true;
    if (!((_a = link.textContent) == null ? void 0 : _a.trim())) return false;
    if (authorHeading) return true;
    const post = link.closest(diagnosticSelectors.post);
    return Array.from((post == null ? void 0 : post.querySelectorAll("a[href]")) || []).slice(0, 128).some(
      (candidate) => {
        var _a2;
        return candidate !== link && candidate.querySelector("svg image") && ((_a2 = facebookDestination(candidate)) == null ? void 0 : _a2.href) === url.href;
      }
    );
  }
  function decision(content, reason, confidence = "explicit") {
    return { content, redaction: { reason, confidence } };
  }
  var SensitiveRegions;
  var init_sensitive_regions = __esm({
    "src/diagnostics/sensitive-regions.ts"() {
      "use strict";
      init_diagnostics();
      SensitiveRegions = class {
        constructor() {
          this.referenceSources = /* @__PURE__ */ new Map();
          this.sourceTargets = /* @__PURE__ */ new Map();
          this.referenceLimitReached = false;
        }
        /**
         * Track accessible/SVG label use so a private source's out-of-line text remains private too.
         * Shared references are retained when an independent non-sensitive control uses them. Cycles
         * terminate, and changed attributes remove their old edges before the next classification.
         * @param source Live element whose current label dependencies replace its previous edges in this capture.
         */
        rememberReferences(source) {
          var _a, _b, _c;
          const queue = [source];
          const visited = /* @__PURE__ */ new Set();
          while (queue.length) {
            const current2 = queue.pop();
            if (!current2 || visited.has(current2)) continue;
            if (visited.size >= 128 || this.sourceTargets.size >= 2048) {
              this.referenceLimitReached = true;
              break;
            }
            visited.add(current2);
            for (const old of this.sourceTargets.get(current2) || [])
              (_a = this.referenceSources.get(old)) == null ? void 0 : _a.delete(current2);
            const ids = [
              ...((_b = current2.getAttribute("aria-labelledby")) == null ? void 0 : _b.trim().split(/\s+/)) || [],
              ...((_c = current2.getAttribute("aria-describedby")) == null ? void 0 : _c.trim().split(/\s+/)) || []
            ];
            if (current2.namespaceURI === "http://www.w3.org/2000/svg") {
              const href = current2.getAttribute("href") || current2.getAttribute("xlink:href");
              if (href == null ? void 0 : href.startsWith("#")) ids.push(href.slice(1));
            }
            if (ids.length > 16) this.referenceLimitReached = true;
            const targets = /* @__PURE__ */ new Set();
            for (const id of ids.slice(0, 16)) {
              const target = current2.ownerDocument.getElementById(id);
              if (!target || target.contains(current2)) continue;
              targets.add(target);
              const sources = this.referenceSources.get(target) || /* @__PURE__ */ new Set();
              sources.add(current2);
              this.referenceSources.set(target, sources);
              queue.push(
                target,
                ...Array.from(target.querySelectorAll(diagnosticSelectors.labelReference)).slice(0, 128)
              );
            }
            if (targets.size) this.sourceTargets.set(current2, targets);
            else this.sourceTargets.delete(current2);
          }
        }
        /** Determine sensitive ancestry before considering indirect references; unfamiliar markup alone is never private. */
        local(element) {
          var _a;
          if (element.closest(diagnosticSelectors.excluded)) return decision("excluded", "executable-content");
          if (element.closest(diagnosticSelectors.filterCaption)) return decision("authored", "filter-caption");
          if (element.closest(diagnosticSelectors.editable)) return decision("authored", "editable-region");
          if (element.closest(diagnosticSelectors.authored)) return decision("authored", "authored-region");
          if (element.closest(diagnosticSelectors.personalIdentity)) return decision("identity", "identity-region");
          const profile = element.closest(diagnosticSelectors.profile);
          const action = element.closest(diagnosticSelectors.control);
          if (profile && (!action || action === profile || !profile.contains(action) || action.matches("a")))
            return decision("identity", "identity-region");
          const link = element.closest("a[href]");
          if (link && isIdentityLink(link)) return decision("identity", "identity-link", "inferred");
          if (link && /^\/(?:reel|reels)\/\d+\/?$/.test(((_a = facebookDestination(link)) == null ? void 0 : _a.pathname) || ""))
            return decision("authored", "authored-region", "inferred");
          if (this.isBodyText(element)) return decision("authored", "post-body", "inferred");
          return { content: "interface" };
        }
        /**
         * Treat prose outside headings/controls in a post as likely authored, even without Facebook markers.
         * Only the text-bearing element is classified: siblings and enclosing headers keep their evidence.
         * Directional prose, line breaks, media-bearing text blocks and nearby author headings provide independent signals.
         * @param element Text-bearing element considered within its nearest independently owned post.
         * @returns Whether local prose/media evidence supports a narrow inferred body redaction.
         */
        isBodyText(element) {
          const post = element.closest(diagnosticSelectors.post);
          if (!post || element === post || element.closest(diagnosticSelectors.control + ", " + diagnosticSelectors.heading))
            return false;
          if (element.namespaceURI === "http://www.w3.org/2000/svg") return false;
          if (!Array.from(element.childNodes).some(
            (node) => {
              var _a;
              return node.nodeType === Node.TEXT_NODE && ((_a = node.textContent) == null ? void 0 : _a.trim());
            }
          ))
            return false;
          const hasAuthor = !!post.querySelector(diagnosticSelectors.profile + ", h4, h5");
          if (hasAuthor) {
            let mediaRegion = element;
            while (mediaRegion && mediaRegion !== post) {
              if (mediaRegion.querySelector(
                diagnosticSelectors.control + ", " + diagnosticSelectors.heading + ", " + diagnosticSelectors.profile
              ))
                break;
              if (mediaRegion.querySelector("img, video")) return true;
              mediaRegion = mediaRegion.parentElement;
            }
          }
          const prose = element.closest('[dir="auto"]');
          if (prose && post.contains(prose) && prose.querySelector("br") && !prose.querySelector(diagnosticSelectors.control + ", " + diagnosticSelectors.heading) && hasAuthor)
            return true;
          return element.querySelector("br") !== null && hasAuthor && !element.querySelector(
            diagnosticSelectors.control + ", " + diagnosticSelectors.heading + ", " + diagnosticSelectors.profile
          );
        }
        /**
         * Propagate sensitive context through label references, while explicit target boundaries always win.
         * Traversal is bounded independently of label length. Ambiguous/cyclic-only graphs retain evidence.
         * @param element Source element or external label target whose current context is being sampled.
         * @param active Ancestors in the current reference traversal, used to terminate cycles.
         * @param budget Shared visit allowance across branching reference paths; exhaustion is reported as a capture limitation.
         * @returns Sensitive category with its evidence strength, or interface retention when no sensitive signal applies.
         */
        classify(element, active = /* @__PURE__ */ new Set(), budget = { remaining: 128 }) {
          const local = this.local(element);
          if (local.content !== "interface") return local;
          if (active.has(element)) return local;
          if (--budget.remaining < 0) {
            this.referenceLimitReached = true;
            return local;
          }
          active.add(element);
          let target = element;
          while (target) {
            const sources = this.referenceSources.get(target);
            if (sources == null ? void 0 : sources.size) {
              const decisions = Array.from(sources).filter((source) => source.isConnected).map((source) => this.classify(source, new Set(active), budget));
              if (decisions.length && decisions.every((source) => source.content !== "interface"))
                return decision("authored", "private-reference", "inferred");
            }
            target = target.parentElement;
          }
          return local;
        }
      };
    }
  });

  // src/diagnostics/sensitive-text.ts
  var SensitiveText;
  var init_sensitive_text = __esm({
    "src/diagnostics/sensitive-text.ts"() {
      "use strict";
      SensitiveText = class {
        constructor() {
          this.identities = /* @__PURE__ */ new Set();
          this.identityPattern = null;
          this.givenNamePattern = null;
          this.identityVersion = 0;
          this.compiledVersion = -1;
          this.fragments = /* @__PURE__ */ new WeakMap();
          this.limitReached = false;
          this.identityLimitReached = false;
        }
        /** Learn complete identities only, never arbitrary substrings or parts of unrelated interface words. */
        remember(value) {
          const name = value.replace(/\s+/g, " ").trim();
          if (!name || this.identities.has(name)) return;
          if (name.length > 180 || this.identities.size >= 500) {
            this.identityLimitReached = true;
            return;
          }
          this.identities.add(name);
          this.identityVersion++;
        }
        /**
         * Compile full-name boundaries and narrowly contextual given-name patterns from observed identities.
         * Ordinary words and month names never qualify solely because they match part of a person's name.
         * @returns Full-identity matcher, or null until identities are observed; also refreshes the personalized-name matcher.
         */
        names() {
          if (this.compiledVersion !== this.identityVersion) {
            const names = Array.from(this.identities).sort((a, b) => b.length - a.length).map((name) => name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s+"));
            this.identityPattern = names.length ? new RegExp(`(?<![\\p{L}\\p{N}_])(?:${names.join("|")})(?![\\p{L}\\p{N}_])`, "giu") : null;
            const givenNames = Array.from(this.identities).filter((name) => name.includes(" ")).map((name) => name.split(" ")[0] || "").filter((name) => /^[\p{L}][\p{L}'’-]{1,}$/u.test(name)).map((name) => name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
            this.givenNamePattern = givenNames.length ? new RegExp(
              `(?:(?<![\\p{L}\\p{N}_])(?:${givenNames.join("|")})(?=['’]s\\b)|(?<=[,，]\\s)(?:${givenNames.join("|")})(?=[?？!！.]|$))`,
              "giu"
            ) : null;
            this.compiledVersion = this.identityVersion;
          }
          return this.identityPattern;
        }
        /**
         * Find contacts, destinations, opaque identifiers and complete observed names without discarding surrounding copy.
         * @param value Complete label or attribute value; offsets use JavaScript UTF-16 string indices.
         * @returns Ordered non-overlapping replacement intervals, merging overlapping sensitive signals.
         */
        ranges(value) {
          const patterns = [
            [/(?:https?:\/\/|www\.)[^\s<>]+/giu, "[destination]"],
            [/[\w.+-]+@[\w.-]+\.[\p{L}]{2,}/gu, "[email]"],
            [/(?<!\d)(?:\+\d[\d\s().-]{6,}\d|\d{2,4}[ ().-]\d{3,4}[ .-]\d{3,4})(?!\d)/g, "[number]"],
            [
              /\b(?:\d{12,}|(?=[A-Za-z0-9_-]*[A-Za-z])(?=[A-Za-z0-9_-]*\d)[A-Za-z0-9_-]{28,})\b/g,
              "[identifier]"
            ],
            [this.names(), "[identity]"],
            [this.givenNamePattern, "[identity]"]
          ];
          const ranges = [];
          for (const [pattern, replacement] of patterns) {
            if (!pattern) continue;
            pattern.lastIndex = 0;
            let match;
            while (match = pattern.exec(value))
              ranges.push({ start: match.index, end: match.index + match[0].length, replacement });
          }
          ranges.sort((a, b) => a.start - b.start || b.end - a.end);
          const selected = [];
          for (const range of ranges) {
            const previous = selected[selected.length - 1];
            if (previous && range.start < previous.end) previous.end = Math.max(previous.end, range.end);
            else selected.push({ ...range });
          }
          return selected;
        }
        /** Apply whole-label ranges to a fragment without leaking a split sensitive substring or suppressing adjacent useful words. */
        slice(value, start, end, ranges) {
          let cursor = start;
          let result = "";
          for (const range of ranges) {
            if (range.end <= start || range.start >= end) continue;
            result += value.slice(cursor, Math.max(cursor, range.start));
            if (range.start >= start) result += range.replacement;
            cursor = Math.min(end, range.end);
          }
          return Array.from(result + value.slice(cursor, end)).filter((character) => character.charCodeAt(0) >= 32 || "	\n\r".includes(character)).join("");
        }
        /** Sanitize a standalone value while preserving punctuation, whitespace and unfamiliar diagnostic wording. */
        redact(value) {
          return this.slice(value, 0, value.length, this.ranges(value));
        }
        /**
         * Sanitize a text node using its complete label so character-split identities and contacts cannot evade redaction.
         * Cache by exact current text and dictionary version; live edits invalidate it. Exhausted fragment scans
         * fall back to per-node best effort and expose that limitation to the report.
         * @param node Text fragment whose retained copy must align with its siblings' redactions.
         * @param root Closest control, heading or SVG text container establishing one complete label.
         * @returns This fragment's sanitized text, retaining all non-sensitive surrounding characters.
         */
        fragment(node, root) {
          var _a, _b, _c;
          const text = root.textContent || "";
          const previous = this.fragments.get(root);
          if ((previous == null ? void 0 : previous.text) === text && previous.version === this.identityVersion)
            return (_a = previous.nodes.get(node)) != null ? _a : this.redact(node.textContent || "");
          const nodes = [];
          const walker = root.ownerDocument.createTreeWalker(root, NodeFilter.SHOW_TEXT);
          let current2;
          while ((current2 = walker.nextNode()) && nodes.length < 1024 && text.length <= 16384)
            nodes.push(current2);
          if (current2) {
            this.limitReached = true;
            return this.redact(node.textContent || "");
          }
          const ranges = this.ranges(text);
          const mapped = /* @__PURE__ */ new Map();
          let offset = 0;
          for (const child of nodes) {
            const end = offset + (((_b = child.textContent) == null ? void 0 : _b.length) || 0);
            mapped.set(child, this.slice(text, offset, end, ranges));
            offset = end;
          }
          this.fragments.set(root, { text, version: this.identityVersion, nodes: mapped });
          return (_c = mapped.get(node)) != null ? _c : this.redact(node.textContent || "");
        }
      };
    }
  });

  // src/diagnostics/dom-privacy.ts
  var SnapshotPrivacy;
  var init_dom_privacy = __esm({
    "src/diagnostics/dom-privacy.ts"() {
      "use strict";
      init_diagnostics();
      init_sensitive_regions();
      init_sensitive_text();
      SnapshotPrivacy = class {
        constructor() {
          this.regions = new SensitiveRegions();
          this.labels = new SensitiveText();
        }
        /** Seed full identities and reference relationships without authorizing or suppressing unfamiliar interface copy. */
        remember(element) {
          this.regions.rememberReferences(element);
          if (!element.matches("a, " + diagnosticSelectors.personalIdentity + ", " + diagnosticSelectors.profile)) return;
          const decision2 = this.regions.classify(element);
          if (decision2.content !== "identity") return;
          const walker = element.ownerDocument.createTreeWalker(element, NodeFilter.SHOW_TEXT);
          let text = "";
          let node;
          let count = 0;
          while (node = walker.nextNode()) {
            if (++count > 128 || text.length > 180) {
              this.labels.identityLimitReached = true;
              return;
            }
            if (node.parentElement && this.regions.classify(node.parentElement).content === "identity")
              text += node.textContent || "";
          }
          this.labels.remember(text);
        }
        /** Apply the region decision to visible copy, preserving unknown labels and reporting redacted categories explicitly. */
        text(value, content) {
          if (!value.trim()) return value ? " " : "";
          return content === "interface" ? this.labels.redact(value) : `[${content} text]`;
        }
        /** Accessible names use their actual region, not agreement with a known visible label. */
        accessibleText(value, content) {
          return this.text(value, content);
        }
        /** Preserve non-sensitive portions of fragmented labels, including SVG text outside the rendered post. */
        textNode(node, content) {
          if (content !== "interface") return this.text(node.textContent || "", content);
          const parent = node.parentElement;
          const label = parent == null ? void 0 : parent.closest(`${diagnosticSelectors.control}, ${diagnosticSelectors.heading}, text`);
          return label ? this.labels.fragment(node, label) : this.labels.redact(node.textContent || "");
        }
        /** Attribute values and marker names share the same narrow substring sanitizer as preserved text. */
        interfaceText(value) {
          return this.labels.redact(value);
        }
      };
    }
  });

  // src/diagnostics/location.ts
  function sanitizePathname(pathname, numericAlias) {
    var _a, _b, _c, _d;
    if (/^\/(?:business\/)?help\/\d+\/?$/.test(pathname)) return pathname;
    const segments = pathname.split("/").filter(Boolean);
    const root = segments[0];
    if (!root) return "/";
    const rule = routeRules.get(root);
    const knownRoot = Boolean(rule) || staticRoots.has(root);
    const safeSegments = [knownRoot ? root : "[profile]"];
    for (const [offset, segment] of segments.slice(1).entries()) {
      const index = offset + 1;
      const previous = (_a = segments[index - 1]) != null ? _a : "";
      if (index > 1 && identifierLabels.has(previous)) {
        safeSegments.push((_b = identifierLabels.get(previous)) != null ? _b : "[segment]");
        continue;
      }
      const staticSegments = index === 1 ? rule == null ? void 0 : rule.firstSegments : rule == null ? void 0 : rule.laterSegments;
      const allowed = staticSegments != null ? staticSegments : knownRoot ? /* @__PURE__ */ new Set() : contentSections;
      if (allowed.has(segment)) safeSegments.push(segment);
      else safeSegments.push(index === 1 ? (_c = rule == null ? void 0 : rule.identifier) != null ? _c : "[segment]" : "[segment]");
    }
    if (numericAlias) {
      if (safeSegments[0] === "[profile]" && !/^\d+$/.test(root))
        safeSegments[0] = `cmf-profile-${numericAlias(root)}`;
      for (const [index, segment] of segments.entries()) {
        if (((_d = safeSegments[index]) == null ? void 0 : _d.startsWith("[")) && /^\d+$/.test(segment))
          safeSegments[index] = numericAlias(segment);
      }
    }
    return `/${safeSegments.join("/")}${pathname.endsWith("/") ? "/" : ""}`;
  }
  var contentSections, staticRoots, identifierLabels, routeRules;
  var init_location = __esm({
    "src/diagnostics/location.ts"() {
      "use strict";
      contentSections = /* @__PURE__ */ new Set([
        "posts",
        "permalink",
        "photos",
        "videos",
        "reels",
        "about",
        "friends",
        "followers",
        "following",
        "members",
        "events",
        "media"
      ]);
      staticRoots = /* @__PURE__ */ new Set([
        "home.php",
        "profile.php",
        "feed",
        "saved",
        "memories",
        "notifications",
        "settings"
      ]);
      identifierLabels = /* @__PURE__ */ new Map([
        ["posts", "[post]"],
        ["permalink", "[post]"],
        ["photos", "[photo]"],
        ["videos", "[video]"],
        ["reel", "[reel]"],
        ["reels", "[reel]"],
        ["item", "[item]"],
        ["listing", "[item]"],
        ["category", "[category]"]
      ]);
      routeRules = new Map([
        [
          "friends",
          {
            identifier: "[profile]",
            firstSegments: /* @__PURE__ */ new Set(["requests", "suggestions", "all", "birthdays"]),
            laterSegments: /* @__PURE__ */ new Set()
          }
        ],
        ["stories", { identifier: "[profile]", firstSegments: /* @__PURE__ */ new Set(), laterSegments: /* @__PURE__ */ new Set() }],
        ["ads", { identifier: "[segment]", firstSegments: /* @__PURE__ */ new Set(["about"]), laterSegments: /* @__PURE__ */ new Set() }],
        [
          "business",
          { identifier: "[segment]", firstSegments: /* @__PURE__ */ new Set(["help"]), laterSegments: /* @__PURE__ */ new Set() }
        ],
        [
          "events",
          {
            identifier: "[event]",
            firstSegments: /* @__PURE__ */ new Set(["birthdays", "discover", "calendar", "create"]),
            laterSegments: /* @__PURE__ */ new Set()
          }
        ],
        ...["help", "privacy", "settings"].map((root) => [
          root,
          { identifier: "[segment]", firstSegments: /* @__PURE__ */ new Set(), laterSegments: /* @__PURE__ */ new Set() }
        ]),
        [
          "groups",
          {
            identifier: "[group]",
            firstSegments: /* @__PURE__ */ new Set(["feed", "search", "discover", "joins", "create"]),
            laterSegments: contentSections
          }
        ],
        ["reel", { identifier: "[reel]", firstSegments: /* @__PURE__ */ new Set(), laterSegments: /* @__PURE__ */ new Set() }],
        ["pages", { identifier: "[page]", firstSegments: /* @__PURE__ */ new Set(), laterSegments: contentSections }],
        ["reels", { identifier: "[reel]", firstSegments: /* @__PURE__ */ new Set(), laterSegments: /* @__PURE__ */ new Set() }],
        [
          "watch",
          {
            identifier: "[video]",
            firstSegments: /* @__PURE__ */ new Set(["search", "live", "shows", "saved"]),
            laterSegments: /* @__PURE__ */ new Set()
          }
        ],
        [
          "search",
          {
            identifier: "[segment]",
            firstSegments: /* @__PURE__ */ new Set([
              "top",
              "posts",
              "pages",
              "people",
              "photos",
              "videos",
              "groups",
              "events",
              "marketplace"
            ]),
            laterSegments: /* @__PURE__ */ new Set()
          }
        ],
        [
          "marketplace",
          {
            identifier: "[location]",
            firstSegments: /* @__PURE__ */ new Set(["item", "np", "search", "category", "you", "create", "saved"]),
            laterSegments: /* @__PURE__ */ new Set(["item", "category", "search", "selling", "buying"])
          }
        ],
        [
          "commerce",
          { identifier: "[segment]", firstSegments: /* @__PURE__ */ new Set(["listing"]), laterSegments: /* @__PURE__ */ new Set() }
        ]
      ]);
    }
  });

  // src/diagnostics/dom-destinations.ts
  function instagramDestination(url) {
    const parts = url.pathname.split("/").filter(Boolean);
    const routes = /* @__PURE__ */ new Set(["p", "reel", "tv", "stories"]);
    const path = parts.map((part, index) => index === 0 && routes.has(part) ? part : "[segment]");
    return `https://www.instagram.com/${path.join("/")}${path.length && url.pathname.endsWith("/") ? "/" : ""}`;
  }
  function snapshotDestination(href, numericAlias, storyAlias, redirectDepth = 0) {
    var _a;
    const facts = {};
    if (redirectDepth > 2) return { value: "[redirect-limit]", facts };
    try {
      const url = new URL(href, "https://www.facebook.com/");
      if (!/^https?:$/.test(url.protocol) || url.username || url.password)
        return { value: "[non-web]", facts };
      if (url.hostname === "l.facebook.com" && url.pathname === "/l.php") {
        facts["data-cmf-redirect"] = "facebook-outbound";
        const destination = url.searchParams.get("u");
        if (destination) {
          const safe = snapshotDestination(destination, numericAlias, storyAlias, redirectDepth + 1);
          return {
            value: `https://l.facebook.com/l.php?u=${encodeURIComponent(safe.value)}${url.searchParams.get("ai") ? "&ai=[value]" : ""}`,
            facts: { ...facts, ...safe.facts }
          };
        }
      }
      if (url.hostname === "meta.ai" || url.hostname.endsWith(".meta.ai"))
        return { value: "https://meta.ai/", facts };
      if (url.hostname === "manus.im" || url.hostname === "www.manus.im")
        return { value: "https://manus.im/", facts };
      if (url.hostname === "instagram.com" || url.hostname === "www.instagram.com")
        return { value: instagramDestination(url), facts };
      if (!(url.hostname === "facebook.com" || url.hostname.endsWith(".facebook.com")))
        return { value: "https://external.invalid/[path]", facts };
      let value = sanitizePathname(url.pathname, numericAlias);
      const query = new URLSearchParams();
      if (/^\/pages\/?$/.test(url.pathname)) {
        const category = url.searchParams.get("category");
        if (category !== null)
          query.set(
            "category",
            ["top", "liked", "invites"].includes(category) ? category : "[value]"
          );
      }
      if (url.pathname === "/profile.php") {
        const identifier = url.searchParams.get("id");
        if (identifier !== null)
          query.set("id", identifier ? (_a = numericAlias == null ? void 0 : numericAlias(identifier)) != null ? _a : "[profile]" : "");
      }
      for (const [key, values] of publicQuery) {
        const original = url.searchParams.get(key);
        if (original !== null) query.set(key, values.has(original) ? original : "[value]");
      }
      const signature = url.searchParams.get("__cft__[0]");
      if (signature !== null) {
        facts["data-cmf-cft-length"] = String(signature.length + "__cft__[0]=".length);
        const alias = signature ? (storyAlias == null ? void 0 : storyAlias(signature)) || "" : "";
        query.set("__cft__[0]", alias.padStart(Math.min(signature.length, 1024), "x"));
      }
      if (url.searchParams.has("__tn__"))
        query.set("__tn__", url.searchParams.get("__tn__") ? "[value]" : "");
      if (query.size)
        value += `?${Array.from(query, ([key, entry]) => `${key}=${encodeURIComponent(entry)}`).join("&")}`;
      facts["data-cmf-destination"] = "facebook";
      return { value, facts };
    } catch (e) {
      return { value: "[invalid-destination]", facts };
    }
  }
  var publicQuery;
  var init_dom_destinations = __esm({
    "src/diagnostics/dom-destinations.ts"() {
      "use strict";
      init_location();
      publicQuery = /* @__PURE__ */ new Map([
        ["s", /* @__PURE__ */ new Set(["ifu_see_more"])],
        ["source", /* @__PURE__ */ new Set(["from_feed", "profile"])],
        ["section_header_type", /* @__PURE__ */ new Set()]
      ]);
    }
  });

  // src/diagnostics/dom-attributes.ts
  var references, booleans, states, numbers, inertAttributes, publicMarkers, SnapshotAttributes;
  var init_dom_attributes = __esm({
    "src/diagnostics/dom-attributes.ts"() {
      "use strict";
      init_attributes();
      init_dom_destinations();
      references = /* @__PURE__ */ new Set([
        "aria-labelledby",
        "aria-describedby",
        "aria-controls",
        "aria-owns",
        "aria-details",
        "aria-activedescendant",
        "for",
        "headers"
      ]);
      booleans = /* @__PURE__ */ new Set([
        "hidden",
        "disabled",
        "checked",
        "selected",
        "multiple",
        "open",
        "inert",
        "controls",
        "loop",
        "muted",
        "autoplay",
        "attributionsrc"
      ]);
      states = /* @__PURE__ */ new Set([
        "aria-hidden",
        "aria-expanded",
        "aria-selected",
        "aria-checked",
        "aria-disabled",
        "aria-pressed",
        "aria-busy",
        "aria-modal",
        "aria-haspopup",
        "contenteditable",
        "draggable",
        "data-virtualized"
      ]);
      numbers = /* @__PURE__ */ new Set([
        "aria-level",
        "aria-posinset",
        "aria-setsize",
        "aria-colcount",
        "aria-rowcount",
        "colspan",
        "rowspan",
        "width",
        "height",
        "tabindex"
      ]);
      inertAttributes = /* @__PURE__ */ new Set([
        "src",
        "srcset",
        "poster",
        "action",
        "formaction",
        "srcdoc",
        "style",
        "value",
        "alt",
        "data",
        "codebase",
        "archive"
      ]);
      publicMarkers = /* @__PURE__ */ new Set([
        "data-ad-rendering-role",
        "data-ad-preview",
        "data-ad-comet-preview",
        "data-visualcompletion",
        "data-type",
        "data-testid",
        "data-pagelet"
      ]);
      SnapshotAttributes = class {
        /** Keep privacy dictionaries local and share aliases without publishing their reverse mapping. */
        constructor(privacy, attributeLimit = 24e3, referenceLimit = 64) {
          this.privacy = privacy;
          this.attributeLimit = attributeLimit;
          this.referenceLimit = referenceLimit;
          this.ids = /* @__PURE__ */ new Map();
          this.classes = /* @__PURE__ */ new Map();
          this.privateNames = /* @__PURE__ */ new Map();
          this.destinations = /* @__PURE__ */ new Map();
          this.storyTokens = /* @__PURE__ */ new Map();
          this.numericIds = /* @__PURE__ */ new Map();
          this.pending = /* @__PURE__ */ new Map();
          this.omissions = {};
          this.redacted = 0;
          this.attributeReads = 0;
          this.textReads = [];
        }
        /** Reapply late identity and ancestry evidence only to originally captured text values; never bypass capture budgets. */
        reconcile(deadline) {
          for (const entry of this.textReads) {
            if (performance.now() >= deadline) {
              this.omit("redaction-time-limit");
              break;
            }
            const content = !entry.privateAtCapture && entry.element.isConnected ? this.privacy.regions.classify(entry.element).content : entry.content;
            const safe = this.privacy.text(entry.value, content);
            entry.attributes[entry.name] = entry.accessible ? safe.slice(0, 180) : safe;
            if (entry.attributes[entry.name] !== entry.value) entry.changes[entry.name] = "redacted";
            else delete entry.changes[entry.name];
          }
        }
        /** Expose skipped attribute work explicitly instead of presenting a partial projection as complete. */
        omit(reason, count = 1) {
          this.omissions[reason] = (this.omissions[reason] || 0) + count;
        }
        /** Stable aliases preserve equality and reference edges only within the current exported report. */
        alias(value, values, prefix) {
          let token = values.get(value);
          if (!token) {
            token = `${prefix}${values.size + 1}`;
            values.set(value, token);
          }
          return token;
        }
        /** Record external label dependencies even when their targets are absent or outside the sampled feed. */
        reference(value, priority) {
          var _a;
          const id = this.alias(value, this.ids, "cmf-id-");
          const previous = this.pending.get(value);
          if (!previous && this.pending.size >= this.referenceLimit * 16) {
            this.omit("reference-discovery-limit");
            return id;
          }
          this.pending.set(value, {
            original: value,
            id,
            priority: Math.min((_a = previous == null ? void 0 : previous.priority) != null ? _a : priority, priority)
          });
          return id;
        }
        /** Follow visible-label dependencies before structural ARIA edges, including newly discovered SVG chains. */
        *references() {
          const visited = /* @__PURE__ */ new Set();
          while (visited.size < this.pending.size) {
            let next;
            for (const entry of this.pending.values()) {
              if (!visited.has(entry.original) && (!next || entry.priority < next.priority)) next = entry;
            }
            if (!next) return;
            visited.add(next.original);
            yield next;
          }
        }
        /**
         * Project safe attribute semantics and annotate every transformation that affects selector portability.
         * @param element Original node; attribute values are read only and never retained outside aliases or safe projections.
         * @param content Provenance controlling whether accessible-name copy is eligible for retention.
         * @returns Safe attribute values plus transformation categories for the offline inspector.
         */
        read(element, content) {
          var _a;
          this.privacy.regions.rememberReferences(element);
          const privateAtCapture = content !== "interface" && ((_a = this.privacy.regions.classify(element).redaction) == null ? void 0 : _a.reason) !== "private-reference";
          const attributes = {};
          const changes = {};
          const maximum = Math.max(0, Math.min(64, this.attributeLimit - this.attributeReads));
          if (element.attributes.length > maximum)
            this.omit("attribute-limit", element.attributes.length - maximum);
          for (let index = 0; index < Math.min(element.attributes.length, maximum); index++) {
            const attribute = element.attributes.item(index);
            if (!attribute) continue;
            this.attributeReads++;
            let name = attribute.name;
            const value = attribute.value;
            if (!/^[a-z][a-z0-9_.:-]{0,63}$/i.test(name) || this.privacy.interfaceText(name) !== name) {
              name = this.alias(name, this.privateNames, "data-cmf-attribute-");
            }
            if (value.length > 4096) {
              attributes[name] = "";
              changes[name] = "redacted";
              this.omit("attribute-value-limit");
              continue;
            }
            if (name === "id") {
              attributes.id = this.alias(value, this.ids, "cmf-id-");
              changes.id = "alias";
            } else if (name === "class") {
              if (value.trim().split(/\s+/, 129).length > 128) this.omit("class-token-limit");
              attributes.class = value.trim().split(/\s+/, 128).filter(Boolean).slice(0, 128).map((token) => this.alias(token, this.classes, "cmf-class-")).join(" ");
              changes.class = "alias";
            } else if (references.has(name)) {
              if (value.trim().split(/\s+/, 33).length > 32) this.omit("reference-token-limit");
              attributes[name] = value.trim().split(/\s+/, 32).filter(Boolean).slice(0, 32).map(
                (id) => this.reference(id, name === "aria-labelledby" || name === "aria-describedby" ? 1 : 2)
              ).join(" ");
              changes[name] = "alias";
            } else if (booleans.has(name)) {
              attributes[name] = "";
              if (value) changes[name] = "presence";
            } else if (states.has(name)) {
              attributes[name] = [
                "",
                "true",
                "false",
                "mixed",
                "menu",
                "listbox",
                "tree",
                "grid",
                "dialog",
                "plaintext-only"
              ].includes(value) ? value : "[value]";
              if (attributes[name] === "[value]") changes[name] = "redacted";
            } else if (numbers.has(name)) {
              const number = Number(value);
              attributes[name] = Number.isFinite(number) ? String(Math.max(-1, Math.min(9999, Math.trunc(number)))) : "[number]";
              changes[name] = "bounded";
            } else if (name === "role") {
              attributes.role = this.privacy.interfaceText(value);
              if (attributes.role !== value) changes.role = "redacted";
            } else if (name === "dir" && ["auto", "ltr", "rtl"].includes(value)) {
              attributes.dir = value;
            } else if (name === "lang" && /^[a-z]{2,3}(?:-[a-z0-9]{2,8}){0,3}$/i.test(value)) {
              attributes.lang = value;
            } else if (name === "aria-label" || name === "title") {
              if (value.length > 180) this.omit("accessible-label-limit");
              attributes[name] = this.privacy.accessibleText(value, content).slice(0, 180);
              this.textReads.push({
                element,
                content,
                name,
                value,
                accessible: true,
                privateAtCapture,
                attributes,
                changes
              });
              if (attributes[name] !== value) changes[name] = "redacted";
            } else if (name === "href" || name === "xlink:href") {
              if (value.startsWith("#") && element.namespaceURI === "http://www.w3.org/2000/svg") {
                attributes[name] = `#${this.reference(value.slice(1), 0)}`;
                changes[name] = "alias";
              } else {
                const destination = snapshotDestination(
                  value,
                  (identifier) => this.alias(identifier, this.numericIds, "900000000"),
                  (token) => this.alias(token, this.storyTokens, "")
                );
                attributes[name] = destination.value;
                Object.assign(attributes, destination.facts);
                attributes["data-cmf-link-key"] = this.alias(value, this.destinations, "destination-");
                changes[name] = "route";
              }
            } else if (publicMarkers.has(name)) {
              attributes[name] = this.privacy.interfaceText(value);
              if (attributes[name] !== value) changes[name] = "redacted";
            } else if (name === "type" && /^(?:button|submit|reset|checkbox|radio|text|search|email|password|hidden|number|range|date|file)$/.test(
              value
            )) {
              attributes[name] = value;
            } else if (name === postAtt || name.startsWith("on") || /(?:^|[-_:])(?:token|session|secret|password|auth|cookie|csrf|userid|profileid|account|tracking)(?:$|[-_:])/i.test(
              name
            ) || inertAttributes.has(name)) {
              attributes[name.startsWith("on") || inertAttributes.has(name) ? `data-cmf-original-${name.replace(/[^a-z0-9-]/g, "-")}` : name] = "";
              changes[name] = "presence";
            } else if (name === "d" || name === "points") {
              attributes[name] = /^[MmZzLlHhVvCcSsQqTtAaEe0-9+.,\s-]*$/.test(value) ? value : "";
              if (attributes[name] !== value) changes[name] = "redacted";
            } else if (element.namespaceURI === "http://www.w3.org/2000/svg" && ["viewBox", "x", "y", "cx", "cy", "r", "rx", "ry", "x1", "x2", "y1", "y2"].includes(name)) {
              attributes[name] = /^[-+\d.eE,\s%]+$/.test(value) ? value : "";
              if (attributes[name] !== value) changes[name] = "redacted";
            } else {
              attributes[name] = this.privacy.text(value, content);
              this.textReads.push({
                element,
                content,
                name,
                value,
                accessible: false,
                privateAtCapture,
                attributes,
                changes
              });
              if (attributes[name] !== value) changes[name] = "redacted";
            }
          }
          this.redacted += Object.keys(changes).length;
          return { attributes, changes };
        }
      };
    }
  });

  // src/diagnostics/dom-selection.ts
  function yieldSnapshotWork() {
    return new Promise((resolve) => setTimeout(resolve, 0));
  }
  function isReportUi(element) {
    return element.closest("#fbcmf, #fbcmfToggle") !== null;
  }
  function visible(element) {
    const rect = element.getBoundingClientRect();
    const view = element.ownerDocument.defaultView;
    return rect.width > 0 && rect.height > 0 && rect.bottom >= 0 && rect.right >= 0 && rect.top < ((view == null ? void 0 : view.innerHeight) || 0) && rect.left < ((view == null ? void 0 : view.innerWidth) || 0);
  }
  function snapshotTargetRegion(target) {
    const semantic = target.closest('[role="article"], [aria-posinset], section, [role="region"]');
    if (semantic && !semantic.matches('[role="main"], body, html')) return semantic;
    let region = target;
    let fallback = target;
    for (let depth = 0; depth < 8; depth++) {
      const parent = region.parentElement;
      if (!parent || parent.matches(
        'body, html, main, [role="main"], [role="navigation"], [role="dialog"], [role="feed"], [role="banner"]'
      ))
        break;
      region = parent;
      if (depth < 3) fallback = region;
      if (region.querySelector('h1, h2, h3, h4, h5, h6, [role="heading"]') && region.querySelector('button, [role="button"]'))
        return region;
    }
    region = fallback;
    return region;
  }
  async function selectSnapshotRegions(document2, target, limits2, privacy) {
    let seeded = 0;
    if ((target == null ? void 0 : target.isConnected) && !isReportUi(target)) {
      const region = snapshotTargetRegion(target);
      for (const scope of [region, region.previousElementSibling, region.nextElementSibling]) {
        if (!scope || isReportUi(scope)) continue;
        const identities = document2.createTreeWalker(scope, NodeFilter.SHOW_ELEMENT);
        let identity = scope;
        let local = 0;
        while (identity && local++ < limits2.nodesPerRegion) {
          if (identity instanceof Element && !isReportUi(identity)) privacy.remember(identity);
          if (++seeded % 128 === 0) await yieldSnapshotWork();
          identity = identities.nextNode();
        }
      }
    }
    const root = document2.body || document2.documentElement;
    const walker = document2.createTreeWalker(root, NodeFilter.SHOW_ELEMENT, {
      /** Prune CMF's own subtree so copied reports never become input to later reports. */
      acceptNode: (node2) => node2 instanceof Element && isReportUi(node2) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
    });
    const candidates = /* @__PURE__ */ new Set();
    const surfaces = [];
    let discovered = 0;
    let node = root;
    while (node && discovered < limits2.discoveryNodes) {
      if (node instanceof Element && !isReportUi(node)) {
        discovered++;
        privacy.remember(node);
        if (node.matches(
          '[role="main"], [role="dialog"], [role="navigation"], [role="complementary"], [role="banner"]'
        ))
          surfaces.push(node);
        if (node.matches('[role="article"], [aria-posinset], section, [role="region"]'))
          candidates.add(node);
        if (node.matches('button, [role="button"], [role="heading"]') && !node.closest('[role="article"], [aria-posinset]')) {
          const navigation = node.closest(
            'nav, [role="navigation"], header[role="banner"], [role="banner"]'
          );
          candidates.add(navigation || snapshotTargetRegion(node));
        }
      }
      if (discovered > 0 && discovered % 128 === 0) await yieldSnapshotWork();
      node = walker.nextNode();
    }
    for (const surface of surfaces) {
      if (surface.matches('[role="navigation"], [role="banner"]')) {
        candidates.add(surface);
        continue;
      }
      let branch = surface;
      for (let depth = 0; depth < 8 && branch.children.length === 1; depth++) {
        const child = branch.firstElementChild;
        if (!child || isReportUi(child)) break;
        branch = child;
      }
      for (const child of Array.from(branch.children).slice(0, 128))
        if (!isReportUi(child)) candidates.add(child);
      if (branch.children.length === 0) candidates.add(branch);
    }
    const regions = [];
    const add = (element, selection) => {
      if (!element || !element.isConnected || isReportUi(element) || regions.some(
        (region) => region.element === element || region.element.contains(element) || element.contains(region.element)
      ))
        return;
      if (regions.length < limits2.regions) regions.push({ element, selection });
    };
    if ((target == null ? void 0 : target.isConnected) && target.ownerDocument === document2 && !isReportUi(target)) {
      const region = snapshotTargetRegion(target);
      add(region, "target");
      add(region.previousElementSibling, "neighbor");
      add(region.nextElementSibling, "neighbor");
    }
    const inView = Array.from(candidates).filter(visible).sort(
      (left, right) => Number(!!right.closest('main, [role="main"], [role="feed"]')) - Number(!!left.closest('main, [role="main"], [role="feed"]'))
    );
    const feedCandidates = inView.filter(
      (candidate) => candidate.closest('main, [role="main"], [role="feed"]')
    );
    for (const candidate of feedCandidates) add(candidate, "viewport");
    for (const candidate of feedCandidates.slice(0, 3)) {
      add(candidate.previousElementSibling, "neighbor");
      add(candidate.nextElementSibling, "neighbor");
    }
    for (const candidate of inView) add(candidate, "viewport");
    for (const candidate of candidates) add(candidate, "surface");
    for (const surface of surfaces) add(surface, "surface");
    if (!regions.length) add(root, "surface");
    return {
      regions,
      discovered,
      seeded,
      discoveryComplete: node === null,
      selectionComplete: Array.from(candidates).every(
        (candidate) => regions.some((region) => region.element.contains(candidate))
      )
    };
  }
  var init_dom_selection = __esm({
    "src/diagnostics/dom-selection.ts"() {
      "use strict";
    }
  });

  // src/dom/media-rendition.ts
  function facebookImageRendition(source) {
    var _a;
    try {
      const url = new URL(source);
      if (url.protocol !== "https:" || !url.hostname.endsWith(".fbcdn.net") || url.username || url.password)
        return null;
      const format = (_a = /(?:^|_)dst-(gif|emg0)(?:_|$)/.exec(url.searchParams.get("stp") || "")) == null ? void 0 : _a[1];
      return format === "gif" || format === "emg0" ? format : null;
    } catch (e) {
      return null;
    }
  }
  var init_media_rendition = __esm({
    "src/dom/media-rendition.ts"() {
      "use strict";
    }
  });

  // src/diagnostics/dom-visual-facts.ts
  function snapshotVisualFacts(style) {
    const facts = {};
    if (!style) return facts;
    for (const kind of ["background", "mask"]) {
      const image = style.getPropertyValue(`${kind}-image`);
      const match = /^url\(["']?(https:\/\/[^\s"')]+)["']?\)$/.exec(image);
      if (!(match == null ? void 0 : match[1])) continue;
      try {
        const url = new URL(match[1]);
        if (!/^static(?:\.[a-z0-9-]+)+\.fbcdn\.net$/i.test(url.hostname) || !/^\/rsrc\.php\/[a-zA-Z0-9_./-]+\.(?:png|webp|svg)$/.test(url.pathname) || url.username || url.password || url.pathname.length > 256)
          continue;
        facts[`data-cmf-${kind}-sprite`] = `${url.origin}${url.pathname}`;
        for (const property of ["position", "size"]) {
          const value = style.getPropertyValue(`${kind}-${property}`);
          if (value.length <= 80 && /^(?:-?[\d.]+(?:px|%)?|auto|contain|cover)(?:\s+(?:-?[\d.]+(?:px|%)?|auto)){0,3}$/.test(
            value
          ))
            facts[`data-cmf-${kind}-${property}`] = value;
        }
      } catch (e) {
      }
    }
    return facts;
  }
  function snapshotMediaFacts(element) {
    if (element instanceof HTMLImageElement) {
      const rendition = facebookImageRendition(element.currentSrc || element.src);
      return rendition ? { "data-cmf-image-rendition": rendition } : {};
    }
    if (!(element instanceof HTMLVideoElement)) return {};
    const duration = element.duration;
    const facts = {
      "data-cmf-video-duration": duration === Infinity ? "unbounded" : Number.isFinite(duration) ? String(Math.max(0, Math.min(604800, Math.round(duration)))) : "unavailable",
      "data-cmf-video-ready-state": String(element.readyState),
      "data-cmf-video-paused": String(element.paused),
      "data-cmf-video-controls": String(element.controls)
    };
    const ranges = [];
    const seekable = element.seekable;
    for (let index = 0; index < Math.min(2, seekable.length); index++) {
      const start = seekable.start(index);
      const end = seekable.end(index);
      if (Number.isFinite(start) && Number.isFinite(end))
        ranges.push([
          Math.round(Math.max(0, Math.min(604800, start))),
          Math.round(Math.max(0, Math.min(604800, end)))
        ]);
    }
    facts["data-cmf-video-seekable"] = JSON.stringify(ranges);
    return facts;
  }
  var init_dom_visual_facts = __esm({
    "src/diagnostics/dom-visual-facts.ts"() {
      "use strict";
      init_media_rendition();
    }
  });

  // src/core/filters/page-media-facts.ts
  function record(value) {
    return value !== null && typeof value === "object" && !Array.isArray(value) ? value : void 0;
  }
  function rendererTypes(values) {
    var _a;
    const types = /* @__PURE__ */ new Set();
    for (const value of values.slice(0, 64)) {
      const name = (_a = record(value)) == null ? void 0 : _a.__typename;
      if (typeof name === "string" && /^(?:Comet|XFBFBShorts)[A-Za-z0-9_]{1,100}$/.test(name))
        types.add(name);
    }
    return [...types];
  }
  function storyRenderers(value) {
    var _a;
    const sections = record(value.comet_sections);
    if (!sections) return [];
    const context = record((_a = record(sections.context_layout)) == null ? void 0 : _a.story);
    const own = typeof value.id === "string" && (context == null ? void 0 : context.id) === value.id ? record(context.comet_sections) : void 0;
    const values = [...Object.values(sections), ...Object.values(own || {})].flatMap(
      (section) => Array.isArray(section) ? section.slice(0, 64) : [section]
    );
    return rendererTypes(values);
  }
  function storyAi(value) {
    var _a;
    const sections = record(value.comet_sections);
    const context = record(sections == null ? void 0 : sections.context_layout);
    const story = record(context == null ? void 0 : context.story);
    if (typeof value.id !== "string" || (story == null ? void 0 : story.id) !== value.id) return void 0;
    const metadata = (_a = record(story == null ? void 0 : story.comet_sections)) == null ? void 0 : _a.metadata;
    if (!Array.isArray(metadata)) return void 0;
    return metadata.some((item) => {
      const disclosure = record(item);
      return (disclosure == null ? void 0 : disclosure.__typename) === "CometFeedStoryGenAIContentTransparencyStrategy" && disclosure.is_prod_eligible === true;
    });
  }
  function storyKeys(value) {
    var _a, _b;
    const feedback = record((_a = record(value.comet_sections)) == null ? void 0 : _a.feedback);
    const container = record((_b = record(feedback == null ? void 0 : feedback.story)) == null ? void 0 : _b.story_ufi_container);
    const story = record(container == null ? void 0 : container.story);
    const tokens = [value.encrypted_click_tracking];
    if (typeof value.id === "string" && (story == null ? void 0 : story.id) === value.id)
      tokens.push(story.encrypted_click_tracking);
    return tokens.filter(
      (token) => typeof token === "string" && token.length > 0 && token.length <= 2048
    ).map((token) => `story:${token}`);
  }
  function extractPageMediaFacts(input) {
    const result = /* @__PURE__ */ new Map();
    const pending = [input];
    let visited = 0;
    while (pending.length) {
      if (++visited > 1e5) return /* @__PURE__ */ new Map();
      const value = pending.pop();
      if (Array.isArray(value)) {
        if (pending.length + value.length > 1e5) return /* @__PURE__ */ new Map();
        for (const child of value) pending.push(child);
        continue;
      }
      const object = record(value);
      if (!object) continue;
      let keys = [];
      const facts = {};
      if (object.__typename === "Video" && typeof object.id === "string" && /^\d{1,30}$/.test(object.id)) {
        keys = [`video:${object.id}`];
        if (object.is_live_streaming === false) facts.live = false;
        else if (object.is_live_streaming === true && (typeof object.broadcast_status === "string" || object.broadcast_status === null))
          facts.live = object.broadcast_status === "LIVE";
        if (Array.isArray(object.augments)) {
          facts.ai = object.augments.some(
            (augment) => {
              var _a;
              return ((_a = record(augment)) == null ? void 0 : _a.__typename) === "XFBFBShortsGenAITransparencyAttribution";
            }
          );
          facts.renderers = rendererTypes(object.augments);
        }
      } else if (object.__typename === "Story") {
        keys = storyKeys(object);
        const ai = storyAi(object);
        if (ai !== void 0) facts.ai = ai;
        const renderers = storyRenderers(object);
        if (renderers.length) facts.renderers = renderers;
      }
      for (const key of Object.keys(facts).length ? keys : []) {
        const previous = result.get(key) || {};
        for (const kind of ["ai", "live"]) {
          const next = facts[kind];
          if (next !== void 0 && previous[kind] !== false) previous[kind] = next;
        }
        if (facts.renderers)
          previous.renderers = [
            .../* @__PURE__ */ new Set([...previous.renderers || [], ...facts.renderers])
          ].slice(0, 64);
        result.set(key, previous);
      }
      const children = Object.values(object).filter(
        (child) => child !== null && typeof child === "object"
      );
      if (pending.length + children.length > 1e5) return /* @__PURE__ */ new Map();
      for (const child of children) pending.push(child);
    }
    return result;
  }
  var init_page_media_facts = __esm({
    "src/core/filters/page-media-facts.ts"() {
      "use strict";
    }
  });

  // src/selectors/page-metadata.ts
  var pageMetadataSelectors;
  var init_page_metadata = __esm({
    "src/selectors/page-metadata.ts"() {
      "use strict";
      pageMetadataSelectors = {
        payload: 'script[type="application/json"][data-sjs]',
        player: "[data-video-id]",
        video: "video",
        liveToggle: '[role="button"][aria-pressed="true"], [role="button"][aria-pressed="false"]',
        transport: 'button, [role="button"]',
        slider: '[role="slider"]',
        links: "a[href]",
        storyLinks: 'h3 a[href], h4 a[href], h5 a[href], [data-ad-rendering-role="profile_name"] a[href]'
      };
    }
  });

  // src/dom/page-media-facts.ts
  function ingest(script, index) {
    if (index.seen.has(script) || !script.matches(pageMetadataSelectors.payload)) return;
    const text = script.textContent || "";
    if (!text) return;
    index.seen.add(script);
    if (text.length > 25e5 || !/"(?:is_live_streaming|augments|encrypted_click_tracking)"\s*:/.test(text))
      return;
    let input;
    try {
      input = JSON.parse(text);
    } catch (e) {
      return;
    }
    for (const [key, update] of extractPageMediaFacts(input)) {
      const previous = index.facts.get(key);
      const next = { ...previous, ...update };
      index.facts.delete(key);
      index.facts.set(key, next);
      if ((previous == null ? void 0 : previous.ai) !== next.ai || (previous == null ? void 0 : previous.live) !== next.live) {
        const posts = index.subscribers.get(key);
        for (const post of posts || []) {
          if (post.isConnected) invalidateContentVersion(post);
          else posts == null ? void 0 : posts.delete(post);
        }
      }
      if (index.facts.size > 2048) {
        const oldest = index.facts.keys().next().value;
        if (oldest !== void 0) {
          index.facts.delete(oldest);
          index.subscribers.delete(oldest);
        }
      }
    }
  }
  function receive(records, index) {
    for (const mutation of records) {
      if (mutation.target instanceof Element && mutation.target.matches(pageMetadataSelectors.payload)) {
        index.seen.delete(mutation.target);
        ingest(mutation.target, index);
      }
      for (const node of mutation.addedNodes) {
        if (!(node instanceof Element)) continue;
        if (node.tagName === "SCRIPT") ingest(node, index);
        else if (node.tagName === "HEAD" || node.tagName === "BODY")
          for (const script of node.querySelectorAll(pageMetadataSelectors.payload))
            ingest(script, index);
      }
    }
  }
  function readPageMediaFacts(post, key) {
    var _a;
    const page = post.ownerDocument;
    let index = indexes.get(page);
    if (!index) {
      index = { facts: /* @__PURE__ */ new Map(), subscribers: /* @__PURE__ */ new Map(), seen: /* @__PURE__ */ new WeakSet(), observer: void 0 };
      indexes.set(page, index);
      for (const script of page.querySelectorAll(pageMetadataSelectors.payload))
        ingest(script, index);
      if (typeof MutationObserver !== "undefined") {
        const current2 = index;
        index.observer = new MutationObserver((records) => receive(records, current2));
        index.observer.observe(page, { childList: true, subtree: true });
      }
    }
    receive(((_a = index.observer) == null ? void 0 : _a.takeRecords()) || [], index);
    if (post.isConnected) {
      let posts = index.subscribers.get(key);
      if (!posts) {
        if (index.subscribers.size >= 2048) index.subscribers.clear();
        posts = /* @__PURE__ */ new Set();
        index.subscribers.set(key, posts);
      }
      for (const previous of posts) if (!previous.isConnected) posts.delete(previous);
      if (posts.size < 64) posts.add(post);
    }
    return index.facts.get(key);
  }
  function clearPageMediaFacts() {
    var _a;
    for (const index of indexes.values()) (_a = index.observer) == null ? void 0 : _a.disconnect();
    indexes.clear();
  }
  var indexes;
  var init_page_media_facts2 = __esm({
    "src/dom/page-media-facts.ts"() {
      "use strict";
      init_page_media_facts();
      init_page_metadata();
      init_content_version();
      indexes = /* @__PURE__ */ new Map();
    }
  });

  // src/dom/post-evidence.ts
  function facebookUrl(link) {
    const href = link.getAttribute("href");
    const previous = destinations.get(link);
    if ((previous == null ? void 0 : previous.href) === href) return previous.url;
    let url = null;
    try {
      const parsed = href ? new URL(href, "https://www.facebook.com/") : null;
      if (parsed && /^(https?:)$/.test(parsed.protocol) && !parsed.username && !parsed.password && (parsed.hostname === "facebook.com" || parsed.hostname.endsWith(".facebook.com")))
        url = parsed;
    } catch (e) {
    }
    destinations.set(link, { href, url });
    return url;
  }
  function getPostEvidence(post) {
    const version = getContentVersion(post);
    const previous = cached.get(post);
    if (version !== null && (previous == null ? void 0 : previous.version) === version) return previous.evidence;
    forgetLabelReferences(post);
    const evidence = new PostEvidence(post);
    if (version !== null) cached.set(post, { version, evidence });
    return evidence;
  }
  var destinations, PostEvidence, cached;
  var init_post_evidence = __esm({
    "src/dom/post-evidence.ts"() {
      "use strict";
      init_content_version();
      destinations = /* @__PURE__ */ new WeakMap();
      PostEvidence = class {
        /** Keep every query, name and referenced label attached to its owning post scope. */
        constructor(post) {
          this.post = post;
          this.queries = /* @__PURE__ */ new WeakMap();
          this.visibility = /* @__PURE__ */ new WeakMap();
          this.painted = /* @__PURE__ */ new WeakMap();
          this.texts = /* @__PURE__ */ new WeakMap();
          this.names = /* @__PURE__ */ new WeakMap();
          this.contentTexts = /* @__PURE__ */ new Map();
        }
        /** Execute each selector once per scope and content version without collecting unused filter facts. */
        select(selector, root = this.post) {
          let queries = this.queries.get(root);
          if (!queries) {
            queries = /* @__PURE__ */ new Map();
            this.queries.set(root, queries);
          }
          let elements = queries.get(selector);
          if (!elements) {
            elements = Array.from(root.querySelectorAll(selector));
            queries.set(selector, elements);
          }
          return elements;
        }
        /** Reuse bounded body-text extraction across enabled filters and stable recovery sweeps. */
        readText(key, read) {
          let text = this.contentTexts.get(key);
          if (!text) {
            text = read();
            this.contentTexts.set(key, text);
          }
          return text;
        }
        /** Exclude accessibility-hidden metadata while sharing its physical-visibility cache with visual-only counters. */
        isVisible(element) {
          const previous = this.visibility.get(element);
          if (previous !== void 0) return previous;
          const visible2 = this.isPainted(element) && element.getAttribute("aria-hidden") !== "true";
          this.visibility.set(element, visible2);
          return visible2;
        }
        /** Read physical visibility once per version, retaining visually displayed counters that Facebook intentionally marks aria-hidden. */
        isPainted(element) {
          var _a;
          const previous = this.painted.get(element);
          if (previous !== void 0) return previous;
          const style = (_a = element.ownerDocument.defaultView) == null ? void 0 : _a.getComputedStyle(element);
          const visible2 = !element.matches("script, style, [hidden]") && (style == null ? void 0 : style.display) !== "none" && (style == null ? void 0 : style.visibility) !== "hidden";
          this.painted.set(element, visible2);
          return visible2;
        }
        /** Ignore concealed metadata ancestors while allowing diagnostics on a post CMF itself has collapsed. */
        isRendered(element) {
          let ancestor = element;
          while (ancestor && ancestor !== this.post) {
            if (!this.isVisible(ancestor)) return false;
            ancestor = ancestor.parentElement;
          }
          return ancestor === this.post;
        }
        /**
         * Read fragmented control copy with strict node/character ceilings; oversized labels remain unmatched.
         * @param control Owned metadata control; surrounding post copy cannot contribute to its label.
         * @returns Visible label text or an empty string when the traversal budget is exhausted.
         */
        visibleText(control) {
          const previous = this.texts.get(control);
          if (previous !== void 0) return previous;
          const walker = control.ownerDocument.createTreeWalker(control, NodeFilter.SHOW_ALL);
          let node = control;
          let text = "";
          let nodes = 0;
          while (node) {
            if (++nodes > 128 || text.length > 256) {
              text = "";
              break;
            }
            let element = node instanceof Element ? node : node.parentElement;
            let visible2 = true;
            while (element && control.contains(element)) {
              if (!this.isVisible(element)) {
                visible2 = false;
                break;
              }
              if (element === control) break;
              element = element.parentElement;
            }
            if (visible2 && node.nodeType === Node.TEXT_NODE) text += node.textContent || "";
            node = walker.nextNode();
          }
          if (text.length > 256) text = "";
          this.texts.set(control, text);
          return text;
        }
        /** Read non-rendered accessible label text without allowing oversized referenced subtrees to monopolize a scan. */
        labelText(label) {
          const walker = label.ownerDocument.createTreeWalker(label, NodeFilter.SHOW_ALL);
          let node = label;
          let text = "";
          let nodes = 0;
          while (node) {
            if (++nodes > 128) return "";
            if (node.nodeType === Node.TEXT_NODE) text += node.textContent || "";
            if (text.length > 256) return "";
            node = walker.nextNode();
          }
          return text;
        }
        /** Resolve bounded ARIA dependencies, including IDs that have not appeared in the document yet. */
        referencedLabels(element) {
          var _a;
          const ids = ((_a = element.getAttribute("aria-labelledby")) == null ? void 0 : _a.trim().split(/\s+/)) || [];
          if (!ids.length || ids.length > 8) return [null];
          return ids.map((id) => {
            return this.referenceTarget(id);
          });
        }
        /** Subscribe before resolving so late insertion, replacement or text edits invalidate a cached negative result. */
        referenceTarget(id) {
          trackLabelReference(this.post, id);
          return this.post.ownerDocument.getElementById(id) || this.select("[id]").find((label) => label.id === id) || null;
        }
        /** Preserve accessible-name precedence without borrowing ancestor copy or unbounded referenced text. */
        explicitNames(element) {
          var _a;
          const previous = this.names.get(element);
          if (previous) return previous;
          const labels2 = element.hasAttribute("aria-labelledby") ? this.referencedLabels(element) : [];
          const reference = labels2.length && labels2.every((label) => label && !label.contains(element)) ? labels2.map((label) => label ? this.labelText(label) : "").join(" ").trim() : "";
          const title = (_a = Array.from(element.children).find(
            (child) => child.localName === "title"
          )) == null ? void 0 : _a.textContent;
          const name = reference || element.getAttribute("aria-label") || title || element.getAttribute("title") || "";
          const names = name.trim() && name.length <= 256 ? [name] : [];
          this.names.set(element, names);
          return names;
        }
      };
      cached = /* @__PURE__ */ new WeakMap();
    }
  });

  // src/diagnostics/dom-machine-facts.ts
  function snapshotMachineFacts(element) {
    var _a, _b;
    const player = element.getAttribute("data-video-id");
    const url = element.matches("a[href]") ? facebookUrl(element) : null;
    const token = url == null ? void 0 : url.searchParams.get("__cft__[0]");
    const video = player || url && (/^\/watch\/?$/.test(url.pathname) ? url.searchParams.get("v") : (_a = /^\/(?:reel|(?:[^/]+\/)?videos)\/(\d+)\/?$/.exec(url.pathname)) == null ? void 0 : _a[1]);
    const result = {};
    for (const [kind, identity] of [
      ["story", token],
      ["video", video]
    ]) {
      if (!identity || identity.length > 2048 || kind === "video" && !/^\d{1,30}$/.test(identity))
        continue;
      const facts = readPageMediaFacts(element, `${kind}:${identity}`);
      if (!facts) continue;
      for (const field of ["ai", "live"])
        if (facts[field] !== void 0) result[`data-cmf-${kind}-${field}`] = String(facts[field]);
      if ((_b = facts.renderers) == null ? void 0 : _b.length) result[`data-cmf-${kind}-renderers`] = facts.renderers.join(" ");
    }
    return result;
  }
  var init_dom_machine_facts = __esm({
    "src/diagnostics/dom-machine-facts.ts"() {
      "use strict";
      init_page_media_facts2();
      init_post_evidence();
    }
  });

  // src/diagnostics/dom-capture-tree.ts
  function dimension(value) {
    return Number.isFinite(value) ? Math.max(-1e5, Math.min(1e5, Math.round(value / 4) * 4)) : 0;
  }
  function layout(element, facts) {
    var _a;
    const rect = element.getBoundingClientRect();
    const view = element.ownerDocument.defaultView;
    const style = view == null ? void 0 : view.getComputedStyle(element);
    Object.assign(facts, snapshotVisualFacts(style));
    let ancestor = element.parentElement;
    let concealedByAncestor = false;
    for (let depth = 0; ancestor && depth < 40; depth++, ancestor = ancestor.parentElement) {
      if (ancestor.matches('[hidden], [aria-hidden="true"]') || ((_a = ancestor.getAttribute("style")) == null ? void 0 : _a.match(/display\s*:\s*none|visibility\s*:\s*hidden/i))) {
        concealedByAncestor = true;
        break;
      }
    }
    return {
      x: dimension(rect.x),
      y: dimension(rect.y),
      width: dimension(rect.width),
      height: dimension(rect.height),
      display: (style == null ? void 0 : style.display) || "unknown",
      visibility: (style == null ? void 0 : style.visibility) || "unknown",
      position: (style == null ? void 0 : style.position) || "unknown",
      order: (style == null ? void 0 : style.order) || "0",
      direction: (style == null ? void 0 : style.direction) || "unknown",
      inViewport: rect.width > 0 && rect.height > 0 && rect.bottom >= 0 && rect.right >= 0 && rect.top < ((view == null ? void 0 : view.innerHeight) || 0) && rect.left < ((view == null ? void 0 : view.innerWidth) || 0),
      concealedByAncestor
    };
  }
  var DomCapture;
  var init_dom_capture_tree = __esm({
    "src/diagnostics/dom-capture-tree.ts"() {
      "use strict";
      init_dom_privacy();
      init_dom_attributes();
      init_dom_selection();
      init_dom_visual_facts();
      init_dom_machine_facts();
      DomCapture = class {
        /** Capture budgets are immutable for the lifetime of a report generation request. */
        constructor(limits2, measureLayout = true, deadline = Infinity) {
          this.limits = limits2;
          this.measureLayout = measureLayout;
          this.deadline = deadline;
          this.privacy = new SnapshotPrivacy();
          this.attributes = new SnapshotAttributes(
            this.privacy,
            this.limits.attributes,
            this.limits.references
          );
          this.captured = /* @__PURE__ */ new Map();
          this.omissions = {};
          this.nodes = 0;
          this.labels = 0;
          this.redacted = 0;
          this.nextRef = 0;
          this.customTags = /* @__PURE__ */ new Map();
          this.layouts = /* @__PURE__ */ new WeakMap();
          this.elementSources = /* @__PURE__ */ new Map();
          this.textSources = /* @__PURE__ */ new Map();
        }
        /** Bound unknown custom tag names while retaining equality and sibling structure through local aliases. */
        tag(element) {
          if (!element.localName.includes("-") && /^[a-z][a-z0-9]{0,24}$/i.test(element.localName))
            return element.localName;
          let tag = this.customTags.get(element.localName);
          if (!tag) {
            tag = `cmf-element-${this.customTags.size + 1}`;
            this.customTags.set(element.localName, tag);
          }
          return tag;
        }
        /** Count every structural gap so a partial capture cannot be mistaken for a complete DOM. */
        omit(reason) {
          this.omissions[reason] = (this.omissions[reason] || 0) + 1;
          return { kind: "omitted", reason };
        }
        /**
         * Copy safe element facts once, including ancestry shells whose omitted descendants remain explicit.
         * @param element Source node read without mutation or retention in serialized output.
         * @returns A detached data record with safe attributes, rendering facts and initially empty children.
         */
        shell(element) {
          this.privacy.remember(element);
          const { content, redaction } = this.privacy.regions.classify(element);
          const attributes = this.attributes.read(element, content);
          Object.assign(
            attributes.attributes,
            snapshotMediaFacts(element),
            snapshotMachineFacts(element)
          );
          let rendering = this.layouts.get(element);
          if (!rendering) {
            rendering = this.measureLayout ? layout(element, attributes.attributes) : {
              x: 0,
              y: 0,
              width: 0,
              height: 0,
              display: "unknown",
              visibility: "unknown",
              position: "unknown",
              order: "0",
              direction: "unknown",
              inViewport: false,
              concealedByAncestor: false
            };
            this.layouts.set(element, rendering);
          }
          const copy = {
            kind: "element",
            ref: `n${++this.nextRef}`,
            tag: this.tag(element),
            namespace: element.namespaceURI === "http://www.w3.org/2000/svg" ? "svg" : element.namespaceURI === "http://www.w3.org/1999/xhtml" ? "html" : "other",
            content,
            ...redaction ? { redaction } : {},
            attributes: attributes.attributes,
            attributeChanges: attributes.changes,
            layout: rendering,
            childNodeCount: element.childNodes.length,
            children: []
          };
          this.elementSources.set(copy, element);
          return copy;
        }
        /**
         * Redact private text at its source; retain bounded unfamiliar interface labels without a known-phrase lookup.
         * @param node Original text node; raw content is used only for immediate redaction and size bucketing.
         * @returns A safe text record with either interface copy or an explicit redaction/omission placeholder.
         */
        text(node) {
          const value = node.textContent || "";
          const { content, redaction } = node.parentElement ? this.privacy.regions.classify(node.parentElement) : { content: "interface" };
          let safe = this.privacy.textNode(node, content);
          if (content !== "interface" && value.trim()) this.redacted++;
          if (content === "interface" && (safe.length > this.limits.labelCharacters || this.labels + safe.length > this.limits.totalLabelCharacters)) {
            safe = "[interface text omitted: label budget]";
            this.omissions["label-limit"] = (this.omissions["label-limit"] || 0) + 1;
          } else if (content === "interface") this.labels += safe.length;
          const copy = {
            kind: "text",
            ref: `n${++this.nextRef}`,
            content,
            ...redaction ? { redaction } : {},
            value: safe,
            size: !value.trim() ? "empty" : value.length <= 32 ? "short" : value.length <= 180 ? "medium" : "long"
          };
          this.textSources.set(copy, node);
          return copy;
        }
        /** Reconcile late identity/reference discoveries and moved nodes without granting permanent public provenance to old labels. */
        reconcilePrivacy() {
          var _a;
          for (const source of this.elementSources.values()) {
            if (performance.now() >= this.deadline) {
              this.omissions["redaction-time-limit"] = 1;
              return;
            }
            if (source.isConnected) this.privacy.remember(source);
          }
          this.attributes.reconcile(this.deadline);
          for (const [copy, source] of this.elementSources) {
            if (performance.now() >= this.deadline) {
              this.omissions["redaction-time-limit"] = 1;
              return;
            }
            if (!source.isConnected || copy.redaction && copy.redaction.reason !== "private-reference")
              continue;
            const { content, redaction } = this.privacy.regions.classify(source);
            copy.content = content;
            if (redaction) copy.redaction = redaction;
            else delete copy.redaction;
          }
          this.labels = 0;
          this.redacted = 0;
          delete this.omissions["label-limit"];
          const sources = Array.from(this.textSources);
          this.textSources.clear();
          for (const [copy, source] of sources) {
            if (copy.redaction && copy.redaction.reason !== "private-reference") {
              if (copy.size !== "empty") this.redacted++;
              continue;
            }
            if (!source.isConnected || performance.now() >= this.deadline) {
              if (performance.now() >= this.deadline) this.omissions["redaction-time-limit"] = 1;
              if (copy.content !== "interface" && ((_a = source.textContent) == null ? void 0 : _a.trim())) this.redacted++;
              else this.labels += copy.value.length;
              continue;
            }
            const refreshed = this.text(source);
            copy.content = refreshed.content;
            copy.value = refreshed.value;
            if (refreshed.redaction) copy.redaction = refreshed.redaction;
            else delete copy.redaction;
          }
          if (this.privacy.regions.referenceLimitReached) this.omissions["redaction-reference-limit"] = 1;
          if (this.privacy.labels.identityLimitReached) this.omissions["redaction-identity-limit"] = 1;
          if (this.privacy.labels.limitReached) this.omissions["redaction-fragment-limit"] = 1;
        }
        /**
         * Copy one region using iterative traversal, releasing the event loop between bounded batches.
         * @param element Region root selected independently of filter outcomes.
         * @returns Ordered sanitized tree, with explicit gaps wherever work limits stop traversal.
         */
        *walk(element) {
          this.nodes++;
          const root = this.shell(element);
          this.captured.set(element, root);
          const queue = [
            { source: element, copy: root, depth: 0 }
          ];
          let localNodes = 1;
          while (queue.length) {
            const entry = queue.pop();
            if (!entry) break;
            if (entry.copy.content === "excluded") {
              entry.copy.children.push(this.omit("excluded-content"));
              continue;
            }
            if (entry.depth >= this.limits.depth) {
              if (entry.source.childNodes.length) entry.copy.children.push(this.omit("depth-limit"));
              continue;
            }
            const branches = [];
            for (let child = entry.source.firstChild; child; child = child.nextSibling) {
              if (performance.now() >= this.deadline) {
                entry.copy.children.push(this.omit("time-limit"));
                return root;
              }
              if (this.nodes >= this.limits.nodes || localNodes >= this.limits.nodesPerRegion) {
                entry.copy.children.push(
                  this.omit(this.nodes >= this.limits.nodes ? "node-limit" : "region-limit")
                );
                break;
              }
              this.nodes++;
              localNodes++;
              if (child.nodeType === Node.TEXT_NODE) entry.copy.children.push(this.text(child));
              else if (child instanceof Element) {
                if (isReportUi(child)) {
                  entry.copy.children.push(this.omit("excluded-content"));
                  continue;
                }
                const copy = this.shell(child);
                this.captured.set(child, copy);
                entry.copy.children.push(copy);
                branches.push({ source: child, copy, depth: entry.depth + 1 });
              } else entry.copy.children.push(this.omit("excluded-content"));
              if (localNodes % 64 === 0) yield;
            }
            queue.push(...branches.reverse());
          }
          return root;
        }
        /** Capture a foreground report cooperatively, yielding between bounded traversal batches. */
        async region(element) {
          const steps = this.walk(element);
          let step = steps.next();
          while (!step.done) {
            await yieldSnapshotWork();
            step = steps.next();
          }
          return step.value;
        }
        /** Freeze a transition before Facebook can replace its nodes; caller supplies strict work and time limits. */
        regionNow(element) {
          const steps = this.walk(element);
          let step = steps.next();
          while (!step.done) step = steps.next();
          return step.value;
        }
      };
    }
  });

  // src/diagnostics/transition-snapshot.ts
  function captureTransitionSnapshot(post, deadline) {
    const start = performance.now();
    const limits2 = {
      ...snapshotLimits,
      nodes: 256,
      nodesPerRegion: 256,
      depth: 24,
      regions: 1,
      references: 8,
      attributes: 1024,
      totalLabelCharacters: 1024,
      discoveryNodes: 256
    };
    const capture = new DomCapture(limits2, false, deadline);
    const walker = post.ownerDocument.createTreeWalker(post, NodeFilter.SHOW_ELEMENT);
    let node = post;
    let seeded = 0;
    while (node && seeded < limits2.discoveryNodes && performance.now() < deadline) {
      if (node instanceof Element) capture.privacy.remember(node);
      seeded++;
      node = walker.nextNode();
    }
    const root = capture.regionNow(post);
    const ancestors = [];
    let ancestor = post.parentElement;
    while (ancestor && ancestors.length < 4 && performance.now() < deadline) {
      ancestors.unshift(capture.shell(ancestor));
      ancestor = ancestor.parentElement;
    }
    const references2 = [];
    for (const pending of capture.attributes.references()) {
      if (references2.length >= limits2.references) {
        capture.omissions["reference-limit"] = capture.attributes.pending.size - references2.length;
        break;
      }
      const target = post.ownerDocument.getElementById(pending.original);
      if (!target) {
        references2.push({ id: pending.id, status: "missing", target: null });
        continue;
      }
      const existing = capture.captured.get(target);
      if (existing) {
        references2.push({ id: pending.id, status: "captured", target: null });
        continue;
      }
      if (capture.nodes >= limits2.nodes || performance.now() >= deadline) {
        references2.push({ id: pending.id, status: "budget-exceeded", target: null });
        continue;
      }
      capture.privacy.remember(target);
      references2.push({
        id: pending.id,
        status: "external",
        target: capture.regionNow(target)
      });
    }
    capture.reconcilePrivacy();
    return {
      version: 1,
      limits: limits2,
      regions: [{ ref: root.ref, selection: "target", ancestors, root }],
      references: references2,
      target: root.ref,
      coverage: {
        scope: "selected-regions",
        capturedNodes: capture.nodes,
        discoveredNodes: seeded,
        identitySeedNodes: seeded,
        retainedLabelCharacters: capture.labels,
        redactedTextNodes: capture.redacted,
        redactedAttributes: capture.attributes.redacted,
        omissions: { ...capture.omissions, ...capture.attributes.omissions },
        elapsedMs: Math.round(performance.now() - start),
        discoveryComplete: node === null,
        regionSelectionComplete: true,
        mutationsDuringCapture: 0
      },
      privacy: {
        policy: "sensitive-regions-v2",
        interfaceLabels: "automatically-sanitized",
        authoredText: "redacted",
        mediaContent: "omitted",
        identifiers: "report-local-aliases",
        classes: "report-local-aliases",
        destinations: "structural-templates"
      }
    };
  }
  var init_transition_snapshot = __esm({
    "src/diagnostics/transition-snapshot.ts"() {
      "use strict";
      init_dom_snapshot();
      init_dom_capture_tree();
    }
  });

  // src/diagnostics/post-history.ts
  function startPostHistory(document2) {
    current == null ? void 0 : current.stop();
    const recorder = new PostHistoryRecorder(document2);
    current = recorder;
    return () => {
      recorder.stop();
      if (current === recorder) current = null;
    };
  }
  function readPostHistory() {
    return (current == null ? void 0 : current.read()) || {
      version: 1,
      scope: "news-posts",
      elapsedMs: 0,
      limits: { ...limits },
      dropped: { events: 0, frames: 0, errors: 0 },
      captureMs: 0,
      events: [],
      frames: []
    };
  }
  var limits, current, PostHistoryRecorder;
  var init_post_history = __esm({
    "src/diagnostics/post-history.ts"() {
      "use strict";
      init_content_version();
      init_attributes();
      init_post_trace();
      init_transition_snapshot();
      limits = {
        events: 160,
        frames: 16,
        frameBytes: 1e6,
        ageMs: 12e4,
        nodesPerFrame: 256,
        capturesPerSecond: 4,
        captureMsPerSecond: 24,
        captureMsPerFrame: 12
      };
      current = null;
      PostHistoryRecorder = class {
        /** Bind the recorder to one document and sink; teardown releases listeners and all retained sanitized data. */
        constructor(document2) {
          this.document = document2;
          this.ids = /* @__PURE__ */ new WeakMap();
          this.tracked = /* @__PURE__ */ new WeakMap();
          this.events = [];
          this.frames = [];
          this.nextId = 0;
          this.sequence = 0;
          this.nextFrame = 0;
          this.frameBytes = 0;
          this.dropped = { events: 0, frames: 0, errors: 0 };
          this.captureMs = 0;
          this.windowStart = 0;
          this.windowCaptures = 0;
          this.windowWork = 0;
          this.start = performance.now();
          /** Observe native details toggles only for directly owned news roots already encountered by filtering. */
          this.onToggle = (event) => {
            const target = event.target;
            if (!(target instanceof Element) || !target.matches(`details[${postAtt}]`)) return;
            for (const post of Array.from(target.children).slice(0, 32)) {
              if (!this.tracked.has(post)) continue;
              finishPostTrace(beginPostTrace(post, "caption-toggle"), "retain");
            }
          };
          this.disconnect = installPostTraceSink((post, trigger) => this.begin(post, trigger));
          document2.addEventListener("toggle", this.onToggle, true);
        }
        /** Assign opaque identities without reading, hashing or retaining source IDs, classes or content. */
        id(element) {
          if (!element) return null;
          let id = this.ids.get(element);
          if (!id) {
            id = `p${++this.nextId}`;
            this.ids.set(element, id);
          }
          return id;
        }
        /** Read only owned caption state and structural identity edges; avoid computed styles and layout flushes. */
        presentation(post) {
          const parent = post.parentElement;
          const wrapper = (parent == null ? void 0 : parent.matches(`details[${postAtt}]`)) ? parent : null;
          const position = wrapper || post;
          return {
            classified: post.hasAttribute(postAtt),
            wrapper: this.id(wrapper),
            open: !!(wrapper == null ? void 0 : wrapper.hasAttribute("open")),
            parent: this.id(position.parentElement),
            previousSibling: this.id(position.previousElementSibling)
          };
        }
        /** Expire events and frames together, so bounded history never exposes a dangling frame reference. */
        prune(now) {
          var _a, _b;
          while (this.events.length && (this.events.length > limits.events || ((_b = (_a = this.events[0]) == null ? void 0 : _a.atMs) != null ? _b : now) < now - limits.ageMs)) {
            this.events.shift();
            this.dropped.events++;
          }
          const used = new Set(this.events.map((event) => event.frame));
          this.frames = this.frames.filter((frame) => {
            if (used.has(frame.value.id)) return true;
            this.frameBytes -= frame.bytes;
            return false;
          });
        }
        /**
         * Freeze a budgeted pre-decision frame; skipped work is reported rather than silently represented as an empty tree.
         * @param post Source root sampled synchronously before filtering mutations.
         * @param id Opaque identity linking this frame to its event.
         * @param now Session-relative milliseconds used for the per-second work budget.
         * @returns Retained frame identity, or null with an explicit dropped/error counter.
         */
        capture(post, id, now) {
          if (now - this.windowStart >= 1e3) {
            this.windowStart = now;
            this.windowCaptures = 0;
            this.windowWork = 0;
          }
          if (this.windowCaptures >= limits.capturesPerSecond || this.windowWork >= limits.captureMsPerSecond) {
            this.dropped.frames++;
            return null;
          }
          this.windowCaptures++;
          const start = performance.now();
          try {
            const snapshot = captureTransitionSnapshot(
              post,
              start + Math.min(limits.captureMsPerFrame, limits.captureMsPerSecond - this.windowWork)
            );
            const frame = { id: ++this.nextFrame, post: id, snapshot };
            const bytes = JSON.stringify(frame).length * 2;
            if (bytes > limits.frameBytes) {
              this.dropped.frames++;
              return null;
            }
            while (this.frames.length >= limits.frames || this.frameBytes + bytes > limits.frameBytes) {
              const removed = this.frames.shift();
              if (!removed) break;
              this.frameBytes -= removed.bytes;
              for (const event of this.events) if (event.frame === removed.value.id) event.frame = null;
              this.dropped.frames++;
            }
            this.frames.push({ value: frame, bytes });
            this.frameBytes += bytes;
            return frame.id;
          } catch (e) {
            this.dropped.errors++;
            return null;
          } finally {
            const elapsed = performance.now() - start;
            this.windowWork += elapsed;
            this.captureMs += elapsed;
          }
        }
        /**
         * Begin only meaningful classifications or changed presentation; unchanged periodic retention creates no events or frames.
         * @param post Source root, used synchronously and weakly remembered after completion.
         * @param trigger Stable reason supplied by the filtering boundary, never a page-derived string.
         * @returns Probe completed by the caller after filtering, or null for unchanged retained presentation.
         */
        begin(post, trigger) {
          if (post.ownerDocument !== this.document) return null;
          const started = performance.now();
          const now = started - this.start;
          const before = this.presentation(post);
          const previous = this.tracked.get(post);
          if ((trigger === "retained" || trigger === "caption-toggle") && previous && JSON.stringify(previous.last) === JSON.stringify(before))
            return null;
          if (trigger === "discovered" && previous && previous.version !== null && previous.version === getContentVersion(post) && JSON.stringify(previous.last) === JSON.stringify(before))
            return null;
          this.prune(now);
          const id = this.id(post);
          if (!id) return null;
          const frame = this.capture(post, id, now);
          const decisionStart = performance.now();
          let completed = false;
          return {
            /**
             * Commit the outcome once, retaining no source node in the exported record.
             * @param action Observed filtering outcome; retained and deferred states preserve the last known matching rule.
             * @param rule Current machine rule ID, or null when the evaluation found no match.
             */
            complete: (action, rule) => {
              if (completed) return;
              completed = true;
              const after = this.presentation(post);
              this.events.push({
                sequence: ++this.sequence,
                post: id,
                atMs: Math.round(now),
                durationMs: Math.round((performance.now() - decisionStart) * 100) / 100,
                trigger,
                action,
                rule: action === "defer" || action === "retain" ? (previous == null ? void 0 : previous.rule) || null : rule,
                before: trigger === "retained" || trigger === "caption-toggle" ? (previous == null ? void 0 : previous.last) || before : before,
                after,
                frame
              });
              this.tracked.set(post, {
                last: after,
                version: getContentVersion(post),
                rule: action === "defer" || action === "retain" ? (previous == null ? void 0 : previous.rule) || null : rule
              });
              this.prune(performance.now() - this.start);
            }
          };
        }
        /**
         * Export a detached bounded value; alias remapping prevents identities correlating separate pasted reports.
         * @returns Chronological observed decisions and redacted fixtures, with explicit limits and missing-frame counts.
         */
        read() {
          this.prune(performance.now() - this.start);
          const aliases = /* @__PURE__ */ new Map();
          const alias = (value) => {
            if (value === null) return null;
            let mapped = aliases.get(value);
            if (!mapped) {
              mapped = `p${aliases.size + 1}`;
              aliases.set(value, mapped);
            }
            return mapped;
          };
          const presentation = (value) => ({
            ...value,
            wrapper: alias(value.wrapper),
            parent: alias(value.parent),
            previousSibling: alias(value.previousSibling)
          });
          return {
            version: 1,
            scope: "news-posts",
            elapsedMs: Math.round(performance.now() - this.start),
            limits: { ...limits },
            dropped: { ...this.dropped },
            captureMs: Math.round(this.captureMs * 100) / 100,
            events: this.events.map((event) => ({
              ...event,
              post: alias(event.post) || "p0",
              before: presentation(event.before),
              after: presentation(event.after)
            })),
            frames: this.frames.map(({ value }) => ({
              ...value,
              post: alias(value.post) || "p0",
              snapshot: JSON.parse(JSON.stringify(value.snapshot))
            }))
          };
        }
        /** Detach only this session's sink and listener; no private browser state or persistent data is changed. */
        stop() {
          this.disconnect();
          this.document.removeEventListener("toggle", this.onToggle, true);
          this.events = [];
          this.frames = [];
          this.tracked = /* @__PURE__ */ new WeakMap();
          this.ids = /* @__PURE__ */ new WeakMap();
        }
      };
    }
  });

  // src/diagnostics/report-encoding.ts
  async function encodeReport(data) {
    const text = JSON.stringify(data);
    if (typeof CompressionStream === "undefined") return JSON.stringify(data, null, 2);
    try {
      const compressed = new Blob([text]).stream().pipeThrough(new CompressionStream("gzip"));
      const bytes = new Uint8Array(await new Response(compressed).arrayBuffer());
      let binary = "";
      for (let offset = 0; offset < bytes.length; offset += 8192)
        binary += String.fromCharCode(...bytes.subarray(offset, offset + 8192));
      return JSON.stringify({
        format: "cmf-report",
        version: 2,
        encoding: "gzip-base64",
        data: btoa(binary)
      });
    } catch (e) {
      return JSON.stringify(data, null, 2);
    }
  }
  var init_report_encoding = __esm({
    "src/diagnostics/report-encoding.ts"() {
      "use strict";
    }
  });

  // src/core/diagnostics/report-markdown.ts
  function formatReportMarkdown(payload, summary) {
    const safeSummary = summary.replace(/\s+/g, " ").slice(0, 256).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
    let length = 3;
    const runs = /`+/g;
    let match;
    while (match = runs.exec(payload)) length = Math.max(length, match[0].length + 1);
    const fence = "`".repeat(length);
    return `<details>
<summary>${safeSummary}</summary>

${fence}json
${payload}
${fence}

</details>`;
  }
  var init_report_markdown = __esm({
    "src/core/diagnostics/report-markdown.ts"() {
      "use strict";
    }
  });

  // src/diagnostics/dom-capture.ts
  async function captureDomSnapshot(document2, options = {}) {
    var _a, _b;
    const start = performance.now();
    const limits2 = { ...snapshotLimits };
    if (options.target) limits2.nodesPerRegion = limits2.nodes;
    for (const key of Object.keys(limits2)) {
      const value = (_a = options.limits) == null ? void 0 : _a[key];
      if (typeof value === "number" && Number.isFinite(value))
        limits2[key] = Math.max(1, Math.min(limits2[key], Math.floor(value)));
    }
    let mutationsDuringCapture = 0;
    const countMutations = (records) => {
      for (const record2 of records) {
        const element = record2.target instanceof Element ? record2.target : record2.target.parentElement;
        if (element && !isReportUi(element)) mutationsDuringCapture++;
      }
    };
    const observer = typeof MutationObserver === "undefined" ? null : new MutationObserver(countMutations);
    observer == null ? void 0 : observer.observe(document2.documentElement, {
      subtree: true,
      childList: true,
      attributes: true,
      characterData: true
    });
    try {
      const capture = new DomCapture(limits2);
      const selection = await selectSnapshotRegions(
        document2,
        options.target || null,
        limits2,
        capture.privacy
      );
      const regions = [];
      for (const selected of selection.regions) {
        if (capture.nodes >= limits2.nodes) {
          capture.omit("node-limit");
          break;
        }
        const root = await capture.region(selected.element);
        const ancestors = [];
        let ancestor = selected.element.parentElement;
        while (ancestor && ancestors.length < 8) {
          ancestors.unshift(capture.shell(ancestor));
          ancestor = ancestor.parentElement;
        }
        regions.push({ ref: root.ref, selection: selected.selection, ancestors, root });
        await yieldSnapshotWork();
      }
      const references2 = [];
      for (const pending of capture.attributes.references()) {
        if (references2.length >= limits2.references) {
          capture.omissions["reference-limit"] = capture.attributes.pending.size - references2.length;
          break;
        }
        const target = document2.getElementById(pending.original);
        if (!target) {
          references2.push({ id: pending.id, status: "missing", target: null });
          continue;
        }
        const existing = capture.captured.get(target);
        if (existing) {
          references2.push({ id: pending.id, status: "captured", target: null });
          continue;
        }
        if (capture.nodes >= limits2.nodes) {
          references2.push({ id: pending.id, status: "budget-exceeded", target: null });
          continue;
        }
        const copy = await capture.region(target);
        references2.push({ id: pending.id, status: "external", target: copy });
      }
      capture.reconcilePrivacy();
      if (observer) countMutations(observer.takeRecords());
      return {
        version: 1,
        limits: limits2,
        regions,
        references: references2,
        target: options.target ? ((_b = capture.captured.get(options.target)) == null ? void 0 : _b.ref) || null : null,
        coverage: {
          scope: "selected-regions",
          capturedNodes: capture.nodes,
          discoveredNodes: selection.discovered,
          identitySeedNodes: selection.seeded,
          retainedLabelCharacters: capture.labels,
          redactedTextNodes: capture.redacted,
          redactedAttributes: capture.attributes.redacted,
          omissions: { ...capture.omissions, ...capture.attributes.omissions },
          elapsedMs: Math.round(performance.now() - start),
          discoveryComplete: selection.discoveryComplete,
          regionSelectionComplete: selection.selectionComplete,
          mutationsDuringCapture
        },
        privacy: {
          policy: "sensitive-regions-v2",
          interfaceLabels: "automatically-sanitized",
          authoredText: "redacted",
          mediaContent: "omitted",
          identifiers: "report-local-aliases",
          classes: "report-local-aliases",
          destinations: "structural-templates"
        }
      };
    } finally {
      observer == null ? void 0 : observer.disconnect();
    }
  }
  var init_dom_capture = __esm({
    "src/diagnostics/dom-capture.ts"() {
      "use strict";
      init_dom_snapshot();
      init_dom_capture_tree();
      init_dom_selection();
    }
  });

  // src/core/diagnostics/environment.ts
  function browserIdentity(userAgent) {
    var _a, _b, _c, _d;
    const products = [
      ["Edge", /(?:Edg|EdgA|EdgiOS)\/([\d.]+)/],
      ["Opera", /(?:OPR|OPiOS)\/([\d.]+)/],
      ["Firefox", /(?:Firefox|FxiOS)\/([\d.]+)/],
      ["Chrome", /(?:Chrome|CriOS)\/([\d.]+)/],
      ["Safari", /Version\/([\d.]+).*Safari\//]
    ];
    const product = products.find(([, pattern]) => pattern.test(userAgent));
    const chromium = (_a = /(?:Chrome|Chromium)\/([\d.]+)/.exec(userAgent)) == null ? void 0 : _a[1];
    const webkit = (_b = /AppleWebKit\/([\d.]+)/.exec(userAgent)) == null ? void 0 : _b[1];
    const gecko = /Gecko\//.test(userAgent) ? (_c = /rv:([\d.]+)/.exec(userAgent)) == null ? void 0 : _c[1] : void 0;
    return {
      name: (product == null ? void 0 : product[0]) || "unknown",
      version: ((_d = product == null ? void 0 : product[1].exec(userAgent)) == null ? void 0 : _d[1]) || "unknown",
      engine: chromium ? "Blink" : webkit ? "WebKit" : gecko ? "Gecko" : "unknown",
      engineVersion: chromium || webkit || gecko || "unknown",
      os: /Android/i.test(userAgent) ? "Android" : /iPhone|iPad|iPod/.test(userAgent) ? "iOS" : /Windows/.test(userAgent) ? "Windows" : /Macintosh|Mac OS X/.test(userAgent) ? "macOS" : /Linux/.test(userAgent) ? "Linux" : "unknown",
      mobile: /Mobile|Android|iPhone|iPad|iPod/.test(userAgent)
    };
  }
  function diagnosticLocale(value) {
    return value && /^[a-z]{2,3}(?:-[a-z0-9]{2,8}){0,3}$/i.test(value) ? value : "unknown";
  }
  var init_environment = __esm({
    "src/core/diagnostics/environment.ts"() {
      "use strict";
    }
  });

  // src/core/diagnostics/build-identity.ts
  var buildIdentity;
  var init_build_identity = __esm({
    "src/core/diagnostics/build-identity.ts"() {
      "use strict";
      buildIdentity = true ? "source-sha256:25131ef40533fc0082d9830d8c354ab8b5d476206bf3f04a6ea1f4fdabbcee81" : "unbundled";
    }
  });

  // src/diagnostics/serialization.ts
  function getSupportUrl() {
    const gm = typeof globalThis !== "undefined" ? globalThis.GM : void 0;
    if (gm && gm.info && gm.info.script && gm.info.script.supportURL) {
      return gm.info.script.supportURL;
    }
    return SUPPORT_URL_FALLBACK;
  }
  function getScriptInfo() {
    var _a;
    const gm = typeof globalThis !== "undefined" ? globalThis.GM : void 0;
    const script = gm && gm.info && gm.info.script ? gm.info.script : null;
    return {
      name: "FB - Clean my feeds",
      version: (script == null ? void 0 : script.version) && /^\d+(?:\.\d+){0,4}(?:[-+][a-z0-9.-]+)?$/i.test(script.version) ? script.version : "unknown",
      buildSource: getBuildSource(script),
      supportURL: getSupportUrl() === SUPPORT_URL_FALLBACK ? SUPPORT_URL_FALLBACK : "custom",
      handler: [
        "Violentmonkey",
        "Tampermonkey",
        "Greasemonkey",
        "FireMonkey",
        "ScriptCat",
        "Userscripts"
      ].find((name) => {
        var _a2;
        return name === ((_a2 = gm == null ? void 0 : gm.info) == null ? void 0 : _a2.scriptHandler);
      }) || "unknown",
      handlerVersion: ((_a = gm == null ? void 0 : gm.info) == null ? void 0 : _a.version) && /^\d+(?:\.\d+){0,4}(?:[-+][a-z0-9.-]+)?$/i.test(gm.info.version) ? gm.info.version : "unknown",
      buildIdentity
    };
  }
  function getBuildSource(script) {
    if (!script) {
      return "unknown";
    }
    const sourceUrl = script.downloadURL || script.updateURL || "";
    if (!sourceUrl) {
      return "unknown";
    }
    try {
      const url = new URL(sourceUrl);
      const repositoryPath = "/Artificial-Sweetener/facebook-clean-my-feeds/";
      if (url.hostname === "raw.githubusercontent.com" && url.pathname.startsWith(repositoryPath)) {
        const sourcePath = url.pathname.slice(repositoryPath.length);
        const fileSuffix = "/fb-clean-my-feeds.user.js";
        const refPath = sourcePath.endsWith(fileSuffix) ? sourcePath.slice(0, -fileSuffix.length) : sourcePath;
        return `github:${decodeURIComponent(refPath)}`;
      }
      if (url.hostname === "greasyfork.org" || url.hostname.endsWith(".greasyfork.org")) {
        return "greasyfork";
      }
      return "custom";
    } catch (e) {
      return "custom";
    }
  }
  function buildEnvironmentSnapshot() {
    const gm = typeof globalThis !== "undefined" ? globalThis.GM : void 0;
    return {
      browser: browserIdentity(navigator.userAgent),
      language: diagnosticLocale(navigator.language),
      languages: navigator.languages.slice(0, 8).map((value) => diagnosticLocale(value)),
      facebookLanguage: diagnosticLocale(document.documentElement.lang),
      hasGM: !!gm,
      hasGMInfo: !!(gm && gm.info),
      readyState: document.readyState,
      viewport: {
        width: window.innerWidth,
        height: window.innerHeight,
        devicePixelRatio: window.devicePixelRatio
      }
    };
  }
  function getScriptsSample(limit = 20) {
    const scripts = Array.from(document.scripts || []);
    const samples = [];
    for (const script of scripts) {
      if (samples.length >= limit) {
        break;
      }
      if (script && script.src) {
        try {
          const url = new URL(script.src, window.location.href);
          if (url.protocol === "http:" || url.protocol === "https:") {
            samples.push(
              /(^|\.)facebook\.com$/i.test(url.hostname) ? "facebook-script" : /(^|\.)fbcdn\.net$/i.test(url.hostname) ? "facebook-cdn-script" : "external-script"
            );
          } else if (url.protocol === "data:") {
            samples.push("data-script");
          } else if (url.protocol === "blob:") {
            samples.push("blob-script");
          } else if (url.protocol === "javascript:") {
            samples.push("javascript-script");
          } else if (["moz-extension:", "chrome-extension:"].includes(url.protocol)) {
            samples.push("extension-script");
          } else {
            samples.push("other-script");
          }
        } catch (e) {
          samples.push("unparseable-script");
        }
        continue;
      }
      samples.push("inline-script");
    }
    return samples;
  }
  function buildFeedSnapshot(state) {
    return {
      isNF: !!state.isNF,
      isGF: !!state.isGF,
      isVF: !!state.isVF,
      isMF: !!state.isMF,
      isSF: !!state.isSF,
      isRF: !!state.isRF,
      isPP: !!state.isPP,
      gfType: state.gfType || "",
      vfType: state.vfType || "",
      mpType: state.mpType || ""
    };
  }
  function buildSafeLocation() {
    const location = window.location || {};
    const origin = location.origin || "";
    const pathname = sanitizePathname(location.pathname || "");
    const url = `${origin}${pathname}`;
    return { url, pathname, search: "" };
  }
  var SUPPORT_URL_FALLBACK;
  var init_serialization = __esm({
    "src/diagnostics/serialization.ts"() {
      "use strict";
      init_location();
      init_environment();
      init_build_identity();
      SUPPORT_URL_FALLBACK = "https://github.com/Artificial-Sweetener/facebook-clean-my-feeds/issues";
    }
  });

  // src/diagnostics/redaction.ts
  function summarizeList(list) {
    return { count: Array.isArray(list) ? list.length : 0 };
  }
  function redactOptions(options) {
    const redacted = { ...options };
    for (const key of BLOCKED_TEXT_OPTION_KEYS) {
      if (Object.prototype.hasOwnProperty.call(redacted, key)) {
        redacted[key] = "[redacted]";
      }
    }
    Object.keys(redacted).forEach((key) => {
      if (!key || key.trim() === "") {
        delete redacted[key];
      }
    });
    return redacted;
  }
  function redactFilters(filters) {
    const redacted = { ...filters };
    for (const key of BLOCKED_TEXT_FILTER_KEYS) {
      if (Object.prototype.hasOwnProperty.call(redacted, key)) {
        redacted[key] = "[redacted]";
      }
    }
    return redacted;
  }
  function summarizeBlockedFilters(filters) {
    return {
      NF_BLOCKED_TEXT_LC: summarizeList(filters.NF_BLOCKED_TEXT_LC),
      GF_BLOCKED_TEXT_LC: summarizeList(filters.GF_BLOCKED_TEXT_LC),
      VF_BLOCKED_TEXT_LC: summarizeList(filters.VF_BLOCKED_TEXT_LC),
      MP_BLOCKED_TEXT_LC: summarizeList(filters.MP_BLOCKED_TEXT_LC),
      MP_BLOCKED_TEXT_DESCRIPTION_LC: summarizeList(filters.MP_BLOCKED_TEXT_DESCRIPTION_LC),
      PP_BLOCKED_TEXT_LC: summarizeList(filters.PP_BLOCKED_TEXT_LC)
    };
  }
  function collectSafeReasons(keyWords) {
    const safe = /* @__PURE__ */ new Set([
      "",
      "hidden",
      "Sponsored Content",
      "Survey",
      "Shares",
      "Stories | Reels | Rooms tabs list box"
    ]);
    if (!keyWords || typeof keyWords !== "object") {
      return safe;
    }
    Object.values(keyWords).forEach((value) => {
      if (typeof value === "string") {
        safe.add(value);
      } else if (Array.isArray(value)) {
        value.forEach((item) => {
          if (typeof item === "string") {
            safe.add(item);
          }
        });
      }
    });
    return safe;
  }
  function getSanitizedReason(reason, safeReasons) {
    if (!reason || reason.trim() === "") {
      return "unlabeled";
    }
    return safeReasons.has(reason) ? reason : "private-reason";
  }
  var BLOCKED_TEXT_OPTION_KEYS, BLOCKED_TEXT_FILTER_KEYS;
  var init_redaction = __esm({
    "src/diagnostics/redaction.ts"() {
      "use strict";
      BLOCKED_TEXT_OPTION_KEYS = [
        "NF_BLOCKED_TEXT",
        "GF_BLOCKED_TEXT",
        "VF_BLOCKED_TEXT",
        "MP_BLOCKED_TEXT",
        "MP_BLOCKED_TEXT_DESCRIPTION",
        "PP_BLOCKED_TEXT"
      ];
      BLOCKED_TEXT_FILTER_KEYS = [
        ...BLOCKED_TEXT_OPTION_KEYS,
        "NF_BLOCKED_TEXT_LC",
        "GF_BLOCKED_TEXT_LC",
        "VF_BLOCKED_TEXT_LC",
        "MP_BLOCKED_TEXT_LC",
        "MP_BLOCKED_TEXT_DESCRIPTION_LC",
        "PP_BLOCKED_TEXT_LC"
      ];
    }
  });

  // src/selectors/news.ts
  var newsSelectors;
  var init_news = __esm({
    "src/selectors/news.ts"() {
      "use strict";
      newsSelectors = {
        mainColumn: 'div[role="navigation"] ~ div[role="main"]',
        dialog: 'div[role="dialog"]',
        rightRail: '[role="complementary"]',
        featureContentBoundary: 'article, [role="article"], div[aria-posinset], [role="main"], [role="feed"], [role="navigation"], h4, h5, p, blockquote, [data-ad-rendering-role="profile_name"], [data-ad-rendering-role="story_message"], [data-ad-preview="message"], [data-ad-comet-preview="message"]',
        mainSurface: '[role="main"]',
        authorActions: 'button, [role="button"]',
        authorLinks: "a[href]",
        inlineAuthorAction: 'div[role="button"][tabindex="0"]',
        statefulAuthorAction: '[aria-haspopup], [aria-expanded], [aria-pressed], [aria-disabled="true"], [disabled], [aria-controls]',
        actionCaption: ":scope > span",
        actionNonCaption: 'a, button, [role="button"], svg, img, i, input, [role="img"], [role="switch"], [role="checkbox"]',
        authorSeparator: 'span[aria-hidden="true"]',
        advertisingRailHeadings: 'h1, h2, h3, h4, h5, h6, [role="heading"]',
        attributedAdLinks: "a[attributionsrc][href]",
        railHeadings: 'h1, h2, h3, h4, h5, h6, [role="heading"]',
        railFriendLinks: 'a[href*="/friends"]',
        railRequestLinks: 'a[href*="/friends/requests"]',
        railActions: 'button, [role="button"]',
        railContentBoundary: 'article, [role="article"], [role="feed"], [role="navigation"], [role="dialog"]',
        surveyButton: 'a[href*="/survey/?session="] > div[role="none"]',
        standardPost: 'article, [role="article"], div[aria-posinset]',
        sponsoredLink: 'a[href*="/ads/about/"]',
        paidDisclosureLegacy: "div:nth-child(2) > div > div:nth-child(2) > span[class] > span[id] > div:nth-child(2)",
        paidDisclosureControls: 'button, [role="button"], a[href], [role="link"]',
        paidDisclosureIdentity: '[data-ad-rendering-role="profile_name"], h4, h5',
        peopleTiles: '[data-type="hscroll-child"]',
        discoveryListItems: "ul > li",
        discoveryCaption: "span",
        discoveryActionMedia: 'svg, img, i, input, a, [role="img"]',
        peopleLinks: 'a[href][role="link"]',
        peopleActions: 'button, [role="button"]',
        promptButtons: '[data-type="hscroll-child"] button, [data-type="hscroll-child"] [role="button"]',
        promptIcons: "i, img, svg",
        peoplePostContent: '[data-ad-rendering-role="profile_name"], [data-ad-rendering-role="story_message"], [data-ad-preview="message"], [data-ad-comet-preview="message"], h4, h5, p, blockquote',
        virtualizedContainer: "div[data-virtualized]",
        nativeAdFeedItem: 'div[role="article"][aria-posinset]',
        nativeAdArticle: "article[data-ft]",
        storyShelfCandidates: 'div[role="main"] div[data-virtualized] [data-type="hscroll-child"] a[href*="/stories/"]',
        storyShelfItems: '[data-type="hscroll-child"]',
        storyShelfAuthors: "h4 a[href], h5 a[href]",
        storyShelfMedia: 'img, video, [role="img"]',
        reelShelfItems: '[data-type="hscroll-child"]',
        reelShelfContent: '[data-ad-rendering-role="profile_name"], [data-ad-rendering-role="story_message"]',
        reelShelfAuthors: "h4 a[href], h5 a[href]",
        postQueries: [
          'h3[dir="auto"] ~ div div[aria-posinset]',
          'h2[dir="auto"] ~ div div[aria-posinset]',
          'h3[dir="auto"] ~ div div[role="article"]',
          'h2[dir="auto"] ~ div div[role="article"]',
          'div[role="main"] div[aria-posinset]',
          'div[role="main"] div[role="article"]',
          'div[role="main"] div[data-virtualized] div[role="article"]',
          'h3[dir="auto"] ~ div:not([class]) > div > div > div > div > div',
          'h2[dir="auto"] ~ div:not([class]) > div > div > div > div > div',
          'div[role="feed"] > h3[dir="auto"] ~ div:not([class]) > div[data-pagelet*="FeedUnit_"] > div > div > div > div',
          'div[role="feed"] > h2[dir="auto"] ~ div:not([class]) > div[data-pagelet*="FeedUnit_"] > div > div > div > div'
        ]
      };
    }
  });

  // src/selectors/groups.ts
  var groupsSelectors;
  var init_groups = __esm({
    "src/selectors/groups.ts"() {
      "use strict";
      groupsSelectors = {
        mainColumn: 'div[role="navigation"] ~ div[role="main"]',
        groupPageMainColumn: 'div[role="main"] div[role="feed"]',
        dialog: 'div[role="dialog"]',
        feedQueryRecent: 'h2[dir="auto"] + div > div',
        feedQueryMultiple: 'div[role="feed"] > div',
        feedQuerySingle: 'div[role="feed"] > div'
      };
    }
  });

  // src/selectors/videos.ts
  var videosSelectors;
  var init_videos = __esm({
    "src/selectors/videos.ts"() {
      "use strict";
      videosSelectors = {
        mainColumn: 'div[role="navigation"] ~ div[role="main"] div[role="main"] > div > div > div > div > div',
        dialog: 'div[role="dialog"] div[role="main"]',
        feedQueries: {
          videos: ":scope > div > div:not([class]) > div",
          search: 'div[role="feed"] > div[role="article"]',
          item: 'div[id="watch_feed"] > div > div:nth-of-type(2) > div > div > div > div:nth-of-type(2) > div > div > div > div'
        },
        blockQueries: {
          videos: ":scope > div > div > div > div > div:nth-of-type(2) > div",
          search: ":scope > div > div > div > div > div > div > div:nth-of-type(2)",
          item: ":scope > div > div > div > div > div:nth-of-type(2) > div"
        }
      };
    }
  });

  // src/selectors/marketplace.ts
  var marketplaceSelectors, marketplaceListingQueries, marketplaceVirtualizedAnchorQuery, marketplaceVirtualizedListingQuery, marketplaceTextBlockQuery, marketplaceVirtualizedTextBlockQuery, marketplaceSponsoredHeadingQuery, marketplaceItemSponsoredHeadingQuery, marketplaceLegacySponsoredQuery, marketplaceSponsoredTileQuery;
  var init_marketplace = __esm({
    "src/selectors/marketplace.ts"() {
      "use strict";
      marketplaceSelectors = {
        mainColumn: 'div[role="navigation"] ~ div[role="main"]',
        dialogItem: 'div[hidden] ~ div[class*="__"] div[role="dialog"]'
      };
      marketplaceListingQueries = [
        'div[style] > div > div > span > div > div > div > div > a[href*="/marketplace/item/"]',
        'div[style] > div > div > span > div > div > div > div > a[href*="/marketplace/np/item/"]',
        'div[style] > div > span > div > div > a[href*="/marketplace/item/"]',
        'div[style] > div > span > div > div > a[href*="/marketplace/np/item/"]',
        'div[style] > div > div > span > div > div > a[href*="/marketplace/item/"]',
        'div[style] > div > div > span > div > div > a[href*="/marketplace/np/item/"]'
      ];
      marketplaceVirtualizedAnchorQuery = 'a[role="link"][aria-label][href*="/marketplace/"]';
      marketplaceVirtualizedListingQuery = `[data-virtualized] ${marketplaceVirtualizedAnchorQuery}`;
      marketplaceTextBlockQuery = ":scope > div > div:nth-of-type(2) > div";
      marketplaceVirtualizedTextBlockQuery = ":scope > div:nth-of-type(2) > div";
      marketplaceSponsoredHeadingQuery = 'div > a[href*="/ads/about/"], div > object > a[href*="/ads/about/"]';
      marketplaceItemSponsoredHeadingQuery = 'span h2 a[href*="/ads/about/"]';
      marketplaceLegacySponsoredQuery = ":scope > div > div > div > div > div > div[style] > span";
      marketplaceSponsoredTileQuery = ':scope > span > div:first-of-type > a:not([href*="marketplace"]), :scope > span > div:first-of-type > div > a:not([href*="marketplace"])';
    }
  });

  // src/selectors/profile.ts
  var profileSelectors;
  var init_profile = __esm({
    "src/selectors/profile.ts"() {
      "use strict";
      profileSelectors = {
        mainColumn: 'div[role="main"]',
        dialog: 'div[role="dialog"]',
        permalinks: 'a[href*="/posts/"], a[href*="/story.php"], a[href*="/permalink/"], a[href*="permalink.php"]'
      };
    }
  });

  // src/selectors/search.ts
  var searchSelectors;
  var init_search = __esm({
    "src/selectors/search.ts"() {
      "use strict";
      searchSelectors = {
        mainColumn: 'div[role="region"] ~ div[role="main"]',
        feed: '[role="feed"]',
        legacyPosts: ":scope > div > div"
      };
    }
  });

  // src/utils/dom.ts
  function climbUpTheTree(element, numberOfBranches = 1) {
    let current2 = element;
    let remaining = numberOfBranches;
    while (current2 && remaining > 0) {
      current2 = current2.parentNode;
      remaining -= 1;
    }
    return current2;
  }
  var init_dom = __esm({
    "src/utils/dom.ts"() {
      "use strict";
      init_post_evidence();
    }
  });

  // src/selectors/gifs.ts
  var gifSelectors;
  var init_gifs = __esm({
    "src/selectors/gifs.ts"() {
      "use strict";
      gifSelectors = {
        candidates: 'div[role="button"] > i:not([data-visualcompletion])',
        layers: ':scope > span > i[data-visualcompletion="css-img"]',
        media: "img, video",
        controls: 'button, [role="button"]',
        stateful: "[aria-haspopup], [aria-expanded], [aria-pressed], [aria-controls], [disabled]"
      };
    }
  });

  // src/dom/gif-controls.ts
  function hasGifLayers(icon) {
    const layers = Array.from(icon.querySelectorAll(gifSelectors.layers));
    const dimensions = [
      [72, 72],
      [66, 66],
      [32, 17]
    ];
    if (icon.children.length !== 3 || layers.length !== 3) return false;
    let sprite = null;
    return layers.every((layer, index) => {
      var _a;
      if (!(layer instanceof HTMLElement) || ((_a = layer.parentElement) == null ? void 0 : _a.parentElement) !== icon)
        return false;
      const size = dimensions[index];
      if (!size || layer.style.width !== `${size[0]}px` || layer.style.height !== `${size[1]}px`)
        return false;
      const image = layer.style.backgroundImage;
      if (!image || image === "none") return false;
      if (sprite === null) sprite = image;
      return image === sprite;
    });
  }
  function structuralGifMedia(control, icon, root) {
    if (control.matches(gifSelectors.stateful) || control.closest(sharedSelectors.commentContent) || !hasGifLayers(icon))
      return null;
    const boundary = root instanceof Element ? root : control.ownerDocument.documentElement;
    const evidence = getPostEvidence(boundary);
    if (!evidence.isRendered(control)) return null;
    const owner = control.closest(sharedSelectors.postOwner);
    if (owner && owner !== boundary && boundary.contains(owner)) return null;
    for (let depth = 0, parent = control.parentElement; parent && depth < 3; depth++, parent = parent.parentElement) {
      if (!boundary.contains(parent) || parent === owner) break;
      const controls = parent.querySelectorAll(gifSelectors.controls);
      if (controls.length !== 1 || controls[0] !== control) return null;
      const media = parent.querySelectorAll(gifSelectors.media);
      if (media.length > 1) return null;
      const candidate = media[0];
      if (candidate instanceof HTMLImageElement || candidate instanceof HTMLVideoElement) {
        if (!evidence.isRendered(candidate) || candidate.closest(sharedSelectors.postOwner) !== owner)
          return null;
        return candidate;
      }
      if (parent === boundary) break;
    }
    return null;
  }
  function collectGifControls(root) {
    var _a;
    const controls = /* @__PURE__ */ new Map();
    for (const icon of root.querySelectorAll(gifSelectors.candidates)) {
      const control = icon.parentElement;
      if (!control || control.hasAttribute(postAtt) || controls.has(control)) continue;
      const media = structuralGifMedia(control, icon, root);
      if (media || ((_a = control.getAttribute("aria-label")) == null ? void 0 : _a.includes("GIF")))
        controls.set(control, { control, icon, media });
    }
    return Array.from(controls.values());
  }
  function isGifMediaPlaying(media) {
    if (media instanceof HTMLVideoElement) return !media.paused && !media.ended;
    return facebookImageRendition(media.currentSrc || media.src) === "gif";
  }
  var init_gif_controls = __esm({
    "src/dom/gif-controls.ts"() {
      "use strict";
      init_attributes();
      init_post_evidence();
      init_gifs();
      init_shared();
      init_media_rendition();
    }
  });

  // src/dom/animated-gifs.ts
  function swatTheMosquitos(post) {
    if (!post || typeof post.querySelectorAll !== "function") {
      return;
    }
    for (const { control, icon: gif, media } of collectGifControls(post)) {
      if (media) {
        control.setAttribute(postAtt, "1");
        if (isGifMediaPlaying(media)) control.click();
        continue;
      }
      let parent = climbUpTheTree(gif, 2);
      let sibling = parent instanceof Element ? parent.querySelector(":scope > a") : null;
      if (!sibling) {
        parent = climbUpTheTree(gif, 3);
        sibling = parent instanceof Element ? parent.querySelector(":scope > a") : null;
      }
      if (sibling) {
        const siblingCS = window.getComputedStyle(sibling);
        control.setAttribute(postAtt, "1");
        if (siblingCS.opacity === "0") {
          control.click();
        }
      }
    }
  }
  var init_animated_gifs = __esm({
    "src/dom/animated-gifs.ts"() {
      "use strict";
      init_dom();
      init_attributes();
      init_gif_controls();
    }
  });

  // src/dom/dirty-check.ts
  function hasSizeChanged(oldValue, newValue, tolerance = 16) {
    if (oldValue === null || oldValue === void 0) {
      return true;
    }
    const oldNumber = parseInt(String(oldValue), 10);
    const newNumber = parseInt(String(newValue), 10);
    if (Number.isNaN(oldNumber) || Number.isNaN(newNumber)) {
      return true;
    }
    return Math.abs(newNumber - oldNumber) > tolerance;
  }
  function getDirtyEntry(target) {
    var _a;
    if (!target) {
      return null;
    }
    if (!dirtyTokens.has(target)) {
      dirtyTokens.set(target, { dirtyToken: 0, lastProcessedToken: -1 });
    }
    return (_a = dirtyTokens.get(target)) != null ? _a : null;
  }
  function getDirtyToken(target) {
    const entry = getDirtyEntry(target);
    return entry ? entry.dirtyToken : 0;
  }
  function hasPostChanged(post) {
    if (!post) {
      return false;
    }
    const signature = contentStamp(post);
    const previous = postSignatures.get(post);
    postSignatures.set(post, signature);
    if (previous === void 0) {
      return false;
    }
    return previous !== signature;
  }
  function trackPostSignature(post) {
    if (!post) {
      return;
    }
    postSignatures.set(post, contentStamp(post));
  }
  function revalidateTrackedPosts(root, state) {
    ignoreContentAttributes([
      state.hideAtt,
      state.showAtt,
      state.hideWithNoCaptionAtt,
      state.cssHideEl,
      state.cssHideNumberOfShares
    ]);
    if (!root) return;
    for (const post of root.querySelectorAll(`[${postAtt}]`)) {
      const previous = postSignatures.get(post);
      if (previous === void 0 || previous === contentStamp(post)) continue;
      resetPostState(post, state);
      postSignatures.delete(post);
    }
  }
  function resetPostState(post, state) {
    if (!post || !state) {
      return;
    }
    const wrapper = post.closest(`details[${postAtt}]`);
    if (wrapper && wrapper.parentNode) {
      wrapper.parentNode.insertBefore(post, wrapper);
      wrapper.remove();
    }
    const nestedWrappers = Array.from(post.querySelectorAll(`details[${postAtt}]`));
    nestedWrappers.forEach((details) => {
      var _a;
      const parent = details.parentNode;
      if (!parent) {
        return;
      }
      (_a = details.querySelector(":scope > summary")) == null ? void 0 : _a.remove();
      while (details.firstChild) {
        parent.insertBefore(details.firstChild, details);
      }
      details.remove();
    });
    const markers = [
      state.hideAtt,
      state.hideWithNoCaptionAtt,
      state.cssHideEl,
      state.cssHideNumberOfShares
    ].filter(Boolean);
    post.removeAttribute(postAtt);
    post.removeAttribute(state.showAtt);
    for (const marker of markers) post.removeAttribute(marker);
    for (const caption of post.querySelectorAll(`h6[${postAttTab}]`)) caption.remove();
    const nestedQuery = [postAttCPID, ...markers].map((marker) => `[${marker}]`).join(", ");
    for (const child of post.querySelectorAll(nestedQuery)) {
      child.removeAttribute(postAtt);
      child.removeAttribute(postAttCPID);
      for (const marker of markers) child.removeAttribute(marker);
      child.removeAttribute(state.showAtt);
    }
  }
  function markElementDirty(target) {
    const entry = getDirtyEntry(target);
    if (!entry) {
      return;
    }
    entry.dirtyToken += 1;
  }
  function markElementCleanIfUnchanged(target, token) {
    const entry = getDirtyEntry(target);
    if (!entry) {
      return;
    }
    if (entry.dirtyToken === token) {
      entry.lastProcessedToken = entry.dirtyToken;
    }
  }
  function isElementDirty(target) {
    const entry = getDirtyEntry(target);
    if (!entry) {
      return false;
    }
    return entry.dirtyToken !== entry.lastProcessedToken;
  }
  function flushDirtyRecords(target) {
    var _a;
    if (target && ((_a = observers.get(target)) == null ? void 0 : _a.takeRecords().length)) markElementDirty(target);
  }
  function ensureDirtyObserver(target) {
    if (!target || typeof MutationObserver === "undefined") {
      return null;
    }
    const existing = observers.get(target);
    if (existing) {
      return existing;
    }
    const observer = new MutationObserver(() => {
      markElementDirty(target);
    });
    observer.observe(target, {
      childList: true,
      subtree: true,
      attributes: true,
      characterData: true
    });
    observers.set(target, observer);
    activeObservers.set(target, observer);
    markElementDirty(target);
    return observer;
  }
  function releaseDirtyObservers() {
    for (const observer of activeObservers.values()) observer.disconnect();
    activeObservers.clear();
    clearContentVersions();
    observers = /* @__PURE__ */ new WeakMap();
  }
  function clearDirtyTracking() {
    releaseDirtyObservers();
    dirtyTokens = /* @__PURE__ */ new WeakMap();
    postSignatures = /* @__PURE__ */ new WeakMap();
  }
  function pruneDirtyObservers() {
    pruneContentVersions();
    for (const [target, observer] of activeObservers) {
      if (target.isConnected) continue;
      observer.disconnect();
      observers.delete(target);
      activeObservers.delete(target);
    }
  }
  var dirtyTokens, postSignatures, observers, activeObservers;
  var init_dirty_check = __esm({
    "src/dom/dirty-check.ts"() {
      "use strict";
      init_content_version();
      init_attributes();
      dirtyTokens = /* @__PURE__ */ new WeakMap();
      postSignatures = /* @__PURE__ */ new WeakMap();
      observers = /* @__PURE__ */ new WeakMap();
      activeObservers = /* @__PURE__ */ new Map();
    }
  });

  // src/dom/dusting.ts
  function doLightDusting(post, state) {
    if (!post || !state) {
      return;
    }
    let scanCount = state.scanCountStart;
    if (post[postPropDS] !== void 0) {
      scanCount = parseInt(String(post[postPropDS]), 10);
      scanCount = scanCount < state.scanCountStart ? state.scanCountStart : scanCount;
    }
    if (scanCount < state.scanCountMaxLoop) {
      const dustySpots = post.querySelectorAll('[data-0="0"]');
      if (dustySpots) {
        dustySpots.forEach((element) => {
          element.remove();
        });
      }
      scanCount += 1;
      post[postPropDS] = scanCount;
    }
  }
  function getDustingCount(post) {
    return post.cmfDusted;
  }
  var init_dusting = __esm({
    "src/dom/dusting.ts"() {
      "use strict";
      init_attributes();
    }
  });

  // src/dom/captions.ts
  function sanitizeReason(reason) {
    if (typeof reason !== "string") {
      return "";
    }
    return reason.replaceAll('"', "");
  }
  function addCaptionForHiddenPost(post, reason, marker, keyWords, attributes, state, options) {
    if (!post || !keyWords || !attributes || !state || !options) {
      return;
    }
    if (!Array.isArray(keyWords.VERBOSITY_MESSAGE)) {
      return;
    }
    if (!post.parentNode) {
      return;
    }
    const parent = post.parentElement;
    const existing = (parent == null ? void 0 : parent.matches(`details[${attributes.postAtt}]`)) ? parent : null;
    const elDetails = existing || document.createElement("details");
    let elSummary = elDetails.querySelector(":scope > summary");
    if (!elSummary) {
      elSummary = document.createElement("summary");
      elDetails.prepend(elSummary);
    }
    const caption = `${keyWords.VERBOSITY_MESSAGE[1]}${reason}`;
    if (elSummary.textContent !== caption) elSummary.textContent = caption;
    const value = marker === false ? "" : String(marker);
    if (elDetails.getAttribute(attributes.postAtt) !== value)
      elDetails.setAttribute(attributes.postAtt, value);
    if (!existing) {
      if (post.classList.length > 0) elDetails.classList.add(...post.classList);
      post.replaceWith(elDetails);
      elDetails.appendChild(post);
    }
    if (options.VERBOSITY_DEBUG) {
      if (!elDetails.hasAttribute("open")) elDetails.setAttribute("open", "");
      if (!post.hasAttribute(state.showAtt)) post.setAttribute(state.showAtt, "");
    }
  }
  function addMiniCaption(post, reason, attributes, state) {
    if (!post || !attributes || !state) {
      return;
    }
    if (!post.hasAttribute(state.hideAtt)) post.setAttribute(state.hideAtt, "");
    let elTab = post.querySelector(`:scope > h6[${attributes.postAttTab}]`);
    if (!elTab) {
      elTab = document.createElement("h6");
      elTab.setAttribute(attributes.postAttTab, "0");
      post.insertBefore(elTab, post.firstElementChild);
    }
    if (elTab.textContent !== reason) elTab.textContent = reason;
  }
  var init_captions = __esm({
    "src/dom/captions.ts"() {
      "use strict";
    }
  });

  // src/dom/hide.ts
  function hideBlock(block, link, reason, state, options, attributes) {
    if (!(block instanceof Element) || !link || !state || !options || !attributes) {
      return;
    }
    block.setAttribute(state.cssHideEl, "");
    link.setAttribute(attributes.postAtt, sanitizeReason(reason));
    if (options.VERBOSITY_DEBUG) {
      block.setAttribute(state.showAtt, "");
    }
  }
  function syncDebugVisibility(element, state, options) {
    if (!element || !state || !options) {
      return;
    }
    if (options.VERBOSITY_DEBUG) {
      if (!element.hasAttribute(state.showAtt)) element.setAttribute(state.showAtt, "");
    } else if (element.hasAttribute(state.showAtt)) {
      element.removeAttribute(state.showAtt);
    }
  }
  function hidePost(post, reason, marker, context) {
    if (!post || !context) {
      return;
    }
    const { options, keyWords, attributes, state } = context;
    if (!options || !keyWords || !attributes || !state) {
      return;
    }
    post.setAttribute(attributes.postAtt, sanitizeReason(reason));
    if (options.VERBOSITY_LEVEL !== "0" && reason !== "") {
      addCaptionForHiddenPost(post, reason, marker, keyWords, attributes, state, options);
    } else {
      post.setAttribute(state.hideAtt, "");
      if (options.VERBOSITY_DEBUG) {
        addMiniCaption(
          post,
          reason,
          {
            postAttTab: attributes.postAttTab
          },
          state
        );
        post.setAttribute(state.showAtt, "");
      }
    }
  }
  function hideFeature(post, reason, marker, context) {
    if (!post || !context) {
      return;
    }
    const { options, keyWords, state } = context;
    if (!options || !keyWords || !state) {
      return;
    }
    post.setAttribute(postAtt, sanitizeReason(reason));
    if (options.VERBOSITY_LEVEL !== "0" && reason !== "") {
      addCaptionForHiddenPost(post, reason, marker, keyWords, { postAtt }, state, options);
    } else {
      post.setAttribute(state.hideAtt, "");
      if (options.VERBOSITY_DEBUG) {
        addMiniCaption(post, reason, { postAttTab }, state);
      }
    }
  }
  function hideFeatureNoCaption(feature, reason, context) {
    if (!feature || !context) {
      return;
    }
    const { options, state } = context;
    if (!options || !state) {
      return;
    }
    const sanitized = sanitizeReason(reason);
    if (feature.getAttribute(postAtt) !== sanitized) feature.setAttribute(postAtt, sanitized);
    if (!feature.hasAttribute(state.hideWithNoCaptionAtt))
      feature.setAttribute(state.hideWithNoCaptionAtt, "");
    syncDebugVisibility(feature, state, options);
  }
  function toggleHiddenElements(state, options) {
    if (!state || !options) {
      return;
    }
    const containers = Array.from(document.querySelectorAll(`[${state.hideAtt}]`));
    const noCaptionRows = Array.from(document.querySelectorAll(`[${state.hideWithNoCaptionAtt}]`));
    const blocks = Array.from(document.querySelectorAll(`[${state.cssHideEl}]`));
    const shares = Array.from(document.querySelectorAll(`[${state.cssHideNumberOfShares}]`));
    const elements = [...containers, ...noCaptionRows, ...blocks, ...shares];
    if (options.VERBOSITY_DEBUG) {
      for (const element of elements) {
        element.setAttribute(state.showAtt, "");
      }
    } else {
      for (const element of elements) {
        element.removeAttribute(state.showAtt);
      }
    }
  }
  function toggleConsecutivesElements(ev, state) {
    if (!ev || !state) {
      return;
    }
    ev.stopPropagation();
    const elSummary = ev.target;
    if (!(elSummary instanceof Element)) return;
    const elDetails = elSummary.parentElement;
    const elPostContent = elDetails == null ? void 0 : elDetails.querySelector("div");
    if (!elDetails || !elPostContent) return;
    const cpidValue = elPostContent.getAttribute(postAttCPID);
    const collection = document.querySelectorAll(`div[${postAttCPID}="${cpidValue}"]`);
    if (elDetails.hasAttribute("open")) {
      collection.forEach((post) => {
        post.removeAttribute(state.showAtt);
      });
    } else {
      collection.forEach((post) => {
        post.setAttribute(state.showAtt, "");
      });
    }
  }
  function hideGroupPost(post, reason, marker, context) {
    if (!post || !context) {
      return;
    }
    const { options, keyWords, state } = context;
    if (!options || !keyWords || !state) {
      return;
    }
    post.setAttribute(postAtt, sanitizeReason(reason));
    if (options.VERBOSITY_LEVEL !== "0" && reason !== "") {
      const elPostContent = post.querySelector("div");
      if (!elPostContent) {
        return;
      }
      if (options.VERBOSITY_LEVEL === "1") {
        addCaptionForHiddenPost(elPostContent, reason, marker, keyWords, { postAtt }, state, options);
      } else {
        if (state.echoCount === 1) {
          addCaptionForHiddenPost(
            elPostContent,
            reason,
            marker,
            keyWords,
            { postAtt },
            state,
            options
          );
          state.echoCPID = generateRandomString();
          state.echoEl = elPostContent;
          state.echoEl.setAttribute(postAttCPID, state.echoCPID);
        } else {
          const elDetails = state.echoEl ? state.echoEl.closest("details") : null;
          if (!elDetails) {
            return;
          }
          if (state.echoCount === 2) {
            addMiniCaption(state.echoEl, reason, { postAttTab }, state);
            elDetails.addEventListener("click", (event) => toggleConsecutivesElements(event, state));
          }
          const summary = elDetails.querySelector("summary");
          if (summary && summary.lastChild) {
            summary.lastChild.textContent = `${state.echoCount}${keyWords.VERBOSITY_MESSAGE[1]}`;
          }
          addMiniCaption(elPostContent, reason, { postAttTab }, state);
          elPostContent.setAttribute(postAttCPID, state.echoCPID);
        }
      }
    } else {
      post.setAttribute(state.hideAtt, "");
      if (options.VERBOSITY_DEBUG) {
        addMiniCaption(post, reason, { postAttTab }, state);
        post.setAttribute(state.showAtt, "");
      }
    }
  }
  function hideVideoPost(post, reason, marker, context) {
    hidePost(post, reason, marker, context);
  }
  function hideNewsPost(post, reason, marker, context) {
    hidePost(post, reason, marker, context);
  }
  var init_hide = __esm({
    "src/dom/hide.ts"() {
      "use strict";
      init_random();
      init_attributes();
      init_captions();
      init_captions();
    }
  });

  // src/dom/ownership.ts
  function isOutsideExcludedRegions(element, post, bodies = []) {
    if (!post.contains(element)) return false;
    const marked = element.closest(`[${postAtt}]`);
    if (marked && marked !== post) return false;
    const authored = element.closest(sharedSelectors.authoredContent);
    if (authored && post.contains(authored)) return false;
    return !bodies.some((body) => body.contains(element));
  }
  function ownsPostElement(element, post, boundary = {}) {
    var _a;
    if (!isOutsideExcludedRegions(element, post, boundary.bodies)) return false;
    const owner = element.closest(sharedSelectors.postOwner);
    if (!owner || owner === post || !post.contains(owner)) return true;
    if (!boundary.allowArticleWrapper || post.matches(`${sharedSelectors.postOwner}, div[aria-describedby], div[data-virtualized]`))
      return false;
    const parentOwner = (_a = owner.parentElement) == null ? void 0 : _a.closest(sharedSelectors.postOwner);
    return !parentOwner || !post.contains(parentOwner);
  }
  var init_ownership = __esm({
    "src/dom/ownership.ts"() {
      "use strict";
      init_attributes();
      init_shared();
    }
  });

  // src/dom/info-boxes.ts
  function restoreDebug(box, record2) {
    if (!record2.debugApplied || box.getAttribute(record2.showAttribute) !== "") return;
    if (record2.originalShow === null) box.removeAttribute(record2.showAttribute);
    else box.setAttribute(record2.showAttribute, record2.originalShow);
    record2.debugApplied = false;
  }
  function restoreBox(box, record2) {
    if (box.getAttribute(record2.hideAttribute) === "") box.removeAttribute(record2.hideAttribute);
    if (record2.link.getAttribute(postAtt) === record2.reason) record2.link.removeAttribute(postAtt);
    restoreDebug(box, record2);
  }
  function findInfoBox(link, post, previous, state) {
    const box = climbUpTheTree(link, 5);
    if (!(box instanceof Element) || box === post || !post.contains(box)) return null;
    if (box.matches(sharedSelectors.postOwner) || box.querySelector(
      `${sharedSelectors.postOwner}, ${sharedSelectors.profileName}, ${sharedSelectors.authoredContent}, h4, h5, [role="feed"], [role="navigation"], [role="main"]`
    ))
      return null;
    const owned = previous.get(box);
    const marker = link.getAttribute(postAtt);
    const ownLink = (owned == null ? void 0 : owned.link) === link && (marker === null || marker === owned.reason);
    if (marker !== null && !ownLink) return null;
    if (box.hasAttribute(state.cssHideEl) && !owned) return null;
    const control = ownLink ? link.parentElement : link;
    if (!control || link.matches(sharedSelectors.authoredContent) || !ownsPostElement(control, post))
      return null;
    const evidence = getPostEvidence(post);
    if (owned && box.getAttribute(owned.hideAttribute) === "") {
      if (box.matches('[hidden], [aria-hidden="true"]') || !box.parentElement || !evidence.isRendered(box.parentElement) || !getPostEvidence(box).isRendered(link))
        return null;
    } else if (!evidence.isRendered(link)) return null;
    return box;
  }
  function scrubInfoBoxes(post, options, keyWords, paths, state) {
    var _a, _b;
    if (!post || !options || !keyWords || !paths || !state) return;
    const previous = (_a = ownedBoxes.get(post)) != null ? _a : /* @__PURE__ */ new Map();
    const targets = /* @__PURE__ */ new Map();
    const links = getPostEvidence(post).select("a[href]");
    for (const topic of topics) {
      const path = paths[topic];
      if (!options[topic] || !path) continue;
      for (const link of links) {
        const url = facebookUrl(link);
        if (!url || !url.pathname.startsWith(path)) continue;
        const box = findInfoBox(link, post, previous, state);
        if (box && !targets.has(box)) targets.set(box, { link, reason: keyWords[topic] });
      }
    }
    for (const [box, record2] of previous) {
      const target = targets.get(box);
      if (!target || target.link !== record2.link || record2.hideAttribute !== state.cssHideEl || record2.showAttribute !== state.showAtt) {
        restoreBox(box, record2);
        previous.delete(box);
      }
    }
    for (const [box, target] of targets) {
      const record2 = (_b = previous.get(box)) != null ? _b : {
        link: target.link,
        reason: target.reason,
        hideAttribute: state.cssHideEl,
        showAttribute: state.showAtt,
        originalShow: box.getAttribute(state.showAtt),
        debugApplied: false
      };
      if (!options.VERBOSITY_DEBUG) restoreDebug(box, record2);
      else if (box.getAttribute(state.showAtt) !== "")
        record2.originalShow = box.getAttribute(state.showAtt);
      if (box.getAttribute(state.cssHideEl) !== "" || target.link.getAttribute(postAtt) !== target.reason || options.VERBOSITY_DEBUG && box.getAttribute(state.showAtt) !== "") {
        hideBlock(box, target.link, target.reason, state, options, { postAtt });
      }
      record2.reason = target.reason;
      record2.debugApplied = !!options.VERBOSITY_DEBUG;
      previous.set(box, record2);
    }
    if (previous.size) ownedBoxes.set(post, previous);
    else ownedBoxes.delete(post);
  }
  var topics, ownedBoxes;
  var init_info_boxes = __esm({
    "src/dom/info-boxes.ts"() {
      "use strict";
      init_shared();
      init_dom();
      init_post_evidence();
      init_ownership();
      init_attributes();
      init_hide();
      topics = [
        "OTHER_INFO_BOX_CLIMATE_SCIENCE",
        "OTHER_INFO_BOX_CORONAVIRUS",
        "OTHER_INFO_BOX_SUBSCRIBE"
      ];
      ownedBoxes = /* @__PURE__ */ new WeakMap();
    }
  });

  // src/core/filters/matching.ts
  function findFirstMatch(postFullText, textValuesToFind) {
    const foundText = textValuesToFind.find((text) => postFullText.includes(text));
    return foundText !== void 0 ? foundText : "";
  }
  function findFirstMatchRegExp(postFullText, regexpTextValuesToFind) {
    for (const pattern of regexpTextValuesToFind) {
      const regex = new RegExp(pattern, "i");
      if (typeof postFullText === "string" ? regex.test(postFullText) : postFullText.some((token) => regex.test(token))) {
        return pattern;
      }
    }
    return "";
  }
  var init_matching = __esm({
    "src/core/filters/matching.ts"() {
      "use strict";
    }
  });

  // src/core/filters/classifiers/blocked-text.ts
  function findBlockedText(postText, patterns, useRegExp) {
    if (!Array.isArray(patterns) || patterns.length === 0) {
      return "";
    }
    if (useRegExp) {
      return findFirstMatchRegExp(postText, patterns);
    }
    return findFirstMatch(postText, patterns);
  }
  var init_blocked_text = __esm({
    "src/core/filters/classifiers/blocked-text.ts"() {
      "use strict";
      init_matching();
    }
  });

  // src/core/filters/text-normalize.ts
  function cleanText(text) {
    return text.normalize("NFKC");
  }
  var init_text_normalize = __esm({
    "src/core/filters/text-normalize.ts"() {
      "use strict";
    }
  });

  // src/dom/walker.ts
  function isReadableContent(element, post) {
    return !isNestedMarkedNode(element, post) && !element.closest(sharedSelectors.commentContent) && getPostEvidence(post).isRendered(element);
  }
  function countDescendants(element) {
    return element.querySelectorAll("div, span").length;
  }
  function isNestedMarkedNode(node, root) {
    if (!node || !root || typeof node.closest !== "function") {
      return false;
    }
    const markedAncestor = node.closest(`[${postAtt}]`);
    return !!markedAncestor && markedAncestor !== root;
  }
  function scanTreeForText(node, post) {
    var _a;
    const arrayTextValues = [];
    const elements = node.querySelectorAll(":scope > div, :scope > blockquote, :scope > span");
    for (const element of elements) {
      if (!isReadableContent(element, post)) {
        continue;
      }
      if (element.hasAttribute("aria-hidden") && element.getAttribute("aria-hidden") === "false") {
        continue;
      }
      const walk = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, null);
      let currentNode;
      while (currentNode = walk.nextNode()) {
        const elParent = currentNode.parentElement;
        if (!elParent) continue;
        const elParentTN = elParent.tagName.toLowerCase();
        const val = cleanText((_a = currentNode.textContent) != null ? _a : "").trim();
        if (!isReadableContent(elParent, post)) {
          continue;
        }
        if (val === "" || val.toLowerCase() === "facebook") {
          continue;
        }
        if (elParent.hasAttribute("aria-hidden") && elParent.getAttribute("aria-hidden") === "true") {
          continue;
        }
        if (elParentTN === "div" && elParent.hasAttribute("role") && elParent.getAttribute("role") === "button") {
          if (elParent.parentElement && elParent.parentElement.tagName.toLowerCase() !== "object") {
            continue;
          }
        }
        if (elParentTN === "title") {
          continue;
        }
        const elGeneric = elParent.closest('div[role="button"]');
        const elGenericDescendantsCount = elGeneric ? countDescendants(elGeneric) : 0;
        if (elGenericDescendantsCount < 2 && val.length > 1) {
          arrayTextValues.push(...val.split("\n"));
        }
      }
    }
    return [...new Set(arrayTextValues)];
  }
  function mpScanTreeForText(node, boundary = node, visualText = false) {
    var _a;
    const arrayTextValues = [];
    const evidence = getPostEvidence(boundary);
    function rendered(element) {
      if (!visualText) return evidence.isVisible(element) && evidence.isRendered(element);
      let ancestor = element;
      while (ancestor && ancestor !== boundary) {
        if (!evidence.isPainted(ancestor)) return false;
        ancestor = ancestor.parentElement;
      }
      return ancestor === boundary;
    }
    if (!rendered(node)) return arrayTextValues;
    let currentNode;
    const walk = document.createTreeWalker(node, NodeFilter.SHOW_TEXT, null);
    while (currentNode = walk.nextNode()) {
      const parent = currentNode.parentElement;
      if (!parent || !rendered(parent)) continue;
      const val = cleanText((_a = currentNode.textContent) != null ? _a : "").trim();
      if (val !== "" && val.length > 1 && val.toLowerCase() !== "facebook") {
        arrayTextValues.push(val.toLowerCase());
      }
    }
    return arrayTextValues;
  }
  function scanImagesForAltText(node, post) {
    const arrayAltTextValues = [];
    const images = node.querySelectorAll("img[alt]");
    for (const img of images) {
      if (!isReadableContent(img, post)) {
        continue;
      }
      if (img.alt.length > 0 && img.naturalWidth > 32) {
        const altText = cleanText(img.alt);
        if (!arrayAltTextValues.includes(altText)) {
          arrayAltTextValues.push(altText);
        }
      }
    }
    return arrayAltTextValues;
  }
  function extractTextContent(post, selector, maxBlocks) {
    return getPostEvidence(post).readText(
      `${maxBlocks}|${selector}`,
      () => extractBlockText(post, getPostEvidence(post).select(selector), maxBlocks)
    );
  }
  function extractFeedBlockText(post, blocks, maxBlocks) {
    return getPostEvidence(post).readText(
      `feed-blocks:${maxBlocks}`,
      () => extractBlockText(post, blocks, maxBlocks)
    );
  }
  function extractBlockText(post, blocks, maxBlocks) {
    const arrayTextValues = [];
    for (let b = 0; b < Math.min(maxBlocks, blocks.length); b++) {
      const block = blocks[b];
      if (!block) continue;
      if (isNestedMarkedNode(block, post)) {
        continue;
      }
      if (countDescendants(block) > 0) {
        arrayTextValues.push(...scanTreeForText(block, post));
        arrayTextValues.push(...scanImagesForAltText(block, post));
      }
    }
    return arrayTextValues.filter((item) => item !== "");
  }
  var init_walker = __esm({
    "src/dom/walker.ts"() {
      "use strict";
      init_post_evidence();
      init_text_normalize();
      init_attributes();
      init_shared();
    }
  });

  // src/feeds/shared/blocks.ts
  function isOwnedLayoutSignal(element, post) {
    var _a;
    if (!getPostEvidence(post).isRendered(element)) return false;
    const owner = element.closest(sharedSelectors.postOwner);
    const authoredParent = (_a = element.parentElement) == null ? void 0 : _a.closest(sharedSelectors.authoredContent);
    return (!owner || owner === post || !post.contains(owner)) && (!authoredParent || authoredParent === post || !post.contains(authoredParent));
  }
  function getSemanticBlocks(post) {
    const evidence = getPostEvidence(post);
    const profile = evidence.select(sharedSelectors.profileName).find((element) => isOwnedLayoutSignal(element, post));
    if (!profile) return null;
    const message = evidence.select(sharedSelectors.storyMessage).find((element) => isOwnedLayoutSignal(element, post));
    const contents = message ? [message] : evidence.select("img, video").filter(
      (media) => isOwnedLayoutSignal(media, post) && !media.closest(
        'h4, h5, button, [role="button"], [data-ad-rendering-role="profile_name"]'
      )
    );
    for (const content of contents) {
      const blocks = semanticBlocks(post, profile, content);
      if (blocks) return blocks;
    }
    return null;
  }
  function semanticBlocks(post, profile, message) {
    if (profile.contains(message) || message.contains(profile)) return null;
    let container = profile.parentElement;
    while (container && container !== post && !container.contains(message))
      container = container.parentElement;
    if (!container || !container.contains(message)) return null;
    const children = Array.from(container.children);
    const headerIndex = children.findIndex((child) => child.contains(profile));
    const messageIndex = children.findIndex((child) => child.contains(message));
    if (headerIndex < 0 || messageIndex <= headerIndex) return null;
    return children.slice(headerIndex).filter((block) => getPostEvidence(post).isRendered(block));
  }
  function getNewsBlocks(post) {
    const evidence = getPostEvidence(post);
    const cached2 = cachedBlocks.get(evidence);
    if (cached2) return cached2;
    const semantic = getSemanticBlocks(post);
    if (semantic) {
      cachedBlocks.set(evidence, semantic);
      return semantic;
    }
    let query = "div[aria-posinset] > div > div > div > div > div > div > div > div, div[aria-describedby] > div > div > div > div > div > div > div > div";
    let blocks = evidence.select(query).filter((block) => evidence.isRendered(block));
    if (blocks.length <= 1) {
      query = "div[aria-posinset] > div > div > div > div > div > div > div > div > div, div[aria-describedby] > div > div > div > div > div > div > div > div > div";
      blocks = evidence.select(query).filter((block) => evidence.isRendered(block));
    }
    const selected = blocks.length > 1 ? blocks : evidence.select(query);
    cachedBlocks.set(evidence, selected);
    return selected;
  }
  function getGroupsBlocks(post) {
    return getNewsBlocks(post);
  }
  var cachedBlocks;
  var init_blocks = __esm({
    "src/feeds/shared/blocks.ts"() {
      "use strict";
      init_post_evidence();
      init_shared();
      cachedBlocks = /* @__PURE__ */ new WeakMap();
    }
  });

  // src/feeds/shared/blocked-text.ts
  function findNewsBlockedText(post, options, filters) {
    if (!post || !options || !filters) {
      return "";
    }
    const postTexts = extractFeedBlockText(post, getNewsBlocks(post), 3).join(" ");
    const useRegExp = options.NF_BLOCKED_RE;
    return findBlockedText(
      useRegExp ? postTexts : postTexts.toLowerCase(),
      useRegExp ? filters.NF_BLOCKED_TEXT : filters.NF_BLOCKED_TEXT_LC,
      useRegExp
    );
  }
  function findGroupsBlockedText(post, options, filters) {
    if (!post || !options || !filters) {
      return "";
    }
    const postTexts = extractFeedBlockText(post, getGroupsBlocks(post), 3).join(" ");
    const useRegExp = options.GF_BLOCKED_RE;
    return findBlockedText(
      useRegExp ? postTexts : postTexts.toLowerCase(),
      useRegExp ? filters.GF_BLOCKED_TEXT : filters.GF_BLOCKED_TEXT_LC,
      useRegExp
    );
  }
  function findVideosBlockedText(post, options, filters, queryBlocks) {
    if (!post || !options || !filters || !queryBlocks) {
      return "";
    }
    const postTexts = extractTextContent(post, queryBlocks, 1).join(" ");
    const useRegExp = options.VF_BLOCKED_RE;
    return findBlockedText(
      useRegExp ? postTexts : postTexts.toLowerCase(),
      useRegExp ? filters.VF_BLOCKED_TEXT : filters.VF_BLOCKED_TEXT_LC,
      useRegExp
    );
  }
  function findProfileBlockedText(post, options, filters) {
    if (!post || !options || !filters) {
      return "";
    }
    const postTexts = extractFeedBlockText(post, getNewsBlocks(post), 3).join(" ");
    const useRegExp = options.PP_BLOCKED_RE;
    return findBlockedText(
      useRegExp ? postTexts : postTexts.toLowerCase(),
      useRegExp ? filters.PP_BLOCKED_TEXT : filters.PP_BLOCKED_TEXT_LC,
      useRegExp
    );
  }
  var init_blocked_text2 = __esm({
    "src/feeds/shared/blocked-text.ts"() {
      "use strict";
      init_blocked_text();
      init_walker();
      init_blocks();
    }
  });

  // src/feeds/shared/animated-gifs.ts
  function hasNewsAnimatedGifContent(post, keyWords) {
    if (!post || !keyWords) {
      return "";
    }
    const postBlocks = getNewsBlocks(post);
    if (postBlocks.length >= 2) {
      const contentBlock = postBlocks[1];
      if (!contentBlock) return "";
      const animatedGIFs = collectGifControls(contentBlock);
      return animatedGIFs.length > 0 ? keyWords.GF_ANIMATED_GIFS_POSTS : "";
    }
    return "";
  }
  function hasGroupsAnimatedGifContent(post, keyWords) {
    if (!post || !keyWords) {
      return "";
    }
    const postBlocks = getGroupsBlocks(post);
    if (postBlocks.length >= 2) {
      const contentBlock = postBlocks[1];
      if (!contentBlock) return "";
      const animatedGIFs = collectGifControls(contentBlock);
      return animatedGIFs.length > 0 ? keyWords.GF_ANIMATED_GIFS_POSTS : "";
    }
    return "";
  }
  var init_animated_gifs2 = __esm({
    "src/feeds/shared/animated-gifs.ts"() {
      "use strict";
      init_gif_controls();
      init_blocks();
    }
  });

  // src/i18n/disclosure-labels.ts
  var disclosureLabels;
  var init_disclosure_labels = __esm({
    "src/i18n/disclosure-labels.ts"() {
      "use strict";
      disclosureLabels = {
        en: ["Ad", "AI info", "Visit Meta AI|Meta AI branding", "Try Meta AI|Free AI creation tools"],
        ar: [
          "إعلان",
          "معلومات الذكاء الاصطناعي|معلومات عن الذكاء الاصطناعي",
          "زيارة Meta AI|علامة Meta AI التجارية",
          "جرّب Meta AI|أدوات إنشاء مجانية بالذكاء الاصطناعي"
        ],
        bg: [
          "Реклама",
          "Информация за AI|Информация за ИИ",
          "Посетете Meta AI|Брандиране на Meta AI",
          "Изпробвайте Meta AI|Безплатни инструменти за създаване с AI"
        ],
        cs: [
          "Reklama",
          "Informace o AI",
          "Navštívit Meta AI|Značka Meta AI",
          "Vyzkoušejte Meta AI|Bezplatné nástroje pro tvorbu s AI"
        ],
        de: [
          "Anzeige|Werbung",
          "KI-Info|KI-Informationen",
          "Meta AI besuchen|Meta AI-Branding",
          "Meta AI ausprobieren|Kostenlose KI-Kreativtools"
        ],
        el: [
          "Διαφήμιση",
          "Πληροφορίες AI|Πληροφορίες τεχνητής νοημοσύνης",
          "Επισκεφτείτε το Meta AI|Επωνυμία Meta AI",
          "Δοκιμάστε το Meta AI|Δωρεάν εργαλεία δημιουργίας AI"
        ],
        es: [
          "Anuncio",
          "Información de IA|Información sobre IA",
          "Visitar Meta AI|Marca de Meta AI",
          "Prueba Meta AI|Herramientas gratuitas de creación con IA"
        ],
        fi: [
          "Mainos",
          "Tekoälytiedot|Tietoja tekoälystä",
          "Siirry Meta AI:hin|Meta AI -brändäys",
          "Kokeile Meta AI:ta|Maksuttomat tekoälyluontityökalut"
        ],
        fr: [
          "Publicité|Pub",
          "Infos IA|Informations sur l’IA|Informations sur l'IA",
          "Visiter Meta AI|Marque Meta AI",
          "Essayez Meta AI|Outils de création IA gratuits"
        ],
        he: [
          "מודעה",
          "מידע על AI|מידע על בינה מלאכותית",
          "ביקור ב-Meta AI|מיתוג Meta AI",
          "נסו את Meta AI|כלי יצירה חינמיים עם בינה מלאכותית"
        ],
        id: [
          "Iklan",
          "Info AI",
          "Kunjungi Meta AI|Branding Meta AI",
          "Coba Meta AI|Alat kreasi AI gratis"
        ],
        it: [
          "Inserzione|Pubblicità",
          "Informazioni sull'IA|Informazioni sull’IA",
          "Visita Meta AI|Branding di Meta AI",
          "Prova Meta AI|Strumenti di creazione IA gratuiti"
        ],
        ja: [
          "広告",
          "AI情報|AIに関する情報",
          "Meta AIにアクセス|Meta AIのブランド",
          "Meta AIを試す|無料のAI作成ツール"
        ],
        lv: [
          "Reklāma",
          "MI informācija|Informācija par MI",
          "Apmeklēt Meta AI|Meta AI zīmols",
          "Izmēģiniet Meta AI|Bezmaksas MI satura veidošanas rīki"
        ],
        nl: [
          "Advertentie",
          "AI-info|AI-informatie",
          "Meta AI bezoeken|Meta AI-branding",
          "Probeer Meta AI|Gratis AI-creatietools"
        ],
        pl: [
          "Reklama",
          "Informacje o AI|Informacje o sztucznej inteligencji",
          "Odwiedź Meta AI|Marka Meta AI",
          "Wypróbuj Meta AI|Bezpłatne narzędzia do tworzenia z AI"
        ],
        pt: [
          "Anúncio",
          "Informações de IA|Informações sobre IA",
          "Visitar Meta AI|Marca da Meta AI",
          "Experimenta a Meta AI|Experimente a Meta AI|Ferramentas gratuitas de criação com IA"
        ],
        ru: [
          "Реклама",
          "Информация об ИИ",
          "Посетить Meta AI|Брендинг Meta AI",
          "Попробуйте Meta AI|Бесплатные инструменты для творчества с ИИ"
        ],
        tr: [
          "Reklam",
          "Yapay zeka bilgisi|Yapay zekâ bilgisi",
          "Meta AI'ı ziyaret et|Meta AI markası",
          "Meta AI'ı dene|Ücretsiz yapay zeka oluşturma araçları"
        ],
        uk: [
          "Реклама",
          "Інформація про ШІ",
          "Відвідати Meta AI|Брендинг Meta AI",
          "Спробуйте Meta AI|Безкоштовні інструменти для творчості зі ШІ"
        ],
        vi: [
          "Quảng cáo",
          "Thông tin về AI|Thông tin AI",
          "Truy cập Meta AI|Thương hiệu Meta AI",
          "Dùng thử Meta AI|Công cụ sáng tạo AI miễn phí"
        ],
        "zh-Hans": [
          "广告",
          "AI 信息|AI信息|人工智能信息",
          "访问 Meta AI|Meta AI 品牌",
          "试用 Meta AI|免费 AI 创作工具"
        ],
        "zh-Hant": [
          "廣告",
          "AI 資訊|AI資訊|人工智慧資訊",
          "造訪 Meta AI|Meta AI 品牌",
          "試用 Meta AI|免費 AI 創作工具"
        ]
      };
    }
  });

  // src/core/filters/disclosure-labels.ts
  function normalize(text) {
    return text.normalize("NFKC").replace(/[\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g, "").replace(/\s+/g, " ").trim().toLowerCase();
  }
  function matchesDisclosureLabel(text, kind) {
    var _a;
    return ((_a = labels.get(kind)) == null ? void 0 : _a.has(normalize(text))) === true;
  }
  function containsMetaAiCopy(text) {
    const normalized = normalize(text);
    return Array.from(labels.get("metaAiCopy") || []).some(
      (label) => label !== "" && normalized.includes(label)
    );
  }
  function matchesSponsoredLabel(text) {
    return sponsorshipLabels.has(normalize(text)) || matchesDisclosureLabel(text, "ad");
  }
  var kinds, labels, sponsorshipLabels;
  var init_disclosure_labels2 = __esm({
    "src/core/filters/disclosure-labels.ts"() {
      "use strict";
      init_i18n();
      init_disclosure_labels();
      kinds = ["ad", "aiInfo", "metaAiBrand", "metaAiCopy"];
      labels = new Map(
        kinds.map((kind, index) => [
          kind,
          new Set(
            Object.values(disclosureLabels).flatMap(
              (values) => (values[index] || "").split("|").map(normalize)
            )
          )
        ])
      );
      sponsorshipLabels = new Set(
        Object.values(translations).flatMap(
          (catalog24) => [catalog24.SPONSORED, catalog24.SPONSORED_EXTRA].filter((label) => typeof label === "string").map(normalize)
        )
      );
    }
  });

  // src/dom/svg-text.ts
  function readSvgText(graphic, post) {
    const evidence = getPostEvidence(post);
    let results = cache.get(evidence);
    if (!results) {
      results = /* @__PURE__ */ new WeakMap();
      cache.set(evidence, results);
    }
    if (results.has(graphic)) return results.get(graphic) || null;
    const active = /* @__PURE__ */ new Set();
    const textElements = /* @__PURE__ */ new Set();
    let nodes = 0;
    let characters = 0;
    const control = graphic.closest('a, button, [role="button"], [role="link"]');
    function read(element) {
      var _a;
      if (++nodes > 128 || active.has(element) || element.namespaceURI !== svgNamespace || !supportedTags.has(element.localName))
        return null;
      if (!evidence.isPainted(element)) return "";
      if (element.closest(`${sharedSelectors.authoredContent}, ${sharedSelectors.profileName}`))
        return null;
      const owner = element.closest(sharedSelectors.postOwner);
      const ownerControl = element.closest('a, button, [role="button"], [role="link"]');
      if (owner && owner !== post || ownerControl && ownerControl !== control) return null;
      active.add(element);
      let text2 = "";
      if (element.localName === "use") {
        const href = (_a = element.getAttribute("href")) != null ? _a : element.getAttribute("xlink:href");
        if (!href || !/^#[^\s#]{1,512}$/.test(href)) return null;
        const target = evidence.referenceTarget(href.slice(1));
        if (!target) return null;
        const resolved = read(target);
        if (resolved === null) return null;
        text2 = resolved;
      } else {
        for (const child of Array.from(element.childNodes)) {
          if (++nodes > 128) return null;
          if (child instanceof Element) {
            const resolved = read(child);
            if (resolved === null) return null;
            text2 += resolved;
          } else if (child.nodeType === Node.TEXT_NODE) {
            const value = child.textContent || "";
            if (value.trim() && !["text", "tspan"].includes(element.localName)) return null;
            if (["text", "tspan"].includes(element.localName)) {
              characters += value.length;
              if (characters > 256) return null;
              text2 += value;
              textElements.add(element);
            }
          }
        }
      }
      active.delete(element);
      return text2;
    }
    const text = read(graphic);
    const result = (text == null ? void 0 : text.trim()) ? { text, textElements: Array.from(textElements) } : null;
    results.set(graphic, result);
    return result;
  }
  var cache, svgNamespace, supportedTags;
  var init_svg_text = __esm({
    "src/dom/svg-text.ts"() {
      "use strict";
      init_post_evidence();
      init_shared();
      cache = /* @__PURE__ */ new WeakMap();
      svgNamespace = "http://www.w3.org/2000/svg";
      supportedTags = /* @__PURE__ */ new Set(["svg", "g", "symbol", "use", "text", "tspan"]);
    }
  });

  // src/feeds/shared/svg-disclosure.ts
  function getSvgDisclosure(control, post) {
    var _a;
    if (!control.querySelector("svg")) return null;
    const evidence = getPostEvidence(post);
    let results = cache2.get(evidence);
    if (!results) {
      results = /* @__PURE__ */ new WeakMap();
      cache2.set(evidence, results);
    }
    if (results.has(control)) return results.get(control) || null;
    const url = facebookUrl(control);
    const blocks = getNewsBlocks(post);
    const name = control.getAttribute("aria-label");
    let result = null;
    if (control.matches("a[href]") && (url == null ? void 0 : url.searchParams.get("__cft__[0]")) && !url.pathname.startsWith("/groups/") && !url.searchParams.has("section_header_type") && !control.hasAttribute("aria-labelledby") && (!name || matchesSponsoredLabel(name)) && (control.closest("h4, h5") || ((_a = blocks[0]) == null ? void 0 : _a.contains(control))) && ownsPostElement(control, post, { bodies: blocks.slice(1) }) && evidence.isRendered(control)) {
      for (const graphic of evidence.select("svg", control).slice(0, 16)) {
        if (graphic.closest('a, button, [role="button"], [role="link"]') !== control || !evidence.isRendered(graphic) || graphic.hasAttribute("aria-labelledby"))
          continue;
        const graphicName = graphic.getAttribute("aria-label");
        if (graphicName && !matchesSponsoredLabel(graphicName)) continue;
        const resolved = readSvgText(graphic, post);
        if (resolved && matchesSponsoredLabel(resolved.text)) {
          result = resolved;
          break;
        }
      }
    }
    results.set(control, result);
    return result;
  }
  var cache2;
  var init_svg_disclosure = __esm({
    "src/feeds/shared/svg-disclosure.ts"() {
      "use strict";
      init_disclosure_labels2();
      init_ownership();
      init_post_evidence();
      init_svg_text();
      init_blocks();
      cache2 = /* @__PURE__ */ new WeakMap();
    }
  });

  // src/feeds/shared/sponsored-names.ts
  function createSponsoredScope(post) {
    return { dom: getPostEvidence(post), names: /* @__PURE__ */ new Map() };
  }
  function isOwnedControl(control, post, bodies, evidence) {
    return ownsPostElement(control, post, { bodies, allowArticleWrapper: true }) && evidence.isRendered(control);
  }
  function hasSponsoredName(control, post, bodies, scope) {
    const cached2 = scope.names.get(control);
    if (cached2 !== void 0) return cached2;
    const result = readSponsoredName(control, post, bodies, scope);
    scope.names.set(control, result);
    return result;
  }
  function readSponsoredName(control, post, bodies, scope) {
    const ariaLabel = control.getAttribute("aria-label");
    if (ariaLabel) return matchesSponsoredLabel(ariaLabel);
    const labelIds = control.getAttribute("aria-labelledby");
    if (labelIds) {
      const labels2 = scope.dom.referencedLabels(control).map(
        (label) => label && post.contains(label) && !label.contains(control) && isOwnedControl(label, post, bodies, scope.dom) ? label : null
      );
      if (labels2.every((label) => label !== null)) {
        return matchesSponsoredLabel(
          labels2.map((label) => label ? scope.dom.labelText(label) : "").join(" ")
        );
      }
      return false;
    }
    return [scope.dom.visibleText(control), control.getAttribute("title") || ""].some(
      (label) => matchesSponsoredLabel(label)
    ) || hasSponsoredGraphicName(control, post, bodies, scope);
  }
  function hasSponsoredGraphicName(control, post, bodies, scope) {
    return scope.dom.select("svg[aria-label], svg[aria-labelledby], span[aria-labelledby]", control).slice(0, 16).some((graphic) => {
      var _a, _b;
      if (!isOwnedControl(graphic, post, bodies, scope.dom) || graphic.closest('a, button, [role="button"], [role="link"]') !== control || graphic.closest('[hidden], [aria-hidden="true"]') || !scope.dom.isVisible(graphic) || graphic.localName === "span" && (graphic.childElementCount !== 1 || ((_a = graphic.firstElementChild) == null ? void 0 : _a.localName) !== "svg"))
        return false;
      const ariaLabel = graphic.getAttribute("aria-label");
      if (ariaLabel) return matchesSponsoredLabel(ariaLabel);
      const ids = (_b = graphic.getAttribute("aria-labelledby")) == null ? void 0 : _b.trim().split(/\s+/);
      if (!(ids == null ? void 0 : ids.length)) return false;
      const labels2 = scope.dom.referencedLabels(graphic).map((label) => {
        if (!label || label.contains(control) || label.contains(post)) return null;
        if (post.contains(label))
          return isOwnedControl(label, post, bodies, scope.dom) ? label : null;
        return label.localName === "span" && label.childElementCount === 0 && !label.closest(
          `${sharedSelectors.authoredContent}, ${sharedSelectors.postOwner}, a, button, [role="link"], [role="button"]`
        ) ? label : null;
      });
      return labels2.every((label) => label !== null) && matchesSponsoredLabel(
        labels2.map((label) => label ? scope.dom.labelText(label) : "").join(" ")
      );
    });
  }
  function hasSponsoredCorroboration(link, post, bodies, scope) {
    if (hasSponsoredName(link, post, bodies, scope)) return true;
    const header = link.closest("h4, h5");
    return !!header && post.contains(header) && scope.dom.select('a, button, [role="button"], [role="link"]', header).some(
      (control) => control !== link && isOwnedControl(control, post, bodies, scope.dom) && hasSponsoredName(control, post, bodies, scope)
    );
  }
  var init_sponsored_names = __esm({
    "src/feeds/shared/sponsored-names.ts"() {
      "use strict";
      init_ownership();
      init_post_evidence();
      init_disclosure_labels2();
      init_shared();
    }
  });

  // src/feeds/shared/sponsored-native-article.ts
  function hasSponsoredAdMetadata(article) {
    const metadata = article.getAttribute("data-ft");
    if (metadata === '{"ei":"sponsored_ad"') return true;
    if (!metadata) return false;
    try {
      const parsed = JSON.parse(metadata);
      return parsed !== null && typeof parsed === "object" && "ei" in parsed && parsed.ei === "sponsored_ad";
    } catch (e) {
      return false;
    }
  }
  function ownsNativeAdDisclosure(link, post, bodies) {
    var _a, _b;
    if (!isOutsideExcludedRegions(link, post, bodies)) return false;
    const owner = link.closest(sharedSelectors.postOwner);
    return owner !== null && owner !== post && post.contains(owner) && post.matches(newsSelectors.nativeAdFeedItem) && owner.matches(newsSelectors.nativeAdArticle) && ((_a = owner.parentElement) == null ? void 0 : _a.closest(sharedSelectors.postOwner)) === post && ((_b = owner.closest(newsSelectors.virtualizedContainer)) == null ? void 0 : _b.parentElement) === post && hasSponsoredAdMetadata(owner);
  }
  var init_sponsored_native_article = __esm({
    "src/feeds/shared/sponsored-native-article.ts"() {
      "use strict";
      init_ownership();
      init_news();
      init_shared();
    }
  });

  // src/feeds/shared/sponsored-header.ts
  function postToken(link) {
    const url = facebookUrl(link);
    if (!url || url.searchParams.has("section_header_type")) return "";
    const tokens = url.searchParams.getAll("__cft__[0]");
    return tokens.length === 1 ? tokens[0] || "" : "";
  }
  function startsDisclosureRow(item, author, evidence) {
    var _a;
    const separator = item.nextElementSibling;
    if (item.previousElementSibling || (separator == null ? void 0 : separator.localName) !== "span" || !separator.querySelector(sharedSelectors.metadataSeparator) || !ownsPostElement(separator, evidence.post) || !evidence.isRendered(separator))
      return false;
    let row = item.parentElement;
    while (row && row !== evidence.post && !row.contains(author)) {
      if ((_a = row.previousElementSibling) == null ? void 0 : _a.contains(author)) return true;
      row = row.parentElement;
    }
    return false;
  }
  function isDisclosureLink(link, author, evidence) {
    var _a;
    const url = facebookUrl(link);
    const item = (_a = link.parentElement) == null ? void 0 : _a.parentElement;
    return !!url && !!item && (url.pathname === "/" || url.pathname.startsWith("/ads/")) && !url.searchParams.has("__tn__") && postToken(link) === postToken(author) && link.matches(sharedSelectors.disclosureLink) && startsDisclosureRow(item, author, evidence);
  }
  var init_sponsored_header = __esm({
    "src/feeds/shared/sponsored-header.ts"() {
      "use strict";
      init_ownership();
      init_post_evidence();
      init_shared();
    }
  });

  // src/feeds/shared/sponsored-structure.ts
  function getStructuralSponsoredKind(post) {
    var _a;
    const evidence = getPostEvidence(post);
    if (cache3.has(evidence)) return (_a = cache3.get(evidence)) != null ? _a : null;
    const result = inspectStructure(post, evidence);
    cache3.set(evidence, result);
    return result;
  }
  function isOwnedSignal(element, post, evidence) {
    return ownsPostElement(element, post) && evidence.isRendered(element);
  }
  function inspectStructure(post, evidence) {
    const blocks = getNewsBlocks(post);
    const header = blocks[0];
    if (!header || blocks.length < 2) return null;
    const links = evidence.select(sharedSelectors.links, header).filter((link) => isOwnedSignal(link, post, evidence));
    const author = links.find((link) => link.closest(sharedSelectors.profileName));
    if (!author) return null;
    const token = postToken(author);
    if (!token) return null;
    const metadata = links.filter(
      (link) => !link.closest(sharedSelectors.profileName) && !link.querySelector(sharedSelectors.avatarMedia)
    );
    const disclosure = metadata.find((link) => isDisclosureLink(link, author, evidence));
    if (metadata.some(
      (link) => {
        var _a;
        return link !== disclosure && postToken(link) && (((_a = facebookUrl(link)) == null ? void 0 : _a.pathname) === "/" || link.matches(sharedSelectors.metadataLink) || link.querySelector(sharedSelectors.svgLabelGeometry));
      }
    ))
      return null;
    const authorUrl = facebookUrl(author);
    const headerMatch = disclosure && (authorUrl == null ? void 0 : authorUrl.searchParams.get("__tn__")) ? "header" : null;
    if (token.length + "__cft__[0]=".length < 311 || (authorUrl == null ? void 0 : authorUrl.pathname.startsWith("/groups/")))
      return headerMatch;
    const paid = hasPaidControl(header, author, evidence);
    if (!paid && headerMatch) return headerMatch;
    if (!paid && !disclosure) return null;
    const corroborated = links.some(
      (link) => {
        var _a;
        return link !== author && postToken(link) === token && !((_a = facebookUrl(link)) == null ? void 0 : _a.pathname.startsWith("/groups/")) && (link === disclosure || link.querySelector(sharedSelectors.avatarMedia));
      }
    );
    if (!corroborated) return headerMatch;
    const creative = blocks.slice(1).some((block) => {
      const cta = evidence.select(sharedSelectors.adCreativeCta, block).some((element) => isOwnedSignal(element, post, evidence));
      return cta && evidence.select(sharedSelectors.adCreativeMedia, block).some((media) => isOwnedSignal(media, post, evidence));
    });
    if (!creative) return headerMatch;
    if (paid) return "paid";
    return disclosure && evidence.select(sharedSelectors.svgLabelGeometry, disclosure).some((graphic) => isOwnedSignal(graphic, post, evidence)) ? "sponsored" : null;
  }
  function hasPaidControl(header, author, evidence) {
    const post = evidence.post;
    return evidence.select(sharedSelectors.paidMetadataButton, header).some((button) => {
      var _a;
      if (!isOwnedSignal(button, post, evidence) || !startsDisclosureRow(button, author, evidence) || button.matches(sharedSelectors.statefulDisclosureControl) || button.closest(sharedSelectors.authorMetadata) || ((_a = button.parentElement) == null ? void 0 : _a.closest(sharedSelectors.interactive)) || button.querySelector(
        `${sharedSelectors.disclosureNonTextContent}, ${sharedSelectors.authoredContent}`
      ))
        return false;
      const parts = Array.from(button.children).filter((part) => evidence.isRendered(part));
      return parts.length === 2 && parts.every((part) => part.localName === "span" && isOwnedSignal(part, post, evidence));
    });
  }
  var cache3;
  var init_sponsored_structure = __esm({
    "src/feeds/shared/sponsored-structure.ts"() {
      "use strict";
      init_ownership();
      init_post_evidence();
      init_shared();
      init_blocks();
      init_sponsored_header();
      cache3 = /* @__PURE__ */ new WeakMap();
    }
  });

  // src/feeds/shared/sponsored.ts
  function authoredBlocks(post, state) {
    if (state.isNF || state.isGF || state.isSF) {
      return getNewsBlocks(post).slice(1);
    }
    if (state.isVF) {
      return Array.from(
        post.querySelectorAll(
          `${videosSelectors.blockQueries.videos}, ${videosSelectors.blockQueries.search}`
        )
      );
    }
    return [];
  }
  function isSponsored(post, state) {
    return inspectSponsored(post, state).isSponsored;
  }
  function isSponsoredDisclosure(control, post) {
    if (!control.matches("a[href]")) return false;
    const url = facebookUrl(control);
    const scope = createSponsoredScope(post);
    const owner = control.closest(sharedSelectors.postOwner);
    return (url == null ? void 0 : url.pathname) === "/ads/about/" && (!owner || owner === post || !post.contains(owner)) && isOwnedControl(control, post, [], scope.dom) && Array.from(control.querySelectorAll("*")).every(
      (child) => !scope.dom.isRendered(child) || isOwnedControl(child, post, [], scope.dom)
    ) && hasSponsoredName(control, post, [], scope);
  }
  function getSponsoredDiagnostics(post, state) {
    return inspectSponsored(post, state).diagnostics;
  }
  function inspectSponsored(post, state) {
    const diagnostics = createSponsoredDiagnostics(post, state);
    if (!post || !state) return { isSponsored: false, diagnostics };
    if (state.isNF || state.isGF || state.isSF || state.isVF) {
      const kind = getStructuralSponsoredKind(post);
      if (kind === "paid") return { isSponsored: false, diagnostics };
      if (kind) {
        diagnostics.matchedBy = kind === "header" ? "header-disclosure" : "creative-structure";
        return { isSponsored: true, diagnostics };
      }
    }
    const scope = createSponsoredScope(post);
    const bodies = authoredBlocks(post, state);
    const disclosureLinks = scope.dom.select("a[href]");
    if (state.isNF && post.matches(newsSelectors.nativeAdFeedItem)) {
      const nativeDisclosureCount = disclosureLinks.filter((link) => {
        var _a;
        return ((_a = facebookUrl(link)) == null ? void 0 : _a.pathname) === "/ads/about/" && ownsNativeAdDisclosure(link, post, bodies) && scope.dom.isRendered(link);
      }).length;
      if (nativeDisclosureCount > 0) {
        diagnostics.adsAboutLinkCount = nativeDisclosureCount;
        diagnostics.matchedBy = "ads-about-native-article";
        return { isSponsored: true, diagnostics };
      }
    }
    diagnostics.adsAboutLinkCount = disclosureLinks.filter((link) => {
      const url = facebookUrl(link);
      return (url == null ? void 0 : url.pathname) === "/ads/about/" && isOwnedControl(link, post, bodies, scope.dom) && hasSponsoredName(link, post, bodies, scope);
    }).length;
    if (diagnostics.adsAboutLinkCount > 0) {
      diagnostics.matchedBy = "ads-about";
      return { isSponsored: true, diagnostics };
    }
    if ((state.isNF || state.isGF || state.isVF || state.isSF) && scope.dom.select("a[href] svg").some((graphic) => {
      const link = graphic.closest("a[href]");
      return link !== null && getSvgDisclosure(link, post) !== null;
    })) {
      diagnostics.matchedBy = "svg-disclosure";
      return { isSponsored: true, diagnostics };
    }
    const candidates = collectCftLinkCandidates(post, state, bodies, scope);
    diagnostics.cftLinks.selectedSource = candidates.selectedSource;
    diagnostics.cftLinks.selectedCount = candidates.links.length;
    diagnostics.cftLinks.rejectedForVolume = candidates.links.length >= maximumCandidateLinks;
    if (diagnostics.cftLinks.rejectedForVolume) return { isSponsored: false, diagnostics };
    const inspectedLinks = candidates.links;
    diagnostics.cftLinks.inspectedCount = inspectedLinks.length;
    inspectedLinks.forEach((link) => {
      var _a;
      const value = (_a = facebookUrl(link)) == null ? void 0 : _a.searchParams.get("__cft__[0]");
      const signatureLength = value === null || value === void 0 ? 0 : cftParam.length + value.length;
      if (signatureLength >= diagnostics.cftLinks.minimumSignatureLength) {
        diagnostics.cftLinks.meetsMinimumCount += 1;
      } else {
        diagnostics.cftLinks.belowMinimumCount += 1;
      }
    });
    const isSponsoredPost = diagnostics.cftLinks.meetsMinimumCount > 0;
    if (isSponsoredPost) diagnostics.matchedBy = "cft-link-signature";
    return { isSponsored: isSponsoredPost, diagnostics };
  }
  function collectCftLinkCandidates(post, state, bodies, scope) {
    const queries = [];
    let selectedSource = "none";
    if (state.isNF || state.isGF) {
      const link = `span > a[href*="${cftParam}"]:not([href^="/groups/"]):not([href*="section_header_type"])`;
      queries.push(`div[aria-posinset] ${link}`, `div[aria-describedby] ${link}`);
      selectedSource = "nested-wrapper";
    } else if (state.isVF) {
      queries.push(`div > div > div > div > span > span > div > a[href*="${cftParam}"]`);
      selectedSource = "video-wrapper";
    } else if (state.isSF) {
      queries.push(`div[role="article"] span > a[href*="${cftParam}"]`);
      selectedSource = "nested-article";
    }
    const isCorroboratedTrackingLink = (link) => {
      const url = facebookUrl(link);
      return url !== null && !url.pathname.startsWith("/groups/") && !url.searchParams.has("section_header_type") && url.searchParams.has("__cft__[0]") && isOwnedControl(link, post, bodies, scope.dom) && hasSponsoredCorroboration(link, post, bodies, scope);
    };
    for (const query of queries) {
      const links = scope.dom.select(query).filter(isCorroboratedTrackingLink);
      if (links.length > 0) return { links, selectedSource };
    }
    if (state.isNF || state.isGF || state.isVF || state.isSF) {
      const links = scope.dom.select("h4 a[href], h5 a[href]").filter(isCorroboratedTrackingLink);
      if (links.length) return { links, selectedSource: "semantic-header" };
    }
    return { links: [], selectedSource: "none" };
  }
  function createSponsoredDiagnostics(post, state) {
    const canMatchRoot = !!(post && typeof post.matches === "function");
    return {
      matchedBy: "none",
      adsAboutLinkCount: 0,
      rootContainer: canMatchRoot && post.matches('div[role="article"], div[aria-posinset], div[aria-describedby]'),
      rootRoleArticle: canMatchRoot && post.matches('div[role="article"]'),
      rootAriaPosinset: canMatchRoot && post.matches("div[aria-posinset]"),
      rootAriaDescribedby: canMatchRoot && post.matches("div[aria-describedby]"),
      cftLinks: {
        minimumSignatureLength: state ? state.isSF ? 250 : state.isVF ? 299 : 311 : 0,
        selectedSource: "none",
        selectedCount: 0,
        inspectedCount: 0,
        belowMinimumCount: 0,
        meetsMinimumCount: 0,
        rejectedForVolume: false
      }
    };
  }
  var cftParam, maximumCandidateLinks;
  var init_sponsored = __esm({
    "src/feeds/shared/sponsored.ts"() {
      "use strict";
      init_post_evidence();
      init_news();
      init_videos();
      init_shared();
      init_blocks();
      init_svg_disclosure();
      init_sponsored_names();
      init_sponsored_native_article();
      init_sponsored_structure();
      cftParam = "__cft__[0]=";
      maximumCandidateLinks = 10;
    }
  });

  // src/feeds/shared/shares.ts
  function hideNumberOfShares(post, state, options) {
    if (!post || !state || !options) {
      return;
    }
    const query = `div[data-visualcompletion="ignore-dynamic"] > div:not([class]) > div:not([class]) > div:not([class]) > div[class] > div:nth-of-type(1) > div > div > span > div:not([id]) > span[dir]:not([${postAtt}])`;
    const shares = post.querySelectorAll(query);
    for (const share of shares) {
      if (!ownsPostElement(share, post) || !getPostEvidence(post).isRendered(share)) continue;
      share.setAttribute(state.cssHideNumberOfShares, "");
      if (options.VERBOSITY_DEBUG) {
        share.setAttribute(state.showAtt, "");
      }
      share.setAttribute(postAtt, "Shares");
    }
  }
  function findNumberOfShares(post) {
    if (!post) {
      return 0;
    }
    const query = `div[data-visualcompletion="ignore-dynamic"] > div:not([class]) > div:not([class]) > div:not([class]) > div[class] > div:nth-of-type(1) > div > div > span > div:not([id]) > span[dir]:not([${postAtt}])`;
    return Array.from(post.querySelectorAll(query)).filter(
      (share) => ownsPostElement(share, post) && getPostEvidence(post).isRendered(share)
    ).length;
  }
  var init_shares = __esm({
    "src/feeds/shared/shares.ts"() {
      "use strict";
      init_attributes();
      init_ownership();
      init_post_evidence();
    }
  });

  // src/feeds/news-revalidation.ts
  function isUnloadedNewsPost(post) {
    var _a;
    const pending = [post];
    let visited = 0;
    let virtualized = false;
    while (pending.length) {
      const node = pending.pop();
      if (!node || ++visited > 64) return false;
      if (node.nodeType === Node.TEXT_NODE && ((_a = node.textContent) == null ? void 0 : _a.trim())) return false;
      if (!(node instanceof Element)) continue;
      if (node.parentElement === post && node.matches(`h6[${postAttTab}]`)) continue;
      if (!node.matches("div, span") || node.hasAttribute("aria-label")) return false;
      const role = node.getAttribute("role");
      if (node !== post && role && role !== "none" && role !== "presentation") return false;
      if (node.matches('div[data-virtualized="true"]')) virtualized = true;
      if (visited + pending.length + node.childNodes.length > 64) return false;
      pending.push(...Array.from(node.childNodes));
    }
    return virtualized;
  }
  function rememberHiddenNewsContent(post) {
    if (post.hasAttribute(postAtt)) hiddenNewsContent.set(post, contentStamp(post));
    else hiddenNewsContent.delete(post);
  }
  function findChangedNewsPosts(root, state) {
    ignoreContentAttributes([state.hideAtt, state.showAtt, state.hideWithNoCaptionAtt]);
    const changed = /* @__PURE__ */ new Set();
    if (!root) return changed;
    for (const post of root.querySelectorAll(`[${postAtt}]`)) {
      const previous = hiddenNewsContent.get(post);
      if (previous !== void 0 && previous !== contentStamp(post)) {
        if (isUnloadedNewsPost(post)) {
          finishPostTrace(beginPostTrace(post, "virtualized-unload"), "defer");
        } else changed.add(post);
      }
    }
    return changed;
  }
  function restoreNewsPost(post, state) {
    hiddenNewsContent.delete(post);
    for (const caption of post.querySelectorAll(`:scope > h6[${postAttTab}]`)) caption.remove();
    post.removeAttribute(postAtt);
    post.removeAttribute(state.hideAtt);
    post.removeAttribute(state.showAtt);
    const wrapper = post.parentElement;
    if (wrapper == null ? void 0 : wrapper.matches(`details[${postAtt}]`)) wrapper.replaceWith(post);
  }
  var hiddenNewsContent;
  var init_news_revalidation = __esm({
    "src/feeds/news-revalidation.ts"() {
      "use strict";
      init_post_trace();
      init_content_version();
      init_attributes();
      hiddenNewsContent = /* @__PURE__ */ new WeakMap();
    }
  });

  // src/feeds/news-stories.ts
  function isNewsStoryShelf(post) {
    var _a;
    if (!post.matches(`${newsSelectors.virtualizedContainer}, ${newsSelectors.standardPost}`) || post.closest(sharedSelectors.authoredContent) || ((_a = post.parentElement) == null ? void 0 : _a.closest(newsSelectors.standardPost)) || post.querySelector(newsSelectors.standardPost))
      return false;
    const evidence = getPostEvidence(post);
    if (evidence.select(
      `${sharedSelectors.profileName}, ${sharedSelectors.storyMessage}, ${sharedSelectors.authoredContent}`
    ).some((content) => {
      if (!evidence.isRendered(content)) return false;
      const card = content.closest(newsSelectors.storyShelfItems);
      return !card || !post.contains(card);
    }))
      return false;
    if (evidence.select(newsSelectors.storyShelfAuthors).some((author) => {
      const url = facebookUrl(author);
      return evidence.isRendered(author) && !author.closest(newsSelectors.storyShelfItems) && (!url || !url.pathname.startsWith("/stories/"));
    }))
      return false;
    const cards = /* @__PURE__ */ new Set();
    for (const link of evidence.select('a[href*="/stories/"]')) {
      const url = facebookUrl(link);
      if (!url) continue;
      if (/^\/stories\/create\/?$/.test(url.pathname)) return false;
      if (!/^\/stories\/[^/]+(?:\/[^/]+)?\/?$/.test(url.pathname)) continue;
      const card = link.closest(newsSelectors.storyShelfItems);
      if (!card || !post.contains(card) || !ownsPostElement(link, post) || !evidence.isRendered(link) || !evidence.select(newsSelectors.storyShelfMedia, link).some((media) => evidence.isRendered(media)))
        continue;
      cards.add(card);
    }
    return cards.size >= 2;
  }
  function getInlineNewsStoryShelves(posts) {
    if (!posts.length) return [];
    const candidates = /* @__PURE__ */ new Set();
    for (const link of document.querySelectorAll(newsSelectors.storyShelfCandidates)) {
      const shelf = link.closest(newsSelectors.virtualizedContainer);
      if (shelf) candidates.add(shelf);
    }
    return Array.from(candidates).filter((shelf) => {
      if (posts.some((post) => post === shelf || post.contains(shelf) || shelf.contains(post)))
        return false;
      const main = shelf.closest('[role="main"]');
      return posts.some(
        (post) => post.closest('[role="main"]') === main && Boolean(post.compareDocumentPosition(shelf) & Node.DOCUMENT_POSITION_FOLLOWING)
      ) && isNewsStoryShelf(shelf);
    });
  }
  var init_news_stories = __esm({
    "src/feeds/news-stories.ts"() {
      "use strict";
      init_post_evidence();
      init_ownership();
      init_news();
      init_shared();
    }
  });

  // src/feeds/news-discovery.ts
  function includeStoryShelves(query, posts) {
    const shelves = getInlineNewsStoryShelves(posts);
    if (!shelves.length) return { query, posts };
    const combined = [...posts, ...shelves].sort(
      (left, right) => left.compareDocumentPosition(right) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1
    );
    return {
      query: `${query}, div[role="main"] ${newsSelectors.virtualizedContainer}`,
      posts: combined
    };
  }
  function isNewsRootDirty(root, force) {
    if (!root) return false;
    const observer = ensureDirtyObserver(root);
    flushDirtyRecords(root);
    if (force || !root.hasAttribute(mainColumnAtt)) return true;
    return observer ? isElementDirty(root) : hasSizeChanged(root.getAttribute(mainColumnAtt), root.innerHTML.length);
  }
  function isNewsDirty(state) {
    const mainColumn = document.querySelector(newsSelectors.mainColumn);
    const elDialog = document.querySelector(newsSelectors.dialog);
    const force = (state == null ? void 0 : state.forceProcess) === true;
    if (state) state.noChangeCounter += 1;
    return [
      isNewsRootDirty(mainColumn, force) ? mainColumn : null,
      isNewsRootDirty(elDialog, force) ? elDialog : null
    ];
  }
  function getNewsPostDiscovery() {
    const concreteQuery = 'div[role="main"] div[aria-posinset], div[role="main"] div[role="article"]';
    const concretePosts = Array.from(document.querySelectorAll(concreteQuery)).filter((post) => {
      var _a;
      const parentPost = (_a = post.parentElement) == null ? void 0 : _a.closest(newsSelectors.standardPost);
      return !parentPost || !parentPost.closest('div[role="main"]');
    });
    if (concretePosts.length > 0) {
      const query = concretePosts.every((post) => post.hasAttribute("aria-posinset")) ? 'div[role="main"] div[aria-posinset]' : concretePosts.every((post) => post.getAttribute("role") === "article") ? 'div[role="main"] div[role="article"]' : concreteQuery;
      return includeStoryShelves(query, concretePosts);
    }
    for (const query of prioritizedNewsPostQueries) {
      const nodeList = document.querySelectorAll(query);
      if (nodeList.length > 0) {
        return includeStoryShelves(query, Array.from(nodeList));
      }
    }
    return { query: "", posts: [] };
  }
  function getCollectionOfNewsPosts() {
    return getNewsPostDiscovery().posts;
  }
  function getOrphanSponsoredNewsPosts(mainColumn) {
    if (!mainColumn || typeof mainColumn.querySelectorAll !== "function") {
      return [];
    }
    const posts = /* @__PURE__ */ new Set();
    const sponsoredLinks = mainColumn.querySelectorAll(newsSelectors.sponsoredLink);
    sponsoredLinks.forEach((link) => {
      if (link.closest(newsSelectors.standardPost)) {
        return;
      }
      const virtualizedPost = link.closest(newsSelectors.virtualizedContainer);
      if (virtualizedPost && virtualizedPost !== mainColumn && mainColumn.contains(virtualizedPost)) {
        posts.add(virtualizedPost);
      }
    });
    return Array.from(posts);
  }
  function scrubOrphanSponsoredNewsPosts(context, mainColumn) {
    if (!context) {
      return;
    }
    const { state, options, keyWords } = context;
    if (!state || !options || !keyWords) {
      return;
    }
    const posts = getOrphanSponsoredNewsPosts(mainColumn);
    posts.forEach((post) => {
      if (post.hasAttribute(postAtt) || !isSponsored(post, { isNF: true })) {
        return;
      }
      const trace = beginPostTrace(post, "discovered");
      hideNewsPost(post, keyWords.SPONSORED, true, {
        options,
        keyWords,
        attributes: {
          postAtt,
          postAttTab
        },
        state
      });
      finishPostTrace(trace, "hide", "NF_SPONSORED");
      rememberHiddenNewsContent(post);
    });
  }
  function shouldSweepNewsPosts(state, mainColumn, isMainColumnDirty) {
    if (!mainColumn) {
      return false;
    }
    if (isMainColumnDirty) {
      return true;
    }
    if (!state || typeof state.lastNewsPostSweepAt !== "number") {
      return true;
    }
    return Date.now() - state.lastNewsPostSweepAt >= newsPostSweepIntervalMs;
  }
  var newsPostSweepIntervalMs, prioritizedNewsPostQueries;
  var init_news_discovery = __esm({
    "src/feeds/news-discovery.ts"() {
      "use strict";
      init_attributes();
      init_dirty_check();
      init_post_trace();
      init_hide();
      init_news();
      init_sponsored();
      init_news_revalidation();
      init_news_stories();
      newsPostSweepIntervalMs = 750;
      prioritizedNewsPostQueries = Array.from(
        /* @__PURE__ */ new Set([
          'div[role="main"] div[aria-posinset]',
          'div[role="main"] div[role="article"]',
          ...newsSelectors.postQueries
        ])
      );
    }
  });

  // src/i18n/news-labels.ts
  var newsLabels;
  var init_news_labels = __esm({
    "src/i18n/news-labels.ts"() {
      "use strict";
      newsLabels = {
        en: [
          "Follow",
          "Join|Join group",
          "Verified|Verified account",
          "Suggested for you|Recommended for you|Suggested Pages|Pages you may like",
          "Groups you might like|Suggested groups",
          "People you may know",
          "Reels|Reels and short videos",
          "Events you may like",
          "Paid for by ______"
        ],
        ar: [
          "متابعة|تابع",
          "انضمام|انضمام إلى المجموعة",
          "تم التحقق|حساب تم التحقق منه|حساب موثّق",
          "مقترح لك|مقترحات لك|صفحات قد تعجبك",
          "مجموعات قد تعجبك|مجموعات مقترحة",
          "أشخاص قد تعرفهم",
          "ريلز|مقاطع ريلز",
          "أحداث قد تعجبك",
          "مدفوعة بواسطة ______"
        ],
        bg: [
          "Следване|Следвай",
          "Присъединяване|Присъединяване към групата",
          "Потвърден|Потвърден акаунт",
          "Предложения за вас|Страници, които може да харесате",
          "Групи, които може да харесате|Предложени групи",
          "Хора, които може би познавате",
          "Ленти|Reels",
          "Събития, които може да ви харесат",
          "Платено от ______"
        ],
        cs: [
          "Sledovat",
          "Přidat se|Přidat se ke skupině",
          "Ověřeno|Ověřený účet",
          "Navrhované pro vás|Stránky, které by se vám mohly líbit",
          "Skupiny, které by se vám mohly líbit|Navrhované skupiny",
          "Lidé, které možná znáte|Koho možná znáte",
          "Reely|Reels",
          "Události, které se vám mohou líbit",
          "Platí za to ______"
        ],
        de: [
          "Folgen",
          "Beitreten|Gruppe beitreten",
          "Verifiziert|Verifiziertes Konto",
          "Vorschläge für dich|Für dich empfohlen|Seiten, die dir gefallen könnten",
          "Gruppen, die dir gefallen könnten|Vorgeschlagene Gruppen",
          "Personen, die du kennen könntest",
          "Reels",
          "Veranstaltungen, die dir gefallen könnten|Veranstaltungen, die Ihnen gefallen könnten",
          "Finanziert von ______"
        ],
        el: [
          "Ακολούθηση|Ακολούθησε",
          "Συμμετοχή|Γίνετε μέλος",
          "Επαληθευμένος|Επαληθευμένος λογαριασμός",
          "Προτεινόμενα για εσάς|Σελίδες που μπορεί να σας αρέσουν",
          "Ομάδες που μπορεί να σας αρέσουν|Προτεινόμενες ομάδες",
          "Άτομα που ίσως γνωρίζετε",
          "Reels",
          "Εκδηλώσεις που μπορεί να σας αρέσουν",
          "Πληρωμένο από ______"
        ],
        es: [
          "Seguir",
          "Unirte|Unirse|Unirte al grupo",
          "Verificado|Cuenta verificada",
          "Sugerencias para ti|Sugerido para ti|Páginas que te pueden gustar",
          "Grupos que te pueden gustar|Grupos sugeridos",
          "Personas que quizá conozcas|Personas que quizás conozcas",
          "Reels|Reels y vídeos cortos",
          "Eventos que te pueden gustar",
          "Pagado por ______"
        ],
        fi: [
          "Seuraa",
          "Liity|Liity ryhmään",
          "Vahvistettu|Vahvistettu tili",
          "Ehdotuksia sinulle|Sivut, joista saatat pitää",
          "Ryhmät, joista saatat pitää|Ehdotetut ryhmät",
          "Ihmisiä, jotka saatat tuntea|Ihmiset, jotka saatat tuntea",
          "Kelat|Reels",
          "Tapahtumat, joista saatat pitää",
          "Maksaja ______"
        ],
        fr: [
          "Suivre|S’abonner|S'abonner",
          "Rejoindre|Rejoindre le groupe",
          "Vérifié|Compte vérifié",
          "Suggestion pour vous|Suggestions pour vous|Pages qui pourraient vous plaire",
          "Groupes qui pourraient vous plaire|Groupes suggérés",
          "Vous connaissez peut-être|Connaissez-vous...",
          "Reels|Reels et vidéos courtes",
          "Évènements qui pourraient vous intéresser",
          "Financé par ______"
        ],
        he: [
          "עקוב|מעקב",
          "הצטרף|הצטרפות לקבוצה",
          "מאומת|חשבון מאומת",
          "הצעות עבורך|דפים שאולי תאהב",
          "קבוצות שאולי תאהב|קבוצות מוצעות",
          "אנשים שאולי אתה מכיר",
          "רילס|Reels",
          "אירועים שאולי תאהבו",
          "שולם על ידי ______"
        ],
        id: [
          "Ikuti",
          "Gabung|Gabung grup",
          "Terverifikasi|Akun terverifikasi",
          "Disarankan untuk Anda|Halaman yang mungkin Anda sukai",
          "Grup yang mungkin Anda sukai|Grup yang disarankan",
          "Orang yang Mungkin Anda Kenal",
          "Reel|Reels",
          "Acara yang mungkin Anda sukai",
          "Dibayar oleh ______"
        ],
        it: [
          "Segui",
          "Iscriviti|Iscriviti al gruppo",
          "Verificato|Account verificato",
          "Contenuti suggeriti per te|Suggerimenti per te|Pagine che potrebbero piacerti",
          "Gruppi che potrebbero piacerti|Gruppi suggeriti",
          "Persone che potresti conoscere",
          "Reel|Reels",
          "Eventi che potrebbero piacerti",
          "Finanziato da ______"
        ],
        ja: [
          "フォロー|フォローする",
          "参加|グループに参加",
          "認証済み|認証済みアカウント",
          "おすすめ|おすすめのページ",
          "おすすめのグループ",
          "知り合いかも|あなたが知っているかもしれない人々",
          "リール|リール動画",
          "おすすめのイベント",
          "______ による支払い|______による支払い"
        ],
        lv: [
          "Sekot",
          "Pievienoties|Pievienoties grupai",
          "Verificēts|Verificēts konts",
          "Ieteikumi jums|Lapas, kas tev varētu patikt",
          "Grupas, kas tev varētu patikt|Ieteiktās grupas",
          "Cilvēki, kurus tu varētu pazīt",
          "Reels|Rullīši",
          "Notikumi, kas jums varētu patikt",
          "Apmaksā ______"
        ],
        nl: [
          "Volgen",
          "Lid worden|Lid worden van groep",
          "Geverifieerd|Geverifieerd account",
          "Voorgesteld voor jou|Pagina’s die je misschien leuk vindt|Pagina's die je misschien leuk vindt",
          "Groepen die je misschien leuk vindt|Voorgestelde groepen",
          "Mensen die je misschien kent",
          "Reels",
          "Evenementen die je misschien leuk vindt",
          "Betaald door ______"
        ],
        pl: [
          "Obserwuj",
          "Dołącz|Dołącz do grupy",
          "Zweryfikowano|Zweryfikowane konto",
          "Proponowane dla Ciebie|Strony, które możesz polubić",
          "Grupy, które mogą Ci się spodobać|Proponowane grupy",
          "Osoby, które możesz znać",
          "Rolki",
          "Wydarzenia, które mogą Ci się spodobać",
          "Opłacona przez ______"
        ],
        pt: [
          "Seguir",
          "Participar|Aderir|Entrar no grupo",
          "Verificado|Conta verificada",
          "Sugestões para ti|Sugestões para você|Páginas de que poderás gostar|Páginas que você pode curtir",
          "Grupos de que poderás gostar|Grupos que você pode gostar|Grupos sugeridos",
          "Pessoas que talvez conheças|Pessoas que você talvez conheça",
          "Reels|Reels e vídeos curtos",
          "Eventos que você pode gostar",
          "Financiado por ______"
        ],
        ru: [
          "Подписаться",
          "Вступить|Вступить в группу",
          "Подтверждено|Подтвержденный аккаунт",
          "Рекомендуем вам|Предлагаемое для вас|Страницы, которые могут вам понравиться",
          "Группы, которые могут вам понравиться|Рекомендуемые группы",
          "Люди, которых вы можете знать",
          "Reels|Короткие видео",
          "Мероприятия, которые вам могут понравиться",
          "Оплачено ______"
        ],
        tr: [
          "Takip Et",
          "Katıl|Gruba Katıl",
          "Doğrulanmış|Doğrulanmış Hesap",
          "Senin için önerilenler|Beğenebileceğin Sayfalar",
          "Beğenebileceğin Gruplar|Önerilen Gruplar",
          "Tanıyor olabileceğin kişiler",
          "Reels|Reels videoları",
          "İlgini çekebilecek etkinlikler",
          "______ tarafından ödendi"
        ],
        uk: [
          "Стежити|Підписатися",
          "Приєднатися|Приєднатися до групи",
          "Підтверджено|Підтверджений обліковий запис",
          "Рекомендовано для вас|Сторінки, які можуть вам сподобатися",
          "Групи, які можуть вам сподобатися|Рекомендовані групи",
          "Люди, яких ви можете знати",
          "Reels|Короткі відео",
          "Події, які можуть вам сподобатися",
          "Оплачено ______"
        ],
        vi: [
          "Theo dõi",
          "Tham gia|Tham gia nhóm",
          "Đã xác minh|Tài khoản đã xác minh",
          "Gợi ý cho bạn|Đề xuất cho bạn|Trang bạn có thể thích",
          "Nhóm bạn có thể thích|Nhóm được gợi ý",
          "Những người bạn có thể biết",
          "Reels|Thước phim",
          "Sự kiện bạn có thể thích",
          "Tài trợ bởi ______"
        ],
        "zh-Hans": [
          "关注",
          "加入|加入小组",
          "已验证|已认证|已验证账户",
          "为你推荐|推荐给你|你可能喜欢的公共主页",
          "你可能喜欢的小组|推荐小组",
          "你可能认识的人",
          "Reels|短视频",
          "您可能喜欢的活动",
          "由 ______ 付费|由______付费"
        ],
        "zh-Hant": [
          "追蹤",
          "加入|加入社團",
          "已驗證|已驗證帳號",
          "為你推薦|推薦給你|你可能會喜歡的粉絲專頁",
          "你可能會喜歡的社團|推薦社團",
          "你可能認識的人",
          "Reels|連續短片",
          "你可能感興趣的活動",
          "出資者：______"
        ]
      };
    }
  });

  // src/core/filters/labels.ts
  function normalizeLabel(text) {
    return cleanText(text).replace(/[\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g, "").replace(/\s+/g, " ").trim().toLowerCase();
  }
  function matchesNewsLabel(text, kind) {
    var _a;
    const normalized = normalizeLabel(text);
    return normalized !== "" && ((_a = labelsByKind.get(kind)) == null ? void 0 : _a.has(normalized)) === true;
  }
  function matchesNewsPaidBy(text) {
    const label = normalizeLabel(text);
    return Object.values(newsLabels).some(
      (labels2) => labels2[8].split("|").some((template) => {
        const [prefix = "", suffix = ""] = normalizeLabel(template).split("______");
        return (prefix !== "" || suffix !== "") && label.startsWith(prefix) && label.endsWith(suffix) && label.slice(prefix.length, label.length - suffix.length).trim() !== "";
      })
    );
  }
  function matchesPaidByDisclosure(text) {
    if (matchesNewsPaidBy(text)) return true;
    const separator = text.indexOf("·");
    return separator >= 0 && matchesSponsoredLabel(text.slice(0, separator)) && matchesNewsPaidBy(text.slice(separator + 1));
  }
  var labelKinds, labelsByKind;
  var init_labels = __esm({
    "src/core/filters/labels.ts"() {
      "use strict";
      init_text_normalize();
      init_news_labels();
      init_disclosure_labels2();
      labelKinds = [
        "follow",
        "join",
        "verified",
        "suggested",
        "groups",
        "people",
        "reels",
        "events"
      ];
      labelsByKind = new Map(
        labelKinds.map((kind, index) => [
          kind,
          new Set(
            Object.values(newsLabels).flatMap(
              (labels2) => (labels2[index] || "").split("|").map(normalizeLabel)
            )
          )
        ])
      );
    }
  });

  // src/feeds/verified-structure.ts
  function hasVerifiedGeometry(icon, post) {
    var _a, _b, _c;
    if (((_a = icon.getAttribute("viewBox")) == null ? void 0 : _a.trim().replace(/\s+/g, " ")) !== "0 0 12 12") return false;
    const evidence = getPostEvidence(post);
    const geometry = evidence.select(sharedSelectors.svgShapes, icon);
    const shape = geometry[0];
    if (!shape || shape.closest(sharedSelectors.svgDefinition)) return false;
    let ancestor = shape;
    while (ancestor && ancestor !== icon) {
      if (!evidence.isVisible(ancestor)) return false;
      ancestor = ancestor.parentElement;
    }
    return geometry.length === 1 && ((_b = geometry[0]) == null ? void 0 : _b.localName) === "path" && ((_c = geometry[0].getAttribute("d")) == null ? void 0 : _c.trim().replace(/\s+/g, " ")) === verifiedPath;
  }
  var verifiedPath;
  var init_verified_structure = __esm({
    "src/feeds/verified-structure.ts"() {
      "use strict";
      init_post_evidence();
      init_shared();
      verifiedPath = "M7.198.34a.88.88 0 0 1 1.164.38l.623 1.175 1.311.23a.88.88 0 0 1 .72.99l-.187 1.318.925.956a.88.88 0 0 1 0 1.224l-.925.957.186 1.317a.88.88 0 0 1-.719.99l-1.31.23-.625 1.176a.88.88 0 0 1-1.163.378l-1.196-.584-1.196.584a.88.88 0 0 1-1.164-.378l-.623-1.176-1.311-.23a.88.88 0 0 1-.72-.99l.187-1.317-.925-.957a.88.88 0 0 1 0-1.224l.925-.956-.187-1.318a.88.88 0 0 1 .72-.99l1.31-.23L3.643.72A.88.88 0 0 1 4.806.34l1.196.584L7.198.341zm1.656 4.764a.5.5 0 1 0-.708-.708L5.25 7.293 3.854 5.896a.5.5 0 1 0-.708.708L4.543 8a1 1 0 0 0 1.414 0l2.897-2.896z";
    }
  });

  // src/feeds/news-presentation.ts
  function isNewsFeatureCollapsed(element, feature) {
    return (element instanceof HTMLElement || element instanceof SVGElement) && presentations[feature].has(element);
  }
  function isNewsFeatureRendered(element, post, feature) {
    var _a;
    const evidence = getPostEvidence(post);
    let ancestor = element;
    while (ancestor && ancestor !== post) {
      if (ancestor.hasAttribute("hidden") || ancestor.getAttribute("aria-hidden") === "true")
        return false;
      if (!evidence.isVisible(ancestor)) {
        if (!isNewsFeatureCollapsed(ancestor, feature) || ((_a = ancestor.ownerDocument.defaultView) == null ? void 0 : _a.getComputedStyle(ancestor).visibility) === "hidden")
          return false;
      }
      ancestor = ancestor.parentElement;
    }
    return ancestor === post;
  }
  function inlinePriority(style, name) {
    var _a;
    const shorthand = (_a = /^(margin|padding)-/.exec(name)) == null ? void 0 : _a[1];
    return style.getPropertyPriority(name) || (shorthand ? style.getPropertyPriority(shorthand) : "");
  }
  function restoreSpacing(element, change, prefix) {
    const declarations = ["top", "right", "bottom", "left"].map((side) => {
      const name = `${prefix}-${side}`;
      const owned = change.styles.get(name);
      const value = element.style.getPropertyValue(name);
      const priority = inlinePriority(element.style, name);
      const unchanged = owned && value === owned.applied && priority === "";
      return {
        name,
        value: unchanged ? owned.original : value,
        priority: unchanged ? owned.priority : priority
      };
    });
    element.style.removeProperty(prefix);
    for (const { name } of declarations) element.style.removeProperty(name);
    for (const { name, value, priority } of declarations)
      if (value !== "") element.style.setProperty(name, value, priority);
  }
  function restoreElement(element, change) {
    if (change.unchangedBaseline && element.style.cssText === change.appliedCssText) {
      if (change.originalStyle === null) element.removeAttribute("style");
      else element.setAttribute("style", change.originalStyle);
    } else {
      for (const [name, style] of change.styles) {
        if (/^(margin|padding)-/.test(name)) continue;
        if (element.style.getPropertyValue(name) !== style.applied || element.style.getPropertyPriority(name) !== "")
          continue;
        if (style.original === "") element.style.removeProperty(name);
        else element.style.setProperty(name, style.original, style.priority);
      }
      restoreSpacing(element, change, "margin");
      restoreSpacing(element, change, "padding");
    }
    if (element.getAttribute(change.marker) !== "") return;
    if (change.originalMarker === null) element.removeAttribute(change.marker);
    else element.setAttribute(change.marker, change.originalMarker);
  }
  function restoreNewsPresentation(feature) {
    const features = feature ? [feature] : ["badge", "sidebar", "friendRequests"];
    for (const name of features) {
      for (const [element, change] of presentations[name]) restoreElement(element, change);
      presentations[name].clear();
    }
  }
  function reconcileNewsPresentation(feature, targets, marker) {
    const owned = presentations[feature];
    for (const [element, change] of owned) {
      if (targets.has(element) && change.marker === marker) continue;
      restoreElement(element, change);
      owned.delete(element);
    }
    for (const [element, properties] of targets) {
      if (!(element instanceof HTMLElement) && !(element instanceof SVGElement)) continue;
      let change = owned.get(element);
      if (!change) {
        change = {
          styles: /* @__PURE__ */ new Map(),
          marker,
          originalMarker: element.getAttribute(marker),
          originalStyle: element.getAttribute("style"),
          appliedCssText: "",
          unchangedBaseline: true
        };
        owned.set(element, change);
      } else if (element.style.cssText !== change.appliedCssText) {
        change.unchangedBaseline = false;
      }
      if (element.getAttribute(marker) !== "") change.originalMarker = element.getAttribute(marker);
      const currentDeclarations = properties.map((name) => ({
        name,
        current: element.style.getPropertyValue(name),
        priority: inlinePriority(element.style, name)
      }));
      for (const { name, current: current2, priority } of currentDeclarations) {
        const previous = change.styles.get(name);
        const value = name === "display" ? "none" : "0px";
        if (!previous || current2 !== previous.applied || priority !== "")
          change.styles.set(name, { original: current2, priority, applied: value });
        if (current2 !== value || priority !== "") element.style.setProperty(name, value);
      }
      change.appliedCssText = element.style.cssText;
      if (element.getAttribute(marker) !== "") element.setAttribute(marker, "");
    }
  }
  var presentations, newsCollapsedSpacing;
  var init_news_presentation = __esm({
    "src/feeds/news-presentation.ts"() {
      "use strict";
      init_post_evidence();
      presentations = {
        badge: /* @__PURE__ */ new Map(),
        sidebar: /* @__PURE__ */ new Map(),
        friendRequests: /* @__PURE__ */ new Map()
      };
      newsCollapsedSpacing = [
        "display",
        "margin-top",
        "margin-right",
        "margin-bottom",
        "margin-left",
        "padding-top",
        "padding-right",
        "padding-bottom",
        "padding-left"
      ];
    }
  });

  // src/feeds/news-identity.ts
  function isOwnedNewsElement(element, post) {
    return ownsPostElement(element, post);
  }
  function isOwnedNewsMetadata(element, post) {
    return isOwnedNewsElement(element, post) && getPostEvidence(post).isRendered(element) && !getNewsBlocks(post).slice(1).some((body) => body.contains(element));
  }
  function facebookPath(link) {
    var _a, _b;
    return (_b = (_a = facebookUrl(link)) == null ? void 0 : _a.pathname) != null ? _b : null;
  }
  function ownNewsHeaders(post) {
    return getPostEvidence(post).select("h4, h5").filter((header) => isOwnedNewsMetadata(header, post));
  }
  function explicitNewsNames(element, post) {
    return getPostEvidence(post).explicitNames(element);
  }
  function hasNewsCardHeading(post, kind) {
    return getPostEvidence(post).select('h2, h3, [role="heading"]').some(
      (heading) => isOwnedNewsMetadata(heading, post) && getPostEvidence(post).isRendered(heading) && matchesNewsLabel(getPostEvidence(post).visibleText(heading), kind)
    );
  }
  function hasNewsActionName(element, post, kind) {
    if (!getPostEvidence(post).isRendered(element)) return false;
    const names = explicitNewsNames(element, post);
    return (names.length > 0 ? names : [getPostEvidence(post).visibleText(element)]).some(
      (name) => matchesNewsLabel(name, kind)
    );
  }
  function ownVerifiedBadges(post) {
    return ownNewsHeaders(post).flatMap(
      (header) => getPostEvidence(post).select("svg", header).filter((icon) => {
        if (!isOwnedNewsElement(icon, post) || !isNewsFeatureRendered(icon, post, "badge"))
          return false;
        if (hasVerifiedGeometry(icon, post)) return true;
        const iconNames = explicitNewsNames(icon, post);
        if (iconNames.length > 0)
          return iconNames.some((name) => matchesNewsLabel(name, "verified"));
        let wrapper = icon.parentElement;
        while (wrapper && wrapper !== header && wrapper.tagName === "SPAN") {
          if (!isBadgeOnlyWrapper(wrapper, icon)) return false;
          if (explicitNewsNames(wrapper, post).some((name) => matchesNewsLabel(name, "verified")))
            return true;
          wrapper = wrapper.parentElement;
        }
        return false;
      })
    );
  }
  function isBadgeOnlyWrapper(wrapper, icon) {
    var _a;
    if (wrapper.matches('a, button, [role="button"]') || wrapper.querySelector('a, button, [role="button"], img, video'))
      return false;
    if (wrapper.querySelectorAll("svg").length !== 1 || !wrapper.contains(icon)) return false;
    const walker = document.createTreeWalker(wrapper, NodeFilter.SHOW_TEXT);
    let node;
    while (node = walker.nextNode()) {
      if (((_a = node.textContent) == null ? void 0 : _a.trim()) && !icon.contains(node)) return false;
    }
    return true;
  }
  function ownPostReelLinks(post) {
    const evidence = getPostEvidence(post);
    return evidence.select("a[href]").filter((link) => {
      const path = facebookPath(link);
      return path !== null && /^\/reel\/[^/]+\/?$/.test(path) && isOwnedNewsElement(link, post) && evidence.isRendered(link) && evidence.select('video, img, [role="img"]', link).some((media) => evidence.isRendered(media));
    });
  }
  function isNewsReelShelf(post) {
    var _a;
    if (!post.matches(newsSelectors.standardPost) || post.closest(sharedSelectors.authoredContent) || ((_a = post.parentElement) == null ? void 0 : _a.closest(newsSelectors.standardPost)) || post.querySelector(newsSelectors.standardPost))
      return false;
    const evidence = getPostEvidence(post);
    if (evidence.select(
      `${newsSelectors.reelShelfContent}, ${sharedSelectors.authoredContent}, ${newsSelectors.reelShelfAuthors}`
    ).some(
      (element) => evidence.isRendered(element) && !element.closest(newsSelectors.reelShelfItems)
    ))
      return false;
    const cards = /* @__PURE__ */ new Set();
    for (const link of ownPostReelLinks(post)) {
      const card = link.closest(newsSelectors.reelShelfItems);
      if (card && post.contains(card) && evidence.isRendered(link)) cards.add(card);
      if (cards.size >= 2) return true;
    }
    return false;
  }
  var init_news_identity = __esm({
    "src/feeds/news-identity.ts"() {
      "use strict";
      init_labels();
      init_post_evidence();
      init_ownership();
      init_blocks();
      init_news();
      init_shared();
      init_verified_structure();
      init_news_presentation();
    }
  });

  // src/feeds/shared/paid-partnership.ts
  function hasPaidPartnershipDisclosure(post) {
    const evidence = getPostEvidence(post);
    return evidence.select("span[dir] > span[id] a[href]").some(
      (link) => {
        var _a;
        return ((_a = facebookUrl(link)) == null ? void 0 : _a.pathname.startsWith("/business/help/")) && isOwnedNewsMetadata(link, post);
      }
    );
  }
  var init_paid_partnership = __esm({
    "src/feeds/shared/paid-partnership.ts"() {
      "use strict";
      init_post_evidence();
      init_news_identity();
    }
  });

  // src/feeds/shared/paid-disclosure.ts
  function hasPaidByDisclosure(post) {
    if (getStructuralSponsoredKind(post) === "paid") return true;
    const evidence = getPostEvidence(post);
    const legacy = evidence.select(newsSelectors.paidDisclosureLegacy);
    const header = getNewsBlocks(post)[0];
    const controls = header ? evidence.select(newsSelectors.paidDisclosureControls, header) : [];
    return [.../* @__PURE__ */ new Set([...legacy, ...controls])].some((control) => {
      var _a;
      if (!isOwnedNewsMetadata(control, post) || control.closest(newsSelectors.paidDisclosureIdentity) || ((_a = control.parentElement) == null ? void 0 : _a.closest(newsSelectors.paidDisclosureControls)) || control.localName === "a" && !facebookUrl(control) || !matchesPaidByDisclosure(evidence.visibleText(control)))
        return false;
      const descendants = evidence.select("*", control);
      if (descendants.length > 128 || descendants.some(
        (child) => evidence.isRendered(child) && (!isOwnedNewsMetadata(child, post) || child.matches(
          `${sharedSelectors.profileName}, ${newsSelectors.paidDisclosureControls}`
        ))
      ))
        return false;
      if (control.hasAttribute("aria-label") || control.hasAttribute("aria-labelledby")) {
        const names = evidence.explicitNames(control);
        if (!names.length || !names.every(matchesPaidByDisclosure)) return false;
      }
      return true;
    });
  }
  var init_paid_disclosure = __esm({
    "src/feeds/shared/paid-disclosure.ts"() {
      "use strict";
      init_labels();
      init_post_evidence();
      init_news();
      init_shared();
      init_news_identity();
      init_blocks();
      init_sponsored_structure();
    }
  });

  // src/feeds/news-people-structure.ts
  function hasPeopleDiscoveryStructure(post) {
    var _a;
    const evidence = getPostEvidence(post);
    if (!post.matches(sharedSelectors.postOwner) && !post.closest(newsSelectors.rightRail) || post.closest(sharedSelectors.authoredContent) || ((_a = post.parentElement) == null ? void 0 : _a.closest(sharedSelectors.postOwner)) || post.querySelector(sharedSelectors.postOwner) || evidence.select(newsSelectors.peoplePostContent).some(
      (element) => evidence.isRendered(element) && !element.closest(newsSelectors.peopleTiles)
    ))
      return false;
    if (!post.matches(sharedSelectors.postOwner) && evidence.select(newsSelectors.railHeadings).filter(
      (heading) => !heading.closest(newsSelectors.peopleTiles) && evidence.isRendered(heading)
    ).length !== 1)
      return false;
    let matchingTiles = 0;
    for (const tile of evidence.select(newsSelectors.peopleTiles)) {
      if (!ownsPostElement(tile, post) || !evidence.isRendered(tile)) continue;
      const links = evidence.select(newsSelectors.peopleLinks, tile).filter(
        (link) => {
          var _a2;
          return /^\/friends\/suggestions\/?$/.test(((_a2 = facebookUrl(link)) == null ? void 0 : _a2.pathname) || "") && link.closest(newsSelectors.peopleTiles) === tile && ownsPostElement(link, post);
        }
      );
      if (!links.some((link) => evidence.isRendered(link))) continue;
      const portrait = links.some(
        (link) => evidence.select("img", link).some((image) => {
          if (!ownsPostElement(image, post)) return false;
          let ancestor = image;
          while (ancestor && ancestor !== post) {
            if (!evidence.isPainted(ancestor)) return false;
            ancestor = ancestor.parentElement;
          }
          return ancestor === post;
        })
      );
      const actions = evidence.select(newsSelectors.peopleActions, tile).filter(
        (action) => {
          var _a2;
          return action.closest(newsSelectors.peopleTiles) === tile && ownsPostElement(action, post) && evidence.isRendered(action) && !((_a2 = action.parentElement) == null ? void 0 : _a2.closest(newsSelectors.peopleActions));
        }
      );
      if (portrait && actions.length >= 2 && ++matchingTiles >= 2) return true;
    }
    return false;
  }
  var init_news_people_structure = __esm({
    "src/feeds/news-people-structure.ts"() {
      "use strict";
      init_ownership();
      init_post_evidence();
      init_news();
      init_shared();
    }
  });

  // src/feeds/discovery-structure.ts
  function isGroupListTile(tile, root) {
    const evidence = getPostEvidence(root);
    if (evidence.select(newsSelectors.discoveryListItems, tile).length) return false;
    const links = evidence.select(sharedSelectors.links, tile).filter((link) => ownsPostElement(link, root) && evidence.isRendered(link));
    if (links.length !== 2) return false;
    const paths = links.map((link) => {
      var _a;
      return (_a = facebookUrl(link)) == null ? void 0 : _a.pathname.replace(/\/$/, "");
    });
    const path = paths[0];
    if (!path || path !== paths[1] || !/^\/groups\/(?!(?:discover|feed|search|create|joins|categories|notifications|invites|memberships)$)[^/]+$/.test(
      path
    ))
      return false;
    const covers = links.filter(
      (link) => evidence.select(sharedSelectors.images, link).some((image) => evidence.isRendered(image))
    );
    if (covers.length !== 1) return false;
    const actions = evidence.select(newsSelectors.peopleActions, tile).filter(
      (control) => ownsPostElement(control, root) && evidence.isRendered(control) && !control.matches(`${sharedSelectors.statefulDisclosureControl}, [aria-haspopup]`) && !evidence.select(newsSelectors.discoveryActionMedia, control).length && evidence.select(newsSelectors.discoveryCaption, control).some((caption) => !caption.childElementCount)
    );
    return actions.length === 2;
  }
  function isTileContent(node, root, kind) {
    const carousel = node.closest(newsSelectors.peopleTiles);
    if (carousel && root.contains(carousel)) return true;
    const item = kind === "groups" ? node.closest(newsSelectors.discoveryListItems) : null;
    return !!item && root.contains(item) && isGroupListTile(item, root);
  }
  function hasDiscoveryShelf(root, kind) {
    var _a, _b;
    const evidence = getPostEvidence(root);
    const tileSelector = kind === "groups" ? `${newsSelectors.peopleTiles}, ${newsSelectors.discoveryListItems}` : newsSelectors.peopleTiles;
    if (!root.matches(sharedSelectors.postOwner) && !root.closest(newsSelectors.rightRail) || root.closest(sharedSelectors.authoredContent) || ((_a = root.parentElement) == null ? void 0 : _a.closest(sharedSelectors.postOwner)) || root.querySelector(sharedSelectors.postOwner))
      return false;
    if (!root.matches(sharedSelectors.postOwner) && evidence.select(newsSelectors.railHeadings).filter((heading) => !isTileContent(heading, root, kind) && evidence.isRendered(heading)).length !== 1)
      return false;
    if (evidence.select(`${sharedSelectors.authoredContent}, ${sharedSelectors.authorMetadata}`).some((node) => evidence.isRendered(node) && !isTileContent(node, root, kind)))
      return false;
    const discovery = evidence.select(sharedSelectors.links).some((link) => {
      var _a2;
      const path = (_a2 = facebookUrl(link)) == null ? void 0 : _a2.pathname;
      return (path === `/${kind}/discover/` || path === `/${kind}/discover`) && !link.closest(tileSelector) && ownsPostElement(link, root) && evidence.isRendered(link);
    });
    if (!discovery) return false;
    const lists = /* @__PURE__ */ new Map();
    const destinations2 = /* @__PURE__ */ new Set();
    for (const tile of evidence.select(tileSelector)) {
      if (!ownsPostElement(tile, root) || !evidence.isRendered(tile)) continue;
      if (kind === "groups" && !tile.matches(newsSelectors.peopleTiles)) {
        const list = tile.parentElement;
        if (!list || !isGroupListTile(tile, root)) continue;
        const count = (lists.get(list) || 0) + 1;
        if (count >= 2) return true;
        lists.set(list, count);
        continue;
      }
      const preview = evidence.select(sharedSelectors.links, tile).find((link) => {
        var _a2;
        const parts = (_a2 = facebookUrl(link)) == null ? void 0 : _a2.pathname.split("/").filter(Boolean);
        return (parts == null ? void 0 : parts.length) === 2 && parts[0] === kind && /^\d+$/.test(parts[1] || "") && link.closest(newsSelectors.peopleTiles) === tile && ownsPostElement(link, root) && evidence.isRendered(link) && evidence.select(sharedSelectors.images, link).some((image) => evidence.isRendered(image));
      });
      const action = evidence.select(newsSelectors.peopleActions, tile).some(
        (control) => control.closest(newsSelectors.peopleTiles) === tile && ownsPostElement(control, root) && evidence.isRendered(control)
      );
      if (preview && action) {
        destinations2.add(((_b = facebookUrl(preview)) == null ? void 0 : _b.pathname.replace(/\/$/, "")) || "");
        if (destinations2.size >= 2) return true;
      }
    }
    return false;
  }
  var init_discovery_structure = __esm({
    "src/feeds/discovery-structure.ts"() {
      "use strict";
      init_post_evidence();
      init_ownership();
      init_shared();
      init_news();
    }
  });

  // src/selectors/page-suggestions.ts
  var pageSuggestionSelectors;
  var init_page_suggestions = __esm({
    "src/selectors/page-suggestions.ts"() {
      "use strict";
      pageSuggestionSelectors = {
        list: '[role="list"]',
        items: ':scope > [role="listitem"]',
        nestedContent: '[role="list"], [role="listitem"], article, [role="article"], [aria-posinset]',
        icons: "svg",
        portrait: "svg image",
        actions: 'button, [role="button"]',
        statefulAction: "[aria-haspopup], [aria-pressed], [aria-expanded], [aria-controls]",
        disabledAction: '[aria-disabled="true"], [disabled]'
      };
    }
  });

  // src/feeds/page-suggestions.ts
  function isPaintedInside(element, boundary, root) {
    const evidence = getPostEvidence(root);
    let node = element;
    while (node && node !== boundary) {
      if (!evidence.isPainted(node)) return false;
      node = node.parentElement;
    }
    return node === boundary;
  }
  function hasActionGeometry(control, root, path, viewBox) {
    var _a;
    const evidence = getPostEvidence(root);
    const icons = evidence.select(pageSuggestionSelectors.icons, control);
    const icon = icons[0];
    if (icons.length !== 1 || !icon || icon.getAttribute("viewBox") !== viewBox) return false;
    const shapes = evidence.select(sharedSelectors.svgShapes, icon);
    const shape = shapes[0];
    if (shapes.length !== 1 || (shape == null ? void 0 : shape.localName) !== "path" || shape.closest(sharedSelectors.svgDefinition))
      return false;
    if (!isPaintedInside(shape, control, root)) return false;
    return ((_a = shape.getAttribute("d")) == null ? void 0 : _a.trim().replace(/\s+/g, " ")) === path;
  }
  function pageIdentity(link) {
    const url = facebookUrl(link);
    if (!url || !/^(?:www\.|m\.)?facebook\.com$/.test(url.hostname)) return null;
    if (url.pathname === "/profile.php") {
      const id = url.searchParams.get("id");
      return id && /^\d+$/.test(id) ? `id:${id}` : null;
    }
    if (/\.php\/?$/.test(url.pathname)) return null;
    return /^\/(?!(?:groups|watch|reel|reels|stories|events|friends|marketplace|saved|settings|notifications|search|help|gaming|pages)\/?$)[\w.-]+\/?$/.test(
      url.pathname
    ) ? url.pathname.replace(/\/$/, "") : null;
  }
  function pageTileIdentity(tile, root) {
    const evidence = getPostEvidence(root);
    if (!evidence.isRendered(tile) || !ownsPostElement(tile, root) || tile.querySelector(pageSuggestionSelectors.nestedContent))
      return null;
    const links = evidence.select(sharedSelectors.links, tile);
    if (links.length < 3 || links.length > 4 || links.some((link) => !evidence.isRendered(link)))
      return null;
    const identity = links[0] && pageIdentity(links[0]);
    if (!identity || links.some((link) => pageIdentity(link) !== identity)) return null;
    if (links.filter((link) => !evidence.select(sharedSelectors.avatarMedia, link).length).length !== 1)
      return null;
    const media = evidence.select(sharedSelectors.avatarMedia, tile);
    if (media.length !== 2 || media.some(
      (image) => !["img", "image"].includes(image.localName) || !image.closest(sharedSelectors.links) || !isPaintedInside(image, tile, root)
    ) || evidence.select(pageSuggestionSelectors.portrait, tile).length < 1)
      return null;
    const controls = evidence.select(pageSuggestionSelectors.actions, tile);
    if (controls.length !== 2 || controls.some(
      (control) => !evidence.isRendered(control) || control.matches(pageSuggestionSelectors.statefulAction)
    ))
      return null;
    return controls.some((control) => hasActionGeometry(control, root, followPath, "0 0 16 16")) && controls.some(
      (control) => !control.matches(pageSuggestionSelectors.disabledAction) && hasActionGeometry(control, root, dismissPath, "0 0 20 20")
    ) ? identity : null;
  }
  function hasPageSuggestionShelf(root) {
    var _a;
    if (!root.matches(pageSuggestionSelectors.list) && !root.querySelector(pageSuggestionSelectors.list)) return false;
    if (root.closest(sharedSelectors.authoredContent) || ((_a = root.parentElement) == null ? void 0 : _a.closest(sharedSelectors.postOwner)) || root.querySelector(
      `${sharedSelectors.postOwner}, ${sharedSelectors.authoredContent}, ${sharedSelectors.authorMetadata}`
    ))
      return false;
    const evidence = getPostEvidence(root);
    const lists = root.matches(pageSuggestionSelectors.list) ? [root] : evidence.select(pageSuggestionSelectors.list);
    if (lists.length !== 1) return false;
    const list = lists[0];
    if (!list || !evidence.isRendered(list)) return false;
    if (Array.from(list.children).some((child) => child.getAttribute("role") !== "listitem"))
      return false;
    if (evidence.select(`${sharedSelectors.links}, ${pageSuggestionSelectors.actions}`).some((node) => !list.contains(node)))
      return false;
    const identities = /* @__PURE__ */ new Set();
    for (const tile of evidence.select(pageSuggestionSelectors.items, list)) {
      if (!tile.hasChildNodes()) continue;
      const identity = pageTileIdentity(tile, root);
      if (!identity) return false;
      identities.add(identity);
    }
    return identities.size >= 2;
  }
  var followPath, dismissPath;
  var init_page_suggestions2 = __esm({
    "src/feeds/page-suggestions.ts"() {
      "use strict";
      init_post_evidence();
      init_ownership();
      init_shared();
      init_page_suggestions();
      followPath = "M5.675.5c-.393 0-.696 0-.963.053A2.75 2.75 0 0 0 2.55 2.714c-.051.257-.053.546-.053.915-.479.395-.82.95-.947 1.585-.051.257-.053.547-.053.919-.067.053-.132.11-.194.173-.456.455-.642 1.022-.726 1.65-.08.595-.08 1.344-.08 2.242v.604c0 .899 0 1.648.08 2.243.084.628.27 1.195.726 1.65.455.455 1.022.641 1.65.726.594.08 1.344.08 2.242.08H10.8c.898 0 1.647 0 2.242-.08.628-.085 1.195-.27 1.65-.726.456-.455.641-1.022.726-1.65.08-.595.08-1.344.08-2.242v-.605c0-.898 0-1.647-.08-2.242-.085-.628-.27-1.195-.726-1.65a2.252 2.252 0 0 0-.194-.173c0-.371-.002-.662-.053-.919a2.749 2.749 0 0 0-.947-1.585c0-.37-.002-.658-.053-.915a2.75 2.75 0 0 0-2.16-2.16C11.017.5 10.715.5 10.32.5H5.675zm7.31 5.073C12.398 5.5 11.668 5.5 10.8 5.5H5.196c-.87 0-1.599 0-2.184.073a1.25 1.25 0 0 1 .992-1.048c.103-.02.243-.024.744-.024h6.5c.5 0 .642.003.744.024a1.25 1.25 0 0 1 .992 1.048zm-1.01-2.56a9.405 9.405 0 0 0-.654-.012H4.675c-.25 0-.463 0-.654.013l.001-.007a1.25 1.25 0 0 1 .982-.982c.103-.02.243-.024.744-.024h4.5c.5 0 .642.003.744.024.496.098.883.486.982.982l.002.007zM8 8a.75.75 0 0 1 .75.75v1h1a.75.75 0 0 1 0 1.5h-1v1a.75.75 0 0 1-1.5 0v-1h-1a.75.75 0 0 1 0-1.5h1v-1A.75.75 0 0 1 8 8z";
      dismissPath = "M4.28 3.22a.75.75 0 1 0-1.06 1.06L8.94 10l-5.72 5.72a.75.75 0 1 0 1.06 1.06L10 11.06l5.72 5.72a.75.75 0 0 0 1.06-1.06L11.06 10l5.72-5.72a.75.75 0 0 0-1.06-1.06L10 8.94 4.28 3.22z";
    }
  });

  // src/feeds/ai-destinations.ts
  function serviceHostname(link) {
    const href = link.getAttribute("href");
    if (!href) return null;
    try {
      let url = new URL(href, document.baseURI);
      if (url.hostname === "l.facebook.com" && url.pathname === "/l.php") {
        if (url.username || url.password || !/^https?:$/.test(url.protocol)) return null;
        const destination = url.searchParams.get("u");
        if (!destination) return null;
        url = new URL(destination);
      }
      return /^https?:$/.test(url.protocol) && !url.username && !url.password ? url.hostname : null;
    } catch (e) {
      return null;
    }
  }
  function isMetaAiLink(link) {
    const hostname = serviceHostname(link);
    return hostname === "meta.ai" || (hostname == null ? void 0 : hostname.endsWith(".meta.ai")) === true;
  }
  function isManusAiLink(link) {
    const hostname = serviceHostname(link);
    return hostname === "manus.im" || hostname === "www.manus.im";
  }
  var init_ai_destinations = __esm({
    "src/feeds/ai-destinations.ts"() {
      "use strict";
    }
  });

  // src/feeds/shared/media-metadata.ts
  function videoId(link) {
    var _a;
    const url = facebookUrl(link);
    if (!url) return void 0;
    const id = /^\/watch\/?$/.test(url.pathname) ? url.searchParams.get("v") : (_a = /^\/(?:reel|(?:[^/]+\/)?videos)\/(\d+)\/?$/.exec(url.pathname)) == null ? void 0 : _a[1];
    return id && /^\d{1,30}$/.test(id) ? id : void 0;
  }
  function ownedVideo(post) {
    const evidence = getPostEvidence(post);
    const videos = evidence.select(pageMetadataSelectors.video).filter((video) => ownsPostElement(video, post) && evidence.isRendered(video));
    return videos.length === 1 ? videos[0] : void 0;
  }
  function playerId(video, post) {
    const player = video.closest(pageMetadataSelectors.player);
    if (!player || !post.contains(player) || !ownsPostElement(player, post)) return void 0;
    const id = player.getAttribute("data-video-id");
    return id && /^\d{1,30}$/.test(id) ? id : void 0;
  }
  function hasAiMetadata(post) {
    var _a, _b, _c;
    const evidence = getPostEvidence(post);
    const keys = /* @__PURE__ */ new Set();
    for (const link of evidence.select(pageMetadataSelectors.storyLinks)) {
      if (!isOwnedNewsMetadata(link, post)) continue;
      const key = (_a = facebookUrl(link)) == null ? void 0 : _a.searchParams.get("__cft__[0]");
      if (key && key.length <= 2048) keys.add(key);
    }
    if (keys.size === 1) {
      const key = keys.values().next().value;
      if (key && ((_b = readPageMediaFacts(post, `story:${key}`)) == null ? void 0 : _b.ai) === true) return true;
    }
    const video = ownedVideo(post);
    const id = video && playerId(video, post);
    if (!id) return false;
    const ownsIdentity = post.matches(pageMetadataSelectors.player) || evidence.select(pageMetadataSelectors.storyLinks).some((link) => isOwnedNewsMetadata(link, post) && videoId(link) === id);
    return ownsIdentity && ((_c = readPageMediaFacts(post, `video:${id}`)) == null ? void 0 : _c.ai) === true;
  }
  function hasLiveTransport(player, post) {
    const evidence = getPostEvidence(post);
    return evidence.select(pageMetadataSelectors.liveToggle, player).some((toggle) => {
      var _a;
      if (!ownsPostElement(toggle, post) || !evidence.isRendered(toggle)) return false;
      let row = toggle.parentElement;
      for (let depth = 0; row && row !== player && depth < 6; depth++, row = row.parentElement) {
        const controls = evidence.select(pageMetadataSelectors.transport, row);
        if (controls.length < 5) continue;
        return controls.length === 5 && controls[4] === toggle && controls.slice(0, 4).every((control) => !control.hasAttribute("aria-pressed")) && !!((_a = row.parentElement) == null ? void 0 : _a.querySelector(pageMetadataSelectors.slider));
      }
      return false;
    });
  }
  function hasLiveMetadata(post) {
    var _a;
    const video = ownedVideo(post);
    if (!video) return false;
    const evidence = getPostEvidence(post);
    let player = video.parentElement;
    for (let depth = 0; player && post.contains(player) && depth < 16; depth++, player = player.parentElement) {
      if (evidence.select(pageMetadataSelectors.video, player).length !== 1) return false;
      if (!hasLiveTransport(player, post)) continue;
      const ids = /* @__PURE__ */ new Set();
      const ownedId = playerId(video, post);
      if (ownedId) ids.add(ownedId);
      for (const link of evidence.select(pageMetadataSelectors.links, player)) {
        if (!ownsPostElement(link, post) || !evidence.isRendered(link)) continue;
        const id2 = videoId(link);
        if (id2) ids.add(id2);
      }
      if (ids.size !== 1) continue;
      const id = ids.values().next().value;
      return !!id && ((_a = readPageMediaFacts(post, `video:${id}`)) == null ? void 0 : _a.live) === true;
    }
    return false;
  }
  var init_media_metadata = __esm({
    "src/feeds/shared/media-metadata.ts"() {
      "use strict";
      init_page_media_facts2();
      init_post_evidence();
      init_ownership();
      init_page_metadata();
      init_news_identity();
    }
  });

  // src/feeds/news-author-action.ts
  function authorKind(link) {
    const url = facebookUrl(link);
    if (!url || !/^(?:www\.|m\.)?facebook\.com$/.test(url.hostname)) return null;
    if (/^\/groups\/(?!discover\/?$|feed\/?$|search\/?$)[^/]+\/?$/.test(url.pathname)) return "join";
    if (url.pathname === "/profile.php" && url.searchParams.get("id")) return "follow";
    if (/\.php\/?$/.test(url.pathname)) return null;
    if (/^\/(?!(?:groups|watch|reel|reels|stories|events|friends|marketplace|saved|settings|notifications|search|help|gaming|pages)\/?$)[\w.-]+\/?$/.test(
      url.pathname
    ))
      return "follow";
    return null;
  }
  function hasInlineAuthorAction(post, kind) {
    const evidence = getPostEvidence(post);
    return ownNewsHeaders(post).some((header) => {
      const controls = evidence.select(newsSelectors.authorActions, header).filter((control2) => isOwnedNewsMetadata(control2, post));
      const control = controls[0];
      if (controls.length !== 1 || !control || !control.matches(newsSelectors.inlineAuthorAction) || control.matches(newsSelectors.statefulAuthorAction) || control.closest(newsSelectors.authorLinks) || evidence.select(newsSelectors.actionNonCaption, control).length > 0)
        return false;
      const captions = evidence.select(newsSelectors.actionCaption, control);
      const caption = captions[0];
      if (captions.length !== 1 || !caption || !evidence.isRendered(caption)) return false;
      const links = evidence.select(newsSelectors.authorLinks, header).filter((link) => isOwnedNewsMetadata(link, post));
      if (!links.length || links.some((link) => authorKind(link) !== kind)) return false;
      let branch = control;
      while (branch && branch !== header) {
        const separator = branch.previousElementSibling;
        const actionBranch = branch;
        if (separator && !separator.querySelector(newsSelectors.authorActions) && !separator.querySelector(newsSelectors.authorLinks) && evidence.select(newsSelectors.authorSeparator, separator).length === 1 && links.every(
          (link) => !actionBranch.contains(link) && Boolean(link.compareDocumentPosition(separator) & Node.DOCUMENT_POSITION_FOLLOWING)
        ))
          return true;
        branch = branch.parentElement;
      }
      return false;
    });
  }
  var init_news_author_action = __esm({
    "src/feeds/news-author-action.ts"() {
      "use strict";
      init_post_evidence();
      init_news();
      init_news_identity();
    }
  });

  // src/feeds/news-detectors.ts
  function isNewsSuggested(post, state, keyWords) {
    if (hasDiscoveryShelf(post, "groups")) return keyWords.NF_SUGGESTIONS;
    if (hasPageSuggestionShelf(post)) return keyWords.NF_SUGGESTIONS;
    const queries = [
      "div[aria-posinset] > div > div > div > div > div > div:nth-of-type(2) > div > div > div:nth-of-type(2) > div > div:nth-of-type(2) > div > div:nth-of-type(2) > span > div > span:nth-of-type(1)",
      "div[aria-describedby] > div > div > div > div > div > div:nth-of-type(2) > div > div > div:nth-of-type(2) > div > div:nth-of-type(2) > div > div:nth-of-type(2) > span > div > span:nth-of-type(1)"
    ];
    const semantic = hasNewsCardHeading(post, "suggested");
    if (semantic) return isNewsReelsAndShortVideos(post, keyWords) ? "" : keyWords.NF_SUGGESTIONS;
    const elSuggestion = getPostEvidence(post).select(queries.join(","));
    if (elSuggestion.length > 0) {
      if (isNewsReelsAndShortVideos(post, keyWords).length > 0) {
        return "";
      }
      if (elSuggestion.some(
        (label) => isOwnedNewsElement(label, post) && getPostEvidence(post).isRendered(label) && matchesNewsLabel(getPostEvidence(post).visibleText(label), "suggested")
      ))
        return keyWords.NF_SUGGESTIONS;
    }
    if (isGroupsYouMightLike(post)) {
      return keyWords.NF_SUGGESTIONS;
    }
    return "";
  }
  function isGroupsYouMightLike(post) {
    if (hasDiscoveryShelf(post, "groups")) return true;
    return hasNewsCardHeading(post, "groups") && getPostEvidence(post).select("a[href]").some(
      (link) => /^\/groups\/discover\/?$/.test(facebookPath(link) || "") && isOwnedNewsMetadata(link, post)
    );
  }
  function isNewsPeopleYouMayKnow(post, keyWords) {
    if (hasPeopleDiscoveryStructure(post)) return keyWords.NF_PEOPLE_YOU_MAY_KNOW;
    const matches = hasNewsCardHeading(post, "people") && getPostEvidence(post).select('a[href][role="link"]').some(
      (link) => /^\/friends(?:\/|$)/.test(facebookPath(link) || "") && isOwnedNewsElement(link, post) && getPostEvidence(post).isRendered(link)
    );
    return matches ? keyWords.NF_PEOPLE_YOU_MAY_KNOW : "";
  }
  function isNewsPaidPartnership(post, keyWords) {
    return hasPaidPartnershipDisclosure(post) ? keyWords.NF_PAID_PARTNERSHIP : "";
  }
  function isNewsSponsoredPaidBy(post, keyWords) {
    return hasPaidByDisclosure(post) ? keyWords.NF_SPONSORED_PAID : "";
  }
  function isNewsReelsAndShortVideos(post, keyWords) {
    if (isNewsReelShelf(post) || ownPostReelLinks(post).length > 4)
      return keyWords.NF_REELS_SHORT_VIDEOS;
    const shelf = hasNewsCardHeading(post, "reels") && getPostEvidence(post).select("a[href]").some((link) => {
      var _a;
      if (facebookPath(link) !== "/reel/" || !isOwnedNewsMetadata(link, post)) return false;
      return ((_a = facebookUrl(link)) == null ? void 0 : _a.searchParams.get("s")) === "ifu_see_more";
    });
    return shelf ? keyWords.NF_REELS_SHORT_VIDEOS : "";
  }
  function isNewsShortReelVideo(post, keyWords) {
    return ownPostReelLinks(post).length === 1 ? keyWords.NF_SHORT_REEL_VIDEO : "";
  }
  function isNewsEventsYouMayLike(post, keyWords) {
    if (hasDiscoveryShelf(post, "events")) return keyWords.NF_EVENTS_YOU_MAY_LIKE;
    const query = ":scope div > div:nth-of-type(2) > div > div >  h3 > span";
    if (hasNewsCardHeading(post, "events") && getPostEvidence(post).select("a[href]").some(
      (link) => isOwnedNewsMetadata(link, post) && /^\/events(?:\/|$)/.test(facebookPath(link) || "")
    ))
      return keyWords.NF_EVENTS_YOU_MAY_LIKE;
    const events = getPostEvidence(post).select(query);
    return events.some(
      (heading) => isOwnedNewsMetadata(heading, post) && matchesNewsLabel(getPostEvidence(post).visibleText(heading), "events")
    ) ? keyWords.NF_EVENTS_YOU_MAY_LIKE : "";
  }
  function hasHeaderAction(post, kind) {
    return ownNewsHeaders(post).some((header) => {
      const paths = getPostEvidence(post).select("a[href]", header).map(facebookPath).filter((path) => path !== null);
      const hasGroup = paths.some((path) => /^\/groups\/[^/]+/.test(path));
      const hasAuthor = paths.some((path) => path !== "/" && !/^\/groups(?:\/|$)/.test(path));
      if (kind === "join" ? !hasGroup : !hasAuthor || hasGroup) return false;
      return getPostEvidence(post).select('button, [role="button"]', header).some(
        (control) => isOwnedNewsElement(control, post) && hasNewsActionName(control, post, kind)
      );
    });
  }
  function isNewsFollow(post, keyWords) {
    if (hasInlineAuthorAction(post, "follow")) return keyWords.NF_FOLLOW;
    if (hasHeaderAction(post, "follow")) return keyWords.NF_FOLLOW;
    const queries = [
      ":scope h4[id] > span > div > span",
      ":scope h4[id] > span > span > div > span",
      ":scope h4[id] > div > span > span[class] > div[class] > span[class]"
    ];
    const leaves = getPostEvidence(post).select(queries.join(",")).filter((leaf) => leaf.childElementCount === 0 && isOwnedNewsMetadata(leaf, post));
    const fallback = leaves.length === 1 && leaves.some(
      (leaf) => isOwnedNewsMetadata(leaf, post) && hasNewsActionName(leaf, post, "follow")
    );
    return fallback ? keyWords.NF_FOLLOW : "";
  }
  function isNewsParticipate(post, keyWords) {
    if (hasInlineAuthorAction(post, "join")) return keyWords.NF_PARTICIPATE;
    if (hasHeaderAction(post, "join")) return keyWords.NF_PARTICIPATE;
    const leaves = getPostEvidence(post).select(":scope h4 > span > span[class] > span").filter((leaf) => leaf.childElementCount === 0 && isOwnedNewsMetadata(leaf, post));
    const fallback = leaves.length === 1 && leaves.some((leaf) => isOwnedNewsMetadata(leaf, post) && hasNewsActionName(leaf, post, "join"));
    return fallback ? keyWords.NF_PARTICIPATE : "";
  }
  function isNewsMetaAICard(post, keyWords) {
    const evidence = getPostEvidence(post);
    if (evidence.select("a[href]").some(
      (link) => isOwnedNewsMetadata(link, post) && evidence.isRendered(link) && isMetaAiLink(link)
    ))
      return keyWords.NF_META_AI;
    const branding = evidence.select("a[aria-label], a[aria-labelledby]").some(
      (link) => isOwnedNewsMetadata(link, post) && evidence.isRendered(link) && evidence.explicitNames(link).some((name) => matchesDisclosureLabel(name, "metaAiBrand"))
    );
    if (branding) return keyWords.NF_META_AI;
    const postTexts = extractFeedBlockText(post, getNewsBlocks(post), 3).join(" ");
    if (containsMetaAiCopy(postTexts)) return keyWords.NF_META_AI;
    return "";
  }
  function isNewsAiInfoPost(post, keyWords) {
    if (!post || !keyWords || typeof post.querySelectorAll !== "function") {
      return "";
    }
    if (hasAiMetadata(post)) return keyWords.NF_AI_INFO_POSTS;
    const evidence = getPostEvidence(post);
    const hasAiInfoLabel = evidence.select('button, [role="button"]').some((control) => {
      if (!isOwnedNewsElement(control, post) || !evidence.isRendered(control)) return false;
      const names = evidence.explicitNames(control);
      return (names.length ? names : [evidence.visibleText(control)]).some(
        (name) => matchesDisclosureLabel(name, "aiInfo")
      );
    });
    return hasAiInfoLabel && typeof keyWords.NF_AI_INFO_POSTS === "string" ? keyWords.NF_AI_INFO_POSTS : "";
  }
  function isNewsStoriesPost(post, keyWords) {
    if (isNewsStoryShelf(post)) return keyWords.NF_STORIES;
    const evidence = getPostEvidence(post);
    const matched = evidence.select("a[href]").some((link) => {
      const url = facebookUrl(link);
      return url !== null && url.pathname.startsWith("/stories/") && url.searchParams.get("source") === "from_feed" && isOwnedNewsMetadata(link, post) && evidence.isRendered(link);
    });
    return matched ? keyWords.NF_STORIES : "";
  }
  function isNewsVerifiedBadge(post, keyWords) {
    return ownVerifiedBadges(post).length > 0 ? keyWords.NF_FILTER_VERIFIED_BADGE : "";
  }
  var init_news_detectors = __esm({
    "src/feeds/news-detectors.ts"() {
      "use strict";
      init_labels();
      init_disclosure_labels2();
      init_post_evidence();
      init_walker();
      init_blocks();
      init_paid_partnership();
      init_paid_disclosure();
      init_news_people_structure();
      init_discovery_structure();
      init_page_suggestions2();
      init_ai_destinations();
      init_media_metadata();
      init_news_author_action();
      init_news_stories();
      init_news_identity();
    }
  });

  // src/core/filters/classifiers/localized-counts.ts
  function normalizeCountDigits(value) {
    return value.replace(/\p{Nd}/gu, (digit) => {
      if (digit >= "0" && digit <= "9") return digit;
      const cached2 = digits.get(digit);
      if (cached2 !== void 0) return cached2;
      const point = digit.codePointAt(0);
      if (point === void 0) return digit;
      let start = point;
      while (start > 0 && decimalDigit.test(String.fromCodePoint(start - 1))) start -= 1;
      const decoded = String((point - start) % 10);
      digits.set(digit, decoded);
      return decoded;
    }).replace(/[\u200e\u200f\u061c]/g, "").replace(/\u066b/g, ".").replace(/\u066c/g, ",");
  }
  function normalizeUnit(value) {
    return value.normalize("NFKC").replace(/\s/g, "").toLowerCase();
  }
  function unitsForLocale(locale) {
    var _a;
    const previous = compactUnits.get(locale);
    if (previous) return previous;
    const units = /* @__PURE__ */ new Map();
    for (const compactDisplay of ["short", "long"]) {
      let formatter;
      try {
        formatter = new Intl.NumberFormat(locale || "en", { notation: "compact", compactDisplay });
      } catch (e) {
        formatter = new Intl.NumberFormat("en", { notation: "compact", compactDisplay });
      }
      for (let exponent = 3; exponent <= 12; exponent += 1) {
        for (const factor of [1, 2, 5]) {
          const count = factor * 10 ** exponent;
          const parts = formatter.formatToParts(count);
          const unit = (_a = parts.find((part) => part.type === "compact")) == null ? void 0 : _a.value;
          if (!unit) continue;
          const numeric = parts.filter((part) => ["integer", "fraction", "decimal"].includes(part.type)).map((part) => part.type === "decimal" ? "." : normalizeCountDigits(part.value)).join("");
          const divisor = Number(numeric);
          if (divisor > 0) units.set(normalizeUnit(unit), count / divisor);
        }
      }
    }
    compactUnits.set(locale, units);
    return units;
  }
  function readLocalizedCompactCount(value, locale) {
    const match = /^([0-9]+(?:[.,][0-9]+)?)\s*([^\d\s].*)$/u.exec(value);
    if (!(match == null ? void 0 : match[1]) || !match[2]) return void 0;
    const multiplier = unitsForLocale(locale).get(normalizeUnit(match[2]));
    if (multiplier === void 0) return void 0;
    return Math.round(Number(match[1].replace(",", ".")) * multiplier);
  }
  var decimalDigit, digits, compactUnits;
  var init_localized_counts = __esm({
    "src/core/filters/classifiers/localized-counts.ts"() {
      "use strict";
      decimalDigit = /\p{Nd}/u;
      digits = /* @__PURE__ */ new Map();
      compactUnits = /* @__PURE__ */ new Map();
    }
  });

  // src/core/filters/classifiers/shares-likes.ts
  function getGroupedInteger(value) {
    const match = /^[1-9]\d{0,2}([,.\u00a0\u202f])\d{3}(?:\1\d{3})*$/.exec(value);
    return match && match[0] === value ? Number(value.replace(/[,.\u00a0\u202f]/g, "")) : void 0;
  }
  function getFullNumber(value, locale = "en") {
    var _a, _b, _c;
    value = normalizeCountDigits(value).replace(/\s+([KM])$/i, "$1");
    let numericValue = 0;
    if (value !== "") {
      const upperValue = value.toUpperCase();
      if (upperValue.endsWith("K") || upperValue.endsWith("M")) {
        let multiplier = 1;
        let powY = 0;
        if (upperValue.endsWith("K")) {
          multiplier = 1e3;
          powY = 3;
        } else if (upperValue.endsWith("M")) {
          multiplier = 1e6;
          powY = 6;
        }
        const bits = upperValue.replace(/[KM]/g, "").replace(",", ".").split(".");
        numericValue = parseInt((_a = bits[0]) != null ? _a : "", 10) * multiplier;
        if (bits[1] !== void 0) {
          numericValue += parseInt(bits[1], 10) * Math.pow(10, powY - bits[1].length);
        }
      } else {
        numericValue = (_c = (_b = readLocalizedCompactCount(value, locale)) != null ? _b : getGroupedInteger(upperValue)) != null ? _c : parseInt(upperValue, 10);
      }
    }
    return numericValue;
  }
  var init_shares_likes = __esm({
    "src/core/filters/classifiers/shares-likes.ts"() {
      "use strict";
      init_localized_counts();
    }
  });

  // src/feeds/news-likes.ts
  function isRenderedCount(counter, post) {
    const evidence = getPostEvidence(post);
    const visualCounter = counter.closest("span[class][aria-hidden]");
    let ancestor = counter;
    while (ancestor && ancestor !== post) {
      if (!(ancestor === visualCounter ? evidence.isPainted(ancestor) : evidence.isVisible(ancestor)))
        return false;
      ancestor = ancestor.parentElement;
    }
    return ancestor === post;
  }
  function postExceedsLikeCount(post, options, keyWords) {
    const evidence = getPostEvidence(post);
    const counters = evidence.select(
      'span[role="toolbar"] ~ div div[role="button"] > span[class][aria-hidden] > span:not([class]) > span[class]'
    );
    for (const counter of counters) {
      if (!ownsPostElement(counter, post) || !isRenderedCount(counter, post)) continue;
      const count = getFullNumber(
        evidence.visibleText(counter).trim(),
        post.ownerDocument.documentElement.lang
      );
      if (!Number.isFinite(count)) continue;
      return count >= parseInt(options.NF_LIKES_MAXIMUM_COUNT, 10) ? keyWords.NF_LIKES_MAXIMUM : "";
    }
    return false;
  }
  var init_news_likes = __esm({
    "src/feeds/news-likes.ts"() {
      "use strict";
      init_shares_likes();
      init_post_evidence();
      init_ownership();
    }
  });

  // src/feeds/news-rail-structure.ts
  function findStructuralRailAdSection(rail, heading) {
    for (let section = heading.parentElement; section && section !== rail; section = section.parentElement) {
      if (section.hasAttribute(postAtt) || section.querySelector(newsSelectors.railContentBoundary))
        return null;
      const evidence = getPostEvidence(section);
      const headings = evidence.select(newsSelectors.advertisingRailHeadings);
      if (headings.length !== 1 || headings[0] !== heading) return null;
      if (!evidence.isRendered(heading)) return null;
      const ad = evidence.select(newsSelectors.attributedAdLinks).some((link) => {
        if (!ownsPostElement(link, section) || !evidence.isRendered(link) || !(heading.compareDocumentPosition(link) & Node.DOCUMENT_POSITION_FOLLOWING))
          return false;
        try {
          const url = new URL(link.getAttribute("href") || "", "https://www.facebook.com/");
          if (url.protocol !== "https:" || url.hostname !== "l.facebook.com" || url.pathname !== "/l.php" || url.username || url.password || !url.searchParams.has("u"))
            return false;
          return evidence.select(sharedSelectors.images, link).some((image) => {
            let ancestor = image;
            while (ancestor && ancestor !== link) {
              if (!evidence.isPainted(ancestor)) return false;
              ancestor = ancestor.parentElement;
            }
            return ancestor === link;
          });
        } catch (e) {
          return false;
        }
      });
      if (ad) return section;
    }
    return null;
  }
  var init_news_rail_structure = __esm({
    "src/feeds/news-rail-structure.ts"() {
      "use strict";
      init_post_evidence();
      init_ownership();
      init_attributes();
      init_news();
      init_shared();
    }
  });

  // src/feeds/news-right-rail.ts
  function getNormalizedElementText(element) {
    if (!element) {
      return "";
    }
    return cleanText(element.textContent || "").replace(/[\u200B-\u200D\uFEFF]/g, "").replace(/\s+/g, " ").trim();
  }
  function isRightRailHeadingText(element, text) {
    const normalizedText = getNormalizedElementText(element);
    const normalizedTarget = cleanText(text || "").replace(/\s+/g, " ").trim();
    return normalizedText.length > 0 && normalizedTarget.length > 0 && normalizedText.toLocaleLowerCase() === normalizedTarget.toLocaleLowerCase();
  }
  function isAfterElement(source, target) {
    if (!source || !target || typeof source.compareDocumentPosition !== "function") {
      return false;
    }
    return !!(source.compareDocumentPosition(target) & Node.DOCUMENT_POSITION_FOLLOWING);
  }
  function isPlausibleRightRailAdLink(link) {
    if (!link) {
      return false;
    }
    const href = link.href || link.getAttribute("href") || "";
    if (href.startsWith("https://l.facebook.com/l.php")) {
      return true;
    }
    return /(?:utm_[a-z0-9_]+|fbclid|ad_id|adset_id|campaign_id)(?:=|%3D)/i.test(href);
  }
  function hasPlausibleRightRailAdLink(section, heading) {
    if (!section || !heading) {
      return false;
    }
    return Array.from(section.querySelectorAll("a")).some(
      (link) => isAfterElement(heading, link) && isPlausibleRightRailAdLink(link)
    );
  }
  function hasOtherRightRailHeading(section, sponsoredHeading, sponsoredLabel) {
    if (!section || !sponsoredHeading) {
      return false;
    }
    const headingQuery = 'h1, h2, h3, h4, [role="heading"]';
    return Array.from(section.querySelectorAll(headingQuery)).some(
      (heading) => heading !== sponsoredHeading && getNormalizedElementText(heading).length > 0 && !isRightRailHeadingText(heading, sponsoredLabel)
    );
  }
  function findRightRailSponsoredSection(rightRail, sponsoredHeading, sponsoredLabel) {
    if (!rightRail || !sponsoredHeading || !sponsoredLabel) {
      return null;
    }
    let current2 = sponsoredHeading.parentElement;
    while (current2 && current2 !== rightRail) {
      if (current2.hasAttribute(postAtt)) {
        return null;
      }
      if (hasPlausibleRightRailAdLink(current2, sponsoredHeading) && !hasOtherRightRailHeading(current2, sponsoredHeading, sponsoredLabel)) {
        return current2;
      }
      current2 = current2.parentElement;
    }
    return null;
  }
  function scrubRightRailSponsored(context) {
    if (!context) return false;
    const { keyWords, state, options } = context;
    if (!keyWords || !state || !options || !keyWords.SPONSORED) {
      return false;
    }
    const rightRail = document.querySelector('div[role="complementary"]');
    if (!rightRail) {
      return false;
    }
    const headings = Array.from(rightRail.querySelectorAll('h1, h2, h3, h4, [role="heading"]'));
    let hidden = false;
    for (const heading of headings) {
      const section = findStructuralRailAdSection(rightRail, heading) || (isRightRailHeadingText(heading, keyWords.SPONSORED) ? findRightRailSponsoredSection(rightRail, heading, keyWords.SPONSORED) : null);
      if (section) {
        hideFeature(section, keyWords.SPONSORED, false, context);
        hidden = true;
      }
    }
    return hidden;
  }
  function scrubRightRailSuggestions(context) {
    if (!context) return false;
    const { keyWords, state, options } = context;
    const query = 'div[role="complementary"] > div > div > div > div > div:not([data-visualcompletion])';
    for (const container of document.querySelectorAll(query)) {
      for (const item of container.querySelectorAll(`:scope > div:not([${postAtt}])`)) {
        if (hasDiscoveryShelf(item, "groups") || hasPeopleDiscoveryStructure(item) || hasPageSuggestionShelf(item)) {
          hideNewsPost(item, keyWords.NF_SUGGESTIONS, false, {
            options,
            keyWords,
            attributes: { postAtt, postAttTab },
            state
          });
          continue;
        }
        const kinds2 = ["suggested", "groups", "people"];
        if (!kinds2.some((kind) => hasNewsCardHeading(item, kind))) continue;
        const otherHeading = Array.from(
          item.querySelectorAll('h1, h2, h3, h4, [role="heading"]')
        ).some((heading) => {
          const label = heading.textContent || "";
          return label.trim() !== "" && !kinds2.some((kind) => matchesNewsLabel(label, kind));
        });
        if (otherHeading || item.querySelector('a[href="/events/birthdays/"]')) continue;
        hideNewsPost(item, keyWords.NF_SUGGESTIONS, false, {
          options,
          keyWords,
          attributes: { postAtt, postAttTab },
          state
        });
      }
    }
  }
  var init_news_right_rail = __esm({
    "src/feeds/news-right-rail.ts"() {
      "use strict";
      init_labels();
      init_news_identity();
      init_text_normalize();
      init_attributes();
      init_hide();
      init_news_rail_structure();
      init_discovery_structure();
      init_page_suggestions2();
      init_news_people_structure();
    }
  });

  // src/feeds/news-feature-boundary.ts
  function isStandaloneNewsFeature(candidate, main, allowIndependentPost = false) {
    if (!candidate || !main || candidate === main || !main.contains(candidate)) return false;
    const owner = candidate.closest(sharedSelectors.postOwner);
    if (owner && (!allowIndependentPost || owner !== candidate)) return false;
    if (candidate.closest(sharedSelectors.authoredContent) || candidate.querySelector(newsSelectors.featureContentBoundary))
      return false;
    return getPostEvidence(main).isRendered(candidate);
  }
  var init_news_feature_boundary = __esm({
    "src/feeds/news-feature-boundary.ts"() {
      "use strict";
      init_post_evidence();
      init_news();
      init_shared();
    }
  });

  // src/feeds/news-sidebar-target.ts
  function getAiSidebarLinkTarget(link, surface, matchesDestination) {
    var _a;
    if (!ownsPostElement(link, surface) || !isNewsFeatureRendered(link, surface, "sidebar"))
      return null;
    const item = link.closest("li");
    if (!item || item === surface || !surface.contains(item)) return link;
    const links = Array.from(item.querySelectorAll(sharedSelectors.links));
    if (links.some((candidate) => !matchesDestination(candidate))) return link;
    if (item.querySelector(`${sharedSelectors.postOwner}, ${sharedSelectors.authoredContent}`) || Array.from(item.querySelectorAll(sharedSelectors.interactive)).some(
      (control) => !links.some((candidate) => candidate === control || candidate.contains(control))
    ))
      return link;
    const walker = item.ownerDocument.createTreeWalker(item, NodeFilter.SHOW_TEXT);
    let node;
    while (node = walker.nextNode()) {
      const textNode = node;
      if (((_a = textNode.textContent) == null ? void 0 : _a.trim()) && !links.some((candidate) => candidate.contains(textNode)))
        return link;
    }
    return item;
  }
  var init_news_sidebar_target = __esm({
    "src/feeds/news-sidebar-target.ts"() {
      "use strict";
      init_ownership();
      init_shared();
      init_news_presentation();
    }
  });

  // src/feeds/news-features.ts
  function findTopCardsForPagesContainer(mainColumn) {
    if (!mainColumn) {
      return null;
    }
    const labelledRegion = mainColumn.querySelector(
      'div[role="region"][aria-label="profile plus top of feed cards"]'
    );
    if (isStandaloneNewsFeature(labelledRegion, mainColumn)) {
      return labelledRegion;
    }
    const anchors = Array.from(
      mainColumn.querySelectorAll('a[href="/reel/"], a[href="/stories/"]')
    ).filter((link) => !link.closest(sharedSelectors.authoredContent));
    if (anchors.length === 0) {
      return null;
    }
    const candidates = /* @__PURE__ */ new Set();
    anchors.forEach((anchor) => {
      if (anchor.closest('div[role="article"], div[aria-posinset]')) {
        return;
      }
      const region = anchor.closest('div[role="region"]');
      if (isStandaloneNewsFeature(region, mainColumn)) {
        candidates.add(region);
      }
    });
    for (const region of candidates) {
      if (region.querySelector('a[href="/reel/"]') && region.querySelector('a[href="/stories/"]')) {
        return region;
      }
    }
    const reelsLink = anchors.find(
      (anchor) => anchor.getAttribute("href") === "/reel/" && !anchor.closest('div[role="article"], div[aria-posinset]')
    );
    const storiesLink = anchors.find(
      (anchor) => anchor.getAttribute("href") === "/stories/" && !anchor.closest('div[role="article"], div[aria-posinset]')
    );
    if (!reelsLink || !storiesLink) {
      return null;
    }
    let node = reelsLink.parentElement;
    while (node && node !== mainColumn) {
      if (node.contains(storiesLink) && isStandaloneNewsFeature(node, mainColumn)) {
        return node;
      }
      node = node.parentElement;
    }
    return null;
  }
  function scrubTabbies(context) {
    if (!context) return;
    const { keyWords, state } = context;
    if (!keyWords || !state) {
      return;
    }
    const tabLabel = keyWords.NF_TABLIST_STORIES_REELS_ROOMS;
    const queryTabList = 'div[role="main"] > div > div > div > div > div > div > div > div[role="tablist"]';
    const elTabList = document.querySelector(queryTabList);
    if (elTabList) {
      if (elTabList.hasAttribute(postAttChildFlag)) {
        return;
      }
      const elParent = climbUpTheTree(elTabList, 4);
      if (elParent instanceof Element && isStandaloneNewsFeature(elParent, elTabList.closest(newsSelectors.mainSurface))) {
        if (tabLabel) {
          hideFeature(elParent, tabLabel.replaceAll('"', ""), false, context);
        }
        elTabList.setAttribute(postAttChildFlag, "tablist");
        return;
      }
    } else {
      const queryForCreateStory = 'div[role="main"] > div > div > div > div > div > div > div > div a[href*="/stories/create"]';
      const elCreateStory = document.querySelector(queryForCreateStory);
      if (elCreateStory && !elCreateStory.hasAttribute(postAttChildFlag)) {
        const elParent = getStoriesParent(elCreateStory);
        const url = facebookUrl(elCreateStory);
        if (elParent instanceof Element && url && /^\/stories\/create\/?$/.test(url.pathname) && isStandaloneNewsFeature(elParent, elCreateStory.closest(newsSelectors.mainSurface))) {
          hideFeature(elParent, keyWords.NF_TABLIST_STORIES_REELS_ROOMS, false, context);
          elCreateStory.setAttribute(postAttChildFlag, "1");
        }
      }
    }
  }
  function getStoriesParent(element) {
    var _a;
    const elAFewBranchesUp = climbUpTheTree(element, 4);
    const moreStories = elAFewBranchesUp instanceof Element ? elAFewBranchesUp.querySelectorAll('a[href*="/stories/"]') : [];
    let elParent = null;
    if (moreStories.length > 1) {
      elParent = climbUpTheTree((_a = element == null ? void 0 : element.closest('div[aria-label][role="region"]')) != null ? _a : null, 4);
    } else {
      elParent = climbUpTheTree(element, 7);
    }
    return elParent;
  }
  function scrubSurvey(context) {
    if (!context) return;
    const { keyWords } = context;
    const btnSurvey = Array.from(
      document.querySelectorAll(
        `${newsSelectors.surveyButton}:not([${postAtt}]):not([${postAttChildFlag}])`
      )
    ).find((button) => {
      const link = button.parentElement;
      const url = link ? facebookUrl(link) : null;
      return !button.closest(`[${postAtt}]`) && url && /^\/survey\/?$/.test(url.pathname) && url.searchParams.has("session") && !button.closest(sharedSelectors.authoredContent);
    });
    if (btnSurvey) {
      const elContainer = climbUpTheTree(btnSurvey.closest('[style*="border-radius"]'), 3);
      if (elContainer instanceof Element && isStandaloneNewsFeature(elContainer, btnSurvey.closest(newsSelectors.mainSurface), true)) {
        hideFeature(elContainer, "Survey", false, context);
        btnSurvey.setAttribute(postAttChildFlag, keyWords.NF_SURVEY);
      }
    }
  }
  function scrubTopCardsForPages(context) {
    if (!context) return;
    const { keyWords } = context;
    const mainColumn = document.querySelector(newsSelectors.mainColumn);
    if (!mainColumn) {
      return;
    }
    const container = findTopCardsForPagesContainer(mainColumn);
    if (!container || container.hasAttribute(postAttChildFlag)) {
      return;
    }
    hideFeature(container, keyWords.NF_TOP_CARDS_PAGES, false, context);
    container.setAttribute(postAttChildFlag, keyWords.NF_TOP_CARDS_PAGES);
  }
  function scrubVerifiedBadges(context) {
    if (!context) return;
    const targets = /* @__PURE__ */ new Map();
    for (const root of [
      document.querySelector(newsSelectors.mainColumn),
      document.querySelector(newsSelectors.dialog)
    ]) {
      if (!root) continue;
      for (const post of root.querySelectorAll(newsSelectors.standardPost)) {
        for (const badge of ownVerifiedBadges(post)) {
          targets.set(badge, [...newsCollapsedSpacing, "width", "height"]);
          let wrapper = badge.parentElement;
          while (wrapper && wrapper.tagName === "SPAN" && isBadgeOnlyWrapper(wrapper, badge)) {
            targets.set(wrapper, newsCollapsedSpacing);
            wrapper = wrapper.parentElement;
          }
        }
      }
    }
    reconcileNewsPresentation("badge", targets, context.state.cssHideVerifiedBadge);
  }
  function getSidePanelAiTargets() {
    const targets = /* @__PURE__ */ new Set();
    const navs = Array.from(document.querySelectorAll('div[role="navigation"]'));
    navs.forEach((nav) => {
      const metaLinks = Array.from(nav.querySelectorAll("a[href]")).filter(
        (link) => isMetaAiLink(link) || isManusAiLink(link)
      );
      metaLinks.forEach((link) => {
        const matchesDestination = isManusAiLink(link) ? isManusAiLink : isMetaAiLink;
        const target = getAiSidebarLinkTarget(link, nav, matchesDestination);
        if (target) targets.add(target);
      });
      const navItems = Array.from(nav.querySelectorAll("li"));
      navItems.forEach((li) => {
        if (Array.from(targets).some((target) => li.contains(target))) return;
        const text = li.textContent ? li.textContent.trim() : "";
        if (text === "Manus AI") {
          targets.add(li);
        }
      });
    });
    const rightPanel = document.querySelector('div[role="complementary"]');
    if (rightPanel) {
      const metaThreads = rightPanel.querySelectorAll('a[href*="/messages/t/36327,2227039302/"]');
      metaThreads.forEach((link) => {
        var _a;
        if (((_a = facebookUrl(link)) == null ? void 0 : _a.pathname) !== "/messages/t/36327,2227039302/") return;
        const target = getAiSidebarLinkTarget(
          link,
          rightPanel,
          (candidate) => {
            var _a2;
            return ((_a2 = facebookUrl(candidate)) == null ? void 0 : _a2.pathname) === "/messages/t/36327,2227039302/";
          }
        );
        if (target) targets.add(target);
      });
      const rightItems = Array.from(rightPanel.querySelectorAll("li"));
      rightItems.forEach((li) => {
        if (Array.from(targets).some((target) => li.contains(target))) return;
        const text = li.textContent ? li.textContent.trim() : "";
        if (text.includes("Meta AI")) {
          targets.add(li);
        }
      });
    }
    return Array.from(targets);
  }
  function scrubSidePanelAi(context) {
    if (!context) return;
    const targets = new Map(getSidePanelAiTargets().map((target) => [target, newsCollapsedSpacing]));
    reconcileNewsPresentation("sidebar", targets, context.state.hideAtt);
  }
  var init_news_features = __esm({
    "src/feeds/news-features.ts"() {
      "use strict";
      init_attributes();
      init_hide();
      init_dom();
      init_news();
      init_shared();
      init_post_evidence();
      init_news_feature_boundary();
      init_news_sidebar_target();
      init_ai_destinations();
      init_news_identity();
      init_news_presentation();
    }
  });

  // src/feeds/news-meta-ai.ts
  function isReactFiber(value) {
    return typeof value === "object" && value !== null;
  }
  function getReactFiberFromElement(element) {
    let current2 = element;
    let depth = 0;
    while (current2 && depth < 4) {
      const reactFiberKey = Object.getOwnPropertyNames(current2).find(
        (key) => key.startsWith("__reactFiber$") || key.startsWith("__reactInternalInstance$")
      );
      if (reactFiberKey) {
        const candidate = Reflect.get(current2, reactFiberKey);
        if (isReactFiber(candidate)) return candidate;
      }
      current2 = current2.parentElement;
      depth += 1;
    }
    return null;
  }
  function findAncestorFiber(fiber, predicate) {
    let current2 = fiber;
    let safetyCounter = 0;
    while (current2 && safetyCounter < 50) {
      if (predicate(current2)) {
        return current2;
      }
      current2 = isReactFiber(current2.return) ? current2.return : null;
      safetyCounter += 1;
    }
    return null;
  }
  function isMetaAiSuggestionFiber(fiber) {
    if (!fiber || typeof fiber.key !== "string" || !fiber.key.startsWith("suggestion-")) {
      return false;
    }
    const props = fiber.memoizedProps || fiber.pendingProps;
    if (!isReactFiber(props)) {
      return false;
    }
    return Object.prototype.hasOwnProperty.call(props, "promptId") && Object.prototype.hasOwnProperty.call(props, "genAISessionID");
  }
  function getMetaAiSuggestionChipSignal(button) {
    const fiber = getReactFiberFromElement(button);
    if (!fiber) {
      return null;
    }
    const suggestionFiber = findAncestorFiber(fiber, isMetaAiSuggestionFiber);
    const props = suggestionFiber ? suggestionFiber.memoizedProps || suggestionFiber.pendingProps : null;
    if (!suggestionFiber || !isReactFiber(props)) {
      return null;
    }
    const { promptId, genAISessionID } = props;
    if (!promptId || !genAISessionID) {
      return null;
    }
    return {
      promptId,
      genAISessionID,
      suggestionKey: suggestionFiber.key
    };
  }
  function isButtonLike(element) {
    if (!element || typeof element.getAttribute !== "function") {
      return false;
    }
    return element.tagName === "BUTTON" || element.getAttribute("role") === "button";
  }
  function getMetaAiPromptChipButtons(row) {
    if (!row || typeof row.querySelectorAll !== "function") {
      return [];
    }
    const evidence = getPostEvidence(row);
    return evidence.select(newsSelectors.promptButtons).filter((button) => {
      var _a;
      const parentAction = (_a = button.parentElement) == null ? void 0 : _a.closest(newsSelectors.peopleActions);
      return (!parentAction || !row.contains(parentAction)) && !button.closest(sharedSelectors.authoredContent) && evidence.isRendered(button);
    });
  }
  function getMetaAiPromptButtonText(button) {
    if (!button || typeof button.textContent !== "string") {
      return "";
    }
    return cleanText(getPostEvidence(button).visibleText(button)).trim();
  }
  function hasMetaAiPromptButtonIcon(button) {
    if (!button || typeof button.querySelector !== "function") {
      return false;
    }
    const evidence = getPostEvidence(button);
    return evidence.select(newsSelectors.promptIcons).some((icon) => evidence.isRendered(icon));
  }
  function hasMetaAiPromptButtonLabel(button) {
    if (!button || typeof button.getAttribute !== "function") {
      return false;
    }
    return ["aria-label", "title"].some((attributeName) => {
      const attributeValue = button.getAttribute(attributeName);
      return typeof attributeValue === "string" && attributeValue.trim() !== "";
    });
  }
  function hasMetaAiPromptDomSignature(row) {
    const chipButtons = getMetaAiPromptChipButtons(row);
    if (chipButtons.length !== 3) {
      return false;
    }
    if (new Set(chipButtons.map((button) => button.closest(newsSelectors.peopleTiles))).size !== 3)
      return false;
    const buttonTexts = chipButtons.map((button) => getMetaAiPromptButtonText(button));
    if (buttonTexts[0] === "" || buttonTexts[1] === "" || buttonTexts[2] !== "") {
      return false;
    }
    const firstButtonHasIcon = hasMetaAiPromptButtonIcon(chipButtons[0]);
    const lastButtonHasIcon = hasMetaAiPromptButtonIcon(chipButtons[2]);
    const lastButtonHasLabel = hasMetaAiPromptButtonLabel(chipButtons[2]);
    return firstButtonHasIcon && (lastButtonHasIcon || lastButtonHasLabel);
  }
  function isMetaAiPromptCandidateRow(row, root) {
    if (!row || !root || row === root || typeof row.querySelectorAll !== "function") {
      return false;
    }
    const hscrollChildren = row.querySelectorAll('[data-type="hscroll-child"]');
    if (hscrollChildren.length < 2) {
      return false;
    }
    const chipButtons = getMetaAiPromptChipButtons(row);
    if (chipButtons.length < 2) {
      return false;
    }
    const contentLinks = Array.from(row.querySelectorAll("a[href]")).filter((link) => {
      if (isButtonLike(link)) {
        return false;
      }
      const buttonAncestor = link.closest('[role="button"], button');
      return !buttonAncestor;
    });
    return contentLinks.length === 0;
  }
  function containsOnlyPromptContent(row) {
    var _a, _b;
    const textWalker = document.createTreeWalker(row, NodeFilter.SHOW_TEXT);
    let node;
    while (node = textWalker.nextNode()) {
      if (((_a = node.textContent) == null ? void 0 : _a.trim()) && !((_b = node.parentElement) == null ? void 0 : _b.closest('[data-type="hscroll-child"]')))
        return false;
    }
    return Array.from(row.querySelectorAll('button, [role="button"], img, svg, video, input')).every(
      (element) => element.closest('[data-type="hscroll-child"]') !== null
    );
  }
  function findMetaAiPromptCandidateRows(root) {
    if (!root || typeof root.querySelectorAll !== "function") {
      return [];
    }
    const candidateRows = /* @__PURE__ */ new Set();
    const chips = root.querySelectorAll('[data-type="hscroll-child"]');
    chips.forEach((chip) => {
      if (chip.closest(sharedSelectors.authoredContent)) return;
      let current2 = chip.parentElement;
      while (current2 && current2 !== root) {
        if (current2.matches(newsSelectors.standardPost)) break;
        if (getPostEvidence(root).isRendered(current2) && isMetaAiPromptCandidateRow(current2, root) && containsOnlyPromptContent(current2)) {
          candidateRows.add(current2);
        }
        current2 = current2.parentElement;
      }
    });
    const rows = Array.from(candidateRows);
    return rows.filter((row) => !rows.some((other) => other !== row && other.contains(row)));
  }
  function isMetaAiPromptSuggestionRow(row) {
    const sessionMatches = /* @__PURE__ */ new Map();
    const signals = getMetaAiPromptChipButtons(row).map((button) => getMetaAiSuggestionChipSignal(button)).filter((signal) => signal !== null);
    signals.forEach((signal) => {
      var _a;
      if (!sessionMatches.has(signal.genAISessionID)) {
        sessionMatches.set(signal.genAISessionID, /* @__PURE__ */ new Set());
      }
      (_a = sessionMatches.get(signal.genAISessionID)) == null ? void 0 : _a.add(`${signal.suggestionKey}:${signal.promptId}`);
    });
    if (Array.from(sessionMatches.values()).some((signalSet) => signalSet.size >= 2)) {
      return true;
    }
    return hasMetaAiPromptDomSignature(row);
  }
  function inspectMetaAiPromptRows(root) {
    const candidateRows = findMetaAiPromptCandidateRows(root);
    if (candidateRows.length === 0) {
      return {
        candidateRows: [],
        confirmedRows: [],
        hasUnresolvedCandidates: false
      };
    }
    const confirmedRows = candidateRows.filter((row) => isMetaAiPromptSuggestionRow(row));
    const confirmedSet = new Set(confirmedRows);
    return {
      candidateRows,
      confirmedRows,
      hasUnresolvedCandidates: candidateRows.some((row) => !confirmedSet.has(row))
    };
  }
  function findMetaAiPromptSuggestionRows(root) {
    return inspectMetaAiPromptRows(root).confirmedRows;
  }
  function hideMetaAiPromptSuggestionRows(rows, context) {
    if (!Array.isArray(rows) || !context || rows.length === 0) {
      return false;
    }
    const { keyWords } = context;
    if (!keyWords) {
      return false;
    }
    rows.forEach((row) => hideFeatureNoCaption(row, keyWords.NF_META_AI_PROMPTS, context));
    return true;
  }
  function hasMetaAiPromptSuggestionRow(root) {
    return findMetaAiPromptSuggestionRows(root).length > 0;
  }
  function scrubMetaAiPromptSuggestions(context, root = null) {
    if (!context) {
      return false;
    }
    const { options } = context;
    if (!options || options.NF_META_AI_PROMPTS !== true) {
      return false;
    }
    const scanRoot = root || document.querySelector(newsSelectors.mainColumn);
    if (!scanRoot) {
      return false;
    }
    const promptInspection = inspectMetaAiPromptRows(scanRoot);
    return hideMetaAiPromptSuggestionRows(promptInspection.confirmedRows, context);
  }
  var init_news_meta_ai = __esm({
    "src/feeds/news-meta-ai.ts"() {
      "use strict";
      init_text_normalize();
      init_post_evidence();
      init_hide();
      init_news();
      init_shared();
    }
  });

  // src/feeds/news-friend-requests.ts
  function isFriendsDestination(link, requestsOnly = false) {
    const url = facebookUrl(link);
    return !!url && (/^\/friends\/requests\/?$/.test(url.pathname) || !requestsOnly && /^\/friends\/?$/.test(url.pathname));
  }
  function isRequestSignal(element, section) {
    return ownsPostElement(element, section) && getPostEvidence(section).isRendered(element);
  }
  function hasFriendsHeader(section, heading) {
    return Array.from(section.querySelectorAll(newsSelectors.railFriendLinks)).some((link) => {
      if (!isFriendsDestination(link) || !isRequestSignal(link, section)) return false;
      let row = link;
      while (row && row !== section) {
        if (row.contains(heading) && !Array.from(row.querySelectorAll(newsSelectors.railActions)).some(
          (action) => isRequestSignal(action, section)
        ))
          return true;
        row = row.parentElement;
      }
      return false;
    });
  }
  function hasRequestCard(section) {
    return Array.from(section.querySelectorAll(newsSelectors.railRequestLinks)).some((link) => {
      if (!isFriendsDestination(link, true) || !isRequestSignal(link, section)) return false;
      let card = link.parentElement;
      while (card && card !== section) {
        if (Array.from(card.querySelectorAll(newsSelectors.railHeadings)).some(
          (heading) => isRequestSignal(heading, section)
        ))
          return false;
        if (Array.from(card.querySelectorAll(newsSelectors.railActions)).filter(
          (action) => {
            var _a;
            return isRequestSignal(action, section) && !((_a = action.parentElement) == null ? void 0 : _a.closest(newsSelectors.railActions));
          }
        ).length >= 2)
          return true;
        card = card.parentElement;
      }
      return false;
    });
  }
  function getRightRailFriendRequestPanels() {
    const panels = /* @__PURE__ */ new Set();
    for (const rail of document.querySelectorAll(newsSelectors.rightRail)) {
      if (rail.closest(newsSelectors.railContentBoundary)) continue;
      if (!getPostEvidence(rail.ownerDocument.documentElement).isRendered(rail)) continue;
      for (const heading of rail.querySelectorAll(newsSelectors.railHeadings)) {
        if (heading.closest(`${newsSelectors.railContentBoundary}, ${sharedSelectors.authoredContent}`))
          continue;
        let section = heading.parentElement;
        while (section && section !== rail) {
          if (section.closest('[hidden], [inert], [aria-hidden="true"]')) break;
          if (!getPostEvidence(section).isVisible(section) && !isNewsFeatureCollapsed(section, "friendRequests"))
            break;
          if (!isRequestSignal(heading, section)) break;
          const boundary = section;
          if (Array.from(boundary.querySelectorAll(newsSelectors.railHeadings)).filter(
            (candidate) => isRequestSignal(candidate, boundary)
          ).length !== 1)
            break;
          if (section.querySelector(newsSelectors.railContentBoundary)) break;
          if (hasFriendsHeader(section, heading) && hasRequestCard(section)) {
            panels.add(section);
            break;
          }
          section = section.parentElement;
        }
      }
    }
    return Array.from(panels);
  }
  function scrubRightRailFriendRequests(context) {
    const targets = new Map(
      getRightRailFriendRequestPanels().map((panel) => [panel, ["display"]])
    );
    reconcileNewsPresentation("friendRequests", targets, context.state.hideWithNoCaptionAtt);
  }
  var init_news_friend_requests = __esm({
    "src/feeds/news-friend-requests.ts"() {
      "use strict";
      init_news();
      init_shared();
      init_news_presentation();
      init_post_evidence();
      init_ownership();
    }
  });

  // src/feeds/news.ts
  function mopNewsFeed(context) {
    if (!context) {
      return null;
    }
    const { state, options, filters, keyWords, pathInfo: pathInfo2 } = context;
    if (!state || !options || !filters || !keyWords || !pathInfo2) {
      return null;
    }
    if (!options.NF_HIDE_VERIFIED_BADGE) restoreNewsPresentation("badge");
    if (!options.NF_AI_SIDE_PANELS) restoreNewsPresentation("sidebar");
    if (!options.NF_FRIEND_REQUESTS) restoreNewsPresentation("friendRequests");
    const [dirtyMainColumn, dirtyDialog] = isNewsDirty(state);
    const mainColumn = dirtyMainColumn || document.querySelector(newsSelectors.mainColumn);
    const elDialog = dirtyDialog || document.querySelector(newsSelectors.dialog);
    const shouldSweepPosts = shouldSweepNewsPosts(state, mainColumn, !!dirtyMainColumn);
    if (!dirtyMainColumn && !dirtyDialog && !shouldSweepPosts) {
      return null;
    }
    const mainToken = getDirtyToken(dirtyMainColumn);
    const dialogToken = getDirtyToken(dirtyDialog);
    const changedPosts = shouldSweepPosts ? findChangedNewsPosts(mainColumn, state) : /* @__PURE__ */ new Set();
    if (dirtyMainColumn) {
      if (options.NF_TABLIST_STORIES_REELS_ROOMS) {
        scrubTabbies(context);
      }
      if (options.NF_SURVEY) {
        scrubSurvey(context);
      }
      if (options.NF_TOP_CARDS_PAGES) {
        scrubTopCardsForPages(context);
      }
      if (options.NF_SUGGESTIONS) {
        scrubRightRailSuggestions(context);
      }
    }
    if (options.NF_HIDE_VERIFIED_BADGE && (dirtyMainColumn || dirtyDialog)) {
      scrubVerifiedBadges(context);
    }
    if (options.NF_AI_SIDE_PANELS && shouldSweepPosts) {
      scrubSidePanelAi(context);
    }
    if (options.NF_FRIEND_REQUESTS && shouldSweepPosts) {
      scrubRightRailFriendRequests(context);
    }
    if (options.NF_SPONSORED && shouldSweepPosts) {
      scrubRightRailSponsored(context);
      scrubOrphanSponsoredNewsPosts(context, mainColumn);
    }
    if (mainColumn && options.NF_META_AI_PROMPTS && shouldSweepPosts) {
      scrubMetaAiPromptSuggestions(context, mainColumn);
    }
    if (mainColumn && shouldSweepPosts) {
      const posts = /* @__PURE__ */ new Set([...getCollectionOfNewsPosts(), ...changedPosts]);
      for (const post of posts) {
        if (!post.hasChildNodes()) {
          if (changedPosts.has(post)) {
            const trace2 = beginPostTrace(post, "content-changed");
            restoreNewsPost(post, state);
            finishPostTrace(trace2, "restore");
          }
          continue;
        }
        let hideReason = "";
        let isSponsoredPost = false;
        let matchedRule = null;
        const alreadyProcessed = post.hasAttribute(postAtt) && !changedPosts.has(post);
        const trace = beginPostTrace(
          post,
          alreadyProcessed ? "retained" : changedPosts.has(post) ? "content-changed" : "discovered"
        );
        if (!alreadyProcessed) {
          doLightDusting(post, state);
          if (hideReason === "" && options.NF_REELS_SHORT_VIDEOS) {
            hideReason = isNewsReelsAndShortVideos(post, keyWords);
            if (hideReason) matchedRule = "NF_REELS_SHORT_VIDEOS";
          }
          if (hideReason === "" && options.NF_SHORT_REEL_VIDEO) {
            hideReason = isNewsShortReelVideo(post, keyWords);
            if (hideReason) matchedRule = "NF_SHORT_REEL_VIDEO";
          }
          if (hideReason === "" && options.NF_META_AI) {
            hideReason = isNewsMetaAICard(post, keyWords);
            if (hideReason) matchedRule = "NF_META_AI";
          }
          if (hideReason === "" && options.NF_AI_INFO_POSTS) {
            hideReason = isNewsAiInfoPost(post, keyWords);
            if (hideReason) matchedRule = "NF_AI_INFO_POSTS";
          }
          if (hideReason === "" && options.NF_PAID_PARTNERSHIP) {
            hideReason = isNewsPaidPartnership(post, keyWords);
            if (hideReason) matchedRule = "NF_PAID_PARTNERSHIP";
          }
          if (hideReason === "" && options.NF_PEOPLE_YOU_MAY_KNOW) {
            hideReason = isNewsPeopleYouMayKnow(post, keyWords);
            if (hideReason) matchedRule = "NF_PEOPLE_YOU_MAY_KNOW";
          }
          if (hideReason === "" && options.NF_SUGGESTIONS) {
            hideReason = isNewsSuggested(post, state, keyWords);
            if (hideReason) matchedRule = "NF_SUGGESTIONS";
          }
          if (hideReason === "" && options.NF_FOLLOW) {
            hideReason = isNewsFollow(post, keyWords);
            if (hideReason) matchedRule = "NF_FOLLOW";
          }
          if (hideReason === "" && options.NF_PARTICIPATE) {
            hideReason = isNewsParticipate(post, keyWords);
            if (hideReason) matchedRule = "NF_PARTICIPATE";
          }
          if (hideReason === "" && options.NF_SPONSORED_PAID) {
            hideReason = isNewsSponsoredPaidBy(post, keyWords);
            if (hideReason) matchedRule = "NF_SPONSORED_PAID";
          }
          if (hideReason === "" && options.NF_EVENTS_YOU_MAY_LIKE) {
            hideReason = isNewsEventsYouMayLike(post, keyWords);
            if (hideReason) matchedRule = "NF_EVENTS_YOU_MAY_LIKE";
          }
          if (hideReason === "" && options.NF_FILTER_VERIFIED_BADGE) {
            hideReason = isNewsVerifiedBadge(post, keyWords);
            if (hideReason) matchedRule = "NF_FILTER_VERIFIED_BADGE";
          }
          if (hideReason === "" && options.NF_STORIES) {
            hideReason = isNewsStoriesPost(post, keyWords);
            if (hideReason) matchedRule = "NF_STORIES";
          }
          if (hideReason === "" && options.NF_ANIMATED_GIFS_POSTS) {
            hideReason = hasNewsAnimatedGifContent(post, keyWords);
            if (hideReason) matchedRule = "NF_ANIMATED_GIFS_POSTS";
          }
          if (hideReason === "" && options.NF_SPONSORED && isSponsored(post, state)) {
            isSponsoredPost = true;
            hideReason = keyWords.SPONSORED;
            if (hideReason) matchedRule = "NF_SPONSORED";
          }
          if (hideReason === "" && options.NF_BLOCKED_ENABLED) {
            hideReason = findNewsBlockedText(post, options, filters);
            if (hideReason) matchedRule = "NF_BLOCKED_ENABLED";
          }
          if (hideReason === "" && options.NF_LIKES_MAXIMUM) {
            hideReason = postExceedsLikeCount(post, options, keyWords) || "";
            if (hideReason) matchedRule = "NF_LIKES_MAXIMUM";
          }
        }
        if (hideReason.length > 0) {
          hideNewsPost(post, hideReason, isSponsoredPost, {
            options,
            keyWords,
            attributes: {
              postAtt,
              postAttTab
            },
            state
          });
        } else if (!alreadyProcessed) {
          if (changedPosts.has(post)) restoreNewsPost(post, state);
          if (options.NF_ANIMATED_GIFS_PAUSE) {
            swatTheMosquitos(post);
          }
          if (state.hideAnInfoBox) {
            scrubInfoBoxes(post, options, keyWords, pathInfo2, state);
          }
          if (options.NF_SHARES) {
            hideNumberOfShares(post, state, options);
          }
        }
        finishPostTrace(
          trace,
          hideReason ? "hide" : alreadyProcessed ? "retain" : changedPosts.has(post) ? "restore" : "allow",
          matchedRule
        );
        rememberHiddenNewsContent(post);
      }
      state.lastNewsPostSweepAt = Date.now();
    }
    if (dirtyMainColumn && mainColumn) {
      acknowledgeNewsRoot(mainColumn, mainToken);
      state.noChangeCounter = 0;
    }
    if (dirtyDialog && elDialog) {
      if (options.NF_ANIMATED_GIFS_PAUSE) {
        swatTheMosquitos(elDialog);
      }
      acknowledgeNewsRoot(elDialog, dialogToken);
      state.noChangeCounter = 0;
    }
    return { mainColumn, elDialog };
  }
  function acknowledgeNewsRoot(root, token) {
    if (ensureDirtyObserver(root)) {
      if (!root.hasAttribute(mainColumnAtt)) root.setAttribute(mainColumnAtt, "1");
      markElementCleanIfUnchanged(root, token);
    } else {
      root.setAttribute(mainColumnAtt, root.innerHTML.length.toString());
    }
  }
  var init_news2 = __esm({
    "src/feeds/news.ts"() {
      "use strict";
      init_attributes();
      init_animated_gifs();
      init_dirty_check();
      init_dusting();
      init_post_trace();
      init_hide();
      init_info_boxes();
      init_news();
      init_blocked_text2();
      init_animated_gifs2();
      init_sponsored();
      init_shares();
      init_news_discovery();
      init_news_discovery();
      init_news_detectors();
      init_news_detectors();
      init_news_likes();
      init_news_likes();
      init_news_right_rail();
      init_news_right_rail();
      init_news_features();
      init_news_features();
      init_news_meta_ai();
      init_news_revalidation();
      init_news_friend_requests();
      init_news_presentation();
      init_news_meta_ai();
    }
  });

  // src/selectors/ad-slots.ts
  var adSlotSelectors;
  var init_ad_slots = __esm({
    "src/selectors/ad-slots.ts"() {
      "use strict";
      adSlotSelectors = {
        disclosures: 'h2 a[href*="/ads/about/"], h3 a[href*="/ads/about/"]',
        headings: "h2, h3",
        links: "a[href]",
        controls: 'button, [role="button"]',
        menu: '[aria-haspopup="dialog"], [aria-haspopup="menu"]',
        media: "img, video",
        input: 'input, textarea, select, [contenteditable="true"]'
      };
    }
  });

  // src/feeds/shared/ad-slots.ts
  function isOwnedSlot(container, root) {
    const foreign = container.closest(
      `${sharedSelectors.postOwner}, ${sharedSelectors.authoredContent}`
    );
    if (foreign && foreign !== root && root.contains(foreign)) return false;
    const evidence = getPostEvidence(root);
    let ancestor = container;
    while (ancestor && ancestor !== root) {
      if (ancestor === container && ancestor.hasAttribute(postAtt)) {
        if (ancestor.matches('[hidden], [inert], [aria-hidden="true"]') || ancestor instanceof HTMLElement && (ancestor.style.display === "none" || ancestor.style.visibility === "hidden"))
          return false;
      } else if (!evidence.isVisible(ancestor)) return false;
      ancestor = ancestor.parentElement;
    }
    return ancestor === root;
  }
  function hasForeignContent(container, heading, creative) {
    var _a;
    const pending = [container];
    let visited = 0;
    while (pending.length) {
      const node = pending.pop();
      if (!node || node === heading || node === creative) continue;
      if (++visited > 128) return true;
      if (node.nodeType === Node.TEXT_NODE && ((_a = node.textContent) == null ? void 0 : _a.trim())) return true;
      if (node instanceof Element && node.matches("img, video, svg, input, textarea")) return true;
      pending.push(...Array.from(node.childNodes));
    }
    return false;
  }
  function isAdCreative(link) {
    const url = facebookUrl(link);
    return !!((url == null ? void 0 : url.hostname) === "l.facebook.com" && url.pathname === "/l.php" && url.searchParams.get("u") && url.searchParams.get("ai"));
  }
  function findAdSlot(disclosure, root) {
    var _a;
    if (((_a = facebookUrl(disclosure)) == null ? void 0 : _a.pathname) !== "/ads/about/") return null;
    const heading = disclosure.closest(adSlotSelectors.headings);
    if (!heading || heading.querySelectorAll(adSlotSelectors.links).length !== 1) return null;
    const controls = heading.querySelectorAll(adSlotSelectors.controls);
    const menu = controls[0];
    if (controls.length !== 1 || !(menu == null ? void 0 : menu.matches(adSlotSelectors.menu)) || !menu.querySelector("svg, i"))
      return null;
    let container = heading.parentElement;
    for (let depth = 0; container && container !== root && depth < 12; depth++, container = container.parentElement) {
      if (!root.contains(container)) return null;
      const links = container.querySelectorAll(adSlotSelectors.links);
      if (links.length < 2) continue;
      if (links.length !== 2 || container.children.length !== 2) return null;
      const creative = Array.from(links).find((link) => link !== disclosure);
      const evidence = getPostEvidence(container);
      if (!creative || !isOwnedSlot(container, root) || !ownsPostElement(disclosure, container) || !ownsPostElement(menu, container) || !evidence.isRendered(disclosure) || !evidence.isRendered(menu) || heading.contains(creative) || !isAdCreative(creative) || !ownsPostElement(creative, container) || !evidence.isRendered(creative) || hasForeignContent(container, heading, creative) || container.querySelectorAll(adSlotSelectors.headings).length !== 1 || container.querySelector(
        `${sharedSelectors.postOwner}, ${sharedSelectors.authoredContent}, ${adSlotSelectors.input}`
      ) || !Array.from(creative.querySelectorAll(adSlotSelectors.media)).some(
        (media) => evidence.isRendered(media)
      ) || Array.from(container.querySelectorAll(adSlotSelectors.controls)).some(
        (control) => !heading.contains(control) && !creative.contains(control)
      ))
        return null;
      const branches = Array.from(container.children);
      return branches.some((branch) => branch.contains(heading) && !branch.contains(creative)) && branches.some((branch) => branch.contains(creative) && !branch.contains(heading)) ? container : null;
    }
    return null;
  }
  function collectStructuralAdSlots(root) {
    const slots = /* @__PURE__ */ new Set();
    for (const disclosure of root.querySelectorAll(adSlotSelectors.disclosures)) {
      const slot = findAdSlot(disclosure, root);
      if (slot) slots.add(slot);
    }
    return Array.from(slots);
  }
  var init_ad_slots2 = __esm({
    "src/feeds/shared/ad-slots.ts"() {
      "use strict";
      init_post_evidence();
      init_ownership();
      init_ad_slots();
      init_shared();
      init_attributes();
    }
  });

  // src/feeds/marketplace-discovery.ts
  function listingDestination(item) {
    const url = facebookUrl(item);
    if (!url || !/^\/marketplace\/(?:np\/)?item\/[^/]+\/?$/.test(url.pathname) || item.closest(
      `${sharedSelectors.authoredContent}, ${sharedSelectors.postOwner}, nav, [role="navigation"]`
    ))
      return null;
    return url;
  }
  function collectMarketplaceListings(root) {
    var _a, _b, _c;
    const boxes = /* @__PURE__ */ new Map();
    for (const query of marketplaceListingQueries) {
      for (const item of root.querySelectorAll(query)) {
        if (!listingDestination(item)) continue;
        const box = item.closest("div[style]");
        if (box && box !== root && root.contains(box) && !boxes.has(box))
          boxes.set(box, {
            box,
            item,
            textBlocks: Array.from(item.querySelectorAll(marketplaceTextBlockQuery)),
            visualText: false
          });
      }
    }
    for (const item of root.querySelectorAll(marketplaceVirtualizedListingQuery)) {
      const box = item.closest("[data-virtualized]");
      const url = listingDestination(item);
      const content = item.childElementCount === 1 && ((_a = item.firstElementChild) == null ? void 0 : _a.localName) === "div" ? item.firstElementChild : item;
      if (!box || box === root || !root.contains(box) || boxes.has(box) || !url || !/^\/marketplace\/(?:np\/)?item\/\d+\/?$/.test(url.pathname) || box.querySelectorAll(marketplaceVirtualizedAnchorQuery).length !== 1 || content.childElementCount !== 2 || ((_b = content.firstElementChild) == null ? void 0 : _b.localName) !== "div" || ((_c = content.lastElementChild) == null ? void 0 : _c.localName) !== "div")
        continue;
      const textBlocks = Array.from(content.querySelectorAll(marketplaceVirtualizedTextBlockQuery));
      if (textBlocks.length < 2) continue;
      boxes.set(box, { box, item, textBlocks, visualText: true });
    }
    return Array.from(boxes.values());
  }
  function getMarketplaceRoot(item = false) {
    const queries = item ? [marketplaceSelectors.dialogItem, marketplaceSelectors.mainColumn] : [marketplaceSelectors.mainColumn];
    for (const query of queries) {
      for (const root of document.querySelectorAll(query)) {
        if (!root.closest('[hidden], [inert], [aria-hidden="true"]')) return root;
      }
    }
    return null;
  }
  function revalidateMarketplaceListings(root, state) {
    var _a, _b;
    const listings = collectMarketplaceListings(root);
    const currentBoxes = new Set(listings.map(({ box }) => box));
    const markedQuery = [
      postAtt,
      postAttMPSkip,
      state.hideAtt,
      state.hideWithNoCaptionAtt,
      state.showAtt
    ].map((attribute) => `[${attribute}]`).join(", ");
    for (const box of root.querySelectorAll(markedQuery)) {
      if (!listingSignatures.has(box) || currentBoxes.has(box)) continue;
      resetPostState(box, state);
      box.removeAttribute(postAttMPSkip);
      listingSignatures.delete(box);
    }
    for (const { box, item } of listings) {
      const signature = `${(_a = item.getAttribute("href")) != null ? _a : ""}\0${(_b = item.textContent) != null ? _b : ""}`;
      const previous = listingSignatures.get(box);
      if (previous !== void 0 && previous !== signature) {
        resetPostState(box, state);
        box.removeAttribute(postAttMPSkip);
      }
      listingSignatures.set(box, signature);
    }
  }
  function collectMarketplaceSponsoredBoxes(root, itemHeadings = false) {
    var _a;
    const structural = collectStructuralAdSlots(root);
    const boxes = new Set(structural);
    for (const item of root.querySelectorAll(marketplaceLegacySponsoredQuery)) {
      if (structural.some((slot) => slot.contains(item))) continue;
      const box = item.parentElement;
      if (!box) continue;
      const evidence = getPostEvidence(box);
      if (evidence.isRendered(item) && matchesSponsoredLabel(evidence.visibleText(item)))
        boxes.add(box);
    }
    for (const link of root.querySelectorAll(marketplaceSponsoredHeadingQuery)) {
      if (structural.some((slot) => slot.contains(link))) continue;
      const parent = link.parentElement;
      const heading = (parent == null ? void 0 : parent.tagName) === "OBJECT" ? parent.parentElement : parent;
      if (!heading || heading === root || !root.contains(heading) || !isSponsoredDisclosure(link, heading))
        continue;
      let tile = heading.nextElementSibling;
      while (tile == null ? void 0 : tile.matches("div[style]")) {
        if (!tile.querySelector(marketplaceSponsoredTileQuery)) break;
        boxes.add(heading);
        boxes.add(tile);
        tile = tile.nextElementSibling;
      }
    }
    if (itemHeadings) {
      for (const link of root.querySelectorAll(marketplaceItemSponsoredHeadingQuery)) {
        if (structural.some((slot) => slot.contains(link))) continue;
        const box = (_a = link.closest("h2")) == null ? void 0 : _a.closest("span");
        if (box && root.contains(box) && isSponsoredDisclosure(link, box)) boxes.add(box);
      }
    }
    return Array.from(boxes);
  }
  function clearMarketplaceListingTracking() {
    listingSignatures = /* @__PURE__ */ new WeakMap();
  }
  var listingSignatures;
  var init_marketplace_discovery = __esm({
    "src/feeds/marketplace-discovery.ts"() {
      "use strict";
      init_attributes();
      init_dirty_check();
      init_post_evidence();
      init_shared();
      init_disclosure_labels2();
      init_sponsored();
      init_ad_slots2();
      init_marketplace();
      listingSignatures = /* @__PURE__ */ new WeakMap();
    }
  });

  // src/feeds/search-discovery.ts
  function collectSearchPosts(root) {
    var _a, _b;
    const posts = /* @__PURE__ */ new Set();
    for (const feed of root.querySelectorAll(searchSelectors.feed)) {
      const enclosing = (_a = feed.parentElement) == null ? void 0 : _a.closest(
        `${searchSelectors.feed}, ${sharedSelectors.postOwner}, ${sharedSelectors.authoredContent}`
      );
      if (enclosing && root.contains(enclosing)) continue;
      const candidates = /* @__PURE__ */ new Set([
        ...feed.querySelectorAll(searchSelectors.legacyPosts),
        ...feed.querySelectorAll(sharedSelectors.postOwner)
      ]);
      for (const candidate of candidates) {
        const parent = (_b = candidate.parentElement) == null ? void 0 : _b.closest(
          `${sharedSelectors.postOwner}, ${sharedSelectors.authoredContent}`
        );
        if (parent && feed.contains(parent)) continue;
        if (candidate.matches(sharedSelectors.postOwner)) {
          posts.add(candidate);
          continue;
        }
        const evidence = getPostEvidence(candidate);
        const hasOwnContent = evidence.select(`${sharedSelectors.authorMetadata}, ${sharedSelectors.authoredContent}`).some((signal) => {
          const owner = signal.closest(sharedSelectors.postOwner);
          return (!owner || !candidate.contains(owner)) && evidence.isRendered(signal);
        });
        if (hasOwnContent || !candidate.querySelector(sharedSelectors.postOwner))
          posts.add(candidate);
      }
    }
    return Array.from(posts).filter((post) => {
      let parent = post.parentElement;
      while (parent && parent !== root) {
        if (posts.has(parent)) return false;
        parent = parent.parentElement;
      }
      return true;
    }).sort(
      (left, right) => left.compareDocumentPosition(right) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1
    );
  }
  var init_search_discovery = __esm({
    "src/feeds/search-discovery.ts"() {
      "use strict";
      init_post_evidence();
      init_search();
      init_shared();
    }
  });

  // src/feeds/profile.ts
  function isProfileColumnDirty(state) {
    const arrReturn = [null, null];
    const mainColumn = document.querySelector(profileSelectors.mainColumn);
    if (mainColumn) {
      ensureDirtyObserver(mainColumn);
      if (!mainColumn.hasAttribute(mainColumnAtt)) {
        mainColumn.setAttribute(mainColumnAtt, "1");
        markElementDirty(mainColumn);
      }
      if (state && state.forceProcess) {
        markElementDirty(mainColumn);
      }
      if (state && state.forceProcess) {
        arrReturn[0] = mainColumn;
      } else if (isElementDirty(mainColumn)) {
        arrReturn[0] = mainColumn;
      }
    }
    const elDialog = document.querySelector(profileSelectors.dialog);
    if (elDialog) {
      ensureDirtyObserver(elDialog);
      if (!elDialog.hasAttribute(mainColumnAtt)) {
        elDialog.setAttribute(mainColumnAtt, "1");
        markElementDirty(elDialog);
      }
      if (state && state.forceProcess) {
        markElementDirty(elDialog);
      }
      if (state && state.forceProcess) {
        arrReturn[1] = elDialog;
      } else if (isElementDirty(elDialog)) {
        arrReturn[1] = elDialog;
      }
    }
    if (state) {
      state.noChangeCounter += 1;
    }
    return arrReturn;
  }
  function profilePermalinkIdentity(link) {
    const url = facebookUrl(link);
    if (!url) return null;
    if (/^\/(?:story|permalink)\.php$/.test(url.pathname)) {
      const story = url.searchParams.get("story_fbid");
      return story ? `${url.origin}${url.pathname}?story_fbid=${story}` : null;
    }
    return /^\/(?:[^/]+\/)*(?:posts|permalink)\/[^/]+\/?$/.test(url.pathname) ? `${url.origin}${url.pathname.replace(/\/$/, "")}` : null;
  }
  function collectProfilePosts(mainColumn) {
    var _a, _b, _c;
    if (!mainColumn) {
      return [];
    }
    const containers = /* @__PURE__ */ new Set();
    const rootEvidence = getPostEvidence(mainColumn);
    for (const post of mainColumn.querySelectorAll(sharedSelectors.postOwner)) {
      const authoredParent = (_a = post.parentElement) == null ? void 0 : _a.closest(sharedSelectors.authoredContent);
      if (authoredParent && mainColumn.contains(authoredParent)) continue;
      if (post.hasAttribute("hidden") || post.getAttribute("aria-hidden") === "true") continue;
      if (!post.parentElement || !rootEvidence.isRendered(post.parentElement)) continue;
      if (!post.hasAttribute(postAtt) && !rootEvidence.isVisible(post)) continue;
      const evidence = getPostEvidence(post);
      const author = evidence.select(sharedSelectors.profileName).some((signal) => {
        const authored = signal.closest(sharedSelectors.authoredContent);
        return signal.closest(sharedSelectors.postOwner) === post && (!authored || !post.contains(authored)) && evidence.isRendered(signal) && evidence.select(sharedSelectors.links, signal).some((link) => evidence.isRendered(link) && facebookUrl(link) !== null);
      });
      if (author) containers.add(post);
    }
    const selector = profileSelectors.permalinks;
    const permalinks = Array.from(mainColumn.querySelectorAll(selector)).filter(
      (link) => profilePermalinkIdentity(link) !== null && !link.closest(sharedSelectors.commentContent) && getPostEvidence(mainColumn).isRendered(link)
    );
    for (const link of permalinks) {
      if (Array.from(containers).some((post) => post.contains(link))) continue;
      let node = link.parentElement;
      let lastSingle = null;
      const explicitPost = link.closest(sharedSelectors.postOwner);
      if (explicitPost && explicitPost !== mainColumn && mainColumn.contains(explicitPost)) {
        let ownedPost = explicitPost;
        let enclosing = (_b = explicitPost.parentElement) == null ? void 0 : _b.closest(
          sharedSelectors.postOwner
        );
        while (enclosing && enclosing !== mainColumn && mainColumn.contains(enclosing)) {
          ownedPost = enclosing;
          enclosing = (_c = enclosing.parentElement) == null ? void 0 : _c.closest(sharedSelectors.postOwner);
        }
        containers.add(ownedPost);
        continue;
      }
      while (node && node !== mainColumn) {
        if (Array.from(containers).some((post) => node == null ? void 0 : node.contains(post))) break;
        const identities = new Set(
          permalinks.filter((candidate) => node == null ? void 0 : node.contains(candidate)).map(profilePermalinkIdentity)
        );
        if (identities.size === 1) {
          lastSingle = node;
        } else {
          break;
        }
        node = node.parentElement;
      }
      if (lastSingle) {
        containers.add(lastSingle);
      }
    }
    return Array.from(containers).filter((post) => {
      let parent = post.parentElement;
      while (parent && parent !== mainColumn) {
        if (containers.has(parent)) return false;
        parent = parent.parentElement;
      }
      return true;
    }).sort(
      (left, right) => left.compareDocumentPosition(right) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1
    );
  }
  function mopProfileFeed(context) {
    if (!context) {
      return null;
    }
    const { state, options, filters, keyWords, pathInfo: pathInfo2 } = context;
    if (!state || !options || !filters || !keyWords || !pathInfo2) {
      return null;
    }
    const proceed = options.PP_BLOCKED_ENABLED || options.PP_ANIMATED_GIFS_POSTS || options.PP_ANIMATED_GIFS_PAUSE || state.hideAnInfoBox;
    if (!proceed) {
      return null;
    }
    const [mainColumn, elDialog] = isProfileColumnDirty(state);
    if (!mainColumn && !elDialog) {
      return null;
    }
    const mainColumnToken = mainColumn ? getDirtyToken(mainColumn) : null;
    const dialogToken = elDialog ? getDirtyToken(elDialog) : null;
    revalidateTrackedPosts(mainColumn, state);
    if (mainColumn) {
      const posts = collectProfilePosts(mainColumn);
      if (posts.length === 0) {
        return { mainColumn, elDialog };
      }
      for (const post of posts) {
        if (!post.hasChildNodes()) {
          continue;
        }
        let hideReason = "";
        let alreadyHidden = false;
        const isSponsoredPost = false;
        const postChanged = hasPostChanged(post);
        if (postChanged) {
          resetPostState(post, state);
        }
        if (post.hasAttribute(postAtt)) {
          alreadyHidden = true;
        } else {
          if (hideReason === "" && options.PP_ANIMATED_GIFS_POSTS) {
            hideReason = hasNewsAnimatedGifContent(post, keyWords);
          }
          if (hideReason === "" && options.PP_BLOCKED_ENABLED) {
            hideReason = findProfileBlockedText(post, options, filters);
          }
        }
        if (alreadyHidden || hideReason.length > 0) {
          if (!alreadyHidden) {
            hidePost(post, hideReason, isSponsoredPost, {
              options,
              keyWords,
              attributes: {
                postAtt,
                postAttTab
              },
              state
            });
          }
        } else {
          if (options.PP_ANIMATED_GIFS_PAUSE) {
            swatTheMosquitos(post);
          }
          if (state.hideAnInfoBox) {
            scrubInfoBoxes(post, options, keyWords, pathInfo2, state);
          }
        }
        trackPostSignature(post);
      }
      if (!mainColumn.hasAttribute(mainColumnAtt)) {
        mainColumn.setAttribute(mainColumnAtt, "1");
      }
      if (mainColumnToken !== null) {
        markElementCleanIfUnchanged(mainColumn, mainColumnToken);
      }
      state.noChangeCounter = 0;
    }
    if (elDialog) {
      if (options.PP_ANIMATED_GIFS_PAUSE) {
        swatTheMosquitos(elDialog);
      }
      if (!elDialog.hasAttribute(mainColumnAtt)) {
        elDialog.setAttribute(mainColumnAtt, "1");
      }
      if (dialogToken !== null) {
        markElementCleanIfUnchanged(elDialog, dialogToken);
      }
      state.noChangeCounter = 0;
    }
    return { mainColumn, elDialog };
  }
  var init_profile2 = __esm({
    "src/feeds/profile.ts"() {
      "use strict";
      init_attributes();
      init_animated_gifs();
      init_dirty_check();
      init_hide();
      init_info_boxes();
      init_profile();
      init_shared();
      init_post_evidence();
      init_blocked_text2();
      init_animated_gifs2();
    }
  });

  // src/diagnostics/collection.ts
  function getNewsPostCollection() {
    const results = newsSelectors.postQueries.map((query) => {
      const posts = document.querySelectorAll(query);
      return { query, posts: Array.from(posts) };
    });
    const combined = [];
    results.forEach((entry) => {
      entry.posts.forEach((post) => {
        if (!combined.includes(post)) {
          combined.push(post);
        }
      });
    });
    for (const post of getNewsPostDiscovery().posts)
      if (post instanceof HTMLElement && !combined.includes(post)) combined.push(post);
    return {
      query: results.length > 0 ? "combined" : "",
      queries: results.map((entry) => entry.query),
      posts: combined
    };
  }
  function normalizeVirtualizedValue(container) {
    const value = container.getAttribute("data-virtualized");
    if (value === "true" || value === "false" || value === "") {
      return value;
    }
    return value === null ? "missing" : "other";
  }
  function buildNewsDiscoveryDiagnostics(state, maxSamples = 5) {
    const mainColumn = document.querySelector(newsSelectors.mainColumn);
    const runtimeDiscovery = getNewsPostDiscovery();
    const runtime = {
      selectedQuery: runtimeDiscovery.query,
      selectedCount: runtimeDiscovery.posts.length
    };
    const emptyVirtualized = {
      containerCount: 0,
      containersWithAdsAboutLink: 0,
      containersWithAdRenderingRole: 0,
      containersWithAdRenderingRoleOnly: 0,
      adsAboutLinkCount: 0,
      orphanAdsAboutLinkCount: 0,
      orphanWithoutVirtualizedContainerCount: 0,
      orphanContainerCount: 0,
      orphanSamples: [],
      adRenderingRoleOnlySamples: []
    };
    if (!mainColumn) {
      return { runtime, virtualized: emptyVirtualized };
    }
    const virtualizedContainers = Array.from(
      mainColumn.querySelectorAll(newsSelectors.virtualizedContainer)
    );
    const adsAboutLinks = Array.from(mainColumn.querySelectorAll(newsSelectors.sponsoredLink));
    const orphanAdsAboutLinks = adsAboutLinks.filter(
      (link) => !link.closest(newsSelectors.standardPost)
    );
    const orphanContainers = getOrphanSponsoredNewsPosts(mainColumn);
    const containersWithAdsAboutLink = virtualizedContainers.filter(
      (container) => container.querySelector(newsSelectors.sponsoredLink)
    );
    const containersWithAdRenderingRole = virtualizedContainers.filter(
      (container) => container.querySelector("[data-ad-rendering-role]")
    );
    const containersWithAdRenderingRoleOnly = containersWithAdRenderingRole.filter(
      (container) => !container.querySelector(newsSelectors.sponsoredLink)
    );
    const orphanWithoutVirtualizedContainerCount = orphanAdsAboutLinks.filter((link) => {
      const container = link.closest(newsSelectors.virtualizedContainer);
      return !container || !mainColumn.contains(container);
    }).length;
    const orphanSamples = samplePosts(orphanContainers, maxSamples).map(
      (container) => buildVirtualizedContainerSample(container, state)
    );
    const adRenderingRoleOnlySamples = samplePosts(containersWithAdRenderingRoleOnly, maxSamples).map(
      (container) => ({
        ...buildVirtualizedContainerSample(container, state),
        isRuntimeSelectedRoot: runtimeDiscovery.posts.includes(container),
        runtimeRootDescendantCount: runtimeDiscovery.posts.filter(
          (post) => post !== container && container.contains(post)
        ).length,
        runtimeRootAncestorCount: runtimeDiscovery.posts.filter(
          (post) => post !== container && post.contains(container)
        ).length,
        sponsoredDiagnostics: getSponsoredDiagnostics(container, state)
      })
    );
    return {
      runtime,
      virtualized: {
        containerCount: virtualizedContainers.length,
        containersWithAdsAboutLink: containersWithAdsAboutLink.length,
        containersWithAdRenderingRole: containersWithAdRenderingRole.length,
        containersWithAdRenderingRoleOnly: containersWithAdRenderingRoleOnly.length,
        adsAboutLinkCount: adsAboutLinks.length,
        orphanAdsAboutLinkCount: orphanAdsAboutLinks.length,
        orphanWithoutVirtualizedContainerCount,
        orphanContainerCount: orphanContainers.length,
        orphanSamples,
        adRenderingRoleOnlySamples
      }
    };
  }
  function buildVirtualizedContainerSample(container, state) {
    const signature = buildDomSignature(container);
    if (signature && signature.role && signature.role !== "article") signature.role = "other";
    return {
      signature,
      dataVirtualized: normalizeVirtualizedValue(container),
      adsAboutLinkCount: container.querySelectorAll(newsSelectors.sponsoredLink).length,
      adRenderingRoleCount: container.querySelectorAll("[data-ad-rendering-role]").length,
      roleArticleDescendantCount: container.querySelectorAll('div[role="article"]').length,
      ariaPosinsetDescendantCount: container.querySelectorAll("div[aria-posinset]").length,
      inViewport: isInViewport(container),
      hasPostMarker: container.hasAttribute(postAtt),
      hasHideMarker: !!(state && state.hideAtt && container.hasAttribute(state.hideAtt))
    };
  }
  function getGroupsPostCollection(state) {
    let query = groupsSelectors.feedQuerySingle;
    if (state && (state.gfType === "groups" || state.gfType === "groups-recent" || state.gfType === "search")) {
      query = state.gfType === "groups-recent" ? groupsSelectors.feedQueryRecent : groupsSelectors.feedQueryMultiple;
    }
    return { query, posts: Array.from(document.querySelectorAll(query)) };
  }
  function getVideosPostCollection(state) {
    let query = "";
    let queryBlocks = "";
    if (state && state.vfType === "videos") {
      query = ":scope > div > div:not([class]) > div";
      queryBlocks = ":scope > div > div > div > div > div:nth-of-type(2) > div";
    } else if (state && state.vfType === "search") {
      query = 'div[role="feed"] > div[role="article"]';
      queryBlocks = ":scope > div > div > div > div > div > div > div:nth-of-type(2)";
    } else if (state && state.vfType === "item") {
      query = 'div[id="watch_feed"] > div > div:nth-of-type(2) > div > div > div > div:nth-of-type(2) > div > div > div > div';
      queryBlocks = ":scope > div > div > div > div > div:nth-of-type(2) > div";
    }
    let container = document.querySelector(videosSelectors.dialog);
    if (!container) {
      container = document.querySelector(videosSelectors.mainColumn);
    }
    if (!container || query === "") {
      return { query, queryBlocks, posts: [] };
    }
    const posts = state && state.vfType === "search" ? Array.from(document.querySelectorAll(query)) : Array.from(container.querySelectorAll(query));
    return { query, queryBlocks, posts };
  }
  function getMarketplaceItems(state) {
    const root = getMarketplaceRoot(state.mpType === "item");
    return { query: root ? "combined" : "", listings: root ? collectMarketplaceListings(root) : [] };
  }
  function getProfilePostCollection() {
    const root = document.querySelector(profileSelectors.mainColumn);
    const posts = collectProfilePosts(root).filter((post) => post instanceof HTMLElement);
    return { query: "profile post ownership", posts };
  }
  function getSearchPostCollection() {
    const root = document.querySelector(searchSelectors.mainColumn);
    const posts = root ? collectSearchPosts(root).filter((post) => post instanceof HTMLElement) : [];
    return { query: "feed ownership", posts };
  }
  function buildDomSignature(post) {
    if (!post) {
      return null;
    }
    const className = typeof post.className === "string" ? post.className : "";
    return {
      tag: post.tagName,
      role: ["article", "feed", "main", "dialog", "region"].includes(post.getAttribute("role") || "") ? post.getAttribute("role") || "" : post.hasAttribute("role") ? "other" : "",
      classCount: className.trim() ? className.trim().split(/\s+/).length : 0,
      childCount: post.children ? post.children.length : 0,
      hasReason: post.hasAttribute(postAtt)
    };
  }
  function isInViewport(element) {
    if (!element || typeof element.getBoundingClientRect !== "function") {
      return false;
    }
    const rect = element.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) {
      return false;
    }
    return rect.bottom >= 0 && rect.top <= window.innerHeight;
  }
  function samplePosts(posts, maxSamples) {
    const samples = [];
    const inView = [];
    const outOfView = [];
    for (const post of posts) {
      if (!post) {
        continue;
      }
      if (isInViewport(post)) {
        inView.push(post);
      } else {
        outOfView.push(post);
      }
    }
    for (const post of inView) {
      if (samples.length >= maxSamples) {
        break;
      }
      samples.push(post);
    }
    for (const post of outOfView) {
      if (samples.length >= maxSamples) {
        break;
      }
      samples.push(post);
    }
    return samples;
  }
  var init_collection = __esm({
    "src/diagnostics/collection.ts"() {
      "use strict";
      init_attributes();
      init_news();
      init_groups();
      init_videos();
      init_profile();
      init_search();
      init_news2();
      init_sponsored();
      init_marketplace_discovery();
      init_search_discovery();
      init_profile2();
    }
  });

  // src/diagnostics/snapshots.ts
  function collectReasonCounts(keyWords) {
    const safeReasons = collectSafeReasons(keyWords);
    const counts = {};
    const nodes = document.querySelectorAll(`[${postAtt}]`);
    nodes.forEach((node) => {
      const reason = node.getAttribute(postAtt) || "";
      const key = getSanitizedReason(reason, safeReasons);
      counts[key] = (counts[key] || 0) + 1;
    });
    return counts;
  }
  function collectHiddenSample(keyWords, limit = 3) {
    const sample = [];
    const safeReasons = collectSafeReasons(keyWords);
    const nodes = document.querySelectorAll(`[${postAtt}]`);
    for (const node of nodes) {
      if (sample.length >= limit) {
        break;
      }
      const reason = node.getAttribute(postAtt) || "";
      sample.push({
        reason: getSanitizedReason(reason, safeReasons),
        signature: buildDomSignature(node)
      });
    }
    return sample;
  }
  function countSelectorMatches(selectors) {
    return selectors.map((query) => ({
      query,
      count: document.querySelectorAll(query).length
    }));
  }
  function buildSelectorDiagnostics(state) {
    return {
      news: {
        mainColumn: document.querySelectorAll(newsSelectors.mainColumn).length,
        dialog: document.querySelectorAll(newsSelectors.dialog).length,
        postQueries: countSelectorMatches(newsSelectors.postQueries)
      },
      groups: {
        mainColumn: document.querySelectorAll(groupsSelectors.mainColumn).length,
        dialog: document.querySelectorAll(groupsSelectors.dialog).length,
        groupPageMainColumn: document.querySelectorAll(groupsSelectors.groupPageMainColumn).length,
        feedQueries: countSelectorMatches([
          groupsSelectors.feedQueryRecent,
          groupsSelectors.feedQueryMultiple,
          groupsSelectors.feedQuerySingle
        ])
      },
      videos: {
        mainColumn: document.querySelectorAll(videosSelectors.mainColumn).length,
        dialog: document.querySelectorAll(videosSelectors.dialog).length,
        feedQueries: countSelectorMatches(Object.values(videosSelectors.feedQueries)),
        vfType: state.vfType || ""
      },
      marketplace: {
        mainColumn: document.querySelectorAll(marketplaceSelectors.mainColumn).length,
        dialogItem: document.querySelectorAll(marketplaceSelectors.dialogItem).length
      },
      search: {
        mainColumn: document.querySelectorAll(searchSelectors.mainColumn).length,
        postsQuery: getSearchPostCollection().posts.length
      },
      profile: {
        mainColumn: document.querySelectorAll(profileSelectors.mainColumn).length,
        postsQuery: getProfilePostCollection().posts.length
      }
    };
  }
  function buildHiddenCounts(state) {
    if (!state) {
      return {};
    }
    return {
      hiddenContainers: document.querySelectorAll(`[${state.hideAtt}]`).length,
      hiddenNoCaptionRows: document.querySelectorAll(`[${state.hideWithNoCaptionAtt}]`).length,
      hiddenBlocks: document.querySelectorAll(`[${state.cssHideEl}]`).length,
      hiddenShares: document.querySelectorAll(`[${state.cssHideNumberOfShares}]`).length
    };
  }
  function buildFeedDomSnapshot() {
    const feedNodes = Array.from(document.querySelectorAll('[role="feed"]'));
    const pageletSample = Array.from(document.querySelectorAll('[role="feed"] [data-pagelet]')).slice(0, 5).map(
      (el) => /^FeedUnit_\d+$/.test(el.getAttribute("data-pagelet") || "") ? "FeedUnit_:index" : "other-pagelet"
    );
    const mainNode = document.querySelector('div[role="main"]');
    const feedRoot = feedNodes[0] || null;
    const feedRootParent = feedRoot && feedRoot.parentElement ? feedRoot.parentElement : null;
    const mainRootParent = mainNode && mainNode.parentElement ? mainNode.parentElement : null;
    return {
      feedCount: feedNodes.length,
      pageletSample,
      mainCount: document.querySelectorAll('div[role="main"]').length,
      feedRoot: buildDomSignature(feedRoot),
      feedRootParent: buildDomSignature(feedRootParent),
      mainRoot: buildDomSignature(mainNode),
      mainRootParent: buildDomSignature(mainRootParent)
    };
  }
  var init_snapshots = __esm({
    "src/diagnostics/snapshots.ts"() {
      "use strict";
      init_attributes();
      init_news();
      init_groups();
      init_videos();
      init_marketplace();
      init_profile();
      init_search();
      init_redaction();
      init_collection();
    }
  });

  // src/feeds/groups-identity.ts
  function hasGroupsSuggestionLabel(element, post) {
    const evidence = getPostEvidence(post);
    if (!isOwnedNewsElement(element, post) || !evidence.isRendered(element) || Array.from(element.querySelectorAll("*")).some((child) => !isOwnedNewsElement(child, post)))
      return false;
    const names = evidence.explicitNames(element);
    return (names.length ? names : [evidence.visibleText(element)]).some(
      (label) => matchesNewsLabel(label, "suggested") || matchesNewsLabel(label, "groups")
    );
  }
  var init_groups_identity = __esm({
    "src/feeds/groups-identity.ts"() {
      "use strict";
      init_labels();
      init_post_evidence();
      init_news_identity();
    }
  });

  // src/feeds/groups-discovery.ts
  function collectGroupsPosts(root, recent) {
    var _a;
    const query = recent ? groupsSelectors.feedQueryRecent : groupsSelectors.feedQueryMultiple;
    const posts = /* @__PURE__ */ new Set();
    for (const wrapper of root.querySelectorAll(query)) {
      const enclosingPost = (_a = wrapper.parentElement) == null ? void 0 : _a.closest(
        `${sharedSelectors.postOwner}, ${sharedSelectors.authoredContent}`
      );
      if (enclosingPost && root.contains(enclosingPost)) continue;
      if (wrapper.matches(sharedSelectors.postOwner)) {
        posts.add(wrapper);
        continue;
      }
      const evidence = getPostEvidence(wrapper);
      const hasOwnContent = evidence.select(`h4, h5, ${sharedSelectors.profileName}, ${sharedSelectors.authoredContent}`).some((signal) => {
        const owner = signal.closest(sharedSelectors.postOwner);
        return (!owner || !wrapper.contains(owner)) && evidence.isRendered(signal);
      });
      const concrete = hasOwnContent ? [] : evidence.select(sharedSelectors.postOwner).filter((post) => {
        var _a2, _b;
        const parentOwner = (_a2 = post.parentElement) == null ? void 0 : _a2.closest(sharedSelectors.postOwner);
        const authored = (_b = post.parentElement) == null ? void 0 : _b.closest(sharedSelectors.authoredContent);
        return (!parentOwner || !wrapper.contains(parentOwner)) && (!authored || !wrapper.contains(authored)) && evidence.isRendered(post);
      });
      if (concrete.length) for (const post of concrete) posts.add(post);
      else posts.add(wrapper);
    }
    return Array.from(posts);
  }
  var init_groups_discovery = __esm({
    "src/feeds/groups-discovery.ts"() {
      "use strict";
      init_post_evidence();
      init_groups();
      init_shared();
    }
  });

  // src/feeds/groups-features.ts
  function cleanGroupsSuggestions(context) {
    if (!context) return;
    const { keyWords, state, options } = context;
    if (!keyWords || !state || !options) {
      return;
    }
    for (const rail of document.querySelectorAll('div[role="complementary"]')) {
      revalidateTrackedPosts(rail, state);
    }
    const query = 'div[role="complementary"] > div > div > div > div > div:not([data-visualcompletion])';
    const asideBoxes = document.querySelectorAll(query);
    if (asideBoxes.length === 0) {
      return;
    }
    for (const asideBox of asideBoxes) {
      if (hasPostChanged(asideBox)) resetPostState(asideBox, state);
      const rail = asideBox.closest('[role="complementary"]');
      if (!rail || !rail.contains(asideBox) || asideBox.querySelector('[role="main"], [role="feed"], [role="navigation"]')) {
        continue;
      }
      const hasSuggestionLabel = hasDiscoveryShelf(asideBox, "groups") || Array.from(
        asideBox.querySelectorAll(
          ':scope > span, :scope > h2, :scope > h3, :scope > [role="heading"]'
        )
      ).some((label) => hasGroupsSuggestionLabel(label, asideBox));
      if (hasSuggestionLabel && !asideBox.hasAttribute(postAtt)) {
        hideFeature(asideBox, keyWords.GF_SUGGESTIONS, true, { options, keyWords, state });
      }
      trackPostSignature(asideBox);
    }
  }
  function setPostLinkToOpenInNewTab(post, state) {
    try {
      if (post.hasAttribute("class") && post.classList.length > 0) {
        return;
      }
      if (post.querySelector(`.${state.iconNewWindowClass}`)) {
        return;
      }
      const postLinks = post.querySelectorAll('div > div > a[href*="/groups/"][role="link"]');
      if (postLinks.length > 0) {
        const postLink = postLinks[0];
        if (!(postLink instanceof HTMLAnchorElement)) return;
        const elHeader = climbUpTheTree(postLink, 4);
        if (!(elHeader instanceof Element)) {
          return;
        }
        const blockOfIcons = elHeader.querySelector(
          ":scope > div:nth-of-type(2) > div > div:nth-of-type(2) > span > span"
        );
        let newLink = "";
        if (blockOfIcons) {
          const postId = new URLSearchParams(postLink.href).get("multi_permalinks");
          if (postId !== null) {
            newLink = `${postLink.href.split("?")[0]}posts/${postId}/`;
          } else {
            return;
          }
        } else {
          return;
        }
        const spanSpacer = document.createElement("span");
        spanSpacer.innerHTML = '<span><span style="position:absolute;width:1px;height:1px;">&nbsp;</span><span aria-hidden="true"> ú </span></span>';
        blockOfIcons.appendChild(spanSpacer);
        const container = document.createElement("span");
        container.className = state.iconNewWindowClass;
        const span2 = document.createElement("span");
        const linkNew = document.createElement("a");
        linkNew.setAttribute("href", newLink);
        linkNew.innerHTML = state.iconNewWindow;
        linkNew.setAttribute("target", "_blank");
        span2.appendChild(linkNew);
        container.appendChild(span2);
        blockOfIcons.appendChild(container);
      }
    } catch (e) {
      return;
    }
  }
  var init_groups_features = __esm({
    "src/feeds/groups-features.ts"() {
      "use strict";
      init_groups_identity();
      init_discovery_structure();
      init_attributes();
      init_hide();
      init_dom();
      init_dirty_check();
    }
  });

  // src/feeds/groups.ts
  function isGroupsColumnDirty(state) {
    const arrReturn = [null, null];
    const mainColumnQuery = 'div[role="navigation"] ~ div[role="main"]';
    const mainColumn = document.querySelector(mainColumnQuery);
    if (mainColumn) {
      ensureDirtyObserver(mainColumn);
      if (!mainColumn.hasAttribute(mainColumnAtt)) {
        mainColumn.setAttribute(mainColumnAtt, "1");
        markElementDirty(mainColumn);
      }
      if (state && state.forceProcess) {
        markElementDirty(mainColumn);
      }
      if (state && state.forceProcess) {
        arrReturn[0] = mainColumn;
      } else if (isElementDirty(mainColumn)) {
        arrReturn[0] = mainColumn;
      }
    } else {
      const mainColumnQueryGP = 'div[role="main"] div[role="feed"]';
      const mainColumnGP = document.querySelector(mainColumnQueryGP);
      if (mainColumnGP) {
        ensureDirtyObserver(mainColumnGP);
        if (!mainColumnGP.hasAttribute(mainColumnAtt)) {
          mainColumnGP.setAttribute(mainColumnAtt, "1");
          markElementDirty(mainColumnGP);
        }
        if (state && state.forceProcess) {
          markElementDirty(mainColumnGP);
        }
        if (state && state.forceProcess) {
          arrReturn[0] = mainColumnGP;
        } else if (isElementDirty(mainColumnGP)) {
          arrReturn[0] = mainColumnGP;
        }
      }
    }
    const elDialog = document.querySelector('div[role="dialog"]');
    if (elDialog) {
      ensureDirtyObserver(elDialog);
      if (!elDialog.hasAttribute(mainColumnAtt)) {
        elDialog.setAttribute(mainColumnAtt, "1");
        markElementDirty(elDialog);
      }
      if (state && state.forceProcess) {
        markElementDirty(elDialog);
      }
      if (state && state.forceProcess) {
        arrReturn[1] = elDialog;
      } else if (isElementDirty(elDialog)) {
        arrReturn[1] = elDialog;
      }
    }
    if (state) {
      state.noChangeCounter += 1;
    }
    return arrReturn;
  }
  function isGroupsSuggested(post, keyWords) {
    var _a, _b;
    if (hasDiscoveryShelf(post, "groups")) return keyWords.GF_SUGGESTIONS;
    const blocks = getGroupsBlocks(post);
    if (blocks.length <= 1) return "";
    const icons = ((_a = blocks[0]) == null ? void 0 : _a.querySelectorAll('i[data-visualcompletion="css-img"][style]')) || [];
    const hasSuggestionIcon = Array.from(icons).some(
      (icon) => isOwnedNewsElement(icon, post) && (hasGroupsSuggestionLabel(icon, post) || icon.parentElement !== null && hasGroupsSuggestionLabel(icon.parentElement, post))
    );
    const headings = ((_b = blocks[1]) == null ? void 0 : _b.querySelectorAll("h3 > div > span ~ span > span > div > div")) || [];
    const hasSuggestionHeading = Array.from(headings).some(
      (heading) => hasGroupsSuggestionLabel(heading, post)
    );
    return hasSuggestionIcon || hasSuggestionHeading ? keyWords.GF_SUGGESTIONS : "";
  }
  function isGroupsShortReelVideo(post, keyWords) {
    return ownPostReelLinks(post).length === 1 ? keyWords.GF_SHORT_REEL_VIDEO : "";
  }
  function mopGroupsFeed(context) {
    if (!context) {
      return null;
    }
    const { state, options, filters, keyWords, pathInfo: pathInfo2 } = context;
    if (!state || !options || !filters || !keyWords || !pathInfo2) {
      return null;
    }
    const [mainColumn, elDialog] = isGroupsColumnDirty(state);
    if (!mainColumn && !elDialog) {
      return null;
    }
    const mainColumnToken = mainColumn ? getDirtyToken(mainColumn) : null;
    const dialogToken = elDialog ? getDirtyToken(elDialog) : null;
    if (mainColumn) {
      revalidateTrackedPosts(mainColumn, state);
      if (state.gfType === "groups" || state.gfType === "groups-recent" || state.gfType === "search") {
        if (options.GF_SUGGESTIONS) {
          cleanGroupsSuggestions(context);
        }
        const posts = collectGroupsPosts(mainColumn, state.gfType === "groups-recent");
        if (posts.length > 0) {
          for (const post of posts) {
            if (!post.hasChildNodes()) {
              continue;
            }
            let hideReason = "";
            let alreadyHidden = false;
            const postChanged = hasPostChanged(post);
            if (postChanged) {
              resetPostState(post, state);
            }
            if (state.gfType === "groups" && getDustingCount(post) === void 0) {
              setPostLinkToOpenInNewTab(post, state);
            }
            if (post.hasAttribute(postAtt)) {
              alreadyHidden = true;
            } else {
              doLightDusting(post, state);
              if (options.GF_PAID_PARTNERSHIP && hasPaidPartnershipDisclosure(post)) {
                hideReason = keyWords.GF_PAID_PARTNERSHIP;
              }
              if (hideReason === "" && options.GF_SPONSORED && isSponsored(post, state)) {
                hideReason = keyWords.SPONSORED;
              }
              if (hideReason === "" && options.GF_SUGGESTIONS) {
                hideReason = isGroupsSuggested(post, keyWords);
              }
              if (hideReason === "" && options.GF_SHORT_REEL_VIDEO) {
                hideReason = isGroupsShortReelVideo(post, keyWords);
              }
              if (hideReason === "" && options.GF_BLOCKED_ENABLED) {
                hideReason = findGroupsBlockedText(post, options, filters);
              }
              if (hideReason === "" && options.GF_ANIMATED_GIFS_POSTS) {
                hideReason = hasGroupsAnimatedGifContent(post, keyWords);
              }
            }
            if (alreadyHidden || hideReason.length > 0) {
              state.echoCount += 1;
              if (!alreadyHidden) {
                hideGroupPost(post, hideReason, "", {
                  options,
                  keyWords,
                  state
                });
              }
            } else {
              state.echoCount = 0;
              if (options.GF_ANIMATED_GIFS_PAUSE) {
                swatTheMosquitos(post);
              }
              if (state.hideAnInfoBox) {
                scrubInfoBoxes(post, options, keyWords, pathInfo2, state);
              }
              if (options.GF_SHARES) {
                hideNumberOfShares(post, state, options);
              }
            }
            trackPostSignature(post);
          }
        }
      } else {
        const posts = collectGroupsPosts(mainColumn, false);
        if (posts.length) {
          for (const post of posts) {
            if (!post.hasChildNodes()) {
              continue;
            }
            let hideReason = "";
            let alreadyHidden = false;
            const postChanged = hasPostChanged(post);
            if (postChanged) {
              resetPostState(post, state);
            }
            if (post.hasAttribute(postAtt)) {
              alreadyHidden = true;
            } else {
              doLightDusting(post, state);
              if (options.GF_PAID_PARTNERSHIP && hasPaidPartnershipDisclosure(post)) {
                hideReason = keyWords.GF_PAID_PARTNERSHIP;
              }
              if (hideReason === "" && options.GF_SHORT_REEL_VIDEO) {
                hideReason = isGroupsShortReelVideo(post, keyWords);
              }
              if (hideReason === "" && options.GF_BLOCKED_ENABLED) {
                hideReason = findGroupsBlockedText(post, options, filters);
              }
              if (hideReason === "" && options.GF_ANIMATED_GIFS_POSTS) {
                hideReason = hasGroupsAnimatedGifContent(post, keyWords);
              }
            }
            if (alreadyHidden || hideReason.length > 0) {
              state.echoCount += 1;
              if (!alreadyHidden) {
                hideGroupPost(post, hideReason, "", {
                  options,
                  keyWords,
                  state
                });
              }
            } else {
              state.echoCount = 0;
              if (options.GF_ANIMATED_GIFS_PAUSE) {
                swatTheMosquitos(post);
              }
              if (state.hideAnInfoBox) {
                scrubInfoBoxes(post, options, keyWords, pathInfo2, state);
              }
              if (options.GF_SHARES) {
                hideNumberOfShares(post, state, options);
              }
            }
            trackPostSignature(post);
          }
        }
      }
      if (!mainColumn.hasAttribute(mainColumnAtt)) {
        mainColumn.setAttribute(mainColumnAtt, "1");
      }
      if (mainColumnToken !== null) {
        markElementCleanIfUnchanged(mainColumn, mainColumnToken);
      }
      state.noChangeCounter = 0;
    }
    if (elDialog) {
      if (options.GF_ANIMATED_GIFS_PAUSE) {
        swatTheMosquitos(elDialog);
      }
      if (!elDialog.hasAttribute(mainColumnAtt)) {
        elDialog.setAttribute(mainColumnAtt, "1");
      }
      if (dialogToken !== null) {
        markElementCleanIfUnchanged(elDialog, dialogToken);
      }
      state.noChangeCounter = 0;
    }
    return { mainColumn, elDialog };
  }
  var init_groups2 = __esm({
    "src/feeds/groups.ts"() {
      "use strict";
      init_groups_identity();
      init_discovery_structure();
      init_groups_discovery();
      init_groups_features();
      init_attributes();
      init_animated_gifs();
      init_dirty_check();
      init_dusting();
      init_hide();
      init_info_boxes();
      init_news_identity();
      init_blocked_text2();
      init_animated_gifs2();
      init_blocks();
      init_sponsored();
      init_paid_partnership();
      init_shares();
    }
  });

  // src/feeds/video-links.ts
  function getVideoIdentity(post, queryBlocks) {
    var _a, _b;
    const evidence = getPostEvidence(post);
    const bodies = evidence.select(queryBlocks);
    const identities = /* @__PURE__ */ new Set();
    for (const link of evidence.select("a[href]")) {
      if (!link.closest("h4, h5") && !link.matches("div > span > a") || !ownsPostElement(link, post, { bodies }) || !evidence.isRendered(link))
        continue;
      const url = facebookUrl(link);
      if (!url) continue;
      const id = /^\/watch\/?$/.test(url.pathname) ? url.searchParams.get("v") : (_a = /^\/(?:[^/]+\/)?videos\/(\d+)\/?$/.exec(url.pathname)) == null ? void 0 : _a[1];
      if (id && /^\d+$/.test(id)) identities.add(id);
    }
    return identities.size === 1 ? (_b = identities.values().next().value) != null ? _b : null : null;
  }
  function getVideoPublisherPathFromURL(videoURL) {
    const beginURL = videoURL.split("?")[0];
    if (!beginURL) {
      return "";
    }
    if (beginURL.includes("/watch/")) {
      return beginURL.replace("/watch/", "/");
    }
    return "";
  }
  function setPostLinkToOpenInNewTab2(post, state) {
    try {
      if (post.querySelector(`.${state.iconNewWindowClass}`)) {
        return;
      }
      const postLinks = post.querySelectorAll('div > span > a[href*="/watch/?v="][role="link"]');
      if (postLinks.length > 0) {
        const postLink = postLinks[0];
        if (!(postLink instanceof HTMLAnchorElement)) return;
        const elHeader = climbUpTheTree(postLink, 3);
        if (!(elHeader instanceof Element)) {
          return;
        }
        const blockOfIcons = elHeader.querySelector(":scope > div:nth-of-type(2) > span");
        let newLink = "";
        if (blockOfIcons) {
          const videoId2 = new URL(postLink.href).searchParams.get("v");
          if (videoId2 !== null) {
            const watchLink = post.querySelector('a[href*="/watch/"]');
            if (!(watchLink instanceof HTMLAnchorElement)) {
              return;
            }
            const publisherLink = getVideoPublisherPathFromURL(watchLink.href);
            if (publisherLink === "") {
              return;
            }
            newLink = `${publisherLink}videos/${videoId2}/`;
          } else {
            return;
          }
        } else {
          return;
        }
        const spanSpacer = document.createElement("span");
        spanSpacer.innerHTML = '<span><span style="position:absolute;width:1px;height:1px;">&nbsp;</span><span aria-hidden="true"> ú </span></span>';
        blockOfIcons.appendChild(spanSpacer);
        const container = document.createElement("span");
        container.className = state.iconNewWindowClass;
        const span2 = document.createElement("span");
        const linkNew = document.createElement("a");
        linkNew.setAttribute("href", newLink);
        linkNew.innerHTML = state.iconNewWindow;
        linkNew.setAttribute("target", "_blank");
        span2.appendChild(linkNew);
        container.appendChild(span2);
        blockOfIcons.appendChild(container);
      }
    } catch (e) {
      return;
    }
  }
  var init_video_links = __esm({
    "src/feeds/video-links.ts"() {
      "use strict";
      init_post_evidence();
      init_ownership();
      init_dom();
    }
  });

  // src/feeds/videos.ts
  function isVideosDirty(state) {
    const arrReturn = [null, null];
    const mainColumnQuery = 'div[role="navigation"] ~ div[role="main"] div[role="main"] > div > div > div > div > div';
    const mainColumns = document.querySelectorAll(mainColumnQuery);
    let mainColumn = null;
    if (mainColumns.length > 0) {
      mainColumn = mainColumns.item(mainColumns.length - 1);
    }
    if (mainColumn) {
      ensureDirtyObserver(mainColumn);
      if (!mainColumn.hasAttribute(mainColumnAtt)) {
        mainColumn.setAttribute(mainColumnAtt, "1");
        markElementDirty(mainColumn);
      }
      if (state && state.forceProcess) {
        markElementDirty(mainColumn);
      }
      if (state && state.forceProcess) {
        arrReturn[0] = mainColumn;
      } else if (isElementDirty(mainColumn)) {
        arrReturn[0] = mainColumn;
      }
    }
    const elDialog = document.querySelector('div[role="dialog"] div[role="main"]');
    if (elDialog) {
      ensureDirtyObserver(elDialog);
      if (!elDialog.hasAttribute(mainColumnAtt)) {
        elDialog.setAttribute(mainColumnAtt, "1");
        markElementDirty(elDialog);
      }
      if (state && state.forceProcess) {
        markElementDirty(elDialog);
      }
      if (state && state.forceProcess) {
        arrReturn[1] = elDialog;
      } else if (isElementDirty(elDialog)) {
        arrReturn[1] = elDialog;
      }
    }
    if (state) {
      state.noChangeCounter += 1;
    }
    return arrReturn;
  }
  function normalizeVideoLabel(label) {
    return cleanText(label).replace(/[\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g, "").replace(/\s+/g, " ").trim().toLowerCase();
  }
  function isOwnedVideoSignal(signal, post) {
    if (!isOwnedNewsElement(signal, post) || !getPostEvidence(post).isRendered(signal) || Array.from(signal.querySelectorAll("*")).some((child) => !isOwnedNewsElement(child, post)))
      return false;
    const references2 = signal.getAttribute("aria-labelledby");
    return !references2 || references2.trim().split(/\s+/).every((id) => {
      const label = signal.ownerDocument.getElementById(id);
      return !!label && post.contains(label) && !label.contains(signal) && isOwnedNewsElement(label, post);
    });
  }
  function isVideoLive(post, keyWords) {
    if (hasLiveMetadata(post)) return keyWords.VF_LIVE;
    const liveRule = 'div[role="presentation"] ~ div > div:nth-of-type(1) > span';
    return Array.from(post.querySelectorAll(liveRule)).some(
      (status) => isOwnedVideoSignal(status, post) && liveStatusLabels.has(normalizeVideoLabel(getPostEvidence(post).visibleText(status)))
    ) ? keyWords.VF_LIVE : "";
  }
  function isInstagram(post, keyWords) {
    const instagramRule = 'div > div > div > div > div > a[href="#"] > div > svg';
    return Array.from(post.querySelectorAll(instagramRule)).some(
      (icon) => isOwnedVideoSignal(icon, post) && explicitNewsNames(icon, post).some((name) => normalizeVideoLabel(name) === "instagram")
    ) ? keyWords.VF_INSTAGRAM : "";
  }
  function hideSponsoredBlock(post, queryBlocks, context) {
    const { state, options, keyWords } = context;
    if (!options.VF_SPONSORED) return;
    const videoBlocks = post.querySelectorAll(queryBlocks);
    if (videoBlocks.length < 3) {
      return;
    }
    const thirdBlock = videoBlocks[2];
    if (!thirdBlock) return;
    if (thirdBlock.hasAttribute("class")) {
      return;
    }
    if (thirdBlock.hasAttribute(state.hideAtt)) {
      return;
    }
    if (!isOwnedNewsElement(thirdBlock, post)) return;
    const structural = collectStructuralAdSlots(post).filter((slot) => thirdBlock.contains(slot));
    const targets = structural.length ? structural : Array.from(thirdBlock.querySelectorAll("a[href]")).some(
      (link) => isSponsoredDisclosure(link, post)
    ) ? [thirdBlock] : [];
    for (const target of targets) {
      target.setAttribute(postAtt, keyWords.SPONSORED);
      target.setAttribute(state.hideAtt, keyWords.SPONSORED);
      if (options.VERBOSITY_DEBUG) target.setAttribute(state.showAtt, "");
    }
  }
  function scrubSponsoredBlock(post, context) {
    const { state, options, keyWords } = context;
    if (!options.VF_SPONSORED) return;
    const queryForContainer = ":scope > div > div > div > div > div > div:nth-of-type(2)";
    const blocksContainer = post.querySelector(queryForContainer);
    if (blocksContainer && blocksContainer.childElementCount > 0) {
      for (const adBlock of blocksContainer.querySelectorAll(":scope > a")) {
        if (adBlock.hasAttribute(postAtt) || !isSponsoredDisclosure(adBlock, post)) continue;
        adBlock.setAttribute(state.cssHideEl, "");
        adBlock.setAttribute(postAtt, keyWords.SPONSORED);
        if (options.VERBOSITY_DEBUG) {
          adBlock.setAttribute(state.showAtt, "");
        }
      }
    }
  }
  function mopVideosFeed(context) {
    if (!context) {
      return null;
    }
    const { state, options, filters, keyWords, pathInfo: pathInfo2 } = context;
    if (!state || !options || !filters || !keyWords || !pathInfo2) {
      return null;
    }
    const [mainColumn, elDialog] = isVideosDirty(state);
    if (!mainColumn && !elDialog) {
      return null;
    }
    const container = elDialog || mainColumn;
    const containerToken = container ? getDirtyToken(container) : null;
    if (container) {
      revalidateTrackedPosts(container, state);
      let query;
      let queryBlocks;
      if (state.vfType === "videos") {
        query = `:scope > div > div:not([class]) > :is(div, details[${postAtt}])`;
        queryBlocks = ":scope > div > div > div > div > div:nth-of-type(2) > div";
      } else if (state.vfType === "search") {
        query = `div[role="feed"] > :is(div[role="article"], details[${postAtt}])`;
        queryBlocks = ":scope > div > div > div > div > div > div > div:nth-of-type(2)";
      } else if (state.vfType === "item") {
        query = `div[id="watch_feed"] > div > div:nth-of-type(2) > div > div > div > div:nth-of-type(2) > div > div > div > :is(div, details[${postAtt}])`;
        queryBlocks = ":scope > div > div > div > div > div:nth-of-type(2) > div";
      } else {
        return null;
      }
      const posts = Array.from(container.querySelectorAll(query)).flatMap((candidate) => {
        const post = candidate.matches(`details[${postAtt}]`) ? candidate.querySelector(":scope > div") : candidate;
        return post ? [post] : [];
      });
      if (state.vfType !== "search") {
        const seenVideoIds = /* @__PURE__ */ new Set();
        for (const post of posts) {
          if (countDescendants(post) < 3) {
            continue;
          }
          let hideReason = "";
          let alreadyHidden = false;
          const postChanged = hasPostChanged(post);
          if (postChanged) {
            resetPostState(post, state);
          }
          if (state.vfType === "videos" && getDustingCount(post) === void 0) {
            setPostLinkToOpenInNewTab2(post, state);
          }
          const wasDuplicate = post.getAttribute(postAtt) === keyWords.VF_DUPLICATE_VIDEOS;
          if (post.hasAttribute(postAtt) && !wasDuplicate) {
            alreadyHidden = true;
          } else {
            doLightDusting(post, state);
            if (hideReason === "" && options.VF_SPONSORED && isSponsored(post, state)) {
              hideReason = keyWords.SPONSORED;
            }
            if (hideReason === "" && options.VF_LIVE) {
              hideReason = isVideoLive(post, keyWords);
            }
            if (hideReason === "" && options.VF_INSTAGRAM) {
              hideReason = isInstagram(post, keyWords);
            }
            if (hideReason === "" && options.VF_BLOCKED_ENABLED) {
              hideReason = findVideosBlockedText(post, options, filters, queryBlocks);
            }
            if (hideReason === "" && options.VF_DUPLICATE_VIDEOS) {
              const identity = getVideoIdentity(post, queryBlocks);
              if (identity) {
                if (seenVideoIds.has(identity)) hideReason = keyWords.VF_DUPLICATE_VIDEOS;
                else seenVideoIds.add(identity);
              }
            }
            if (wasDuplicate) {
              if (hideReason === keyWords.VF_DUPLICATE_VIDEOS) alreadyHidden = true;
              else resetPostState(post, state);
            }
          }
          if (alreadyHidden || hideReason.length > 0) {
            if (!alreadyHidden) {
              hideVideoPost(post, hideReason, "", {
                options,
                keyWords,
                attributes: { postAtt, postAttTab },
                state
              });
            }
          } else {
            if (options.VF_ANIMATED_GIFS_PAUSE) {
              swatTheMosquitos(post);
            }
            if (state.hideAnInfoBox) {
              scrubInfoBoxes(post, options, keyWords, pathInfo2, state);
            }
            scrubSponsoredBlock(post, context);
          }
          hideSponsoredBlock(post, queryBlocks, context);
          trackPostSignature(post);
        }
      } else {
        for (const post of posts) {
          let hideReason = "";
          let alreadyHidden = false;
          const postChanged = hasPostChanged(post);
          if (postChanged) {
            resetPostState(post, state);
          }
          if (post.hasAttribute(postAtt)) {
            alreadyHidden = true;
          } else if (options.VF_BLOCKED_ENABLED) {
            hideReason = findVideosBlockedText(post, options, filters, queryBlocks);
          }
          if (alreadyHidden || hideReason.length > 0) {
            if (!alreadyHidden) {
              hideVideoPost(post, hideReason, "", {
                options,
                keyWords,
                attributes: { postAtt, postAttTab },
                state
              });
            }
          }
          trackPostSignature(post);
        }
      }
      if (!container.hasAttribute(mainColumnAtt)) {
        container.setAttribute(mainColumnAtt, "1");
      }
      if (containerToken !== null) {
        markElementCleanIfUnchanged(container, containerToken);
      }
      state.noChangeCounter = 0;
    }
    if (elDialog) {
      if (options.NF_ANIMATED_GIFS_PAUSE) {
        swatTheMosquitos(elDialog);
      }
    }
    return { mainColumn, elDialog };
  }
  var liveStatusLabels;
  var init_videos2 = __esm({
    "src/feeds/videos.ts"() {
      "use strict";
      init_video_links();
      init_media_metadata();
      init_i18n();
      init_text_normalize();
      init_post_evidence();
      init_attributes();
      init_animated_gifs();
      init_dirty_check();
      init_dusting();
      init_hide();
      init_info_boxes();
      init_walker();
      init_news_identity();
      init_blocked_text2();
      init_sponsored();
      init_ad_slots2();
      liveStatusLabels = new Set(
        [...Object.values(translations).map((catalog24) => catalog24.VF_LIVE), "EN VIVO", "AO VIVO"].map(
          normalizeVideoLabel
        )
      );
    }
  });

  // src/feeds/marketplace-text.ts
  function findMarketplacePriceMatch(listing, filters, regex) {
    const price = listing.textBlocks[0];
    if (!price) return "";
    const tokens = mpScanTreeForText(price, listing.box, listing.visualText);
    return regex ? findFirstMatchRegExp(tokens, filters.MP_BLOCKED_TEXT) : findFirstMatch(tokens, filters.MP_BLOCKED_TEXT_LC);
  }
  function findMarketplaceDescriptionMatch(listing, filters, regex) {
    for (const block of listing.textBlocks.slice(1)) {
      const text = mpScanTreeForText(block, listing.box, listing.visualText).join(" ");
      if (!text) continue;
      const match = regex ? findFirstMatchRegExp(text, filters.MP_BLOCKED_TEXT_DESCRIPTION) : findFirstMatch(text, filters.MP_BLOCKED_TEXT_DESCRIPTION_LC);
      if (match) return match;
    }
    return "";
  }
  var init_marketplace_text = __esm({
    "src/feeds/marketplace-text.ts"() {
      "use strict";
      init_matching();
      init_walker();
    }
  });

  // src/diagnostics/matching.ts
  function addMatch(matches, key, value) {
    if (value) {
      matches[key] = true;
    }
  }
  function buildNewsMatches(post, context) {
    const { options, filters, keyWords, state } = context;
    const matches = {};
    addMatch(matches, "NF_SPONSORED", options.NF_SPONSORED && isSponsored(post, state));
    addMatch(
      matches,
      "NF_SUGGESTIONS",
      options.NF_SUGGESTIONS && isNewsSuggested(post, state, keyWords)
    );
    addMatch(
      matches,
      "NF_REELS_SHORT_VIDEOS",
      options.NF_REELS_SHORT_VIDEOS && isNewsReelsAndShortVideos(post, keyWords)
    );
    addMatch(
      matches,
      "NF_SHORT_REEL_VIDEO",
      options.NF_SHORT_REEL_VIDEO && isNewsShortReelVideo(post, keyWords)
    );
    addMatch(matches, "NF_META_AI", options.NF_META_AI && isNewsMetaAICard(post, keyWords));
    addMatch(
      matches,
      "NF_AI_INFO_POSTS",
      options.NF_AI_INFO_POSTS && isNewsAiInfoPost(post, keyWords)
    );
    addMatch(
      matches,
      "NF_META_AI_PROMPTS",
      options.NF_META_AI_PROMPTS && hasMetaAiPromptSuggestionRow(post)
    );
    addMatch(
      matches,
      "NF_PAID_PARTNERSHIP",
      options.NF_PAID_PARTNERSHIP && isNewsPaidPartnership(post, keyWords)
    );
    addMatch(
      matches,
      "NF_PEOPLE_YOU_MAY_KNOW",
      options.NF_PEOPLE_YOU_MAY_KNOW && isNewsPeopleYouMayKnow(post, keyWords)
    );
    addMatch(matches, "NF_FOLLOW", options.NF_FOLLOW && isNewsFollow(post, keyWords));
    addMatch(matches, "NF_PARTICIPATE", options.NF_PARTICIPATE && isNewsParticipate(post, keyWords));
    addMatch(
      matches,
      "NF_SPONSORED_PAID",
      options.NF_SPONSORED_PAID && isNewsSponsoredPaidBy(post, keyWords)
    );
    addMatch(
      matches,
      "NF_EVENTS_YOU_MAY_LIKE",
      options.NF_EVENTS_YOU_MAY_LIKE && isNewsEventsYouMayLike(post, keyWords)
    );
    addMatch(matches, "NF_STORIES", options.NF_STORIES && isNewsStoriesPost(post, keyWords));
    addMatch(
      matches,
      "NF_ANIMATED_GIFS_POSTS",
      options.NF_ANIMATED_GIFS_POSTS && hasNewsAnimatedGifContent(post, keyWords)
    );
    if (options.NF_BLOCKED_ENABLED) {
      const blockedText = findNewsBlockedText(post, options, filters);
      if (blockedText) {
        matches.NF_BLOCKED_TEXT = true;
      }
    }
    if (options.NF_LIKES_MAXIMUM) {
      const likesMatch = postExceedsLikeCount(post, options, keyWords);
      if (likesMatch) {
        matches.NF_LIKES_MAXIMUM = true;
      }
    }
    if (options.NF_SHARES) {
      const shareMatches = findNumberOfShares(post);
      if (shareMatches > 0) {
        matches.NF_SHARES = true;
      }
    }
    return matches;
  }
  function buildGroupsMatches(post, context) {
    const { options, filters, keyWords, state } = context;
    const matches = {};
    addMatch(matches, "GF_SPONSORED", options.GF_SPONSORED && isSponsored(post, state));
    addMatch(matches, "GF_SUGGESTIONS", options.GF_SUGGESTIONS && isGroupsSuggested(post, keyWords));
    addMatch(
      matches,
      "GF_SHORT_REEL_VIDEO",
      options.GF_SHORT_REEL_VIDEO && isGroupsShortReelVideo(post, keyWords)
    );
    addMatch(
      matches,
      "GF_ANIMATED_GIFS_POSTS",
      options.GF_ANIMATED_GIFS_POSTS && hasGroupsAnimatedGifContent(post, keyWords)
    );
    if (options.GF_BLOCKED_ENABLED) {
      const blockedText = findGroupsBlockedText(post, options, filters);
      if (blockedText) {
        matches.GF_BLOCKED_TEXT = true;
      }
    }
    if (options.GF_SHARES) {
      const shareMatches = findNumberOfShares(post);
      if (shareMatches > 0) {
        matches.GF_SHARES = true;
      }
    }
    return matches;
  }
  function buildVideosMatches(post, queryBlocks, context) {
    const { options, filters, keyWords, state } = context;
    const matches = {};
    addMatch(matches, "VF_SPONSORED", options.VF_SPONSORED && isSponsored(post, state));
    addMatch(matches, "VF_LIVE", options.VF_LIVE && isVideoLive(post, keyWords));
    addMatch(matches, "VF_INSTAGRAM", options.VF_INSTAGRAM && isInstagram(post, keyWords));
    if (options.VF_BLOCKED_ENABLED && queryBlocks) {
      const blockedText = findVideosBlockedText(post, options, filters, queryBlocks);
      if (blockedText) {
        matches.VF_BLOCKED_TEXT = true;
      }
    }
    return matches;
  }
  function buildProfileMatches(post, context) {
    const { options, filters, keyWords } = context;
    const matches = {};
    addMatch(
      matches,
      "PP_ANIMATED_GIFS_POSTS",
      options.PP_ANIMATED_GIFS_POSTS && hasNewsAnimatedGifContent(post, keyWords)
    );
    if (options.PP_BLOCKED_ENABLED) {
      const blockedText = findProfileBlockedText(post, options, filters);
      if (blockedText) {
        matches.PP_BLOCKED_TEXT = true;
      }
    }
    return matches;
  }
  function buildMarketplaceMatches(listing, filters, options) {
    const matches = {};
    if (findMarketplacePriceMatch(listing, filters, options.MP_BLOCKED_RE === true)) {
      matches.MP_BLOCKED_TEXT = true;
    }
    if (findMarketplaceDescriptionMatch(listing, filters, options.MP_BLOCKED_RE === true)) {
      matches.MP_BLOCKED_TEXT_DESCRIPTION = true;
    }
    return matches;
  }
  function buildMatchSummary(samples) {
    const summary = {};
    samples.forEach((sample) => {
      const matches = sample.matches || {};
      Object.keys(matches).forEach((key) => {
        const value = matches[key];
        if (value === true) {
          summary[key] = (summary[key] || 0) + 1;
        }
      });
    });
    return summary;
  }
  var init_matching2 = __esm({
    "src/diagnostics/matching.ts"() {
      "use strict";
      init_blocked_text2();
      init_animated_gifs2();
      init_shares();
      init_news2();
      init_groups2();
      init_videos2();
      init_marketplace_text();
      init_sponsored();
    }
  });

  // src/diagnostics/samples.ts
  function buildSamples(context, maxSamples = 20) {
    const { state, filters, options } = context;
    if (state.isNF) {
      const { query, queries, posts } = getNewsPostCollection();
      const samples = samplePosts(posts, maxSamples).map((post) => ({
        signature: buildDomSignature(post),
        matches: buildNewsMatches(post, context),
        sponsoredDiagnostics: getSponsoredDiagnostics(post, state)
      }));
      return { feed: "news", query, queries, samples };
    }
    if (state.isGF) {
      const { query, posts } = getGroupsPostCollection(state);
      const samples = samplePosts(posts, maxSamples).map((post) => ({
        signature: buildDomSignature(post),
        matches: buildGroupsMatches(post, context),
        sponsoredDiagnostics: getSponsoredDiagnostics(post, state)
      }));
      return { feed: "groups", query, samples };
    }
    if (state.isVF) {
      const { query, queryBlocks, posts } = getVideosPostCollection(state);
      const samples = samplePosts(posts, maxSamples).map((post) => ({
        signature: buildDomSignature(post),
        matches: buildVideosMatches(post, queryBlocks, context),
        sponsoredDiagnostics: getSponsoredDiagnostics(post, state)
      }));
      return { feed: "videos", query, samples };
    }
    if (state.isMF) {
      const { query, listings } = getMarketplaceItems(state);
      const samples = listings.slice(0, maxSamples).map((listing) => ({
        signature: buildDomSignature(listing.item),
        matches: buildMarketplaceMatches(listing, filters, options)
      }));
      return { feed: "marketplace", query, samples };
    }
    if (state.isSF) {
      const { query, posts } = getSearchPostCollection();
      const samples = samplePosts(posts, maxSamples).map((post) => ({
        signature: buildDomSignature(post),
        matches: buildNewsMatches(post, context),
        sponsoredDiagnostics: getSponsoredDiagnostics(post, state)
      }));
      return { feed: "search", query, samples };
    }
    if (state.isPP) {
      const { query, posts } = getProfilePostCollection();
      const samples = samplePosts(posts, maxSamples).map((post) => ({
        signature: buildDomSignature(post),
        matches: buildProfileMatches(post, context)
      }));
      return { feed: "profile", query, samples };
    }
    return { feed: "unknown", query: "", samples: [] };
  }
  var init_samples = __esm({
    "src/diagnostics/samples.ts"() {
      "use strict";
      init_sponsored();
      init_collection();
      init_matching2();
    }
  });

  // src/diagnostics/bug-report.ts
  async function buildBugReport(context, capture = {}) {
    if (!context) {
      return { data: { error: "No context available." }, text: "" };
    }
    const data = await collectBugReportData(context, capture);
    return {
      data,
      text: formatReportMarkdown(
        await encodeReport(data),
        `${context.keyWords.DLG_REPORT_BUG} — CMF ${data.script.version}`
      )
    };
  }
  async function collectBugReportData(context, capture) {
    const { state, options, filters, keyWords, pathInfo: pathInfo2 } = context;
    const now = /* @__PURE__ */ new Date();
    const scriptInfo = getScriptInfo();
    const safeLocation = buildSafeLocation();
    const snapshot = await captureDomSnapshot(document, capture);
    const samples = buildSamples(context);
    return {
      schemaVersion: 2,
      history: readPostHistory(),
      generatedAt: now.toISOString(),
      snapshot,
      script: scriptInfo,
      page: {
        url: safeLocation.url,
        pathname: safeLocation.pathname,
        search: safeLocation.search,
        scriptsSample: getScriptsSample(),
        feedDom: buildFeedDomSnapshot()
      },
      feed: buildFeedSnapshot(state),
      environment: buildEnvironmentSnapshot(),
      options: redactOptions(options || {}),
      filters: redactFilters(filters || {}),
      blockedFilters: summarizeBlockedFilters(filters || {}),
      regexValidationIssues: getRegexValidationIssues(options || {}),
      pathInfo: pathInfo2 || {},
      selectors: buildSelectorDiagnostics(state),
      discovery: {
        news: buildNewsDiscoveryDiagnostics(state)
      },
      hidden: {
        reasonCounts: collectReasonCounts(keyWords),
        hiddenElements: buildHiddenCounts(state),
        sample: collectHiddenSample(keyWords)
      },
      samples: { ...samples, summary: buildMatchSummary(samples.samples) },
      notes: {
        redaction: "Likely sensitive regions and substrings receive best-effort redaction; media is omitted. IDs and classes are report-local aliases; destinations are structural templates.",
        limitations: "Unfamiliar text is retained as diagnostic evidence and may contain sensitive content. Review before sharing. Redaction reasons, coverage limits and attribute transformations qualify offline selector results."
      }
    };
  }
  var init_bug_report = __esm({
    "src/diagnostics/bug-report.ts"() {
      "use strict";
      init_regex_validation();
      init_post_history();
      init_report_encoding();
      init_report_markdown();
      init_dom_capture();
      init_serialization();
      init_redaction();
      init_snapshots();
      init_collection();
      init_samples();
      init_matching2();
      init_serialization();
    }
  });

  // src/dom/story-navigation.ts
  function isCollapsed(story) {
    return story.getBoundingClientRect().height === 0;
  }
  function collectStories(root) {
    return Array.from(root.querySelectorAll(sharedSelectors.feedStory)).filter(
      (story) => {
        var _a;
        return !((_a = story.parentElement) == null ? void 0 : _a.closest(sharedSelectors.feedStory));
      }
    );
  }
  function findDestination(stories, current2, direction) {
    const ordered = direction === 1 ? stories : [...stories].reverse();
    if (current2) {
      return ordered.slice(ordered.indexOf(current2) + 1).find((story) => !isCollapsed(story));
    }
    return ordered.find((story) => {
      const distance = (story.getBoundingClientRect().top - landingOffset) * direction;
      return !isCollapsed(story) && distance > landingTolerance;
    });
  }
  function startStoryNavigation(view) {
    const onKeyDown = (event) => {
      const direction = directions[event.key.toLowerCase()];
      if (!direction || event.defaultPrevented || event.isComposing || event.ctrlKey || event.altKey || event.metaKey || event.shiftKey)
        return;
      const page = view.document;
      const focused = page.activeElement;
      if (!focused || focused.closest(sharedSelectors.textEntry)) return;
      const current2 = focused.closest(sharedSelectors.feedStory);
      if (!current2) {
        const dialogs = Array.from(page.querySelectorAll(sharedSelectors.dialog));
        if (focused !== page.body || dialogs.some((dialog) => !isCollapsed(dialog))) return;
      }
      const stories = collectStories(page);
      if (!stories.some(isCollapsed)) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      const origin = current2 && stories.find((story) => story.contains(current2));
      const destination = findDestination(stories, origin != null ? origin : null, direction);
      if (destination instanceof HTMLElement) {
        if (!destination.hasAttribute("tabindex")) destination.tabIndex = -1;
        destination.focus({ preventScroll: true });
        view.scrollTo({
          top: destination.getBoundingClientRect().top + view.pageYOffset - landingOffset,
          behavior: "smooth"
        });
      } else if (direction === 1) {
        view.scrollTo({ top: page.documentElement.scrollHeight, behavior: "smooth" });
      }
    };
    view.addEventListener("keydown", onKeyDown, true);
    return () => view.removeEventListener("keydown", onKeyDown, true);
  }
  var landingOffset, landingTolerance, directions;
  var init_story_navigation = __esm({
    "src/dom/story-navigation.ts"() {
      "use strict";
      init_shared();
      landingOffset = 76;
      landingTolerance = 2;
      directions = { j: 1, k: -1 };
    }
  });

  // src/dom/styles/builder.ts
  function ensureStyleTag(id, doc = document) {
    if (!doc || typeof doc.getElementById !== "function") {
      return null;
    }
    let styleTag = doc.getElementById(id);
    if (!styleTag) {
      styleTag = doc.createElement("style");
      styleTag.setAttribute("type", "text/css");
      styleTag.setAttribute("id", id);
    }
    if (!styleTag.isConnected) {
      const mountTarget = doc.head || doc.documentElement;
      if (mountTarget && typeof mountTarget.appendChild === "function") {
        mountTarget.appendChild(styleTag);
      }
    }
    return styleTag;
  }
  function addToSS(state, classes, styles) {
    const listOfClasses = classes.split(",").filter((entry) => entry.trim()).map((entry) => entry.trim());
    let styleLines = styles.split(";").filter((entry) => entry.trim());
    styleLines = styleLines.map((entry) => {
      var _a, _b, _c, _d;
      const temp2 = entry.split(":");
      return `    ${(_b = (_a = temp2[0]) == null ? void 0 : _a.trim()) != null ? _b : ""}:${(_d = (_c = temp2[1]) == null ? void 0 : _c.trim()) != null ? _d : ""}`;
    });
    let temp = `${listOfClasses.join(",\n")} {
`;
    temp += `${styleLines.join(";\n")};
`;
    temp += "}\n";
    state.tempStyleSheetCode += temp;
  }
  var init_builder = __esm({
    "src/dom/styles/builder.ts"() {
      "use strict";
    }
  });

  // src/dom/styles/feed-rules.ts
  function appendFeedStyles(state, options, defaults2) {
    addToSS(
      state,
      'body > div[style*="position: absolute"], body > div[style*="position:absolute"]',
      "top: -1000000px !important;"
    );
    addToSS(
      state,
      `div[${state.hideAtt}]`,
      "display:none !important; max-height: 0 !important; height: 0 !important; min-height: 0 !important; margin: 0 !important; padding: 0 !important; border: 0 !important; overflow: hidden !important; opacity: 0 !important; pointer-events: none !important;"
    );
    addToSS(
      state,
      `details[${postAtt}][open] > div, details[${postAtt}][open] > span > div, div[${state.showAtt}]:not([id="fbcmf"]):not(.fb-cmf-toggle):not(.fb-cmf-toggle-wrapper)`,
      `display:block !important; height: auto !important; min-height: auto !important; max-height: 10000px; overflow: auto; margin-bottom:1rem !important; opacity: 1 !important; pointer-events: auto !important;border:3px dotted ${options.CMF_BORDER_COLOUR} !important; border-radius:8px; padding:0.2rem 0.1rem 0.1rem 0.1rem;`
    );
    addToSS(
      state,
      `details[${postAtt}] > summary`,
      "cursor: pointer; list-style: none; position: relative; margin:1.5rem auto; padding:0.5rem 1rem; border-radius:0.55rem; width:85%; font-style:italic;" + (options.VERBOSITY_MESSAGE_COLOUR === "" ? "" : ` color: ${options.VERBOSITY_MESSAGE_COLOUR}; `) + `background-color:${options.VERBOSITY_MESSAGE_BG_COLOUR === "" ? defaults2.VERBOSITY_MESSAGE_BG_COLOUR : options.VERBOSITY_MESSAGE_BG_COLOUR};`
    );
    addToSS(
      state,
      `details[${postAtt}] > summary:hover`,
      "text-decoration: underline; background-color:white; color:black;"
    );
    addToSS(
      state,
      `details[${postAtt}] > summary::after`,
      "background: darkgrey; color: white; border-radius: 50%; width: 24px; height: 24px; line-height: 20px; font-size: 1rem; font-weight: bold; transform: translateY(-50%); text-align: center; position: absolute; top: 1rem; right: 0.25rem;"
    );
    addToSS(state, `details[${postAtt}] > summary::after`, 'content:"\\002B";');
    addToSS(state, `details[${postAtt}][open] > summary::after`, 'content: "\\2212";');
    addToSS(state, `details[${postAtt}][open]`, "margin-bottom: 1rem;");
    addToSS(state, `details[${postAtt}][open] > summary`, "margin-bottom: 0.5rem;");
    addToSS(
      state,
      `div[${state.hideWithNoCaptionAtt}],span[${state.hideWithNoCaptionAtt}]`,
      "display: none;"
    );
    addToSS(
      state,
      `div[${state.hideWithNoCaptionAtt}][${state.showAtt}], span[${state.hideWithNoCaptionAtt}][${state.showAtt}]`,
      "display: block;"
    );
    addToSS(
      state,
      `h6[${postAttTab}]`,
      "border-radius: 0.55rem 0.55rem 0 0; width:75%; margin:0 auto; padding: 0.45rem 0.25rem; font-style:italic; text-align:center; font-weight:normal;" + (options.VERBOSITY_MESSAGE_COLOUR === "" ? "" : `  color: ${options.VERBOSITY_MESSAGE_COLOUR}; `) + `background-color:${options.VERBOSITY_MESSAGE_BG_COLOUR === "" ? defaults2.VERBOSITY_MESSAGE_BG_COLOUR : options.VERBOSITY_MESSAGE_BG_COLOUR}; `
    );
    addToSS(state, `[${state.cssHideNumberOfShares}]`, "display:none !important;");
    addToSS(state, `[${state.cssHideVerifiedBadge}]`, "display:none !important;");
    addToSS(
      state,
      `h4 [${state.cssHideVerifiedBadge}]`,
      "margin:0 !important; padding:0 !important; width:0 !important; height:0 !important;"
    );
  }
  var init_feed_rules2 = __esm({
    "src/dom/styles/feed-rules.ts"() {
      "use strict";
      init_builder();
      init_attributes();
    }
  });

  // src/dom/styles/accessories.ts
  function appendAccessoryStyles(state) {
    addToSS(
      state,
      ".cmf-icon",
      "display:inline-flex; width:20px; height:20px; flex-shrink:0; align-items:center; justify-content:center;color:inherit;"
    );
    addToSS(
      state,
      ".cmf-icon > svg",
      "display:block; width:100%; height:100%; color:inherit; overflow:visible; pointer-events:none;"
    );
    addToSS(
      state,
      ".fb-cmf-tooltip",
      "position:fixed; z-index:9999; pointer-events:none;background-color: var(--tooltip-background, rgba(255, 255, 255, 0.8));color: var(--primary-text, rgb(28, 30, 33));border-radius:12px; padding:12px; font-size:12px; font-weight:400; line-height:16.08px;box-shadow: rgba(0, 0, 0, 0.5) 0 2px 4px; max-width:334px; white-space:normal;"
    );
    addToSS(
      state,
      ".__fb-light-mode .fb-cmf-tooltip",
      "background-color: rgba(0, 0, 0, 0.8); color: #f0f2f5;"
    );
    addToSS(
      state,
      ".__fb-dark-mode .fb-cmf-tooltip",
      "background-color: rgba(255, 255, 255, 0.92); color: #1c1e21;"
    );
  }
  var init_accessories = __esm({
    "src/dom/styles/accessories.ts"() {
      "use strict";
      init_builder();
    }
  });

  // src/dom/styles/dialog-rules.ts
  function appendDialogStyles(state) {
    const tColour = "var(--primary-text)";
    addToSS(
      state,
      ".fb-cmf ",
      "position:fixed; top:56px; bottom:16px; left:16px; display:flex; flex-direction:column; width: 608px; max-width:608px; padding:0.75rem; z-index:5;box-shadow: 0 12px 28px rgba(0, 0, 0, 0.2), 0 2px 4px rgba(0, 0, 0, 0.1); overflow:hidden;border:none; border-radius:12px; opacity:0; visibility:hidden; color:" + tColour + ";"
    );
    addToSS(state, ".fb-cmf", "background-color: var(--comment-background);");
    addToSS(state, ".fb-cmf", "-webkit-user-select: none; -ms-user-select: none; user-select: none;");
    addToSS(
      state,
      '.fb-cmf input, .fb-cmf textarea, .fb-cmf [contenteditable="true"]',
      "-webkit-user-select: text; -ms-user-select: text; user-select: text;"
    );
    appendAccessoryStyles(state);
    addToSS(state, ".fb-cmf .cmf-report-notice", "white-space: pre-wrap; line-height: 1.4;");
    addToSS(
      state,
      ".fb-cmf header",
      "display:flex; align-items:flex-start; justify-content:space-between; direction:ltr; padding:0 1rem 0.5rem 0;"
    );
    addToSS(state, ".fb-cmf header .fb-cmf-icon", "display:none;");
    addToSS(state, ".fb-cmf header .fb-cmf-icon svg", "width:28px; height:28px; margin:0;");
    addToSS(state, ".fb-cmf header .fb-cmf-icon .cmf-icon", "width:28px; height:28px; margin:0;");
    addToSS(
      state,
      ".fb-cmf header .fb-cmf-title",
      "flex-grow:2; align-self:auto; order:2; text-align:left; padding:0;"
    );
    addToSS(
      state,
      ".fb-cmf header .fb-cmf-title .script-version",
      "font-size: 0.75rem; font-weight: normal;"
    );
    addToSS(state, ".fb-cmf header .fb-cmf-lang-1", "padding-top:0;");
    addToSS(state, ".fb-cmf header .fb-cmf-lang-2", "padding-top:0;");
    addToSS(
      state,
      ".fb-cmf header .fb-cmf-title > div",
      'font-size:24px; font-weight:700; line-height:28px; text-align:left;font-family:"Segoe UI Historic","Segoe UI",Helvetica,Arial,sans-serif;'
    );
    addToSS(
      state,
      ".fb-cmf header .fb-cmf-title > small",
      "display:block; font-size:0.75rem; text-align:left;"
    );
    addToSS(
      state,
      ".fb-cmf header .fb-cmf-close",
      "flex-grow:0; align-self:flex-start; width:auto; text-align:right; padding: 0; order:3;"
    );
    addToSS(
      state,
      ".fb-cmf header .fb-cmf-close button",
      "width: 2.25rem; height: 2.25rem; transition-property: color, fill, stroke; transition-timing-function: var(--fds-soft); transition-duration: var(--fds-fast); cursor: pointer; background-color: transparent; border-radius: 50%; border: none; color: var(--secondary-icon);"
    );
    addToSS(
      state,
      ".fb-cmf header .fb-cmf-close button:hover",
      "background-color: var(--hover-overlay);"
    );
    addToSS(
      state,
      ".fb-cmf .fb-cmf-body",
      "display:flex; gap:1rem; flex:1; overflow-y:auto; overflow-x:hidden; scrollbar-gutter: stable;"
    );
    addToSS(
      state,
      ".fb-cmf .fb-cmf-body",
      "scrollbar-width: thin; scrollbar-color: var(--secondary-icon) transparent;"
    );
    addToSS(state, ".fb-cmf .fb-cmf-body::-webkit-scrollbar", "width:4px; height:4px;");
    addToSS(state, ".fb-cmf .fb-cmf-body::-webkit-scrollbar-track", "background: transparent;");
    addToSS(
      state,
      ".fb-cmf .fb-cmf-body::-webkit-scrollbar-thumb",
      "background-color: var(--secondary-icon); border-radius: 999px;"
    );
    addToSS(
      state,
      ".fb-cmf .fb-cmf-main",
      "flex:1 1 auto; min-width:0; display:flex; flex-direction:column;"
    );
    addToSS(
      state,
      ".fb-cmf .fb-cmf-side",
      "flex:0 0 auto; width:max-content; align-self:flex-start; position:sticky; top:0;"
    );
    addToSS(
      state,
      ".fb-cmf div.content",
      "flex:0 0 auto; overflow: visible; border:none; border-radius:12px; color: var(--primary-text); padding:0.75rem; background-color: var(--card-background);"
    );
    addToSS(state, ".fb-cmf fieldset", "margin:0.5rem 0; padding:0; border:none;");
    addToSS(state, ".fb-cmf fieldset", "--cmf-section-height: 0px;");
    addToSS(state, ".fb-cmf fieldset *", "font-size: 0.8125rem;");
    addToSS(
      state,
      ".fb-cmf fieldset legend",
      "padding: 0.5rem 0.75rem; border: none;border-radius: 8px; color: var(--primary-text); position: relative; overflow: hidden;margin: 0; display:flex; align-items:center; gap:0.75rem; width:100%; box-sizing:border-box;"
    );
    addToSS(state, ".fb-cmf fieldset legend.cmf-legend", "cursor:pointer;");
    addToSS(
      state,
      ".fb-cmf fieldset legend .cmf-legend-icon",
      "width:36px; height:36px; border-radius:50%; background-color: var(--secondary-button-background);display:flex; align-items:center; justify-content:center; color: var(--primary-icon); flex-shrink:0;"
    );
    addToSS(
      state,
      ".fb-cmf fieldset legend .cmf-legend-icon.cmf-legend-rock",
      "transform-origin:center; animation: cmf-legend-rock 180ms ease-out;"
    );
    addToSS(
      state,
      ".fb-cmf fieldset legend .cmf-legend-icon > svg",
      "width:20px; height:20px; fill: currentColor;"
    );
    addToSS(state, ".fb-cmf fieldset legend .cmf-legend-icon .cmf-icon", "width:26px; height:26px;");
    addToSS(
      state,
      ".fb-cmf fieldset legend .cmf-legend-text",
      "display:flex; flex-direction:column; align-items:flex-start; gap:0; min-width:0;"
    );
    addToSS(
      state,
      ".fb-cmf fieldset legend .cmf-legend-title",
      "font-size:0.95rem; font-weight:600; line-height:1.05; color: var(--primary-text); margin:0; padding:0;"
    );
    addToSS(
      state,
      ".fb-cmf fieldset legend .cmf-legend-subtext",
      "font-size:0.75rem; font-weight:400; line-height:1.05; color: var(--secondary-text); margin:0; padding:0;"
    );
    addToSS(
      state,
      ".fb-cmf .cmf-report-actions",
      "display:flex; flex-wrap:wrap; gap:0.5rem; margin-top:0.35rem;"
    );
    addToSS(
      state,
      ".fb-cmf .cmf-report-actions button",
      "position:relative; overflow:hidden; border:none; border-radius:8px;background-color: var(--secondary-button-background); color: var(--primary-text);height:36px; padding:0 0.75rem; font-weight:600; cursor:pointer;"
    );
    addToSS(
      state,
      ".fb-cmf .cmf-report-actions button::after",
      'content:""; position:absolute; inset:0; border-radius:inherit; background-color: var(--hover-overlay);opacity:0; pointer-events:none; transition: opacity 0.1s cubic-bezier(0, 0, 1, 1);'
    );
    addToSS(state, ".fb-cmf .cmf-report-actions button:hover::after", "opacity:1;");
    addToSS(
      state,
      ".fb-cmf .cmf-report-status",
      "margin-top:0.35rem; font-size:0.75rem; color: var(--secondary-text);"
    );
    addToSS(
      state,
      ".fb-cmf .cmf-report-output",
      'display:none; width:100%; max-width:100%; box-sizing:border-box; min-height:6rem; margin-top:0.5rem; padding:0.5rem;border-radius:8px; border:1px solid var(--divider);background-color: var(--comment-background); color: var(--primary-text);font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;font-size:0.75rem; line-height:1.3; resize:vertical;'
    );
    addToSS(state, ".fb-cmf .cmf-report-output.cmf-report-output--visible", "display:block;");
    addToSS(
      state,
      ".fb-cmf fieldset legend::after",
      'content:""; position:absolute; inset:0; border-radius:inherit; background-color: var(--hover-overlay);opacity:0; pointer-events:none; transition: opacity 0.1s cubic-bezier(0, 0, 1, 1);'
    );
    addToSS(state, ".fb-cmf fieldset legend:hover::after", "opacity:1;");
    addToSS(
      state,
      ".fb-cmf fieldset.cmf-visible,.fb-cmf fieldset.cmf-visible legend ",
      "border-color: transparent;"
    );
    addToSS(
      state,
      ".fb-cmf fieldset.cmf-hidden,.fb-cmf fieldset.cmf-hidden legend ",
      "border-color: transparent;"
    );
    addToSS(state, ".fb-cmf fieldset legend::after", 'content: "";');
    addToSS(
      state,
      ".fb-cmf .cmf-section-body",
      "max-height: var(--cmf-section-height, 0px); overflow:hidden; opacity:0; transform: translateY(-4px);transition: max-height 200ms cubic-bezier(0.16, 1, 0.3, 1), opacity 140ms ease-out, transform 160ms ease-out;will-change: max-height, opacity, transform;"
    );
    addToSS(
      state,
      ".fb-cmf fieldset.cmf-visible .cmf-section-body",
      "opacity:1; transform: translateY(0);"
    );
    addToSS(state, ".fb-cmf.cmf-searching .cmf-section-body", "transition: none;");
    addToSS(
      state,
      ".fb-cmf fieldset label",
      "display:flex; align-items:center; gap:0.4rem; min-height:32px; padding:0.15rem 0.5rem; margin:0;color: var(--primary-text); font-weight: normal; width:100%; max-width:100%; box-sizing:border-box;border-radius:8px; position:relative; overflow:hidden;"
    );
    addToSS(state, ".fb-cmf fieldset label *", "color: inherit;");
    addToSS(state, ".fb-cmf fieldset label input", "margin: 0; vertical-align:middle;");
    addToSS(
      state,
      '.fb-cmf fieldset input[type="text"]',
      "border: 1px solid var(--divider); border-radius: 8px; padding: 0.35rem 0.5rem;background-color: var(--comment-background); color: var(--primary-text);"
    );
    addToSS(state, ".fb-cmf fieldset label[disabled]", "color:darkgrey;");
    addToSS(
      state,
      ".fb-cmf fieldset textarea",
      "width:100%; max-width:100%; height:12rem; box-sizing:border-box;"
    );
    addToSS(
      state,
      ".fb-cmf fieldset .cmf-section-body > textarea",
      "margin-left: calc(36px * 0.75); width: calc(100% - (36px * 0.75));"
    );
    addToSS(
      state,
      ".fb-cmf fieldset .cmf-section-body > strong",
      "display:block; margin:0.35rem 0 0.15rem 0; font-weight:600; color: var(--primary-text);"
    );
    addToSS(
      state,
      ".fb-cmf fieldset .cmf-section-body > small",
      "display:block; margin:0.15rem 0 0.35rem 0; color: var(--secondary-text);"
    );
    addToSS(state, ".fb-cmf .cmf-row", "margin:0.1rem 0;");
    addToSS(
      state,
      ".fb-cmf fieldset .cmf-section-body > span",
      "display:block; margin:0.35rem 0 0.15rem 0; color: var(--secondary-text);"
    );
    addToSS(
      state,
      ".fb-cmf .cmf-tips-content p",
      "margin:0.35rem 0 0.15rem 0; color: var(--secondary-text);"
    );
    addToSS(
      state,
      ".fb-cmf fieldset .cmf-section-body > .cmf-row, .fb-cmf fieldset .cmf-section-body > .cmf-report-actions, .fb-cmf fieldset .cmf-section-body > .cmf-report-status, .fb-cmf fieldset .cmf-section-body > .cmf-report-output, .fb-cmf fieldset .cmf-section-body > .cmf-tips-content, .fb-cmf fieldset .cmf-section-body > strong, .fb-cmf fieldset .cmf-section-body > small, .fb-cmf fieldset .cmf-section-body > span",
      "margin-left: calc(36px * 0.75);"
    );
    addToSS(state, ".fb-cmf .cmf-tips-content a", "color:#4fa3ff; text-decoration: underline;");
    addToSS(state, ".fb-cmf .cmf-tips-content a:hover", "color:#7bbcff;");
    addToSS(
      state,
      ".fb-cmf .fb-cmf-search",
      "display:flex; align-items:center; gap:0.5rem; padding:0.35rem 0.5rem; margin:0 0 0.5rem 0;border-radius:999px; background-color: var(--comment-background);"
    );
    addToSS(
      state,
      ".fb-cmf .fb-cmf-search-icon",
      "display:flex; align-items:center; justify-content:center; width:20px; height:20px; color: var(--secondary-icon); flex-shrink:0;"
    );
    addToSS(
      state,
      ".fb-cmf .fb-cmf-search-icon > svg",
      "width:16px; height:16px; fill: currentColor;"
    );
    addToSS(state, ".fb-cmf .fb-cmf-search-icon .cmf-icon", "width:22px; height:22px;");
    addToSS(
      state,
      ".fb-cmf .fb-cmf-search input",
      "background: transparent; border: none; outline: none; color: var(--primary-text); width:100%; font-size:0.95rem;"
    );
    addToSS(
      state,
      ".fb-cmf fieldset select",
      "border: 1px solid var(--divider); margin: 0 0.5rem 0 0.5rem; vertical-align:baseline;border-radius: 8px; padding: 0.35rem 0.5rem;background-color: var(--comment-background); color: var(--primary-text);"
    );
    addToSS(
      state,
      '.__fb-dark-mode .fb-cmf fieldset textarea,.__fb-dark-mode .fb-cmf fieldset input[type="text"],.__fb-dark-mode .fb-cmf fieldset select',
      "background-color:var(--comment-background); color:var(--primary-text);"
    );
    addToSS(
      state,
      ".fb-cmf footer",
      "display:flex; flex-direction:column; gap:0.5rem; padding:0.75rem; text-align:center; background-color: var(--card-background);border-radius:12px;"
    );
    addToSS(state, ".fb-cmf .buttons button", "margin-left: 0.25rem; margin-right: 0.25rem;");
    addToSS(state, ".fb-cmf .fileInput", "display:none;");
    addToSS(state, `.fb-cmf[${state.showAtt}]`, "opacity:1; visibility:visible;");
    addToSS(state, `.${state.iconNewWindowClass}`, "width: 1rem; height: 1rem;");
    addToSS(
      state,
      `.${state.iconNewWindowClass} a`,
      "width: 1rem; position: relative; display: inline-block;"
    );
    addToSS(
      state,
      `.${state.iconNewWindowClass} svg`,
      "position: absolute; top: -13.5px; stroke: rgb(101, 103, 107);"
    );
    state.tempStyleSheetCode += "@keyframes cmf-legend-rock {0% { transform: rotate(0deg); }35% { transform: rotate(-8deg); }70% { transform: rotate(6deg); }100% { transform: rotate(0deg); }}\n@media (prefers-reduced-motion: reduce) {.fb-cmf .cmf-section-body { transition: none; transform: none; }.fb-cmf fieldset legend .cmf-legend-icon.cmf-legend-rock { animation: none; }}\n";
  }
  var init_dialog_rules = __esm({
    "src/dom/styles/dialog-rules.ts"() {
      "use strict";
      init_builder();
      init_accessories();
    }
  });

  // src/dom/styles/extra.ts
  function addExtraCSS(state, options, defaults2) {
    var _a, _b, _c, _d;
    if (!state || !options || !defaults2) {
      return null;
    }
    let cmfBtnLocation = defaults2.CMF_BTN_OPTION;
    let cmfDlgLocation = defaults2.CMF_DIALOG_OPTION;
    if (Object.prototype.hasOwnProperty.call(options, "CMF_BTN_OPTION")) {
      if (((_a = options.CMF_BTN_OPTION) == null ? void 0 : _a.toString()) !== "") {
        cmfBtnLocation = (_b = options.CMF_BTN_OPTION) != null ? _b : cmfBtnLocation;
      }
    }
    if (Object.prototype.hasOwnProperty.call(options, "CMF_DIALOG_OPTION")) {
      if (((_c = options.CMF_DIALOG_OPTION) == null ? void 0 : _c.toString()) !== "") {
        cmfDlgLocation = (_d = options.CMF_DIALOG_OPTION) != null ? _d : cmfDlgLocation;
      }
    }
    cmfBtnLocation = cmfBtnLocation.toString();
    cmfDlgLocation = cmfDlgLocation.toString();
    const styleTag = document.getElementById(state.cssID);
    if (!styleTag) {
      return null;
    }
    state.tempStyleSheetCode = "";
    let styles = "";
    if (cmfBtnLocation === "1") {
      styles = "display:none;";
    } else if (cmfBtnLocation === "2") {
      styles = "display: none !important;";
    } else {
      styles = "position: fixed; bottom: 3rem; left: 1rem; display:none; z-index: 999;";
      styles += "background: var(--secondary-button-background-floating); padding: 0.5rem; width: 3rem; height: 3rem; border: 0; border-radius: 1.5rem;";
      styles += "box-shadow: 0 2px 4px var(--shadow-1), 0 12px 28px var(--shadow-2);";
    }
    if (styles.length > 0) {
      addToSS(state, ".fb-cmf-toggle", styles);
      addToSS(state, ".fb-cmf-toggle > svg", "height: 95%; aspect-ratio : 1 / 1;");
      addToSS(state, ".fb-cmf-toggle .cmf-icon", "height: 95%; aspect-ratio : 1 / 1;");
      addToSS(state, ".fb-cmf-toggle:hover", "cursor:pointer;");
      addToSS(state, ".fb-cmf-toggle", "overflow: hidden;");
      addToSS(
        state,
        ".fb-cmf-toggle:not(.fb-cmf-toggle-topbar)::after",
        'content: ""; position: absolute; inset: 0; border-radius: inherit;background-color: rgba(255, 255, 255, 0.1); opacity: 0; pointer-events: none;'
      );
      addToSS(state, ".fb-cmf-toggle:not(.fb-cmf-toggle-topbar):hover::after", "opacity: 1;");
      addToSS(
        state,
        `.fb-cmf-toggle[${state.showAtt}]`,
        "display:flex; align-items:center; justify-content:center;"
      );
      if (cmfDlgLocation !== "1") {
        addToSS(
          state,
          '.fb-cmf-toggle:not(.fb-cmf-toggle-topbar)[data-cmf-open="true"]',
          "display:none;"
        );
      }
      addToSS(
        state,
        ".fb-cmf-toggle.fb-cmf-toggle-topbar",
        "border:none; outline:none; position: relative; overflow: hidden;color: var(--cmf-icon-color, var(--secondary-icon));background-color: var(--cmf-btn-bg, var(--secondary-button-background-floating));transition: background-color 100ms cubic-bezier(0, 0, 1, 1), color 100ms cubic-bezier(0, 0, 1, 1);"
      );
      addToSS(
        state,
        ".fb-cmf-toggle.fb-cmf-toggle-topbar::after",
        'content: ""; position: absolute; inset: 0; border-radius: inherit;background-color: var(--cmf-btn-hover, var(--hover-overlay)); opacity: 0; pointer-events: none;transition: none;'
      );
      addToSS(state, ".fb-cmf-toggle.fb-cmf-toggle-topbar:hover::after", "opacity: 1;");
      addToSS(
        state,
        ".fb-cmf-toggle.fb-cmf-toggle-topbar:active::after",
        "background-color: var(--cmf-btn-press, var(--press-overlay)); opacity: 1;"
      );
      addToSS(
        state,
        ".fb-cmf-toggle:focus-visible",
        "outline:2px solid var(--focus-ring-blue, #0866ff); outline-offset:2px;"
      );
      addToSS(
        state,
        '.fb-cmf-toggle.fb-cmf-toggle-topbar[data-cmf-open="true"]',
        "color: var(--cmf-active-icon, var(--primary-deemphasized-button-text, var(--accent))); background-color: var(--cmf-active-bg, var(--primary-deemphasized-button-background, rgba(8, 102, 255, 0.1)));"
      );
      addToSS(state, '.fb-cmf-toggle[data-cmf-page-dimmed="true"]', "pointer-events:none;");
      addToSS(
        state,
        '.fb-cmf-toggle[data-cmf-page-dimmed="true"]::after, .fb-cmf-toggle[data-cmf-page-dimmed="true"]:hover::after, .fb-cmf-toggle.fb-cmf-toggle-topbar[data-cmf-page-dimmed="true"]::after, .fb-cmf-toggle.fb-cmf-toggle-topbar[data-cmf-page-dimmed="true"]:hover::after',
        "background-color:rgba(11,11,11,0.66); opacity:1;"
      );
      addToSS(
        state,
        '.__fb-light-mode .fb-cmf-toggle[data-cmf-page-dimmed="true"]::after, .__fb-light-mode .fb-cmf-toggle[data-cmf-page-dimmed="true"]:hover::after, .__fb-light-mode .fb-cmf-toggle.fb-cmf-toggle-topbar[data-cmf-page-dimmed="true"]::after, .__fb-light-mode .fb-cmf-toggle.fb-cmf-toggle-topbar[data-cmf-page-dimmed="true"]:hover::after',
        "background-color:rgba(244,244,244,0.8); opacity:1;"
      );
    }
    if (cmfDlgLocation === "1") {
      styles = "right:16px; left:auto; margin-left:0; margin-right:0;";
    } else {
      styles = "left:16px; right:auto; margin-left:0; margin-right:0;";
    }
    addToSS(state, ".fb-cmf", styles);
    addToSS(
      state,
      "div#fbcmf footer > button",
      "font-family: inherit; cursor: pointer;height: 48px; padding: 0 0.5rem;border: none; border-radius: 8px;background-color: transparent;display:flex; align-items:center; gap:0.5rem; justify-content:flex-start;font-size: .9375rem; font-weight: 600;color: var(--primary-text); position:relative; overflow:hidden;"
    );
    addToSS(
      state,
      "#fbcmf footer > button",
      "transition: color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;"
    );
    addToSS(state, "#fbcmf footer > button.cmf-action--dirty", "color:#d93025;");
    addToSS(state, "#fbcmf footer > button.cmf-action--dirty .cmf-action-icon", "color:#d93025;");
    addToSS(
      state,
      "#fbcmf footer > button.cmf-action--confirm-blue",
      "color:#1877f2; animation: cmf-pulse-blue 0.6s ease-out;"
    );
    addToSS(
      state,
      "#fbcmf footer > button.cmf-action--confirm-blue .cmf-action-icon",
      "color:#1877f2;"
    );
    addToSS(
      state,
      "#fbcmf footer > button.cmf-action--confirm-green",
      "color:#2e7d32; animation: cmf-pulse-green 0.6s ease-out;"
    );
    addToSS(
      state,
      "#fbcmf footer > button.cmf-action--confirm-green .cmf-action-icon",
      "color:#2e7d32;"
    );
    addToSS(state, ".fb-cmf footer .cmf-action-text", "padding-right: 0.5rem;");
    addToSS(state, "#fbcmf footer > button:hover", "font-family: inherit;");
    addToSS(
      state,
      "#fbcmf footer > button::after",
      'content:""; position:absolute; inset:0; border-radius:inherit;background-color: var(--hover-overlay); opacity:0; pointer-events:none;transition: opacity 0.1s cubic-bezier(0, 0, 1, 1);'
    );
    addToSS(state, "#fbcmf footer > button:hover::after", "opacity:1;");
    addToSS(
      state,
      ".fb-cmf footer .cmf-action-icon",
      "width:36px; height:36px; border-radius:50%; background-color: var(--secondary-button-background);display:flex; align-items:center; justify-content:center; color: var(--primary-icon); flex-shrink:0;"
    );
    addToSS(
      state,
      ".fb-cmf footer .cmf-action-icon > svg",
      "width:20px; height:20px; fill: currentColor;"
    );
    addToSS(state, ".fb-cmf footer .cmf-action-icon .cmf-icon", "width:32px; height:32px;");
    if (state.tempStyleSheetCode.length > 0) {
      state.tempStyleSheetCode += "@keyframes cmf-pulse-blue {0% { color: #1877f2; }50% { color: #66a3ff; }100% { color: #1877f2; }}\n@keyframes cmf-pulse-green {0% { color: #2e7d32; }50% { color: #66bb6a; }100% { color: #2e7d32; }}\n@media (prefers-reduced-motion: reduce) {.fb-cmf-toggle.fb-cmf-toggle-topbar, #fbcmf footer > button, #fbcmf footer > button::after { transition:none; }#fbcmf footer > button.cmf-action--confirm-blue, #fbcmf footer > button.cmf-action--confirm-green { animation:none; }}\n";
      styleTag.appendChild(document.createTextNode(state.tempStyleSheetCode));
      state.tempStyleSheetCode = "";
    }
    return styleTag;
  }
  var init_extra = __esm({
    "src/dom/styles/extra.ts"() {
      "use strict";
      init_builder();
    }
  });

  // src/dom/styles.ts
  function addCSS(state, options, defaults2) {
    if (!state || !options || !defaults2) {
      return null;
    }
    let styleTag;
    let isNewCSS = true;
    if (state.cssID !== "") {
      styleTag = document.getElementById(state.cssID);
      if (styleTag) {
        styleTag.replaceChildren();
        isNewCSS = false;
      }
    }
    if (isNewCSS) {
      state.cssID = generateRandomString().toUpperCase();
      styleTag = ensureStyleTag(state.cssID);
    }
    if (!styleTag) {
      return null;
    }
    state.tempStyleSheetCode = "";
    appendFeedStyles(state, options, defaults2);
    appendDialogStyles(state);
    if (state.tempStyleSheetCode.length > 0) {
      styleTag.appendChild(document.createTextNode(state.tempStyleSheetCode));
      state.tempStyleSheetCode = "";
    }
    return styleTag;
  }
  var init_styles = __esm({
    "src/dom/styles.ts"() {
      "use strict";
      init_random();
      init_builder();
      init_feed_rules2();
      init_dialog_rules();
      init_builder();
      init_extra();
    }
  });

  // src/dom/theme.ts
  function detectDarkMode() {
    if (typeof document === "undefined" || !document.documentElement) {
      return false;
    }
    if (document.documentElement.classList.contains("__fb-light-mode")) {
      return false;
    }
    if (document.documentElement.classList.contains("__fb-dark-mode")) {
      return true;
    }
    if (document.body) {
      const bodyBackgroundColour = window.getComputedStyle(document.body).backgroundColor;
      const rgb = bodyBackgroundColour.match(/\d+/g);
      if (rgb && rgb[0] && rgb[1] && rgb[2]) {
        const red = parseInt(rgb[0], 10);
        const green = parseInt(rgb[1], 10);
        const blue = parseInt(rgb[2], 10);
        const luminance = 0.299 * red + 0.587 * green + 0.114 * blue;
        return luminance < 128;
      }
    }
    return false;
  }
  function watchDarkMode(state, onChange) {
    if (!state || typeof MutationObserver === "undefined") return null;
    let active = null;
    let bootstrap = null;
    let stopped = false;
    function syncMode() {
      if (stopped || typeof document === "undefined" || !document.documentElement) return;
      const mode = detectDarkMode();
      if (state && state.isDarkMode !== mode) {
        state.isDarkMode = mode;
        onChange == null ? void 0 : onChange(mode);
      }
    }
    function startObserving() {
      if (stopped || typeof document === "undefined" || !document.documentElement || active) return;
      bootstrap == null ? void 0 : bootstrap.disconnect();
      bootstrap = null;
      active = new MutationObserver((mutations) => {
        if (mutations.some(
          (mutation) => mutation.type === "attributes" && mutation.attributeName === "class"
        ))
          syncMode();
      });
      active.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
      syncMode();
    }
    syncMode();
    startObserving();
    if (!active) {
      bootstrap = new MutationObserver(startObserving);
      bootstrap.observe(document, { childList: true });
    }
    return {
      /** Stop late bootstrap callbacks as well as the currently attached root observer. */
      disconnect: () => {
        if (stopped) return;
        stopped = true;
        bootstrap == null ? void 0 : bootstrap.disconnect();
        active == null ? void 0 : active.disconnect();
      }
    };
  }
  var init_theme = __esm({
    "src/dom/theme.ts"() {
      "use strict";
    }
  });

  // src/feeds/reels-presentation.ts
  function restoreAttribute(change) {
    if (change.element.getAttribute(change.name) !== change.applied) return;
    if (change.original === null) change.element.removeAttribute(change.name);
    else change.element.setAttribute(change.name, change.original);
  }
  function restoreChanges(changes) {
    for (const change of changes.values()) restoreAttribute(change);
    changes.clear();
  }
  function applyAttribute(changes, key, element, name, value) {
    let change = changes.get(key);
    if (change && change.element !== element) {
      restoreAttribute(change);
      changes.delete(key);
      change = void 0;
    }
    const current2 = element.getAttribute(name);
    if (!change) {
      change = { element, name, original: current2, applied: value };
      changes.set(key, change);
    } else {
      if (current2 !== change.applied) change.original = current2;
      change.applied = value;
    }
    if (current2 === value) return;
    if (value === null) element.removeAttribute(name);
    else element.setAttribute(name, value);
  }
  function retainChanges(changes, keys) {
    for (const [key, change] of changes) {
      if (keys.has(key)) continue;
      restoreAttribute(change);
      changes.delete(key);
    }
  }
  function restoreStyle(change) {
    const style = change.element.style;
    if (style.getPropertyValue(change.name) !== change.applied || style.getPropertyPriority(change.name) !== "")
      return;
    if (change.original === "") style.removeProperty(change.name);
    else style.setProperty(change.name, change.original, change.originalPriority);
    if (style.cssText !== change.originalCssText) return;
    if (change.originalAttribute === null) change.element.removeAttribute("style");
    else change.element.setAttribute("style", change.originalAttribute);
  }
  function restoreStyles(styles) {
    for (const change of styles.values()) restoreStyle(change);
    styles.clear();
  }
  function applyStyle(styles, key, element, name, value) {
    if (!(element instanceof HTMLElement) && !(element instanceof SVGElement)) return;
    let change = styles.get(key);
    if (change && change.element !== element) {
      restoreStyle(change);
      styles.delete(key);
      change = void 0;
    }
    const current2 = element.style.getPropertyValue(name);
    const priority = element.style.getPropertyPriority(name);
    if (!change) {
      change = {
        element,
        name,
        original: current2,
        originalPriority: priority,
        applied: value,
        originalAttribute: element.getAttribute("style"),
        originalCssText: element.style.cssText
      };
      styles.set(key, change);
    } else {
      if (current2 !== change.applied || priority !== "") {
        change.original = current2;
        change.originalPriority = priority;
        change.originalAttribute = element.getAttribute("style");
        change.originalCssText = element.style.cssText;
      }
      change.applied = value;
    }
    if (current2 === value && priority === "") return;
    element.style.setProperty(name, value);
    if (element.style.length === 1) element.setAttribute("style", `${name}:${value};`);
  }
  function retainStyles(styles, keys) {
    for (const [key, change] of styles) {
      if (keys.has(key)) continue;
      restoreStyle(change);
      styles.delete(key);
    }
  }
  function reconcileControls(video, presentation, enabled, isChromium) {
    var _a, _b;
    const descriptionOverlay = (_b = (_a = video.closest("[data-video-id]")) == null ? void 0 : _a.parentElement) == null ? void 0 : _b.nextElementSibling;
    const active = /* @__PURE__ */ new Set();
    if (enabled && descriptionOverlay) {
      active.add("controls");
      applyAttribute(presentation.controls, "controls", video, "controls", "true");
      const description = descriptionOverlay.children[0];
      if (description) {
        active.add("description");
        applyStyle(
          presentation.styles,
          "description",
          description,
          "margin-bottom",
          `${isChromium ? "4.5" : "2.25"}rem`
        );
      }
      const overlay = video.nextElementSibling;
      if (overlay) {
        active.add("overlay");
        applyStyle(presentation.styles, "overlay", overlay, "display", "none");
      }
    }
    retainChanges(presentation.controls, active);
    retainStyles(presentation.styles, active);
  }
  function reconcileReelPresentation(video, options, isChromium) {
    let presentation = presentations2.get(video);
    if (!presentation) {
      presentation = {
        controls: /* @__PURE__ */ new Map(),
        styles: /* @__PURE__ */ new Map(),
        looping: /* @__PURE__ */ new Map(),
        marker: /* @__PURE__ */ new Map(),
        ended: null
      };
      presentations2.set(video, presentation);
    }
    reconcileControls(video, presentation, options.REELS_CONTROLS === true, isChromium);
    if (options.REELS_DISABLE_LOOPING === true) {
      applyAttribute(presentation.looping, "loop", video, "loop", null);
      if (!presentation.ended) {
        presentation.ended = () => video.pause();
        video.addEventListener("ended", presentation.ended);
      }
    } else {
      if (presentation.ended) video.removeEventListener("ended", presentation.ended);
      presentation.ended = null;
      restoreChanges(presentation.looping);
    }
    applyAttribute(presentation.marker, "marker", video, rvAtt, "1");
  }
  function restoreVideo(video, presentation) {
    if (presentation.ended) video.removeEventListener("ended", presentation.ended);
    restoreChanges(presentation.controls);
    restoreStyles(presentation.styles);
    restoreChanges(presentation.looping);
    restoreChanges(presentation.marker);
    presentations2.delete(video);
  }
  function pruneReelPresentations(active) {
    for (const [video, presentation] of presentations2) {
      if (!active.has(video)) restoreVideo(video, presentation);
    }
  }
  function restoreReelsPresentation() {
    for (const [video, presentation] of presentations2) restoreVideo(video, presentation);
  }
  var presentations2;
  var init_reels_presentation = __esm({
    "src/feeds/reels-presentation.ts"() {
      "use strict";
      init_attributes();
      presentations2 = /* @__PURE__ */ new Map();
    }
  });

  // src/feeds/reset.ts
  function resetFeedProcessing(state) {
    for (const element of document.querySelectorAll(`[${mainColumnAtt}]`)) {
      element.removeAttribute(mainColumnAtt);
    }
    toggleHiddenElements(state, state.options);
    if (!state.isAF) {
      restoreNewsPresentation();
      restoreReelsPresentation();
      clearMarketplaceListingTracking();
      return false;
    }
    state.scanCountStart += 100;
    state.scanCountMaxLoop += 100;
    restoreFeedPresentation(state);
    return true;
  }
  function restoreFeedPresentation(state) {
    state.echoEl = null;
    state.echoCount = 0;
    state.echoCPID = "";
    restoreNewsPresentation();
    restoreReelsPresentation();
    clearMarketplaceListingTracking();
    for (const element of document.querySelectorAll(`[${mainColumnAtt}]`)) {
      element.removeAttribute(mainColumnAtt);
    }
    for (const element of document.querySelectorAll(`[${postAttMPSkip}]`)) {
      element.removeAttribute(postAttMPSkip);
    }
    for (const element of document.querySelectorAll(`details[${postAtt}]`)) {
      const parent = element.parentElement;
      if (!parent) continue;
      const content = element.lastElementChild;
      if ((content == null ? void 0 : content.tagName) === "DIV") parent.appendChild(content);
      parent.removeChild(element);
    }
    for (const caption of document.querySelectorAll(`h6[${postAttTab}]`)) {
      caption.remove();
    }
    const visibilityAttributes = [
      state.hideAtt,
      state.hideWithNoCaptionAtt,
      state.cssHideEl,
      state.cssHideNumberOfShares,
      state.showAtt
    ];
    for (const element of document.querySelectorAll(`[${postAtt}]`)) {
      element.removeAttribute(postAtt);
      for (const attribute of visibilityAttributes) element.removeAttribute(attribute);
    }
    for (const element of document.querySelectorAll(`[${postAttCPID}], [${postAttChildFlag}]`)) {
      element.removeAttribute(postAttCPID);
      element.removeAttribute(postAttChildFlag);
    }
    const hiddenQuery = [
      state.hideAtt,
      state.hideWithNoCaptionAtt,
      state.cssHideEl,
      state.cssHideNumberOfShares
    ].map((attribute) => `[${attribute}]`).join(", ");
    for (const element of document.querySelectorAll(hiddenQuery)) {
      for (const attribute of visibilityAttributes) element.removeAttribute(attribute);
    }
  }
  var init_reset = __esm({
    "src/feeds/reset.ts"() {
      "use strict";
      init_attributes();
      init_hide();
      init_news_presentation();
      init_reels_presentation();
      init_marketplace_discovery();
    }
  });

  // src/runtime/load-options.ts
  async function readStoredOptions() {
    var _a;
    let timer;
    try {
      const deadline = new Promise((resolve) => {
        timer = setTimeout(() => resolve(void 0), 3e3);
      });
      const rawOptions = await Promise.race([getOptions(), deadline]);
      const candidate = typeof rawOptions === "string" ? JSON.parse(rawOptions) : rawOptions;
      return (_a = decodeStoredOptions(candidate)) != null ? _a : {};
    } catch (e) {
      return {};
    } finally {
      if (timer !== void 0) clearTimeout(timer);
    }
  }
  async function loadOptions(state) {
    var _a, _b;
    const storedOptions = await readStoredOptions();
    const siteLanguage = (_b = (_a = document.documentElement) == null ? void 0 : _a.lang) != null ? _b : "en";
    const hydrated = hydrateOptions(storedOptions, siteLanguage);
    hydrated.filters = resolveRegexFilters(hydrated.options).filters;
    state.options = hydrated.options;
    state.filters = hydrated.filters;
    state.language = hydrated.language;
    state.hideAnInfoBox = hydrated.hideAnInfoBox;
    state.optionsReady = true;
    return hydrated;
  }
  var init_load_options = __esm({
    "src/runtime/load-options.ts"() {
      "use strict";
      init_hydrate();
      init_regex_validation();
      init_idb();
    }
  });

  // src/runtime/loop.ts
  function cleaningDelay(noChangeCounter) {
    if (noChangeCounter < 16) return 50;
    if (noChangeCounter < 31) return 75;
    if (noChangeCounter < 46) return 100;
    if (noChangeCounter < 61) return 150;
    return 1e3;
  }
  function startLoop(state, hooks, environment = {
    window,
    document,
    /** Use monotonic elapsed milliseconds so system-clock corrections cannot stall processing. */
    now: () => performance.now(),
    createObserver: typeof MutationObserver === "undefined" ? void 0 : (callback) => new MutationObserver(callback)
  }) {
    const { window: browser, document: page, now, createObserver } = environment;
    let previousScroll = browser.scrollY;
    let lastAttemptedURL = state.prevURL;
    let routeUpdatePending = true;
    let lastCleaningTime = 0;
    let sleepDuration = 50;
    let timer;
    let mutationTimer;
    let stopped = false;
    let retryAt = 0;
    let consecutiveFailures = 0;
    function schedule() {
      if (stopped) return;
      if (timer !== void 0) browser.clearTimeout(timer);
      timer = browser.setTimeout(() => run("timing"), sleepDuration);
    }
    function run(reason) {
      if (stopped) return;
      const currentTime = now();
      const force = state.forceProcess;
      const changedRoute = lastAttemptedURL !== browser.location.href;
      if (reason === "url-changed" || changedRoute) routeUpdatePending = true;
      if (currentTime < retryAt && !changedRoute) {
        if (reason === "timing") schedule();
        return;
      }
      if (reason === "scrolling") {
        if (sleepDuration < 151 && !force) return;
      } else if (reason !== "url-changed" && currentTime - lastCleaningTime < sleepDuration && !force) {
        if (reason === "timing") schedule();
        return;
      }
      try {
        if (routeUpdatePending) {
          lastAttemptedURL = browser.location.href;
          hooks.updateRoute();
          routeUpdatePending = false;
        }
        if (!stopped) hooks.process(reason);
        consecutiveFailures = 0;
        retryAt = 0;
        sleepDuration = state.isAF ? cleaningDelay(state.noChangeCounter) : 1e3;
      } catch (e) {
        consecutiveFailures = Math.min(consecutiveFailures + 1, 6);
        sleepDuration = Math.min(1e3 * 2 ** (consecutiveFailures - 1), 3e4);
        retryAt = currentTime + sleepDuration;
        state.forceProcess = true;
      } finally {
        lastCleaningTime = currentTime;
        schedule();
      }
    }
    function onScroll() {
      const distance = Math.abs(browser.scrollY - previousScroll);
      previousScroll = browser.scrollY;
      if (distance > 20) {
        state.forceProcess = true;
        run("scrolling");
      }
    }
    function onNavigation() {
      run("url-changed");
    }
    browser.addEventListener("scroll", onScroll);
    browser.addEventListener("popstate", onNavigation);
    const routePoll = browser.setInterval(() => {
      if (state.prevURL !== browser.location.href) run("url-changed");
    }, 500);
    const observer = createObserver == null ? void 0 : createObserver(() => {
      if (!state.isAF || mutationTimer !== void 0 || stopped) return;
      mutationTimer = browser.setTimeout(() => {
        mutationTimer = void 0;
        state.forceProcess = true;
        run("mutations");
      }, 75);
    });
    observer == null ? void 0 : observer.observe(page, { childList: true, subtree: true });
    run("url-changed");
    return () => {
      if (stopped) return;
      stopped = true;
      if (timer !== void 0) browser.clearTimeout(timer);
      if (mutationTimer !== void 0) browser.clearTimeout(mutationTimer);
      browser.clearInterval(routePoll);
      observer == null ? void 0 : observer.disconnect();
      browser.removeEventListener("scroll", onScroll);
      browser.removeEventListener("popstate", onNavigation);
    };
  }
  var init_loop = __esm({
    "src/runtime/loop.ts"() {
      "use strict";
    }
  });

  // src/feeds/marketplace.ts
  function mpHideBox(box, reason, state, options) {
    if (!box || !state || !options) {
      return;
    }
    if (!box.hasAttribute(state.hideWithNoCaptionAtt))
      box.setAttribute(state.hideWithNoCaptionAtt, "");
    const label = sanitizeReason(reason);
    if (box.getAttribute(postAtt) !== label) box.setAttribute(postAtt, label);
    if (options.VERBOSITY_DEBUG) {
      if (!box.hasAttribute(state.showAtt)) box.setAttribute(state.showAtt, "");
    }
    trackPostSignature(box);
  }
  function mpStopTrackingDirtIntoMyHouse(root) {
    const collectionOfLinks = root.querySelectorAll("a[href]");
    for (const trackingLink of collectionOfLinks) {
      const url = facebookUrl(trackingLink);
      if (!(url == null ? void 0 : url.searchParams.has("ref"))) continue;
      const cleaned = new URL(url.href);
      cleaned.searchParams.delete("ref");
      trackingLink.href = cleaned.href;
    }
  }
  function reconcileSponsoredItems(root, context) {
    const { state, options, keyWords } = context;
    const targets = new Set(
      options.MP_SPONSORED ? collectMarketplaceSponsoredBoxes(root, state.mpType === "item") : []
    );
    for (const box of root.querySelectorAll(`[${postAtt}]`)) {
      if (sponsoredBoxes.has(box) && !targets.has(box)) {
        resetPostState(box, state);
        sponsoredBoxes.delete(box);
      }
    }
    for (const box of targets) {
      if (box.hasAttribute(postAttMPSkip)) {
        if (String(box.innerHTML.length) === box.getAttribute(postAttMPSkip)) {
          continue;
        }
      }
      mpHideBox(box, keyWords.SPONSORED, state, options);
      sponsoredBoxes.add(box);
    }
  }
  function mpDoBlockingByBlockedText(root, filters, state, options) {
    for (const listing of collectMarketplaceListings(root)) {
      const { box, textBlocks } = listing;
      if (box.hasAttribute(postAtt)) continue;
      if (box.hasAttribute(postAttMPSkip)) {
        if (String(box.innerHTML.length) === box.getAttribute(postAttMPSkip)) {
          continue;
        }
      }
      if (textBlocks.length > 0) {
        const blockedTextPrices = findMarketplacePriceMatch(
          listing,
          filters,
          options.MP_BLOCKED_RE === true
        );
        const blockedTextDescription = findMarketplaceDescriptionMatch(
          listing,
          filters,
          options.MP_BLOCKED_RE === true
        );
        if (blockedTextPrices.length > 0) {
          mpHideBox(box, blockedTextPrices, state, options);
        } else if (blockedTextDescription.length > 0) {
          mpHideBox(box, blockedTextDescription, state, options);
        } else {
          box.setAttribute(postAtt, "");
        }
        trackPostSignature(box);
      }
    }
  }
  function isMarketplaceDirty(state) {
    const mainColumn = getMarketplaceRoot(state.mpType === "item");
    if (mainColumn) {
      ensureDirtyObserver(mainColumn);
      if (!mainColumn.hasAttribute(mainColumnAtt)) {
        mainColumn.setAttribute(mainColumnAtt, "1");
        markElementDirty(mainColumn);
      }
      if (state.forceProcess) markElementDirty(mainColumn);
      if (isElementDirty(mainColumn)) return mainColumn;
    }
    state.noChangeCounter += 1;
    return null;
  }
  function mopMarketplaceFeed(context) {
    if (!context) {
      return null;
    }
    const { state, options, filters, keyWords } = context;
    if (!state || !options || !filters || !keyWords) {
      return null;
    }
    const mainColumn = isMarketplaceDirty(state);
    if (!mainColumn) {
      return null;
    }
    const mainColumnToken = getDirtyToken(mainColumn);
    mpStopTrackingDirtIntoMyHouse(mainColumn);
    revalidateTrackedPosts(mainColumn, state);
    revalidateMarketplaceListings(mainColumn, state);
    if (["marketplace", "item", "category", "search"].includes(state.mpType)) {
      reconcileSponsoredItems(mainColumn, context);
      if (options.MP_BLOCKED_ENABLED) {
        mpDoBlockingByBlockedText(mainColumn, filters, state, options);
      }
    }
    if (!mainColumn.hasAttribute(mainColumnAtt)) {
      mainColumn.setAttribute(mainColumnAtt, "1");
    }
    markElementCleanIfUnchanged(mainColumn, mainColumnToken);
    state.noChangeCounter = 0;
    return mainColumn;
  }
  var sponsoredBoxes;
  var init_marketplace2 = __esm({
    "src/feeds/marketplace.ts"() {
      "use strict";
      init_post_evidence();
      init_attributes();
      init_dirty_check();
      init_hide();
      init_marketplace_discovery();
      init_marketplace_text();
      sponsoredBoxes = /* @__PURE__ */ new WeakSet();
    }
  });

  // src/feeds/reels.ts
  function scheduleReels(context, loop) {
    const { state } = context;
    if (!state.isRF || loops.get(state) !== loop) return;
    const delay = loop.failures === 0 ? 1e3 : Math.min(1e3 * 2 ** (loop.failures - 1), 3e4);
    const timer = setTimeout(() => {
      if (loops.get(state) !== loop || state.reelsTimer !== timer) return;
      state.reelsTimer = null;
      state.isRF_InTimeoutMode = false;
      try {
        mopReelsFeed(context, "self");
      } catch (e) {
      }
    }, delay);
    state.reelsTimer = timer;
    state.isRF_InTimeoutMode = true;
  }
  function mopReelsFeed(context, caller = "self") {
    if (!context) return null;
    const { state, options } = context;
    if (!state || !options) return null;
    if (!state.isRF) {
      stopReelsProcessing(state);
      return null;
    }
    let loop = loops.get(state);
    if (!loop) {
      loop = { failures: 0, processing: false };
      loops.set(state, loop);
    }
    if (loop.processing || state.reelsTimer !== null && (caller !== "self" || loop.failures > 0))
      return null;
    if (state.reelsTimer !== null) clearTimeout(state.reelsTimer);
    state.reelsTimer = null;
    state.isRF_InTimeoutMode = false;
    loop.processing = true;
    try {
      const videos = document.querySelectorAll("[data-video-id] video");
      if (!state.isRF || loops.get(state) !== loop) return null;
      const active = /* @__PURE__ */ new Set();
      for (const video of videos) {
        if (!(video instanceof HTMLVideoElement)) continue;
        active.add(video);
        reconcileReelPresentation(video, options, state.isChromium);
      }
      pruneReelPresentations(active);
      loop.failures = 0;
      return videos;
    } catch (e) {
      loop.failures = Math.min(loop.failures + 1, 6);
      return null;
    } finally {
      loop.processing = false;
      scheduleReels(context, loop);
    }
  }
  function releaseReelsProcessing(state) {
    loops.delete(state);
    if (state.reelsTimer !== null) clearTimeout(state.reelsTimer);
    state.reelsTimer = null;
    state.isRF_InTimeoutMode = false;
    restoreReelsPresentation();
  }
  function stopReelsProcessing(state) {
    state.isRF = false;
    releaseReelsProcessing(state);
  }
  var loops;
  var init_reels = __esm({
    "src/feeds/reels.ts"() {
      "use strict";
      init_reels_presentation();
      loops = /* @__PURE__ */ new WeakMap();
    }
  });

  // src/feeds/search.ts
  function isSearchColumnDirty(state) {
    const mainColumn = document.querySelector(searchSelectors.mainColumn);
    if (mainColumn) {
      ensureDirtyObserver(mainColumn);
      if (!mainColumn.hasAttribute(mainColumnAtt)) {
        mainColumn.setAttribute(mainColumnAtt, "1");
        markElementDirty(mainColumn);
      }
      if (state && state.forceProcess) {
        markElementDirty(mainColumn);
      }
      if (state && state.forceProcess) {
        return mainColumn;
      }
      if (isElementDirty(mainColumn)) {
        return mainColumn;
      }
    }
    if (state) {
      state.noChangeCounter += 1;
    }
    return null;
  }
  function mopSearchFeed(context) {
    if (!context) {
      return null;
    }
    const { state, options, filters, keyWords, pathInfo: pathInfo2 } = context;
    if (!state || !options || !filters || !keyWords || !pathInfo2) {
      return null;
    }
    const mainColumn = isSearchColumnDirty(state);
    if (!mainColumn) {
      return null;
    }
    const mainColumnToken = getDirtyToken(mainColumn);
    revalidateTrackedPosts(mainColumn, state);
    if (options.NF_BLOCKED_ENABLED || options.NF_SPONSORED || options.NF_ANIMATED_GIFS_PAUSE || state.hideAnInfoBox) {
      const posts = collectSearchPosts(mainColumn);
      for (const post of posts) {
        if (!post.hasChildNodes()) {
          continue;
        }
        let hideReason = "";
        let alreadyHidden = false;
        let isSponsoredPost = false;
        const postChanged = hasPostChanged(post);
        if (postChanged) {
          resetPostState(post, state);
        }
        if (post.hasAttribute(postAtt)) {
          alreadyHidden = true;
        } else {
          if (options.NF_SPONSORED && isSponsored(post, state)) {
            hideReason = keyWords.SPONSORED;
            isSponsoredPost = true;
          }
          if (hideReason === "" && options.NF_BLOCKED_ENABLED) {
            hideReason = findNewsBlockedText(post, options, filters);
          }
        }
        if (alreadyHidden || hideReason.length > 0) {
          state.echoCount += 1;
          if (!alreadyHidden) {
            hidePost(post, hideReason, isSponsoredPost, {
              options,
              keyWords,
              attributes: {
                postAtt,
                postAttTab
              },
              state
            });
          }
        } else {
          state.echoCount = 0;
          if (options.NF_ANIMATED_GIFS_PAUSE) {
            swatTheMosquitos(post);
          }
          if (state.hideAnInfoBox) {
            scrubInfoBoxes(post, options, keyWords, pathInfo2, state);
          }
        }
        trackPostSignature(post);
      }
    }
    if (!mainColumn.hasAttribute(mainColumnAtt)) {
      mainColumn.setAttribute(mainColumnAtt, "1");
    }
    markElementCleanIfUnchanged(mainColumn, mainColumnToken);
    state.noChangeCounter = 0;
    return mainColumn;
  }
  var init_search2 = __esm({
    "src/feeds/search.ts"() {
      "use strict";
      init_attributes();
      init_animated_gifs();
      init_dirty_check();
      init_hide();
      init_info_boxes();
      init_search();
      init_search_discovery();
      init_blocked_text2();
      init_sponsored();
    }
  });

  // src/runtime/process-page.ts
  function processPage(context, eventType = "timing") {
    pruneDirtyObservers();
    const { state } = context;
    if (state.echoEl && !state.echoEl.isConnected) {
      state.echoEl = null;
      state.echoCount = 0;
      state.echoCPID = "";
    }
    if (!state.isAF) return;
    if (state.isNF) mopNewsFeed(context);
    else if (state.isGF) mopGroupsFeed(context);
    else if (state.isVF) mopVideosFeed(context);
    else if (state.isMF) mopMarketplaceFeed(context);
    else if (state.isSF) mopSearchFeed(context);
    else if (state.isRF) mopReelsFeed(context, eventType === "timing" ? "sleeping" : eventType);
    else if (state.isPP) mopProfileFeed(context);
    state.forceProcess = false;
  }
  var init_process_page = __esm({
    "src/runtime/process-page.ts"() {
      "use strict";
      init_dirty_check();
      init_groups2();
      init_marketplace2();
      init_news2();
      init_profile2();
      init_reels();
      init_search2();
      init_videos2();
    }
  });

  // src/core/routing/routes.ts
  function classifyRoute(pathname, search, options) {
    const route = {
      isNF: false,
      isGF: false,
      isVF: false,
      isMF: false,
      isSF: false,
      isRF: false,
      isPP: false,
      isAF: false,
      gfType: "",
      vfType: "",
      mpType: ""
    };
    const profilePath = pathname.replace(/\/$/, "");
    if (/^\/(settings|privacy|login(?:\.php)?|help)(?:\/|$)/.test(pathname)) return route;
    if (pathname === "/" || pathname === "/home.php") {
      if (search.indexOf("?filter=groups") < 0) {
        route.isNF = true;
      } else {
        route.isGF = true;
        route.gfType = "groups-recent";
      }
    } else if (pathname.includes("/groups/")) {
      route.isGF = true;
      if (pathname.includes("/groups/feed")) {
        route.gfType = "groups";
      } else if (pathname.includes("/groups/search")) {
        route.gfType = "search";
      } else if (pathname.includes("?filter=groups&sk=h_chr")) {
        route.gfType = "groups-recent";
      } else {
        route.gfType = "group";
      }
    } else if (pathname.includes("/watch")) {
      route.isVF = true;
      if (pathname.includes("/watch/search")) {
        route.vfType = "search";
      } else if (search.includes("?ref=seach")) {
        route.vfType = "item";
      } else if (search.includes("?v=")) {
        route.vfType = "item";
      } else {
        route.vfType = "videos";
      }
    } else if (pathname.includes("/marketplace")) {
      route.isMF = true;
      if (route.isMF && pathname.includes("/item/")) {
        route.mpType = "item";
      } else if (pathname.includes("/search")) {
        route.mpType = "search";
      } else if (pathname.includes("/category/")) {
        route.mpType = "category";
      } else {
        const urlBits = pathname.split("/");
        if (urlBits.length > 3) {
          route.mpType = "category";
        } else {
          route.mpType = "marketplace";
        }
      }
    } else if (pathname.includes("/commerce/listing/")) {
      route.isMF = true;
      route.mpType = "item";
    } else if (["/search/top/", "/search/top", "/search/posts/", "/search/posts", "/search/pages/"].includes(
      pathname
    )) {
      route.isSF = true;
    } else if (pathname.includes("/reel/") || profilePath === "/reels") {
      route.isRF = options.REELS_CONTROLS === true || options.REELS_DISABLE_LOOPING === true;
    } else if (pathname.includes("/profile.php")) {
      route.isPP = true;
    } else if (profilePath.substring(1).length > 1 && profilePath.substring(1).indexOf("/") < 0) {
      route.isPP = true;
    }
    route.isAF = route.isNF || route.isGF || route.isVF || route.isMF || route.isSF || route.isRF || route.isPP;
    return route;
  }
  var init_routes = __esm({
    "src/core/routing/routes.ts"() {
      "use strict";
    }
  });

  // src/dom/topbar-controls.ts
  function getRect(element) {
    if (!element || typeof element.getBoundingClientRect !== "function") {
      return null;
    }
    const rect = element.getBoundingClientRect();
    if (!rect || rect.width <= 0 || rect.height <= 0) {
      return null;
    }
    return rect;
  }
  function isInteractiveControl(element) {
    if (!element || !element.tagName) {
      return false;
    }
    const tagName = element.tagName.toUpperCase();
    if (tagName === "BUTTON") {
      return true;
    }
    if (element.getAttribute("role") === "button") {
      return true;
    }
    if (element.getAttribute("aria-expanded") !== null) {
      return true;
    }
    if (tagName === "A" && element.getAttribute("aria-label")) {
      return true;
    }
    const tabIndex = element.getAttribute("tabindex");
    return tabIndex !== null && tabIndex !== "-1";
  }
  function isSameRect(first, second) {
    return Math.abs(first.left - second.left) <= RECT_MATCH_TOLERANCE && Math.abs(first.top - second.top) <= RECT_MATCH_TOLERANCE && Math.abs(first.width - second.width) <= RECT_MATCH_TOLERANCE && Math.abs(first.height - second.height) <= RECT_MATCH_TOLERANCE;
  }
  function dedupeOverlappingControls(controls) {
    return controls.filter(
      (control, index) => !controls.slice(0, index).some((existingControl) => isSameRect(existingControl.rect, control.rect))
    );
  }
  function isTopbarControlCandidate(element, bannerRect) {
    if (!isInteractiveControl(element)) {
      return false;
    }
    const rect = getRect(element);
    if (!rect) {
      return false;
    }
    if (rect.width < MIN_CONTROL_SIZE || rect.height < MIN_CONTROL_SIZE || rect.width > MAX_CONTROL_SIZE || rect.height > MAX_CONTROL_SIZE) {
      return false;
    }
    const aspectRatio = rect.width / rect.height;
    if (aspectRatio < MIN_ASPECT_RATIO || aspectRatio > MAX_ASPECT_RATIO) {
      return false;
    }
    if (!bannerRect) {
      return true;
    }
    return rect.bottom > bannerRect.top && rect.top < bannerRect.bottom;
  }
  function buildControlClusters(controls) {
    const clusters = [];
    controls.forEach((control) => {
      const currentCluster = clusters[clusters.length - 1];
      if (!currentCluster) {
        clusters.push({
          controls: [control],
          rightEdge: control.rect.right
        });
        return;
      }
      const previous = currentCluster.controls[currentCluster.controls.length - 1];
      if (!previous) return;
      const gap = control.rect.left - previous.rect.right;
      const sameRow = Math.abs(control.rect.top - previous.rect.top) <= MAX_ROW_OFFSET;
      const similarHeight = Math.abs(control.rect.height - previous.rect.height) <= MAX_ROW_OFFSET;
      if (sameRow && similarHeight && gap >= -1 && gap <= MAX_CLUSTER_GAP) {
        currentCluster.controls.push(control);
        currentCluster.rightEdge = control.rect.right;
        return;
      }
      clusters.push({
        controls: [control],
        rightEdge: control.rect.right
      });
    });
    return clusters;
  }
  function getTopbarControlButtons(root = document) {
    if (!root || typeof root.querySelector !== "function") {
      return [];
    }
    for (const banner of root.querySelectorAll('[role="banner"]')) {
      if (banner.closest('[hidden], [aria-hidden="true"]')) continue;
      const style = window.getComputedStyle(banner);
      if (style.display === "none" || style.visibility === "hidden") continue;
      const controls = getBannerControls(banner);
      if (controls.length) return controls;
    }
    return [];
  }
  function getBannerControls(banner) {
    var _a, _b;
    const bannerRect = getRect(banner);
    const controls = dedupeOverlappingControls(
      Array.from(new Set(Array.from(banner.querySelectorAll(topbarControlSelector)))).filter((control) => isTopbarControlCandidate(control, bannerRect)).map((control) => ({
        element: control,
        rect: getRect(control)
      })).filter((control) => control.rect !== null).sort((a, b) => a.rect.left - b.rect.left)
    );
    if (controls.length === 0) {
      return [];
    }
    const clusters = buildControlClusters(controls);
    const candidateClusters = clusters.some((cluster) => cluster.controls.length > 1) ? clusters.filter((cluster) => cluster.controls.length > 1) : clusters;
    candidateClusters.sort(
      (a, b) => b.rightEdge - a.rightEdge || b.controls.length - a.controls.length
    );
    return (_b = (_a = candidateClusters[0]) == null ? void 0 : _a.controls.map((control) => control.element)) != null ? _b : [];
  }
  function getTopbarMenuButton(root = document) {
    var _a;
    const controls = getTopbarControlButtons(root);
    return (_a = controls[0]) != null ? _a : null;
  }
  function isTopbarControlButton(element, root = document) {
    return getTopbarControlButtons(root).some((control) => control === element);
  }
  var MIN_CONTROL_SIZE, MAX_CONTROL_SIZE, MIN_ASPECT_RATIO, MAX_ASPECT_RATIO, MAX_CLUSTER_GAP, MAX_ROW_OFFSET, RECT_MATCH_TOLERANCE, topbarControlSelector;
  var init_topbar_controls = __esm({
    "src/dom/topbar-controls.ts"() {
      "use strict";
      MIN_CONTROL_SIZE = 28;
      MAX_CONTROL_SIZE = 72;
      MIN_ASPECT_RATIO = 0.75;
      MAX_ASPECT_RATIO = 1.35;
      MAX_CLUSTER_GAP = 24;
      MAX_ROW_OFFSET = 12;
      RECT_MATCH_TOLERANCE = 1;
      topbarControlSelector = 'button, [role="button"], a[aria-label]';
    }
  });

  // src/ui/lifecycle.ts
  var UiLifecycle;
  var init_lifecycle = __esm({
    "src/ui/lifecycle.ts"() {
      "use strict";
      UiLifecycle = class {
        constructor() {
          this.active = true;
          this.cleanups = /* @__PURE__ */ new Set();
        }
        /** Register a teardown, or run it immediately when its generation already ended. */
        add(cleanup) {
          if (!cleanup) return;
          if (this.active) this.cleanups.add(cleanup);
          else cleanup();
        }
        /** Forget a resource already released by its owner without invoking its teardown again. */
        remove(cleanup) {
          this.cleanups.delete(cleanup);
        }
        /** Remove an event listener at teardown and ignore already-queued stale dispatches. */
        listen(target, type, listener, options) {
          const guarded = (event) => {
            if (this.active) listener(event);
          };
          target.addEventListener(type, guarded, options);
          this.add(() => target.removeEventListener(type, guarded, options));
        }
        /** Observe a node only while mounted; pending mutation records cannot reach a later generation. */
        observe(target, options, callback) {
          if (!this.active || typeof MutationObserver === "undefined") return;
          const observer = new MutationObserver((records, instance) => {
            if (this.active) callback(records, instance);
          });
          observer.observe(target, options);
          this.add(() => observer.disconnect());
        }
        /** Schedule an owned timeout in milliseconds and release its cleanup record once it fires. */
        defer(callback, delay) {
          if (!this.active) return;
          const id = setTimeout(() => {
            this.cleanups.delete(cancel);
            if (this.active) callback();
          }, delay);
          const cancel = () => clearTimeout(id);
          this.add(cancel);
        }
        /** Coalesce caller-owned work into a cancellable frame, with a timeout fallback for limited hosts. */
        frame(callback) {
          if (!this.active) return;
          if (typeof window.requestAnimationFrame !== "function") {
            this.defer(callback, 0);
            return;
          }
          let id = null;
          const cancel = () => {
            if (id !== null) window.cancelAnimationFrame(id);
          };
          this.add(cancel);
          id = window.requestAnimationFrame(() => {
            this.cleanups.delete(cancel);
            if (this.active) callback();
          });
        }
        /** Tear down all owned resources once; one faulty host cleanup cannot retain the others. */
        dispose() {
          if (!this.active) return;
          this.active = false;
          for (const cleanup of this.cleanups) {
            try {
              cleanup();
            } catch (e) {
            }
          }
          this.cleanups.clear();
        }
      };
    }
  });

  // src/dom/tooltip.ts
  function positionTooltip(target, tooltip, placement = "auto") {
    if (!target || !tooltip || typeof target.getBoundingClientRect !== "function") {
      return;
    }
    if (typeof window === "undefined") {
      return;
    }
    const rect = target.getBoundingClientRect();
    const tooltipRect = tooltip.getBoundingClientRect();
    const gap = 8;
    const edgePadding = 8;
    let top = rect.bottom + gap;
    let left = rect.left + rect.width / 2 - tooltipRect.width / 2;
    if (placement === "right") {
      top = rect.top + rect.height / 2 - tooltipRect.height / 2;
      left = rect.right + gap;
      if (left + tooltipRect.width + edgePadding > window.innerWidth) {
        left = rect.left - tooltipRect.width - gap;
      }
      top = Math.max(
        edgePadding,
        Math.min(top, window.innerHeight - tooltipRect.height - edgePadding)
      );
    } else {
      if (top + tooltipRect.height + edgePadding > window.innerHeight) {
        top = rect.top - tooltipRect.height - gap;
      }
    }
    left = Math.max(edgePadding, Math.min(left, window.innerWidth - tooltipRect.width - edgePadding));
    tooltip.style.top = `${Math.round(top)}px`;
    tooltip.style.left = `${Math.round(left)}px`;
  }
  function attachTooltip(target, text, options = {}) {
    if (!target || !text) {
      return () => {
      };
    }
    let tooltip = null;
    let showTimer = null;
    const placement = options && options.placement ? options.placement : "auto";
    const tooltipId = target.dataset.cmfTooltipId || `fbcmf-tooltip-${generateRandomString(8)}`;
    target.dataset.cmfTooltipId = tooltipId;
    target.setAttribute("aria-describedby", tooltipId);
    const updatePosition = () => {
      if (!tooltip) {
        return;
      }
      positionTooltip(target, tooltip, placement);
    };
    const show = () => {
      if (tooltip || !document.body || !target.isConnected) {
        return;
      }
      tooltip = document.createElement("div");
      tooltip.id = tooltipId;
      tooltip.className = "fb-cmf-tooltip";
      tooltip.setAttribute("role", "tooltip");
      tooltip.textContent = text;
      tooltip.style.visibility = "hidden";
      document.body.appendChild(tooltip);
      updatePosition();
      tooltip.style.visibility = "visible";
    };
    const hide = () => {
      if (showTimer) {
        clearTimeout(showTimer);
        showTimer = null;
      }
      if (tooltip) {
        tooltip.remove();
        tooltip = null;
      }
    };
    const onEnter = () => {
      if (showTimer) {
        clearTimeout(showTimer);
      }
      showTimer = setTimeout(show, 400);
    };
    const onLeave = () => {
      hide();
    };
    target.addEventListener("pointerenter", onEnter);
    target.addEventListener("pointerleave", onLeave);
    if (typeof window !== "undefined") {
      window.addEventListener("scroll", updatePosition, true);
      window.addEventListener("resize", updatePosition);
    }
    return () => {
      hide();
      target.removeEventListener("pointerenter", onEnter);
      target.removeEventListener("pointerleave", onLeave);
      if (typeof window !== "undefined") {
        window.removeEventListener("scroll", updatePosition, true);
        window.removeEventListener("resize", updatePosition);
      }
    };
  }
  var init_tooltip = __esm({
    "src/dom/tooltip.ts"() {
      "use strict";
      init_random();
    }
  });

  // src/ui/controls/toggle-position.ts
  function createTopbarPositioning(btn) {
    let cachedIconColor = "";
    let cachedBtnBg = "";
    let cachedHover = "";
    let cachedPress = "";
    let lastMenuRect = null;
    let themeDirty = false;
    const updateTopRightPosition = () => {
      var _a, _b, _c;
      const menuButton = getTopbarMenuButton();
      if (!menuButton) {
        btn.style.position = "fixed";
        btn.style.top = "0.5rem";
        btn.style.right = "0.5rem";
        btn.style.left = "auto";
        btn.style.zIndex = "999";
        lastMenuRect = null;
        return false;
      }
      const rect = menuButton.getBoundingClientRect();
      lastMenuRect = {
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height
      };
      const menuStyle = window.getComputedStyle(menuButton);
      const hoverOverlay = menuStyle.getPropertyValue("--hover-overlay");
      const pressOverlay = menuStyle.getPropertyValue("--press-overlay");
      const secondaryBg = menuStyle.getPropertyValue("--secondary-button-background");
      const activeBackground = menuStyle.getPropertyValue("--primary-deemphasized-button-background");
      const activeIcon = menuStyle.getPropertyValue("--primary-deemphasized-button-text");
      const isMenuExpanded = menuButton.getAttribute("aria-expanded") === "true";
      const gap = 8;
      const left = Math.max(0, rect.left - rect.width - gap);
      btn.style.position = "fixed";
      btn.style.top = `${rect.top}px`;
      btn.style.left = `${left}px`;
      btn.style.right = "auto";
      btn.style.width = `${rect.width}px`;
      btn.style.height = `${rect.height}px`;
      btn.style.borderRadius = menuStyle.borderRadius;
      btn.style.boxShadow = menuStyle.boxShadow;
      const iconElement = menuButton.querySelector("svg, i, span");
      const iconStyle = iconElement ? window.getComputedStyle(iconElement) : null;
      const iconColor = iconStyle ? iconStyle.color : "";
      const iconFill = iconStyle ? iconStyle.getPropertyValue("fill") : "";
      const menuColor = menuStyle.color;
      const secondaryIcon = menuStyle.getPropertyValue("--secondary-icon");
      const resolvedIconColor = (isMenuExpanded ? [secondaryIcon, iconColor, iconFill, menuColor] : [iconColor, iconFill, menuColor, secondaryIcon]).find(isUsableColor) || "var(--secondary-icon)";
      if (themeDirty || !isMenuExpanded || !cachedIconColor || isUsableColor(secondaryIcon)) {
        cachedIconColor = resolvedIconColor;
      }
      const finalIconColor = cachedIconColor || resolvedIconColor;
      btn.style.setProperty("--cmf-icon-color", finalIconColor);
      if (btn.getAttribute("data-cmf-open") === "true") {
        btn.style.color = "";
      } else {
        btn.style.color = finalIconColor;
      }
      btn.style.setProperty(
        "--cmf-active-bg",
        activeBackground.trim() || "var(--primary-deemphasized-button-background, rgba(8, 102, 255, 0.1))"
      );
      btn.style.setProperty(
        "--cmf-active-icon",
        activeIcon.trim() || "var(--primary-deemphasized-button-text, var(--accent, #0866ff))"
      );
      const icon = (_a = btn.querySelector(".cmf-icon")) != null ? _a : btn.querySelector("svg");
      if (icon) {
        if (icon.tagName && icon.tagName.toLowerCase() === "svg") {
          icon.style.fill = "currentColor";
        }
        const width = Number.parseFloat((_b = iconStyle == null ? void 0 : iconStyle.width) != null ? _b : "");
        const height = Number.parseFloat((_c = iconStyle == null ? void 0 : iconStyle.height) != null ? _c : "");
        const fitsControl = (iconStyle == null ? void 0 : iconStyle.width.endsWith("px")) && iconStyle.height.endsWith("px") && width > 0 && width <= rect.width && height > 0 && height <= rect.height;
        icon.style.width = fitsControl && iconStyle ? iconStyle.width : "";
        icon.style.height = fitsControl && iconStyle ? iconStyle.height : "";
      }
      const zIndexValue = menuStyle.zIndex;
      if (zIndexValue && zIndexValue !== "auto" && zIndexValue !== "0") {
        btn.style.zIndex = zIndexValue;
      } else {
        btn.style.zIndex = "9999";
      }
      btn.style.padding = "0";
      btn.style.margin = "0";
      if (themeDirty || !isMenuExpanded || !cachedBtnBg || secondaryBg.trim()) {
        if (secondaryBg) {
          cachedBtnBg = secondaryBg;
        } else if (menuStyle.backgroundColor) {
          cachedBtnBg = menuStyle.backgroundColor;
        }
      }
      if (cachedBtnBg) {
        btn.style.setProperty("--cmf-btn-bg", cachedBtnBg);
      }
      btn.style.backgroundColor = "";
      if (themeDirty || !isMenuExpanded || !cachedHover || hoverOverlay.trim()) {
        cachedHover = hoverOverlay || "var(--hover-overlay)";
      }
      if (themeDirty || !isMenuExpanded || !cachedPress || pressOverlay.trim()) {
        cachedPress = pressOverlay || "var(--press-overlay)";
      }
      btn.style.setProperty("--cmf-btn-hover", cachedHover || hoverOverlay || "var(--hover-overlay)");
      btn.style.setProperty("--cmf-btn-press", cachedPress || pressOverlay || "var(--press-overlay)");
      themeDirty = false;
      return true;
    };
    const needsMenuSync = () => {
      const menuButton = getTopbarMenuButton();
      if (!menuButton) {
        return lastMenuRect !== null;
      }
      const rect = menuButton.getBoundingClientRect();
      if (!lastMenuRect) {
        return true;
      }
      return Math.abs(rect.left - lastMenuRect.left) > 1 || Math.abs(rect.top - lastMenuRect.top) > 1 || Math.abs(rect.width - lastMenuRect.width) > 1 || Math.abs(rect.height - lastMenuRect.height) > 1;
    };
    const invalidateTheme = (themeChanged = false) => {
      cachedIconColor = "";
      cachedBtnBg = "";
      cachedHover = "";
      cachedPress = "";
      if (themeChanged) themeDirty = true;
    };
    return { updatePosition: updateTopRightPosition, needsMenuSync, invalidateTheme };
  }
  var isUsableColor;
  var init_toggle_position = __esm({
    "src/ui/controls/toggle-position.ts"() {
      "use strict";
      init_topbar_controls();
      isUsableColor = (value) => {
        if (!value) {
          return false;
        }
        const normalized = value.trim().toLowerCase();
        if (!normalized || normalized === "transparent" || normalized === "none") {
          return false;
        }
        if (normalized.startsWith("rgba(") && normalized.endsWith(", 0)")) {
          return false;
        }
        return true;
      };
    }
  });

  // src/ui/controls/modal-scrim.ts
  function getVisibleRect(element) {
    if (!element || typeof element.getBoundingClientRect !== "function") {
      return null;
    }
    const rect = element.getBoundingClientRect();
    if (!rect || rect.width <= 0 || rect.height <= 0) {
      return null;
    }
    return rect;
  }
  function parseRgbColor(color) {
    if (typeof color !== "string") {
      return null;
    }
    const match = color.trim().match(
      /^rgba?\(\s*([0-9.]+)(?:,|\s)\s*([0-9.]+)(?:,|\s)\s*([0-9.]+)(?:\s*[,/]\s*([0-9.]+%?))?\s*\)$/i
    );
    if (!match) {
      return null;
    }
    const alphaValue = match[4] || "1";
    const alpha = alphaValue.endsWith("%") ? parseFloat(alphaValue.slice(0, -1)) / 100 : parseFloat(alphaValue);
    return {
      r: parseFloat(match[1] || "0"),
      g: parseFloat(match[2] || "0"),
      b: parseFloat(match[3] || "0"),
      a: Number.isNaN(alpha) ? 1 : alpha
    };
  }
  function isModalScrimColor(color) {
    const parsed = parseRgbColor(color);
    if (!parsed) {
      return false;
    }
    const maxChannel = Math.max(parsed.r, parsed.g, parsed.b);
    const minChannel = Math.min(parsed.r, parsed.g, parsed.b);
    return parsed.a >= 0.2 && (maxChannel <= 120 || minChannel >= 180);
  }
  function isVisibleElement(element) {
    const rect = getVisibleRect(element);
    if (!rect) {
      return false;
    }
    const style = window.getComputedStyle(element);
    return style.display !== "none" && style.visibility !== "hidden" && style.opacity !== "0";
  }
  function hasVisibleDialog() {
    return Array.from(document.querySelectorAll('[role="dialog"], [aria-modal="true"]')).some(
      isVisibleElement
    );
  }
  function isFullViewportDimmer(element) {
    if (!element || element.id === "fbcmf" || element.id === "fbcmfToggle") {
      return false;
    }
    if (element.closest && element.closest("#fbcmf, .fb-cmf-toggle")) {
      return false;
    }
    const rect = getVisibleRect(element);
    if (!rect || rect.bottom <= 0 || rect.right <= 0) {
      return false;
    }
    const viewportWidth = window.innerWidth || document.documentElement.clientWidth || 0;
    const viewportHeight = window.innerHeight || document.documentElement.clientHeight || 0;
    if (viewportWidth === 0 || viewportHeight === 0) {
      return false;
    }
    if (rect.width < viewportWidth * 0.8 || rect.height < viewportHeight * 0.8) {
      return false;
    }
    const style = window.getComputedStyle(element);
    return style.position === "fixed" && isModalScrimColor(style.backgroundColor);
  }
  function isFacebookPageDimmed() {
    if (!document.body || !hasVisibleDialog()) {
      return false;
    }
    return Array.from(document.body.querySelectorAll("*")).some(isFullViewportDimmer);
  }
  var init_modal_scrim = __esm({
    "src/ui/controls/modal-scrim.ts"() {
      "use strict";
    }
  });

  // src/ui/controls/toggle-button.ts
  function destroyToggleButton(state) {
    if (!state) {
      return;
    }
    if (typeof state.destroyToggleButton === "function") {
      const teardown = state.destroyToggleButton;
      state.destroyToggleButton = null;
      teardown();
      return;
    }
    if (state.btnToggleEl && state.btnToggleEl.parentNode) {
      state.btnToggleEl.parentNode.removeChild(state.btnToggleEl);
    }
    state.btnToggleEl = null;
    state.syncToggleButtonTheme = null;
  }
  function createToggleButton(state, keyWords, onToggle) {
    if (!state || !keyWords || typeof onToggle !== "function") {
      return null;
    }
    if (!document.body) {
      return null;
    }
    destroyToggleButton(state);
    const btnLocation = state.options && state.options.CMF_BTN_OPTION ? state.options.CMF_BTN_OPTION.toString() : "0";
    const useTopRight = btnLocation === "1";
    const btn = document.createElement(useTopRight ? "div" : "button");
    const lifecycle = new UiLifecycle();
    const hasLiveDocument = () => typeof document !== "undefined" && !!document.body;
    const addCleanup = (cleanup) => {
      lifecycle.add(cleanup);
    };
    btn.innerHTML = state.iconToggleHTML;
    btn.id = "fbcmfToggle";
    btn.removeAttribute("title");
    btn.className = "fb-cmf-toggle fb-cmf-icon";
    btn.setAttribute("aria-label", keyWords.DLG_TITLE);
    if (useTopRight) {
      btn.classList.add("fb-cmf-toggle-topbar");
    }
    const toggleHandler = (event) => {
      if (btn.getAttribute(pageDimmedAtt) === "true") {
        if (event && typeof event.preventDefault === "function") {
          event.preventDefault();
        }
        if (event && typeof event.stopPropagation === "function") {
          event.stopPropagation();
        }
        return;
      }
      onToggle();
    };
    if (useTopRight) {
      btn.setAttribute("role", "button");
      btn.setAttribute("tabindex", "0");
      const onKeyDown = (event) => {
        if (!(event instanceof KeyboardEvent)) return;
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          toggleHandler();
        }
      };
      btn.addEventListener("keydown", onKeyDown);
      addCleanup(() => btn.removeEventListener("keydown", onKeyDown));
    }
    btn.addEventListener("click", toggleHandler, false);
    addCleanup(() => btn.removeEventListener("click", toggleHandler, false));
    const tooltipPlacement = btnLocation === "0" ? "right" : "auto";
    addCleanup(attachTooltip(btn, keyWords.DLG_TITLE, { placement: tooltipPlacement }));
    const positioning = createTopbarPositioning(btn);
    let observedMenuButton = null;
    let updateScheduled = false;
    let pageDimmedUpdateScheduled = false;
    let resizeObserver = null;
    const scheduleUpdate = () => {
      if (!lifecycle.active || !hasLiveDocument() || updateScheduled) {
        return;
      }
      updateScheduled = true;
      const runUpdate = () => {
        updateScheduled = false;
        if (hasLiveDocument()) positioning.updatePosition();
      };
      lifecycle.frame(runUpdate);
    };
    const getMenuButton = () => getTopbarMenuButton();
    const observeMenuButton = () => {
      const menuButton = getMenuButton();
      if (menuButton === observedMenuButton) {
        return;
      }
      if (resizeObserver && observedMenuButton) {
        resizeObserver.unobserve(observedMenuButton);
      }
      observedMenuButton = menuButton;
      if (resizeObserver && observedMenuButton) {
        resizeObserver.observe(observedMenuButton);
      }
      positioning.invalidateTheme();
      scheduleUpdate();
    };
    const syncPageDimmedState = () => {
      if (isFacebookPageDimmed()) {
        btn.setAttribute(pageDimmedAtt, "true");
      } else {
        btn.removeAttribute(pageDimmedAtt);
      }
    };
    const schedulePageDimmedStateSync = () => {
      if (!lifecycle.active || !hasLiveDocument() || pageDimmedUpdateScheduled) {
        return;
      }
      pageDimmedUpdateScheduled = true;
      const runUpdate = () => {
        pageDimmedUpdateScheduled = false;
        if (hasLiveDocument() && btn.isConnected) {
          syncPageDimmedState();
        }
      };
      lifecycle.frame(runUpdate);
    };
    const restoreOwnedToggle = () => {
      if (lifecycle.active && hasLiveDocument() && btnLocation !== "2" && state.btnToggleEl === btn && state.isAF && !btn.isConnected && document.body && !document.getElementById(btn.id)) {
        document.body.appendChild(btn);
        if (useTopRight) scheduleUpdate();
      }
    };
    if (useTopRight) {
      if (!btn.isConnected) {
        document.body.appendChild(btn);
      }
      if (typeof ResizeObserver !== "undefined") {
        resizeObserver = new ResizeObserver(() => {
          scheduleUpdate();
        });
        addCleanup(() => resizeObserver == null ? void 0 : resizeObserver.disconnect());
      }
      observeMenuButton();
      scheduleUpdate();
      if (typeof MutationObserver !== "undefined") {
        lifecycle.observe(
          document.documentElement,
          { attributes: true, attributeFilter: ["class", "style"] },
          () => {
            positioning.invalidateTheme(true);
            scheduleUpdate();
          }
        );
      }
      if (typeof window !== "undefined") {
        window.addEventListener("resize", scheduleUpdate);
        addCleanup(() => window.removeEventListener("resize", scheduleUpdate));
        const intervalId = setInterval(() => {
          if (!hasLiveDocument()) return;
          restoreOwnedToggle();
          observeMenuButton();
          if (positioning.needsMenuSync()) {
            scheduleUpdate();
          }
        }, 2e3);
        addCleanup(() => clearInterval(intervalId));
      }
      if (typeof MutationObserver !== "undefined") {
        lifecycle.observe(btn, { attributes: true, attributeFilter: ["data-cmf-open"] }, () => {
          if (btn.getAttribute("data-cmf-open") === "true") {
            btn.style.color = "";
          }
          scheduleUpdate();
        });
      }
    } else {
      document.body.appendChild(btn);
    }
    if (typeof MutationObserver !== "undefined") {
      lifecycle.observe(
        document.body,
        {
          attributes: true,
          attributeFilter: ["aria-hidden", "aria-modal", "class", "hidden", "role", "style"],
          childList: true,
          subtree: true
        },
        (records) => {
          if (!hasLiveDocument()) return;
          schedulePageDimmedStateSync();
          restoreOwnedToggle();
          if (!useTopRight) return;
          const hostChanged = records.some(({ target, type, addedNodes, removedNodes }) => {
            if (!(target instanceof Element) || target === btn || btn.contains(target)) return false;
            if (target.closest('[role="banner"]')) return true;
            if (type === "attributes" && (!observedMenuButton || target.contains(observedMenuButton))) {
              positioning.invalidateTheme(true);
              return true;
            }
            return [...addedNodes, ...removedNodes].some(
              (node) => node instanceof Element && (node.matches('[role="banner"]') || !!node.querySelector('[role="banner"]'))
            );
          });
          if (hostChanged) {
            observeMenuButton();
            scheduleUpdate();
          }
        }
      );
    }
    syncPageDimmedState();
    state.btnToggleEl = btn;
    if (state.isAF) {
      btn.setAttribute(state.showAtt, "");
    }
    if (useTopRight) {
      const dialog = document.getElementById("fbcmf");
      if (dialog && dialog.hasAttribute(state.showAtt)) {
        btn.setAttribute("data-cmf-open", "true");
      }
    }
    const syncToggleButtonTheme = () => {
      if (!lifecycle.active) return;
      positioning.invalidateTheme(true);
      scheduleUpdate();
      lifecycle.defer(scheduleUpdate, 250);
    };
    state.destroyToggleButton = () => {
      lifecycle.dispose();
      if (btn.parentNode) {
        btn.parentNode.removeChild(btn);
      }
      if (state.btnToggleEl === btn) {
        state.btnToggleEl = null;
      }
      if (state.syncToggleButtonTheme === syncToggleButtonTheme) {
        state.syncToggleButtonTheme = null;
      }
    };
    state.syncToggleButtonTheme = syncToggleButtonTheme;
    return btn;
  }
  var pageDimmedAtt;
  var init_toggle_button = __esm({
    "src/ui/controls/toggle-button.ts"() {
      "use strict";
      init_lifecycle();
      init_topbar_controls();
      init_tooltip();
      init_toggle_position();
      init_modal_scrim();
      init_modal_scrim();
      pageDimmedAtt = "data-cmf-page-dimmed";
    }
  });

  // src/ui/dialog/topbar.ts
  function closeDialogIfOpen(state) {
    const elDialog = document.getElementById("fbcmf");
    if (!elDialog || !state) {
      return;
    }
    if (elDialog.hasAttribute(state.showAtt)) {
      elDialog.removeAttribute(state.showAtt);
      if (state.btnToggleEl) {
        state.btnToggleEl.removeAttribute("data-cmf-open");
      }
    }
  }
  function shouldShowHeaderClose(state) {
    const btnLocation = state && state.options && state.options.CMF_BTN_OPTION ? state.options.CMF_BTN_OPTION.toString() : "0";
    return btnLocation !== "1";
  }
  function updateHeaderCloseVisibility(dialog, state) {
    if (!dialog || !state) {
      return;
    }
    const closeWrap = dialog.querySelector(".fb-cmf-close");
    if (!closeWrap) {
      return;
    }
    if (shouldShowHeaderClose(state)) {
      closeWrap.removeAttribute("hidden");
    } else {
      closeWrap.setAttribute("hidden", "");
    }
  }
  function getTopbarMenuButtons() {
    return getTopbarControlButtons().filter(
      (button) => button instanceof HTMLElement
    );
  }
  function isTopbarMenuButton(element) {
    if (!element || typeof element.closest !== "function") {
      return false;
    }
    const control = element.closest('button, [role="button"]');
    return control ? isTopbarControlButton(control) : false;
  }
  function mountToggleButton(state, keyWords) {
    if (!state || !keyWords) {
      return null;
    }
    const button = createToggleButton(state, keyWords, () => toggleDialog(state));
    syncToggleButtonOpenState(state);
    return button;
  }
  function closeFacebookMenus(exceptButton) {
    const buttons = getTopbarMenuButtons();
    buttons.forEach((button) => {
      if (button === exceptButton) {
        return;
      }
      if (button.getAttribute("aria-expanded") === "true") {
        button.click();
      }
    });
  }
  function setupOutsideClickClose(state) {
    if (!state || state.cmfOutsideClickInit) {
      return;
    }
    const lifecycle = state.dialogLifecycle;
    if (!(lifecycle == null ? void 0 : lifecycle.active)) return;
    state.cmfOutsideClickInit = true;
    lifecycle.add(() => {
      delete state.cmfOutsideClickInit;
    });
    const isEventInside = (event, element) => {
      if (!element) {
        return false;
      }
      const path = typeof event.composedPath === "function" ? event.composedPath() : [];
      if (path.includes(element)) {
        return true;
      }
      const target = event.target instanceof Element ? event.target : null;
      return target ? element.contains(target) : false;
    };
    const onOutsideActivate = (event) => {
      const dialog = document.getElementById("fbcmf");
      if (!dialog || !dialog.hasAttribute(state.showAtt)) {
        return;
      }
      if (isEventInside(event, dialog)) {
        return;
      }
      if (isEventInside(event, state.btnToggleEl)) {
        return;
      }
      closeDialogIfOpen(state);
    };
    lifecycle.listen(document, "pointerdown", onOutsideActivate, true);
  }
  function setupTopbarMenuSync(state) {
    var _a;
    if (!state || state.cmfTopbarSyncInit || state.cmfTopbarSyncPending) {
      return;
    }
    const lifecycle = state.dialogLifecycle;
    if (!(lifecycle == null ? void 0 : lifecycle.active)) return;
    const buttonOwners = /* @__PURE__ */ new Map();
    let bannerOwner = null;
    let observedBanner = null;
    const bindButtons = () => {
      const buttons = new Set(getTopbarMenuButtons());
      for (const [button, owner] of buttonOwners) {
        if (button.isConnected && buttons.has(button)) continue;
        owner.dispose();
        buttonOwners.delete(button);
      }
      buttons.forEach((button) => {
        if (buttonOwners.has(button) || button.dataset.cmfMenuSync === "1") {
          return;
        }
        const owner = new UiLifecycle();
        buttonOwners.set(button, owner);
        button.dataset.cmfMenuSync = "1";
        owner.add(() => {
          delete button.dataset.cmfMenuSync;
        });
        owner.listen(button, "click", () => closeDialogIfOpen(state));
        if (typeof MutationObserver !== "undefined") {
          owner.observe(button, { attributes: true, attributeFilter: ["aria-expanded"] }, () => {
            if (button.getAttribute("aria-expanded") === "true") closeDialogIfOpen(state);
          });
        }
      });
    };
    const banner = (_a = getTopbarMenuButtons()[0]) == null ? void 0 : _a.closest('[role="banner"]');
    if (!banner) {
      state.cmfTopbarSyncPending = true;
      lifecycle.defer(() => {
        delete state.cmfTopbarSyncPending;
        setupTopbarMenuSync(state);
      }, 200);
      return;
    }
    state.cmfTopbarSyncInit = true;
    lifecycle.add(() => {
      delete state.cmfTopbarSyncInit;
      delete state.cmfTopbarSyncPending;
    });
    lifecycle.add(() => {
      for (const owner of buttonOwners.values()) owner.dispose();
      buttonOwners.clear();
      bannerOwner == null ? void 0 : bannerOwner.dispose();
      bannerOwner = null;
      observedBanner = null;
    });
    const syncBanner = () => {
      var _a2, _b;
      const current2 = (_b = (_a2 = getTopbarMenuButtons()[0]) == null ? void 0 : _a2.closest('[role="banner"]')) != null ? _b : null;
      if (current2 === observedBanner) return false;
      bannerOwner == null ? void 0 : bannerOwner.dispose();
      bannerOwner = null;
      observedBanner = current2;
      if (!current2) return true;
      bannerOwner = new UiLifecycle();
      bannerOwner.observe(
        current2,
        {
          childList: true,
          subtree: true,
          attributes: true,
          attributeFilter: ["aria-expanded", "aria-label", "role", "tabindex"]
        },
        (mutations) => {
          bindButtons();
          mutations.forEach((mutation) => {
            const target = mutation.target instanceof Element ? mutation.target : null;
            if (target && mutation.type === "attributes" && mutation.attributeName === "aria-expanded" && isTopbarMenuButton(target) && target.getAttribute("aria-expanded") === "true") {
              closeDialogIfOpen(state);
            }
          });
        }
      );
      return true;
    };
    syncBanner();
    bindButtons();
    if (typeof MutationObserver !== "undefined") {
      lifecycle.observe(document, { childList: true, subtree: true }, (mutations) => {
        if (typeof document === "undefined") return;
        const bannerChanged = !(observedBanner == null ? void 0 : observedBanner.isConnected) || mutations.some(
          (mutation) => [...mutation.addedNodes, ...mutation.removedNodes].some(
            (node) => node instanceof Element && (node.matches('[role="banner"]') || !!node.querySelector('[role="banner"]'))
          )
        );
        if (bannerChanged && syncBanner()) bindButtons();
        mutations.forEach((mutation) => {
          if (mutation.type !== "childList") {
            return;
          }
          mutation.addedNodes.forEach((node) => {
            if (!(node instanceof Element)) {
              return;
            }
            const dialog = node.matches('[role="dialog"][aria-label]') ? node : node.querySelector ? node.querySelector('[role="dialog"][aria-label]') : null;
            if (dialog && isTopbarMenuButton(dialog)) {
              closeDialogIfOpen(state);
            }
          });
        });
      });
    }
    const getMenuButtonFromEvent = (event) => {
      const path = typeof event.composedPath === "function" ? event.composedPath() : [];
      for (const entry of path) {
        if (entry instanceof Element && isTopbarMenuButton(entry)) {
          return entry;
        }
      }
      const target = event.target instanceof Element ? event.target : null;
      if (!target) {
        return null;
      }
      const closest = target.closest('button, [role="button"]');
      return closest && isTopbarMenuButton(closest) ? closest : null;
    };
    const onTopbarActivate = (event) => {
      const topbarButton = getMenuButtonFromEvent(event);
      if (!topbarButton) {
        return;
      }
      closeDialogIfOpen(state);
    };
    lifecycle.listen(document, "pointerdown", onTopbarActivate, true);
    lifecycle.listen(document, "click", onTopbarActivate, true);
    lifecycle.listen(document, "keydown", (event) => {
      if (!(event instanceof KeyboardEvent) || event.key !== "Enter" && event.key !== " ") {
        return;
      }
      onTopbarActivate(event);
    });
  }
  function toggleDialog(state) {
    const elDialog = document.getElementById("fbcmf");
    if (!elDialog || !state) {
      return;
    }
    if (elDialog.hasAttribute(state.showAtt)) {
      elDialog.removeAttribute(state.showAtt);
      if (state.btnToggleEl) {
        state.btnToggleEl.removeAttribute("data-cmf-open");
      }
    } else {
      setupTopbarMenuSync(state);
      closeFacebookMenus();
      elDialog.setAttribute(state.showAtt, "");
      if (state.btnToggleEl) {
        state.btnToggleEl.setAttribute("data-cmf-open", "true");
      }
      if (typeof state.syncDialogSearch === "function") {
        state.syncDialogSearch();
      }
    }
  }
  function syncToggleButtonOpenState(state) {
    const elDialog = document.getElementById("fbcmf");
    const toggleButton = state && state.btnToggleEl ? state.btnToggleEl : null;
    if (!elDialog || !toggleButton || !state) {
      return;
    }
    if (elDialog.hasAttribute(state.showAtt)) {
      toggleButton.setAttribute("data-cmf-open", "true");
    } else {
      toggleButton.removeAttribute("data-cmf-open");
    }
  }
  var init_topbar = __esm({
    "src/ui/dialog/topbar.ts"() {
      "use strict";
      init_topbar_controls();
      init_toggle_button();
      init_lifecycle();
    }
  });

  // src/runtime/routes.ts
  function setFeedSettings(state, options, forceUpdate = false, location = window.location) {
    var _a, _b;
    if (state.prevURL === location.href && !forceUpdate) return false;
    const { href, pathname, search } = location;
    const route = classifyRoute(pathname, search, options);
    if (!route.isAF) {
      (_a = state.btnToggleEl) == null ? void 0 : _a.removeAttribute(state.showAtt);
      closeDialogIfOpen(state);
    }
    if (state.prevURL !== href) releaseDirtyObservers();
    if (state.isNF && !route.isNF) restoreNewsPresentation();
    if (state.isRF && !route.isRF) releaseReelsProcessing(state);
    if (route.isAF) (_b = state.btnToggleEl) == null ? void 0 : _b.setAttribute(state.showAtt, "");
    Object.assign(state, route);
    state.prevURL = href;
    state.prevPathname = pathname;
    state.prevQuery = search;
    state.forceProcess = true;
    state.lastNewsPostSweepAt = 0;
    state.echoCount = 0;
    state.echoEl = null;
    state.echoCPID = "";
    state.noChangeCounter = 0;
    return true;
  }
  var init_routes2 = __esm({
    "src/runtime/routes.ts"() {
      "use strict";
      init_dirty_check();
      init_reels();
      init_news_presentation();
      init_routes();
      init_topbar();
    }
  });

  // src/dom/types.ts
  function createDomState() {
    return {
      hideAtt: "",
      showAtt: "",
      hideWithNoCaptionAtt: "",
      cssHideEl: "",
      cssHideNumberOfShares: "",
      cssHideVerifiedBadge: "",
      echoEl: null,
      echoElFirstNote: null,
      echoElCreatedCount: 0,
      echoELFirstPost: null,
      echoCount: 0,
      echoCPID: "",
      isDarkMode: null,
      cssID: "",
      cssOID: "",
      tempStyleSheetCode: "",
      cssEcho: ""
    };
  }
  var init_types = __esm({
    "src/dom/types.ts"() {
      "use strict";
    }
  });

  // src/feeds/state.ts
  function createFeedState() {
    return {
      scanCountStart: 0,
      scanCountMaxLoop: 15,
      noChangeCounter: 0,
      isNF: false,
      isGF: false,
      isVF: false,
      isMF: false,
      isAF: false,
      isSF: false,
      isRF: false,
      isPP: false,
      isRF_InTimeoutMode: false,
      reelsTimer: null,
      gfType: "",
      vfType: "",
      mpType: "",
      forceProcess: false,
      lastNewsPostSweepAt: 0
    };
  }
  var init_state = __esm({
    "src/feeds/state.ts"() {
      "use strict";
    }
  });

  // src/ui/state.ts
  function createUIState() {
    return {
      dialogLifecycle: null,
      dialogContentLifecycle: null,
      destroyDialog: null,
      btnToggleEl: null,
      destroyToggleButton: null,
      syncToggleButtonTheme: null,
      syncDialogSearch: null,
      iconClose: "",
      iconToggleHTML: "",
      iconDialogHeaderHTML: "",
      iconDialogSearchHTML: "",
      iconDialogFooterHTML: "",
      iconFooterSaveHTML: "",
      iconFooterCheckHTML: "",
      iconLegendHTML: "",
      dialogSectionIcons: {},
      dialogFooterIcons: {},
      iconNewWindow: "",
      iconNewWindowClass: "cmf-link-new",
      saveFeedbackTimeoutId: null
    };
  }
  var init_state2 = __esm({
    "src/ui/state.ts"() {
      "use strict";
    }
  });

  // src/runtime/state.ts
  function createState() {
    return {
      ...createDomState(),
      ...createFeedState(),
      ...createUIState(),
      SEP: SEPARATOR,
      options: {},
      optionsReady: false,
      language: "",
      filters: {},
      hideAnInfoBox: false,
      prevURL: "",
      prevPathname: "",
      prevQuery: "",
      isChromium: false
    };
  }
  var init_state3 = __esm({
    "src/runtime/state.ts"() {
      "use strict";
      init_constants();
      init_types();
      init_state();
      init_state2();
    }
  });

  // src/runtime/userscript-api.ts
  function getUserscriptManager() {
    return globalThis.GM;
  }
  var init_userscript_api = __esm({
    "src/runtime/userscript-api.ts"() {
      "use strict";
    }
  });

  // src/ui/dialog/search.ts
  function addLegendEvents() {
    const elFBCMF = document.getElementById("fbcmf");
    if (elFBCMF) {
      const fieldsets = elFBCMF.querySelectorAll("fieldset");
      fieldsets.forEach((fieldset) => {
        updateFieldsetState(fieldset, false, { animateHeight: false });
      });
      if (elFBCMF.dataset.cmfLegendInit === "1") {
        return;
      }
      elFBCMF.dataset.cmfLegendInit = "1";
      elFBCMF.addEventListener("click", (event) => {
        const target = event.target instanceof Element ? event.target : null;
        const legend = target ? target.closest("legend") : null;
        if (!legend || !elFBCMF.contains(legend)) {
          return;
        }
        const fieldset = legend.parentElement;
        if (!fieldset) {
          return;
        }
        const isHidden = fieldset.classList.contains("cmf-hidden");
        updateFieldsetState(fieldset, isHidden, { animateRock: isHidden });
      });
    }
  }
  function updateFieldsetState(fieldset, expanded, options = {}) {
    if (!fieldset) {
      return;
    }
    const { animateRock = false, animateHeight = true } = options;
    fieldset.classList.toggle("cmf-hidden", !expanded);
    fieldset.classList.toggle("cmf-visible", expanded);
    fieldset.classList.toggle("cmf-expanded", expanded);
    const body = fieldset.querySelector(".cmf-section-body");
    if (!body) {
      return;
    }
    if (expanded) {
      const height = body.scrollHeight;
      fieldset.style.setProperty("--cmf-section-height", `${height}px`);
    } else if (animateHeight) {
      const height = body.scrollHeight;
      fieldset.style.setProperty("--cmf-section-height", `${height}px`);
      requestAnimationFrame(() => {
        fieldset.style.setProperty("--cmf-section-height", "0px");
      });
    } else {
      fieldset.style.setProperty("--cmf-section-height", "0px");
    }
    const icon = fieldset.querySelector("legend .cmf-legend-icon");
    if (!icon) {
      return;
    }
    if (!expanded) {
      icon.classList.remove("cmf-legend-rock");
      return;
    }
    if (animateRock) {
      icon.classList.remove("cmf-legend-rock");
      void icon.offsetWidth;
      icon.classList.add("cmf-legend-rock");
      icon.addEventListener(
        "animationend",
        () => {
          icon.classList.remove("cmf-legend-rock");
        },
        { once: true }
      );
    }
  }
  function applySearchFilter(dialog, query) {
    if (!dialog) {
      return;
    }
    const normalized = query.trim().toLowerCase();
    if (normalized.length > 0) {
      dialog.classList.add("cmf-searching");
    } else {
      dialog.classList.remove("cmf-searching");
    }
    const fieldsets = Array.from(dialog.querySelectorAll("fieldset"));
    fieldsets.forEach((fieldset) => {
      const legend = fieldset.querySelector("legend");
      const legendText = legend ? (legend.dataset.cmfTitle || legend.textContent || "").trim().toLowerCase() : "";
      const labels2 = Array.from(fieldset.querySelectorAll("label"));
      let anyMatch = false;
      labels2.forEach((label) => {
        const labelText = (label.textContent || "").trim().toLowerCase();
        const matches = normalized.length === 0 || labelText.includes(normalized);
        label.style.display = matches ? "" : "none";
        if (matches) {
          anyMatch = true;
        }
      });
      const legendMatches = normalized.length === 0 || legendText.includes(normalized);
      const showFieldset = normalized.length === 0 ? true : legendMatches || anyMatch;
      if (normalized.length > 0) {
        if (!fieldset.dataset.cmfPrevState) {
          fieldset.dataset.cmfPrevState = fieldset.classList.contains("cmf-hidden") ? "hidden" : "visible";
        }
        if (showFieldset) {
          updateFieldsetState(fieldset, true, { animateHeight: false });
        }
        fieldset.style.display = showFieldset ? "" : "none";
        if (!showFieldset) {
          updateFieldsetState(fieldset, false, { animateHeight: false });
        }
      } else {
        fieldset.style.display = "";
        if (fieldset.dataset.cmfPrevState) {
          const prev = fieldset.dataset.cmfPrevState;
          updateFieldsetState(fieldset, prev !== "hidden", { animateHeight: false });
          delete fieldset.dataset.cmfPrevState;
        }
      }
    });
  }
  function addSearchEvents(state) {
    const dialog = document.getElementById("fbcmf");
    if (!dialog) {
      return;
    }
    const searchInput = dialog.querySelector(".fb-cmf-search input");
    if (!searchInput) {
      return;
    }
    if (searchInput.dataset.cmfSearchInit === "1") return;
    searchInput.dataset.cmfSearchInit = "1";
    const lifecycle = state.dialogContentLifecycle || state.dialogLifecycle;
    applySearchFilter(dialog, searchInput.value || "");
    lifecycle == null ? void 0 : lifecycle.listen(searchInput, "input", () => {
      applySearchFilter(dialog, searchInput.value || "");
    });
    state.syncDialogSearch = () => {
      if (lifecycle && !lifecycle.active) return;
      if (searchInput.value) {
        applySearchFilter(dialog, searchInput.value);
      }
    };
  }
  function updateLegendWidths(dialog) {
    if (!dialog) {
      return;
    }
    const legends = Array.from(dialog.querySelectorAll("fieldset legend"));
    if (legends.length === 0) {
      return;
    }
    const usesMenuLegend = legends.some((legend) => legend.classList.contains("cmf-legend"));
    if (usesMenuLegend) {
      legends.forEach((legend) => {
        legend.style.width = "";
      });
      return;
    }
    const previousWidths = legends.map((legend) => legend.style.width);
    legends.forEach((legend) => {
      legend.style.width = "auto";
    });
    let maxWidth = 0;
    legends.forEach((legend) => {
      const rect = legend.getBoundingClientRect();
      if (rect.width > maxWidth) {
        maxWidth = rect.width;
      }
    });
    legends.forEach((legend, index) => {
      legend.style.width = maxWidth > 0 ? `${Math.ceil(maxWidth)}px` : previousWidths[index] || "";
    });
  }
  var init_search3 = __esm({
    "src/ui/dialog/search.ts"() {
      "use strict";
    }
  });

  // src/ui/dialog/regex-errors.ts
  function feedLabel(keyWords, feed) {
    return keyWords[`DLG_${feed}`];
  }
  function clearRegexErrors(dialog) {
    if (!dialog) return;
    dialog.querySelectorAll(".cmf-regex-error").forEach((error) => error.remove());
    dialog.querySelectorAll("textarea[data-cmf-regex-invalid]").forEach((input) => {
      input.setCustomValidity("");
      input.removeAttribute("aria-invalid");
      input.removeAttribute("aria-describedby");
      delete input.dataset.cmfRegexInvalid;
    });
  }
  function visibleLine(input, normalizedLine, separator) {
    let token = 0;
    const lines = input.value.split("\n");
    for (let index = 0; index < lines.length; index += 1) {
      const line = lines[index];
      if (!(line == null ? void 0 : line.trim())) continue;
      token += line.split(separator).length;
      if (token >= normalizedLine) return index + 1;
    }
    return normalizedLine;
  }
  function showRegexErrors(context, issues, source) {
    var _a;
    const dialog = document.getElementById("fbcmf");
    if (!dialog) return;
    clearRegexErrors(dialog);
    const grouped = /* @__PURE__ */ new Map();
    for (const issue of issues) {
      const input = dialog.querySelector(`textarea[name="${issue.field}"]`);
      if (!input) continue;
      const origin = issue.field === "NF_BLOCKED_TEXT" ? "NF" : issue.field === "GF_BLOCKED_TEXT" ? "GF" : issue.field === "VF_BLOCKED_TEXT" ? "VF" : issue.field.startsWith("MP_") ? "MP" : "PP";
      const line = source === "draft" ? visibleLine(input, issue.line, context.state.SEP) : issue.line;
      const message = context.keyWords.DLG_REGEX_ERROR.replace(
        "{field}",
        `${feedLabel(context.keyWords, origin)}: ${context.keyWords.DLG_BLOCK_TEXT_FILTER_TITLE}`
      ).replace("{line}", String(line)).replace("{feed}", feedLabel(context.keyWords, issue.destination));
      const messages = (_a = grouped.get(issue.field)) != null ? _a : [];
      messages.push(message);
      grouped.set(issue.field, messages);
    }
    if (grouped.size > 0) {
      const searchInput = dialog.querySelector(".fb-cmf-search input");
      if (searchInput) searchInput.value = "";
      applySearchFilter(dialog, "");
    }
    let first;
    for (const [field, messages] of grouped) {
      const input = dialog.querySelector(`textarea[name="${field}"]`);
      if (!input) continue;
      const prefix = source === "import" ? context.keyWords.DLG_REGEX_IMPORT_ERROR : source === "stored" || source === "reset" ? context.keyWords.DLG_REGEX_SAVED_ERROR : "";
      const message = [prefix, ...messages].filter(Boolean).join("\n");
      const error = document.createElement("div");
      error.id = `cmf-regex-error-${field}`;
      error.className = "cmf-regex-error";
      error.setAttribute("role", "alert");
      error.style.whiteSpace = "pre-line";
      error.style.color = "var(--negative, #b00020)";
      error.textContent = message;
      input.before(error);
      input.dataset.cmfRegexInvalid = "1";
      input.setAttribute("aria-describedby", error.id);
      const savedValue = context.state.options[field];
      const matchesStored = typeof savedValue === "string" && input.value === savedValue.replaceAll(context.state.SEP, "\n");
      if (source === "draft" || source !== "import" && matchesStored) {
        input.setCustomValidity(message);
        input.setAttribute("aria-invalid", "true");
      }
      updateFieldsetState(input.closest("fieldset"), true, { animateHeight: false });
      first != null ? first : first = input;
    }
    if (source !== "stored") first == null ? void 0 : first.focus();
  }
  var init_regex_errors = __esm({
    "src/ui/dialog/regex-errors.ts"() {
      "use strict";
      init_search3();
    }
  });

  // src/ui/dialog/value-helpers.ts
  function hasOwnKey(object, key) {
    return Object.prototype.hasOwnProperty.call(object, key);
  }
  function readValue(object, key) {
    return hasOwnKey(object, key) ? object[key] : void 0;
  }
  var init_value_helpers = __esm({
    "src/ui/dialog/value-helpers.ts"() {
      "use strict";
    }
  });

  // src/ui/dialog/form-state.ts
  function isPlainObject(value) {
    return value !== null && typeof value === "object" && !Array.isArray(value);
  }
  function deepEqual(a, b) {
    if (a === b) return true;
    if (Array.isArray(a) && Array.isArray(b)) {
      if (a.length !== b.length) return false;
      return a.every((value, index) => deepEqual(value, b[index]));
    }
    if (isPlainObject(a) && isPlainObject(b)) {
      const keys = Object.keys(a);
      return keys.length === Object.keys(b).length && keys.every((key) => Object.prototype.hasOwnProperty.call(b, key) && deepEqual(a[key], b[key]));
    }
    return false;
  }
  function collectDialogOptions(state) {
    const dialog = document.getElementById("fbcmf");
    if (!state || !dialog) return null;
    const options = { ...state.options };
    dialog.querySelectorAll('input[type="checkbox"][cbtype="T"]').forEach((input) => {
      if (input.name) options[input.name] = input.checked;
    });
    const blockedFeeds = [
      "NF_BLOCKED_FEED",
      "GF_BLOCKED_FEED",
      "VF_BLOCKED_FEED",
      "MP_BLOCKED_FEED",
      "PP_BLOCKED_FEED"
    ];
    blockedFeeds.forEach((name) => {
      const existing = options[name];
      const values = Array.isArray(existing) ? [...existing] : [];
      dialog.querySelectorAll(`input[type="checkbox"][name="${name}"]`).forEach((input) => {
        values[parseInt(input.value, 10)] = input.checked ? "1" : "0";
      });
      options[name] = values;
    });
    dialog.querySelectorAll('input[type="radio"]:checked, input[type="text"]').forEach((input) => {
      if (input.name) options[input.name] = input.value;
    });
    dialog.querySelectorAll("textarea").forEach((input) => {
      if (!input.name) return;
      options[input.name] = input.value.split("\n").filter((line) => line.trim().length > 0).join(state.SEP);
    });
    dialog.querySelectorAll("select").forEach((select) => {
      if (select.name) options[select.name] = select.value;
    });
    return pruneDialogOptions(options, dialog);
  }
  function pruneDialogOptions(options, dialog) {
    if (!dialog) return options;
    const names = new Set(
      Array.from(
        dialog.querySelectorAll(
          'input:not([type="file"]), textarea, select'
        )
      ).map((input) => input.name).filter((name) => name.length > 0)
    );
    return Object.fromEntries(Object.entries(options).filter(([key]) => names.has(key)));
  }
  var init_form_state = __esm({
    "src/ui/dialog/form-state.ts"() {
      "use strict";
    }
  });

  // src/ui/dialog/action-feedback.ts
  function getFooterButton(buttonId) {
    if (!buttonId) {
      return null;
    }
    const dialog = document.getElementById("fbcmf");
    if (!dialog) {
      return null;
    }
    const footer = dialog.querySelector("footer");
    if (!footer) {
      return null;
    }
    return footer.querySelector(`#${buttonId}`);
  }
  function setActionButtonIcon(state, button, iconHtml) {
    if (!state || !button || !iconHtml) {
      return;
    }
    const iconWrap = button.querySelector(".cmf-action-icon");
    if (!iconWrap) {
      return;
    }
    iconWrap.innerHTML = iconHtml;
  }
  function syncSaveButtonState(state) {
    const pendingOptions = collectDialogOptions(state);
    if (!pendingOptions) {
      return;
    }
    const button = getFooterButton("BTNSave");
    if (!button) {
      return;
    }
    const isDirty = !deepEqual(pendingOptions, state.options);
    if (isDirty) {
      button.classList.add("cmf-action--dirty");
      button.classList.remove("cmf-action--confirm-blue");
      button.classList.remove("cmf-action--confirm-green");
      if (state.saveFeedbackTimeoutId) {
        clearTimeout(state.saveFeedbackTimeoutId);
        state.saveFeedbackTimeoutId = null;
      }
      setActionButtonIcon(state, button, state.iconFooterSaveHTML || state.iconDialogFooterHTML);
      return;
    }
    button.classList.remove("cmf-action--dirty");
    if (!button.classList.contains("cmf-action--confirm-blue")) {
      setActionButtonIcon(state, button, state.iconFooterSaveHTML || state.iconDialogFooterHTML);
    }
  }
  function triggerActionFeedback(state, buttonId, className) {
    const button = getFooterButton(buttonId);
    if (!button) {
      return;
    }
    if (state.saveFeedbackTimeoutId) {
      clearTimeout(state.saveFeedbackTimeoutId);
    }
    button.classList.add(className);
    button.classList.remove("cmf-action--dirty");
    setActionButtonIcon(
      state,
      button,
      state.iconFooterCheckHTML || state.iconFooterSaveHTML || state.iconDialogFooterHTML
    );
    state.saveFeedbackTimeoutId = setTimeout(() => {
      const currentButton = getFooterButton(buttonId);
      if (!currentButton) {
        return;
      }
      currentButton.classList.remove(className);
      const footerIcons = state.dialogFooterIcons || {};
      const defaultIcon = buttonId === "BTNSave" ? state.iconFooterSaveHTML || footerIcons.BTNSave || state.iconDialogFooterHTML : footerIcons[buttonId] || state.iconDialogFooterHTML;
      setActionButtonIcon(state, currentButton, defaultIcon);
      state.saveFeedbackTimeoutId = null;
    }, 600);
  }
  var init_action_feedback = __esm({
    "src/ui/dialog/action-feedback.ts"() {
      "use strict";
      init_form_state();
    }
  });

  // src/ui/dialog/update-controls.ts
  function updateDialog(state, values = ((_a) => (_a = state == null ? void 0 : state.options) != null ? _a : {})()) {
    const dialog = document.getElementById("fbcmf");
    const content = dialog == null ? void 0 : dialog.querySelector(".content");
    if (!content || !state) return;
    content.querySelectorAll('input[type="checkbox"][cbtype="T"]').forEach((input) => {
      const value = readValue(values, input.name);
      if (value !== void 0) input.checked = Boolean(value);
    });
    content.querySelectorAll('input[type="checkbox"][cbtype="M"]').forEach((input) => {
      const value = readValue(values, input.name);
      if (Array.isArray(value)) input.checked = value[parseInt(input.value, 10)] === "1";
    });
    content.querySelectorAll('input[type="radio"]').forEach((input) => {
      if (input.value === readValue(values, input.name)) input.checked = true;
    });
    content.querySelectorAll("textarea").forEach((input) => {
      const value = readValue(values, input.name);
      if (typeof value === "string") input.value = value.replaceAll(state.SEP, "\n");
    });
    content.querySelectorAll('input[type="text"]').forEach((input) => {
      const value = readValue(values, input.name);
      if (typeof value === "string") input.value = value;
    });
    content.querySelectorAll("select").forEach((select) => {
      const value = readValue(values, select.name);
      if (value !== void 0)
        Array.from(select.options).forEach((option) => {
          option.selected = option.value === value;
        });
    });
    updateHeaderCloseVisibility(dialog, state);
    syncSaveButtonState(state);
  }
  var init_update_controls = __esm({
    "src/ui/dialog/update-controls.ts"() {
      "use strict";
      init_value_helpers();
      init_action_feedback();
      init_topbar();
    }
  });

  // src/ui/dialog/section-controls.ts
  function createSingleCB(keyWords, options, cbName, cbReadOnly = false) {
    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.setAttribute("cbType", "T");
    cb.name = cbName;
    cb.value = cbName;
    cb.checked = Boolean(readValue(options, cbName));
    const label = document.createElement("label");
    if (cbReadOnly) {
      cb.checked = true;
      cb.disabled = true;
      label.setAttribute("disabled", "disabled");
    }
    label.appendChild(cb);
    const labelValue = readValue(keyWords, cbName);
    if (labelValue) {
      label.appendChild(
        document.createTextNode(Array.isArray(labelValue) ? labelValue.join(", ") : labelValue)
      );
    } else if (["NF_SPONSORED", "GF_SPONSORED", "VF_SPONSORED", "MP_SPONSORED"].includes(cbName)) {
      label.appendChild(document.createTextNode(keyWords.SPONSORED));
    } else {
      label.appendChild(document.createTextNode(cbName));
    }
    const div = document.createElement("div");
    div.classList.add("cmf-row");
    div.appendChild(label);
    if (cbName === "NF_FRIEND_REQUESTS") {
      div.title = keyWords.DLG_FRIEND_REQUESTS_DESC;
      cb.setAttribute("aria-description", keyWords.DLG_FRIEND_REQUESTS_DESC);
    }
    return div;
  }
  function createMultipleCBs(keyWords, options, cbName, cbReadOnlyIdx = -1) {
    var _a;
    const arrElements = [];
    for (let i = 0; i < keyWords[cbName].length; i += 1) {
      const div = document.createElement("div");
      div.classList.add("cmf-row");
      const cbKeyWord = keyWords[cbName][i] || "";
      const cb = document.createElement("input");
      cb.type = "checkbox";
      cb.setAttribute("cbType", "M");
      cb.name = cbName;
      cb.value = String(i);
      cb.checked = ((_a = options[cbName]) == null ? void 0 : _a[i]) === "1";
      const label = document.createElement("label");
      if (i === cbReadOnlyIdx) {
        cb.checked = true;
        cb.disabled = true;
        label.setAttribute("disabled", "disabled");
      }
      label.appendChild(cb);
      label.appendChild(document.createTextNode(cbKeyWord));
      div.appendChild(label);
      arrElements.push(div);
    }
    return arrElements;
  }
  function createRB(options, rbName, rbValue, rbLabelText) {
    const div = document.createElement("div");
    div.classList.add("cmf-row");
    const rb = document.createElement("input");
    rb.type = "radio";
    rb.name = rbName;
    rb.value = rbValue;
    rb.checked = readValue(options, rbName) === rbValue;
    const label = document.createElement("label");
    label.appendChild(rb);
    label.appendChild(document.createTextNode(rbLabelText));
    div.appendChild(label);
    return div;
  }
  function createInput(options, inputName, inputLabel) {
    const div = document.createElement("div");
    div.classList.add("cmf-row");
    const input = document.createElement("input");
    input.type = "text";
    input.name = inputName;
    const inputValue = readValue(options, inputName);
    input.value = typeof inputValue === "string" ? inputValue : "";
    const label = document.createElement("label");
    label.appendChild(document.createTextNode(inputLabel));
    label.appendChild(document.createElement("br"));
    label.appendChild(input);
    div.appendChild(label);
    return div;
  }
  function checkInputNumber(event) {
    const el = event.target;
    if (!(el instanceof HTMLInputElement)) return;
    if (!(el instanceof HTMLInputElement)) return;
    if (el.value === "") {
      return;
    }
    const digitsValues = el.value.replace(/\D/g, "");
    el.value = digitsValues.length > 0 ? String(parseInt(digitsValues, 10)) : "";
  }
  function createCheckboxAndInput(keyWords, options, cbName, inputName) {
    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.setAttribute("cbType", "T");
    cb.name = cbName;
    cb.value = cbName;
    cb.checked = Boolean(readValue(options, cbName));
    const input = document.createElement("input");
    input.type = "text";
    input.name = inputName;
    const inputValue = readValue(options, inputName);
    input.value = typeof inputValue === "string" ? inputValue : "";
    input.placeholder = "1000";
    input.size = 6;
    input.addEventListener("input", checkInputNumber, false);
    const label = document.createElement("label");
    label.appendChild(cb);
    label.appendChild(document.createTextNode(`${readValue(keyWords, cbName)}: `));
    label.appendChild(input);
    const div = document.createElement("div");
    div.classList.add("cmf-row");
    div.appendChild(label);
    return div;
  }
  function createSelectLanguage(state, keyWords, translations2) {
    const div = document.createElement("div");
    div.classList.add("cmf-row");
    const select = document.createElement("select");
    select.name = "CMF_DIALOG_LANGUAGE";
    Object.entries(translations2).forEach(([languageCode, catalog24]) => {
      const elOption = document.createElement("option");
      elOption.value = languageCode;
      elOption.textContent = catalog24.CMF_DIALOG_LANGUAGE;
      if (languageCode === state.language) {
        elOption.setAttribute("selected", "");
      }
      select.appendChild(elOption);
    });
    const label = document.createElement("label");
    label.appendChild(document.createTextNode(`${keyWords.CMF_DIALOG_LANGUAGE_LABEL}:`));
    label.appendChild(document.createElement("br"));
    label.appendChild(select);
    div.appendChild(label);
    return div;
  }
  var init_section_controls = __esm({
    "src/ui/dialog/section-controls.ts"() {
      "use strict";
      init_value_helpers();
    }
  });

  // src/ui/dialog/section-content.ts
  function getKeyword(keyWords, translations2, key) {
    const value = readValue(keyWords, key);
    if (typeof value === "string" && value.trim() !== "") return value;
    const fallback = readValue(translations2.en, key);
    return typeof fallback === "string" ? fallback : "";
  }
  function appendTextWithLinks(container, template, links) {
    if (!container || !template) {
      return;
    }
    let remaining = template;
    while (remaining.length > 0) {
      let nextToken = null;
      let nextIndex = -1;
      for (const link of links) {
        const idx = remaining.indexOf(link.token);
        if (idx !== -1 && (nextIndex === -1 || idx < nextIndex)) {
          nextIndex = idx;
          nextToken = link;
        }
      }
      if (!nextToken) {
        container.appendChild(document.createTextNode(remaining));
        break;
      }
      if (nextIndex > 0) {
        container.appendChild(document.createTextNode(remaining.slice(0, nextIndex)));
      }
      const anchor = document.createElement("a");
      anchor.href = nextToken.href;
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
      anchor.textContent = nextToken.label;
      container.appendChild(anchor);
      remaining = remaining.slice(nextIndex + nextToken.token.length);
    }
  }
  function createLegend(state, title, subtitle, iconHTML = "") {
    const legend = document.createElement("legend");
    legend.classList.add("cmf-legend");
    if (title) {
      legend.dataset.cmfTitle = title;
    }
    if (subtitle) {
      legend.dataset.cmfSubtitle = subtitle;
    }
    const iconWrap = document.createElement("span");
    iconWrap.className = "cmf-legend-icon";
    iconWrap.innerHTML = iconHTML || state.iconLegendHTML;
    const textWrap = document.createElement("span");
    textWrap.className = "cmf-legend-text";
    const titleWrap = document.createElement("span");
    titleWrap.className = "cmf-legend-title";
    titleWrap.textContent = title || "";
    textWrap.appendChild(titleWrap);
    if (subtitle) {
      const subtitleWrap = document.createElement("span");
      subtitleWrap.className = "cmf-legend-subtext";
      subtitleWrap.textContent = subtitle;
      textWrap.appendChild(subtitleWrap);
    }
    legend.appendChild(iconWrap);
    legend.appendChild(textWrap);
    return legend;
  }
  function createTipsContent(keyWords, translations2) {
    const wrap = document.createElement("div");
    wrap.className = "cmf-tips-content";
    const maintainerText = getKeyword(keyWords, translations2, "DLG_TIPS_MAINTAINER");
    if (maintainerText) {
      const p = document.createElement("p");
      p.textContent = maintainerText;
      wrap.appendChild(p);
    }
    const linkLabels = {
      github: getKeyword(keyWords, translations2, "DLG_TIPS_LINK_REPO"),
      facebook: getKeyword(keyWords, translations2, "DLG_TIPS_LINK_FACEBOOK"),
      site: getKeyword(keyWords, translations2, "DLG_TIPS_LINK_SITE"),
      threads: getKeyword(keyWords, translations2, "DLG_TIPS_LINK_THREADS")
    };
    const linkMap = [
      {
        token: "{github}",
        label: linkLabels.github || "GitHub",
        href: "https://github.com/Artificial-Sweetener/facebook-clean-my-feeds"
      },
      {
        token: "{facebook}",
        label: linkLabels.facebook || "Facebook",
        href: "https://www.facebook.com/artificialsweetenerai"
      },
      {
        token: "{site}",
        label: linkLabels.site || "website",
        href: "https://artificialsweetener.ai"
      },
      {
        token: "{threads}",
        label: linkLabels.threads || "Bobbin Threads Filter",
        href: "https://github.com/Artificial-Sweetener/bobbin-threads-filter"
      }
    ];
    const starText = getKeyword(keyWords, translations2, "DLG_TIPS_STAR");
    if (starText) {
      const p = document.createElement("p");
      appendTextWithLinks(p, starText, linkMap);
      wrap.appendChild(p);
    }
    const threadsText = getKeyword(keyWords, translations2, "DLG_TIPS_THREADS");
    if (threadsText) {
      const p = document.createElement("p");
      appendTextWithLinks(p, threadsText, linkMap);
      wrap.appendChild(p);
    }
    const facebookText = getKeyword(keyWords, translations2, "DLG_TIPS_FACEBOOK");
    if (facebookText) {
      const p = document.createElement("p");
      appendTextWithLinks(p, facebookText, linkMap);
      wrap.appendChild(p);
    }
    const siteText = getKeyword(keyWords, translations2, "DLG_TIPS_SITE");
    if (siteText) {
      const p = document.createElement("p");
      appendTextWithLinks(p, siteText, linkMap);
      wrap.appendChild(p);
    }
    const creditsText = getKeyword(keyWords, translations2, "DLG_TIPS_CREDITS");
    if (creditsText) {
      const p = document.createElement("p");
      appendTextWithLinks(p, creditsText, [
        {
          token: "{zbluebugz}",
          label: "zbluebugz",
          href: "https://github.com/zbluebugz"
        },
        {
          token: "{trinhquocviet}",
          label: "trinhquocviet",
          href: "https://github.com/trinhquocviet"
        }
      ]);
      wrap.appendChild(p);
    }
    const thanksText = getKeyword(keyWords, translations2, "DLG_TIPS_THANKS");
    if (thanksText) {
      const p = document.createElement("p");
      p.textContent = thanksText;
      wrap.appendChild(p);
    }
    return wrap;
  }
  function wrapFieldsetBody(fieldset) {
    if (!fieldset) {
      return;
    }
    const existingBody = fieldset.querySelector(".cmf-section-body");
    if (existingBody) {
      return;
    }
    const legend = fieldset.querySelector("legend");
    const body = document.createElement("div");
    body.className = "cmf-section-body";
    const children = Array.from(fieldset.children);
    children.forEach((child) => {
      if (child === legend) {
        return;
      }
      body.appendChild(child);
    });
    fieldset.appendChild(body);
  }
  var init_section_content = __esm({
    "src/ui/dialog/section-content.ts"() {
      "use strict";
      init_value_helpers();
    }
  });

  // src/ui/dialog/sections.ts
  function buildDialogSections({
    state,
    options,
    keyWords,
    translations: translations2
  }) {
    const sections = [];
    const dialogSectionIcons = state.dialogSectionIcons || {};
    const iconFor = (key) => dialogSectionIcons[key] || state.iconLegendHTML;
    let fs = document.createElement("fieldset");
    let l = createLegend(
      state,
      getKeyword(keyWords, translations2, "DLG_NF"),
      getKeyword(keyWords, translations2, "DLG_NF_DESC"),
      iconFor("DLG_NF")
    );
    fs.appendChild(l);
    fs.appendChild(createSingleCB(keyWords, options, "NF_SPONSORED", false));
    const newsFeedOrder = [
      "NF_TABLIST_STORIES_REELS_ROOMS",
      "NF_STORIES",
      "NF_TOP_CARDS_PAGES",
      "NF_REELS_SHORT_VIDEOS",
      "NF_SHORT_REEL_VIDEO",
      "NF_FOLLOW",
      "NF_PARTICIPATE",
      "NF_PEOPLE_YOU_MAY_KNOW",
      "NF_FRIEND_REQUESTS",
      "NF_SUGGESTIONS",
      "NF_EVENTS_YOU_MAY_LIKE",
      "NF_SURVEY",
      "NF_PAID_PARTNERSHIP",
      "NF_SPONSORED_PAID",
      "NF_META_AI",
      "NF_META_AI_PROMPTS",
      "NF_AI_INFO_POSTS",
      "NF_AI_SIDE_PANELS",
      "NF_HIDE_VERIFIED_BADGE",
      "NF_FILTER_VERIFIED_BADGE",
      "NF_ANIMATED_GIFS_POSTS",
      "NF_ANIMATED_GIFS_PAUSE",
      "NF_SHARES",
      "NF_LIKES_MAXIMUM"
    ];
    const newsFeedKeys = Object.keys(keyWords).filter(
      (key) => key.startsWith("NF_") && !key.startsWith("NF_BLOCK")
    );
    const orderedNewsFeedKeys = [
      ...newsFeedOrder.filter((key) => newsFeedKeys.includes(key)),
      ...newsFeedKeys.filter((key) => !newsFeedOrder.includes(key) && key !== "NF_SPONSORED")
    ];
    orderedNewsFeedKeys.forEach((key) => {
      if (key.startsWith("NF_LIKES")) {
        if (key === "NF_LIKES_MAXIMUM") {
          fs.appendChild(createCheckboxAndInput(keyWords, options, key, "NF_LIKES_MAXIMUM_COUNT"));
        }
        return;
      }
      if (key !== "NF_SPONSORED") {
        fs.appendChild(createSingleCB(keyWords, options, key));
      }
    });
    l = document.createElement("strong");
    l.textContent = `${keyWords.DLG_BLOCK_TEXT_FILTER_TITLE}:`;
    fs.appendChild(l);
    createMultipleCBs(keyWords, options, "NF_BLOCKED_FEED", 0).forEach((el) => fs.appendChild(el));
    fs.appendChild(createSingleCB(keyWords, options, "NF_BLOCKED_ENABLED"));
    fs.appendChild(createSingleCB(keyWords, options, "NF_BLOCKED_RE"));
    let s = document.createElement("small");
    s.appendChild(document.createTextNode(keyWords.DLG_BLOCK_NEW_LINE));
    fs.appendChild(s);
    let ta = document.createElement("textarea");
    ta.name = "NF_BLOCKED_TEXT";
    ta.textContent = (options.NF_BLOCKED_TEXT || "").split(state.SEP).join("\n");
    fs.appendChild(ta);
    wrapFieldsetBody(fs);
    sections.push(fs);
    fs = document.createElement("fieldset");
    l = createLegend(
      state,
      getKeyword(keyWords, translations2, "DLG_GF"),
      getKeyword(keyWords, translations2, "DLG_GF_DESC"),
      iconFor("DLG_GF")
    );
    fs.appendChild(l);
    fs.appendChild(createSingleCB(keyWords, options, "GF_SPONSORED", false));
    Object.keys(keyWords).forEach((key) => {
      if (key.startsWith("GF_") && !key.startsWith("GF_BLOCK")) {
        fs.appendChild(createSingleCB(keyWords, options, key));
      }
    });
    l = document.createElement("strong");
    l.textContent = `${keyWords.DLG_BLOCK_TEXT_FILTER_TITLE}:`;
    fs.appendChild(l);
    createMultipleCBs(keyWords, options, "GF_BLOCKED_FEED", 1).forEach((el) => fs.appendChild(el));
    fs.appendChild(createSingleCB(keyWords, options, "GF_BLOCKED_ENABLED"));
    fs.appendChild(createSingleCB(keyWords, options, "GF_BLOCKED_RE"));
    s = document.createElement("small");
    s.appendChild(document.createTextNode(keyWords.DLG_BLOCK_NEW_LINE));
    fs.appendChild(s);
    ta = document.createElement("textarea");
    ta.name = "GF_BLOCKED_TEXT";
    ta.textContent = (options.GF_BLOCKED_TEXT || "").split(state.SEP).join("\n");
    fs.appendChild(ta);
    wrapFieldsetBody(fs);
    sections.push(fs);
    fs = document.createElement("fieldset");
    l = createLegend(
      state,
      getKeyword(keyWords, translations2, "DLG_MP"),
      getKeyword(keyWords, translations2, "DLG_MP_DESC"),
      iconFor("DLG_MP")
    );
    fs.appendChild(l);
    fs.appendChild(createSingleCB(keyWords, options, "MP_SPONSORED", false));
    l = document.createElement("strong");
    l.textContent = `${keyWords.DLG_BLOCK_TEXT_FILTER_TITLE}:`;
    fs.appendChild(l);
    createMultipleCBs(keyWords, options, "MP_BLOCKED_FEED", 0).forEach((el) => fs.appendChild(el));
    fs.appendChild(createSingleCB(keyWords, options, "MP_BLOCKED_ENABLED"));
    fs.appendChild(createSingleCB(keyWords, options, "MP_BLOCKED_RE"));
    l = document.createElement("strong");
    l.textContent = "Prices: ";
    fs.appendChild(l);
    s = document.createElement("small");
    s.appendChild(document.createTextNode(keyWords.DLG_BLOCK_NEW_LINE));
    fs.appendChild(s);
    ta = document.createElement("textarea");
    ta.name = "MP_BLOCKED_TEXT";
    ta.textContent = (options.MP_BLOCKED_TEXT || "").split(state.SEP).join("\n");
    fs.appendChild(ta);
    l = document.createElement("strong");
    l.textContent = "Description: ";
    fs.appendChild(l);
    s = document.createElement("small");
    s.appendChild(document.createTextNode(keyWords.DLG_BLOCK_NEW_LINE));
    fs.appendChild(s);
    ta = document.createElement("textarea");
    ta.name = "MP_BLOCKED_TEXT_DESCRIPTION";
    ta.textContent = (options.MP_BLOCKED_TEXT_DESCRIPTION || "").split(state.SEP).join("\n");
    fs.appendChild(ta);
    wrapFieldsetBody(fs);
    sections.push(fs);
    fs = document.createElement("fieldset");
    l = createLegend(
      state,
      getKeyword(keyWords, translations2, "DLG_VF"),
      getKeyword(keyWords, translations2, "DLG_VF_DESC"),
      iconFor("DLG_VF")
    );
    fs.appendChild(l);
    fs.appendChild(createSingleCB(keyWords, options, "VF_SPONSORED", false));
    Object.keys(keyWords).forEach((key) => {
      if (key.startsWith("VF_") && !key.startsWith("VF_BLOCK")) {
        fs.appendChild(createSingleCB(keyWords, options, key));
      }
    });
    l = document.createElement("strong");
    l.textContent = `${keyWords.DLG_BLOCK_TEXT_FILTER_TITLE}:`;
    fs.appendChild(l);
    createMultipleCBs(keyWords, options, "VF_BLOCKED_FEED", 2).forEach((el) => fs.appendChild(el));
    fs.appendChild(createSingleCB(keyWords, options, "VF_BLOCKED_ENABLED"));
    fs.appendChild(createSingleCB(keyWords, options, "VF_BLOCKED_RE"));
    s = document.createElement("small");
    s.appendChild(document.createTextNode(keyWords.DLG_BLOCK_NEW_LINE));
    fs.appendChild(s);
    ta = document.createElement("textarea");
    ta.name = "VF_BLOCKED_TEXT";
    ta.textContent = (options.VF_BLOCKED_TEXT || "").split(state.SEP).join("\n");
    fs.appendChild(ta);
    wrapFieldsetBody(fs);
    sections.push(fs);
    fs = document.createElement("fieldset");
    l = createLegend(
      state,
      getKeyword(keyWords, translations2, "DLG_PP"),
      getKeyword(keyWords, translations2, "DLG_PP_DESC"),
      iconFor("DLG_PP")
    );
    fs.appendChild(l);
    Object.keys(keyWords).forEach((key) => {
      if (key.startsWith("PP_") && !key.startsWith("PP_BLOCK")) {
        fs.appendChild(createSingleCB(keyWords, options, key));
      }
    });
    l = document.createElement("strong");
    l.textContent = `${keyWords.DLG_BLOCK_TEXT_FILTER_TITLE}:`;
    fs.appendChild(l);
    createMultipleCBs(keyWords, options, "PP_BLOCKED_FEED", 0).forEach((el) => fs.appendChild(el));
    fs.appendChild(createSingleCB(keyWords, options, "PP_BLOCKED_ENABLED"));
    fs.appendChild(createSingleCB(keyWords, options, "PP_BLOCKED_RE"));
    s = document.createElement("small");
    s.appendChild(document.createTextNode(keyWords.DLG_BLOCK_NEW_LINE));
    fs.appendChild(s);
    ta = document.createElement("textarea");
    ta.name = "PP_BLOCKED_TEXT";
    ta.textContent = (options.PP_BLOCKED_TEXT || "").split(state.SEP).join("\n");
    fs.appendChild(ta);
    wrapFieldsetBody(fs);
    sections.push(fs);
    fs = document.createElement("fieldset");
    l = createLegend(
      state,
      getKeyword(keyWords, translations2, "DLG_OTHER"),
      getKeyword(keyWords, translations2, "DLG_OTHER_DESC"),
      iconFor("DLG_OTHER")
    );
    fs.appendChild(l);
    Object.keys(keyWords).forEach((key) => {
      if (key.startsWith("OTHER_INFO")) {
        fs.appendChild(createSingleCB(keyWords, options, key));
      }
    });
    wrapFieldsetBody(fs);
    sections.push(fs);
    fs = document.createElement("fieldset");
    l = createLegend(
      state,
      getKeyword(keyWords, translations2, "REELS_TITLE"),
      getKeyword(keyWords, translations2, "DLG_REELS_DESC"),
      iconFor("REELS_TITLE")
    );
    fs.appendChild(l);
    fs.appendChild(createSingleCB(keyWords, options, "REELS_CONTROLS", false));
    fs.appendChild(createSingleCB(keyWords, options, "REELS_DISABLE_LOOPING", false));
    wrapFieldsetBody(fs);
    sections.push(fs);
    fs = document.createElement("fieldset");
    l = createLegend(
      state,
      getKeyword(keyWords, translations2, "DLG_PREFERENCES"),
      getKeyword(keyWords, translations2, "DLG_PREFERENCES_DESC"),
      iconFor("DLG_PREFERENCES")
    );
    fs.appendChild(l);
    fs.appendChild(createSelectLanguage(state, keyWords, translations2));
    s = document.createElement("span");
    s.appendChild(document.createTextNode(`${keyWords.CMF_BTN_LOCATION}:`));
    fs.appendChild(s);
    const len = keyWords.CMF_BTN_OPTION.length;
    for (let i = 0; i < len; i += 1) {
      fs.appendChild(
        createRB(options, "CMF_BTN_OPTION", i.toString(), keyWords.CMF_BTN_OPTION[i] || "")
      );
    }
    s = document.createElement("span");
    s.appendChild(document.createTextNode(`${keyWords.CMF_DIALOG_LOCATION}:`));
    fs.appendChild(s);
    fs.appendChild(createRB(options, "CMF_DIALOG_OPTION", "0", keyWords.CMF_DIALOG_OPTION[0]));
    fs.appendChild(createRB(options, "CMF_DIALOG_OPTION", "1", keyWords.CMF_DIALOG_OPTION[1]));
    fs.appendChild(createInput(options, "CMF_BORDER_COLOUR", `${keyWords.CMF_BORDER_COLOUR}:`));
    s = document.createElement("span");
    s.className = "cmf-tips-content";
    s.appendChild(document.createTextNode(`${keyWords.DLG_VERBOSITY_CAPTION}:`));
    fs.appendChild(s);
    fs.appendChild(createRB(options, "VERBOSITY_LEVEL", "0", `${keyWords.VERBOSITY_MESSAGE[0]}`));
    fs.appendChild(
      createRB(options, "VERBOSITY_LEVEL", "1", `${keyWords.VERBOSITY_MESSAGE[1]}______`)
    );
    fs.appendChild(createRB(options, "VERBOSITY_LEVEL", "2", `${keyWords.VERBOSITY_MESSAGE[3]}`));
    fs.appendChild(
      createInput(options, "VERBOSITY_MESSAGE_COLOUR", `${keyWords.VERBOSITY_MESSAGE_COLOUR}:`)
    );
    fs.appendChild(
      createInput(options, "VERBOSITY_MESSAGE_BG_COLOUR", `${keyWords.VERBOSITY_MESSAGE_BG_COLOUR}:`)
    );
    fs.appendChild(createSingleCB(keyWords, options, "VERBOSITY_DEBUG"));
    wrapFieldsetBody(fs);
    sections.push(fs);
    fs = document.createElement("fieldset");
    l = createLegend(
      state,
      getKeyword(keyWords, translations2, "DLG_REPORT_BUG"),
      getKeyword(keyWords, translations2, "DLG_REPORT_BUG_DESC"),
      iconFor("DLG_REPORT_BUG")
    );
    fs.appendChild(l);
    s = document.createElement("span");
    s.className = "cmf-report-notice";
    s.appendChild(
      document.createTextNode(getKeyword(keyWords, translations2, "DLG_REPORT_BUG_NOTICE"))
    );
    fs.appendChild(s);
    const reportActions = document.createElement("div");
    reportActions.className = "cmf-report-actions";
    const btnGenerate = document.createElement("button");
    btnGenerate.type = "button";
    btnGenerate.id = "BTNReportGenerate";
    btnGenerate.textContent = getKeyword(keyWords, translations2, "DLG_REPORT_BUG_GENERATE");
    reportActions.appendChild(btnGenerate);
    const btnCopy = document.createElement("button");
    btnCopy.type = "button";
    btnCopy.id = "BTNReportCopy";
    btnCopy.textContent = getKeyword(keyWords, translations2, "DLG_REPORT_BUG_COPY");
    reportActions.appendChild(btnCopy);
    const btnOpen = document.createElement("button");
    btnOpen.type = "button";
    btnOpen.id = "BTNReportOpenIssues";
    btnOpen.textContent = getKeyword(keyWords, translations2, "DLG_REPORT_BUG_OPEN_ISSUES");
    reportActions.appendChild(btnOpen);
    fs.appendChild(reportActions);
    const reportStatus = document.createElement("div");
    reportStatus.className = "cmf-report-status";
    fs.appendChild(reportStatus);
    const reportOutput = document.createElement("textarea");
    reportOutput.className = "cmf-report-output";
    reportOutput.readOnly = true;
    reportOutput.rows = 6;
    fs.appendChild(reportOutput);
    wrapFieldsetBody(fs);
    sections.push(fs);
    fs = document.createElement("fieldset");
    l = createLegend(
      state,
      getKeyword(keyWords, translations2, "DLG_TIPS"),
      getKeyword(keyWords, translations2, "DLG_TIPS_DESC"),
      iconFor("DLG_TIPS")
    );
    fs.appendChild(l);
    fs.appendChild(createTipsContent(keyWords, translations2));
    wrapFieldsetBody(fs);
    sections.push(fs);
    return sections;
  }
  var init_sections = __esm({
    "src/ui/dialog/sections.ts"() {
      "use strict";
      init_section_controls();
      init_section_content();
    }
  });

  // src/ui/dialog/render.ts
  function buildDialog({ state, keyWords }, handlers, languageChanged = false) {
    var _a, _b, _c, _d, _e, _f, _g;
    if (!state || !keyWords || !document.body) {
      return null;
    }
    (_a = state.dialogContentLifecycle) == null ? void 0 : _a.dispose();
    const contentLifecycle = new UiLifecycle();
    state.dialogContentLifecycle = contentLifecycle;
    (_b = state.dialogLifecycle) == null ? void 0 : _b.add(() => contentLifecycle.dispose());
    const langEntry = getTranslation(state.language);
    const localizedSearch = langEntry ? readValue(langEntry, "DLG_SEARCH_SETTINGS") : void 0;
    const searchLabel = typeof localizedSearch === "string" && localizedSearch ? localizedSearch : "Search Clean My Feeds";
    const direction = langEntry ? langEntry.LANGUAGE_DIRECTION : "ltr";
    let dlg;
    let cnt;
    if (!languageChanged) {
      dlg = document.createElement("div");
      dlg.id = "fbcmf";
      dlg.className = "fb-cmf";
      const hdr = document.createElement("header");
      const hdr1 = document.createElement("div");
      hdr1.className = "fb-cmf-icon";
      hdr1.innerHTML = state.iconDialogHeaderHTML;
      const hdr22 = document.createElement("div");
      hdr22.className = "fb-cmf-title";
      const hdr3 = document.createElement("div");
      hdr3.className = "fb-cmf-close";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.innerHTML = state.iconClose;
      (_c = state.dialogLifecycle) == null ? void 0 : _c.listen(btn, "click", () => toggleDialog(state), false);
      hdr3.appendChild(btn);
      hdr.appendChild(hdr1);
      hdr.appendChild(hdr22);
      hdr.appendChild(hdr3);
      dlg.appendChild(hdr);
      updateHeaderCloseVisibility(dlg, state);
      cnt = document.createElement("div");
      cnt.classList.add("content");
    } else {
      const existingDialog = document.getElementById("fbcmf");
      if (!existingDialog) return null;
      dlg = existingDialog;
      const hdr22 = dlg.querySelector("header .fb-cmf-title");
      if (!hdr22) return null;
      while (hdr22.firstChild) {
        hdr22.removeChild(hdr22.firstChild);
      }
      hdr22.classList.remove("fb-cmf-lang-1");
      hdr22.classList.remove("fb-cmf-lang-2");
      const existingContent = dlg.querySelector(".content");
      if (!existingContent) return null;
      cnt = existingContent;
      while (cnt.firstChild) {
        cnt.removeChild(cnt.firstChild);
      }
      updateHeaderCloseVisibility(dlg, state);
    }
    dlg.setAttribute("dir", direction);
    const closeButton = dlg.querySelector(".fb-cmf-close button");
    if (closeButton) {
      const closeLabel = keyWords.DLG_BUTTONS[1] || "Close";
      closeButton.setAttribute("aria-label", closeLabel);
      closeButton.title = closeLabel;
    }
    const hdr2 = dlg.querySelector(".fb-cmf-title");
    if (!hdr2) return null;
    const htxt = document.createElement("div");
    const gm = typeof globalThis !== "undefined" ? globalThis.GM : void 0;
    const scriptVersion = gm && gm.info && gm.info.script && gm.info.script.version ? gm.info.script.version : "";
    htxt.textContent = `${translations.en.DLG_TITLE}${scriptVersion ? ` version ${scriptVersion}` : ""}`;
    hdr2.appendChild(htxt);
    if (state.language !== "en") {
      const stxt = document.createElement("small");
      stxt.textContent = `(${keyWords.DLG_TITLE})`;
      hdr2.appendChild(stxt);
      hdr2.classList.add("fb-cmf-lang-2");
    } else {
      hdr2.classList.add("fb-cmf-lang-1");
    }
    const sections = buildDialogSections({
      state,
      options: state.options,
      keyWords,
      translations
    });
    const searchRow = document.createElement("div");
    searchRow.className = "fb-cmf-search";
    const searchIcon = document.createElement("div");
    searchIcon.className = "fb-cmf-search-icon";
    searchIcon.innerHTML = state.iconDialogSearchHTML;
    const searchInput = document.createElement("input");
    searchInput.type = "text";
    searchInput.setAttribute("aria-label", searchLabel);
    searchInput.setAttribute("placeholder", searchLabel);
    searchRow.appendChild(searchIcon);
    searchRow.appendChild(searchInput);
    cnt.appendChild(searchRow);
    sections.forEach((section) => cnt.appendChild(section));
    if (!languageChanged) {
      const body = document.createElement("div");
      body.className = "fb-cmf-body";
      const mainColumn = document.createElement("div");
      mainColumn.className = "fb-cmf-main";
      mainColumn.appendChild(cnt);
      const footer = document.createElement("footer");
      const dialogFooterIcons = state.dialogFooterIcons || {};
      const baseTooltips = Array.isArray(keyWords.DLG_BUTTON_TOOLTIPS) ? keyWords.DLG_BUTTON_TOOLTIPS : translations.en.DLG_BUTTON_TOOLTIPS;
      const tooltips = Array.isArray(baseTooltips) && baseTooltips.length >= 4 ? baseTooltips : translations.en.DLG_BUTTON_TOOLTIPS;
      const buttonDefinitions = [
        {
          id: "BTNSave",
          text: keyWords.DLG_BUTTONS[0],
          handler: handlers.saveUserOptions,
          tooltipIndex: 0
        },
        {
          id: "BTNExport",
          text: keyWords.DLG_BUTTONS[2],
          handler: handlers.exportUserOptions,
          tooltipIndex: 1
        },
        { id: "BTNImport", text: keyWords.DLG_BUTTONS[3], handler: null, tooltipIndex: 2 },
        {
          id: "BTNReset",
          text: keyWords.DLG_BUTTONS[4],
          handler: handlers.resetUserOptions,
          tooltipIndex: 3
        }
      ];
      buttonDefinitions.forEach((def) => {
        var _a2;
        const buttonEl = document.createElement("button");
        buttonEl.type = "button";
        buttonEl.setAttribute("id", def.id);
        buttonEl.classList.add("cmf-action");
        const iconWrap = document.createElement("span");
        iconWrap.className = "cmf-action-icon";
        iconWrap.innerHTML = dialogFooterIcons[def.id] || state.iconDialogFooterHTML;
        const textWrap = document.createElement("span");
        textWrap.className = "cmf-action-text";
        textWrap.textContent = def.text;
        buttonEl.appendChild(iconWrap);
        buttonEl.appendChild(textWrap);
        if (tooltips[def.tooltipIndex]) {
          buttonEl.title = tooltips[def.tooltipIndex] || "";
        }
        if (typeof def.handler === "function") {
          (_a2 = state.dialogLifecycle) == null ? void 0 : _a2.listen(
            buttonEl,
            "click",
            (event) => {
              var _a3;
              const pending = (_a3 = def.handler) == null ? void 0 : _a3.call(def, event);
              if (pending)
                void pending.catch(() => {
                });
            },
            false
          );
        }
        footer.appendChild(buttonEl);
      });
      const fileImport = document.createElement("input");
      fileImport.setAttribute("type", "file");
      fileImport.setAttribute("id", `FI${postAtt}`);
      fileImport.classList.add("fileInput");
      footer.appendChild(fileImport);
      const sideColumn = document.createElement("div");
      sideColumn.className = "fb-cmf-side";
      sideColumn.appendChild(footer);
      body.appendChild(mainColumn);
      body.appendChild(sideColumn);
      dlg.appendChild(body);
      document.body.appendChild(dlg);
      const fileInput = fileImport;
      (_d = state.dialogLifecycle) == null ? void 0 : _d.listen(fileInput, "change", handlers.importUserOptions, false);
      const btnImport = document.getElementById("BTNImport");
      if (btnImport)
        (_e = state.dialogLifecycle) == null ? void 0 : _e.listen(
          btnImport,
          "click",
          () => {
            fileInput.click();
          },
          false
        );
    } else {
      const footer = dlg.querySelector("footer");
      if (!footer) return null;
      const baseTooltips = Array.isArray(keyWords.DLG_BUTTON_TOOLTIPS) ? keyWords.DLG_BUTTON_TOOLTIPS : translations.en.DLG_BUTTON_TOOLTIPS;
      const tooltips = Array.isArray(baseTooltips) && baseTooltips.length >= 4 ? baseTooltips : translations.en.DLG_BUTTON_TOOLTIPS;
      let btn = footer.querySelector("#BTNSave");
      let textEl = btn ? btn.querySelector(".cmf-action-text") : null;
      if (textEl) {
        textEl.textContent = keyWords.DLG_BUTTONS[0];
      } else if (btn) {
        btn.textContent = keyWords.DLG_BUTTONS[0];
      }
      if (btn && tooltips[0]) {
        btn.title = tooltips[0];
      }
      btn = footer.querySelector("#BTNExport");
      textEl = btn ? btn.querySelector(".cmf-action-text") : null;
      if (textEl) {
        textEl.textContent = keyWords.DLG_BUTTONS[2];
      } else if (btn) {
        btn.textContent = keyWords.DLG_BUTTONS[2];
      }
      if (btn && tooltips[1]) {
        btn.title = tooltips[1];
      }
      btn = footer.querySelector("#BTNImport");
      textEl = btn ? btn.querySelector(".cmf-action-text") : null;
      if (textEl) {
        textEl.textContent = keyWords.DLG_BUTTONS[3];
      } else if (btn) {
        btn.textContent = keyWords.DLG_BUTTONS[3];
      }
      if (btn && tooltips[2]) {
        btn.title = tooltips[2];
      }
      btn = footer.querySelector("#BTNReset");
      textEl = btn ? btn.querySelector(".cmf-action-text") : null;
      if (textEl) {
        textEl.textContent = keyWords.DLG_BUTTONS[4];
      } else if (btn) {
        btn.textContent = keyWords.DLG_BUTTONS[4];
      }
      if (btn && tooltips[3]) {
        btn.title = tooltips[3];
      }
      addLegendEvents();
    }
    addLegendEvents();
    updateLegendWidths(dlg);
    addSearchEvents(state);
    const content = dlg.querySelector(".content");
    if (content && !content.dataset.cmfDirtyWatch) {
      content.dataset.cmfDirtyWatch = "1";
      (_f = state.dialogLifecycle) == null ? void 0 : _f.listen(content, "input", () => syncSaveButtonState(state), true);
      (_g = state.dialogLifecycle) == null ? void 0 : _g.listen(content, "change", () => syncSaveButtonState(state), true);
    }
    syncSaveButtonState(state);
    return dlg;
  }
  var init_render = __esm({
    "src/ui/dialog/render.ts"() {
      "use strict";
      init_lifecycle();
      init_i18n();
      init_value_helpers();
      init_attributes();
      init_sections();
      init_topbar();
      init_search3();
      init_action_feedback();
    }
  });

  // src/ui/reporting/report-controls.ts
  function initReportBug(context, capabilities) {
    const dialog = document.getElementById("fbcmf");
    if (!dialog) {
      return;
    }
    const btnGenerate = dialog.querySelector("#BTNReportGenerate");
    const btnCopy = dialog.querySelector("#BTNReportCopy");
    const btnOpenIssues = dialog.querySelector("#BTNReportOpenIssues");
    const statusEl = dialog.querySelector(".cmf-report-status");
    const outputEl = dialog.querySelector(".cmf-report-output");
    if (!btnGenerate || !btnCopy || !btnOpenIssues || !statusEl || !outputEl) {
      return;
    }
    const { state, keyWords } = context;
    if (btnGenerate.dataset.cmfReportInit === "1") return;
    btnGenerate.dataset.cmfReportInit = "1";
    const lifecycle = state.dialogContentLifecycle || state.dialogLifecycle;
    const setStatus = (key) => {
      if (!keyWords || !keyWords[key]) {
        statusEl.textContent = "";
        return;
      }
      const value = keyWords[key];
      statusEl.textContent = typeof value === "string" ? value : "";
    };
    let pending = null;
    const ensureReport = async () => {
      if (state && typeof state.cmfReportText === "string" && state.cmfReportText.length > 0) {
        return state.cmfReportText;
      }
      if (pending) return pending;
      pending = Promise.resolve().then(() => capabilities.buildReport()).then(({ text }) => {
        if (!outputEl.isConnected || lifecycle && !lifecycle.active) return "";
        if (state) {
          state.cmfReportText = text;
        }
        outputEl.value = text;
        outputEl.classList.add("cmf-report-output--visible");
        setStatus("DLG_REPORT_BUG_STATUS_READY");
        const fieldset = outputEl.closest("fieldset");
        if (fieldset && fieldset.classList.contains("cmf-visible")) {
          updateFieldsetState(fieldset, true, { animateHeight: false });
        }
        return text;
      }).catch(() => {
        setStatus("DLG_REPORT_BUG_STATUS_FAILED");
        return "";
      }).finally(() => {
        pending = null;
        btnGenerate.disabled = false;
      });
      btnGenerate.disabled = true;
      return pending;
    };
    lifecycle == null ? void 0 : lifecycle.listen(btnGenerate, "click", () => {
      if (state) {
        state.cmfReportText = "";
      }
      void ensureReport();
    });
    lifecycle == null ? void 0 : lifecycle.listen(btnCopy, "click", async () => {
      const reportText = await ensureReport();
      if (!reportText) {
        setStatus("DLG_REPORT_BUG_STATUS_FAILED");
        return;
      }
      try {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
          await navigator.clipboard.writeText(reportText);
        } else {
          outputEl.focus();
          outputEl.select();
          document.execCommand("copy");
        }
        setStatus("DLG_REPORT_BUG_STATUS_COPIED");
      } catch (e) {
        setStatus("DLG_REPORT_BUG_STATUS_FAILED");
      }
    });
    lifecycle == null ? void 0 : lifecycle.listen(btnOpenIssues, "click", () => {
      const url = capabilities.getSupportUrl();
      if (url) {
        window.open(url, "_blank");
      }
    });
  }
  var init_report_controls = __esm({
    "src/ui/reporting/report-controls.ts"() {
      "use strict";
      init_search3();
    }
  });

  // src/ui/dialog/import-export.ts
  function exportUserOptions(state) {
    const lifecycle = state.dialogLifecycle;
    if (lifecycle && !lifecycle.active) return;
    const link = document.createElement("a");
    const url = window.URL.createObjectURL(
      new Blob([JSON.stringify(state.options)], { type: "text/plain" })
    );
    let released = false;
    let timeout;
    const release = () => {
      if (released) return;
      released = true;
      if (timeout !== void 0) clearTimeout(timeout);
      lifecycle == null ? void 0 : lifecycle.remove(release);
      window.URL.revokeObjectURL(url);
    };
    lifecycle == null ? void 0 : lifecycle.add(release);
    try {
      link.href = url;
      link.download = "fb - clean my feeds - settings.json";
      link.click();
    } finally {
      link.remove();
      if (!released) timeout = setTimeout(release, 0);
    }
    triggerActionFeedback(state, "BTNExport", "cmf-action--confirm-green");
  }
  function importUserOptions(event, save, state, lifecycle) {
    var _a;
    const target = event.target;
    const file = target instanceof HTMLInputElement ? (_a = target.files) == null ? void 0 : _a[0] : void 0;
    if (!file || lifecycle && !lifecycle.active) return;
    const reader = new FileReader();
    let settled = false;
    const release = () => {
      if (settled) return;
      settled = true;
      reader.onload = null;
      reader.onerror = null;
      reader.onabort = null;
      lifecycle == null ? void 0 : lifecycle.remove(release);
      if (reader.readyState === FileReader.LOADING) reader.abort();
    };
    lifecycle == null ? void 0 : lifecycle.add(release);
    reader.onload = () => {
      if (settled) return;
      const result = reader.result;
      release();
      if (lifecycle && !lifecycle.active) return;
      try {
        if (typeof result !== "string") return;
        const parsed = JSON.parse(result);
        if (!isPlainObject(parsed)) return;
        const required = ["NF_SPONSORED", "GF_SPONSORED", "VF_SPONSORED", "MP_SPONSORED"];
        if (!required.every((key) => Object.prototype.hasOwnProperty.call(parsed, key))) return;
        void save(parsed).then(() => {
          if (lifecycle && !lifecycle.active) return;
          updateDialog(state);
          triggerActionFeedback(state, "BTNImport", "cmf-action--confirm-green");
        }).catch(() => {
        });
      } catch (e) {
      }
    };
    reader.onerror = release;
    reader.onabort = release;
    try {
      reader.readAsText(file);
    } catch (e) {
      release();
    }
  }
  var init_import_export = __esm({
    "src/ui/dialog/import-export.ts"() {
      "use strict";
      init_update_controls();
      init_action_feedback();
      init_form_state();
    }
  });

  // src/ui/dialog/dialog.ts
  function initDialog(context, capabilities) {
    var _a;
    if (!context || !capabilities) return null;
    const { state } = context;
    (_a = state.destroyDialog) == null ? void 0 : _a.call(state);
    const lifecycle = new UiLifecycle();
    state.dialogLifecycle = lifecycle;
    let ownedDialog = null;
    const destroyDialog = () => {
      if (!lifecycle.active) return;
      lifecycle.dispose();
      ownedDialog == null ? void 0 : ownedDialog.remove();
      if (state.dialogLifecycle === lifecycle) {
        destroyToggleButton(state);
        if (state.saveFeedbackTimeoutId !== null) clearTimeout(state.saveFeedbackTimeoutId);
        state.saveFeedbackTimeoutId = null;
        state.syncDialogSearch = null;
        state.cmfReportText = "";
        delete state.cmfOutsideClickInit;
        delete state.cmfTopbarSyncInit;
        delete state.cmfTopbarSyncPending;
        state.dialogLifecycle = null;
        state.dialogContentLifecycle = null;
        state.destroyDialog = null;
      }
    };
    state.destroyDialog = destroyDialog;
    const save = async (pending, source, hadChanges = false) => {
      if (!lifecycle.active) return;
      const clean = pruneDialogOptions(
        pending != null ? pending : { ...state.options },
        document.getElementById("fbcmf")
      );
      clearRegexErrors(document.getElementById("fbcmf"));
      let result;
      try {
        result = await capabilities.saveOptions(clean, source);
      } catch (error) {
        if (error instanceof InvalidRegexOptionsError) {
          if (lifecycle.active) {
            const newerDraft = source === "dialog" && !deepEqual(collectDialogOptions(state), clean);
            if (!newerDraft)
              showRegexErrors(
                context,
                error.issues,
                source === "file" ? "import" : source === "reset" ? "reset" : "draft"
              );
          }
          if (source === "dialog") return;
        }
        throw error;
      }
      if (!lifecycle.active) return;
      const latestDraft = source === "dialog" ? collectDialogOptions(state) : null;
      const hasNewerEdits = latestDraft !== null && !deepEqual(latestDraft, clean);
      if (result.languageChanged) {
        buildDialog(context, handlers, true);
        initReportBug(context, capabilities);
        if (hasNewerEdits && latestDraft) updateDialog(state, latestDraft);
      }
      if (result.buttonLocationChanged) mountToggleButton(state, context.keyWords);
      updateHeaderCloseVisibility(document.getElementById("fbcmf"), state);
      if (source === "dialog") {
        syncSaveButtonState(state);
        if (hadChanges && !hasNewerEdits)
          triggerActionFeedback(state, "BTNSave", "cmf-action--confirm-blue");
      }
    };
    const handlers = {
      destroyDialog,
      /** Validate dependent controls before passing draft options to the application service. */
      async saveUserOptions(_event, source = "dialog") {
        if (!lifecycle.active) return;
        if (source !== "dialog") return save(null, source);
        const dialog = document.getElementById("fbcmf");
        if (!dialog) return;
        const limit = dialog.querySelector('input[name="NF_LIKES_MAXIMUM"]');
        const count = dialog.querySelector('input[name="NF_LIKES_MAXIMUM_COUNT"]');
        if ((limit == null ? void 0 : limit.checked) && count && count.value.length === 0) {
          alert(`${context.keyWords.NF_LIKES_MAXIMUM}?`);
          count.focus();
          return;
        }
        const pending = collectDialogOptions(state);
        if (pending) await save(pending, source, !deepEqual(pending, state.options));
      },
      /** Download the current live options without persisting an unsubmitted draft. */
      exportUserOptions: () => {
        if (lifecycle.active) exportUserOptions(state);
      },
      /** Route validated imported data through the same save workflow as dialog edits. */
      importUserOptions: (event) => {
        if (lifecycle.active)
          importUserOptions(event, (pending) => save(pending, "file"), state, lifecycle);
      },
      /** Clear stored settings and rehydrate existing supported values with a reset language preference. */
      resetUserOptions: () => {
        if (!lifecycle.active) return;
        void capabilities.resetOptions().then(() => save(null, "reset")).then(() => {
          if (lifecycle.active) updateDialog(state);
        }).catch((error) => {
          if (error instanceof InvalidRegexOptionsError && lifecycle.active)
            showRegexErrors(context, error.issues, "reset");
        });
      }
    };
    const runInit = () => {
      if (!lifecycle.active) return;
      if (!document.body) {
        lifecycle.defer(runInit, 50);
        return;
      }
      mountToggleButton(state, context.keyWords);
      ownedDialog = buildDialog(context, handlers);
      initReportBug(context, capabilities);
      addLegendEvents();
      const dialog = document.getElementById("fbcmf");
      if (dialog && !dialog.dataset.cmfToggleSync) {
        dialog.dataset.cmfToggleSync = "1";
        syncToggleButtonOpenState(state);
        if (typeof MutationObserver !== "undefined") {
          lifecycle.observe(
            dialog,
            { attributes: true, attributeFilter: [state.showAtt] },
            () => syncToggleButtonOpenState(state)
          );
        }
      }
      setupTopbarMenuSync(state);
      setupOutsideClickClose(state);
      if (dialog) {
        lifecycle.listen(dialog, "input", () => clearRegexErrors(dialog));
        lifecycle.listen(dialog, "change", () => clearRegexErrors(dialog));
      }
      showRegexErrors(context, getRegexValidationIssues(state.options), "stored");
    };
    runInit();
    return handlers;
  }
  var init_dialog = __esm({
    "src/ui/dialog/dialog.ts"() {
      "use strict";
      init_regex_validation();
      init_regex_errors();
      init_lifecycle();
      init_toggle_button();
      init_update_controls();
      init_form_state();
      init_action_feedback();
      init_render();
      init_search3();
      init_topbar();
      init_report_controls();
      init_import_export();
      init_topbar();
      init_update_controls();
    }
  });

  // src/ui/icon-html.ts
  function buildIconHTML(markup, extraClassName = "") {
    const classes = ["cmf-icon"];
    if (/^[a-zA-Z][a-zA-Z0-9_-]*$/.test(extraClassName)) classes.push(extraClassName);
    const decorativeSvg = markup.replace("<svg", '<svg aria-hidden="true" focusable="false"');
    return `<span class="${classes.join(" ")}" aria-hidden="true">${decorativeSvg}</span>`;
  }
  var init_icon_html = __esm({
    "src/ui/icon-html.ts"() {
      "use strict";
    }
  });

  // src/res/about.svg
  var about_default;
  var init_about = __esm({
    "src/res/about.svg"() {
      about_default = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" color="#1f2328">\n  \n  <g transform="translate(1.17853 5.47207) scale(0.98138)">\n    <g fill="currentColor" transform="scale(.0950965824665676)">\n        <path d="M82 145C139 128 171 100 205 79 218 71 227 67 241 73 283 91 328 116 361 139 384 154 393 176 406 201L452 291Q458 301 451 306C430 317 390 328 354 335 356 303 351 284 339 278 323 268 294 284 271 300L256 312Q238 313 230 320L220 317Q217 316 220 309L244 242C248 229 270 215 287 202L315 182C289 187 269 202 250 216L255 153C246 166 242 183 238 198 224 178 214 153 212 128 201 141 196 160 181 173 161 193 139 195 117 188 94 182 78 171 72 161Q67 152 82 145Z"/>\n        <path d="M355 347C397 339 436 329 462 315Q464 314 466 318L478 345Q481 352 476 357C458 374 399 389 352 398 355 378 348 360 352 350Z"/>\n        <path d="M111 420C64 432 28 443 31 459 35 480 115 494 201 498 331 502 459 474 563 424 606 403 631 376 630 365 629 348 565 342 497 346L519 362C447 386 389 406 335 421 346 442 317 440 300 445 286 468 269 470 255 444L244 426 210 432C196 456 178 474 165 472 153 470 151 454 144 450 122 452 102 453 81 447 97 443 112 436 122 429Z"/>\n        <path d="M131 295C151 293 181 305 200 320 188 326 185 337 183 346 172 343 160 344 152 348 162 352 177 353 185 361 188 369 191 377 194 383L153 404C128 418 121 410 121 396 118 377 124 364 122 349 119 332 112 298 131 295Z"/>\n        <path d="M269 318C289 302 316 287 329 287 346 285 343 323 340 341 335 361 341 377 339 395 338 406 334 410 327 410 327 396 310 396 298 392L267 385C281 364 294 354 312 341 304 336 295 338 284 344 282 334 278 325 269 318Z"/>\n        <path fill-rule="evenodd" d="M231 333C244 319 264 321 271 339 281 364 250 393 233 400 214 390 193 371 193 350 192 330 208 316 231 333ZM230 347C220 334 208 341 207 350 205 364 220 380 232 385 244 377 254 365 256 353 258 341 245 334 230 347Z"/>\n        <path d="M200 393Q211 387 207 403C201 428 185 453 172 462 165 467 162 466 161 458 159 445 149 442 141 437 134 433 134 430 140 424 153 413 181 400 200 393Z"/>\n        <path d="M260 396C282 397 309 414 321 428Q325 433 316 433C300 434 292 435 284 445 278 453 274 456 268 448 258 435 250 413 252 402Q253 394 260 396Z"/>\n      </g>\n  </g>\n</svg>';
    }
  });

  // src/res/bug.svg
  var bug_default;
  var init_bug = __esm({
    "src/res/bug.svg"() {
      bug_default = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" color="#1f2328">\n  \n  <g transform="translate(-7.83516 -5.59812) scale(1.25589)">\n    <g transform="scale(0.095096582)" fill="currentColor">\n        <g fill="none" stroke="currentColor" stroke-width="19" stroke-linecap="round" stroke-linejoin="round">\n          <path d="M302 177c-7-23-24-40-44-44m108 44c7-23 24-40 43-44M260 253c-6-43 28-76 74-76s80 33 73 76"/>\n          <path d="M226 290c-36-5-47-17-63-44m38 107h-32c-11 0-22 15-35 20m75 45c-9 3-19 9-22 18l-15 44M443 290c36-5 47-17 61-44m-33 107h30c11 0 21 15 32 20m-75 45c9 3 17 9 21 18l19 44"/>\n        </g>\n        <path d="M297 506c-56-3-101-75-101-145 0-76 62-131 138-131s139 55 139 131c0 70-46 132-98 145-9 2-17-3-11-8 59-21 91-77 91-137 0-64-54-111-121-111s-119 47-119 111c0 60 32 116 85 135 10 4 8 11-3 10Z"/>\n        <path d="M322 263c-55 4-95 49-95 99 0 58 39 112 94 125 4 1 6-1 6-5V267c0-3-1-4-5-4Zm24 0c55 4 97 49 97 99 0 58-39 112-95 125-5 1-7-1-7-5V267c0-3 1-4 5-4Z"/>\n      </g>\n  </g>\n</svg>';
    }
  });

  // src/res/check.svg
  var check_default;
  var init_check = __esm({
    "src/res/check.svg"() {
      check_default = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" color="#1f2328">\n  \n  <g transform="translate(-14.87695 -14.21144) scale(1.33102)">\n    <path fill="currentColor" d="M18.1 36.7c1.1-1.2 2.7-1.3 3.9-.1l5.5 5.6 20.1-21c1.2-1.2 2.8-1.3 4-.1l.7.7c1.2 1.1 1.2 2.7 0 3.9L29.2 48.2c-1.2 1.3-2.8 1.3-4.1 0l-7-7.1c-1.2-1.2-1.2-2.7 0-3.9Z"/>\n  </g>\n</svg>';
    }
  });

  // src/res/export.svg
  var export_default;
  var init_export = __esm({
    "src/res/export.svg"() {
      export_default = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" color="#1f2328">\n  \n  <g transform="translate(-11.43003 -12.45392) scale(1.36519)">\n    <g transform="scale(0.095096582)" fill="currentColor">\n        <path d="M389 182 488 169c13-2 21 7 19 20l-16 89c-1 9-8 13-16 11-5-1-7-4-9-10l-8-28-149 126c-9 8-19 5-25-2-7-7-6-17 1-24l137-134-35-11c-9-3-13-7-12-13 1-6 6-10 14-11Z"/>\n        <g fill="none" stroke="currentColor" stroke-width="19" stroke-linecap="round" stroke-linejoin="round">\n          <path d="M229 352h-17c-6 0-11 3-14 8l-42 65c-3 4-4 8-4 14v39c0 17 11 29 28 29h309c18 0 28-12 28-29v-39c0-6-1-10-4-15l-42-65c-3-5-8-7-14-7h-17"/>\n          <path d="M153 440h100c5 0 10 3 13 8l5 7c4 6 9 9 16 9h95c7 0 12-3 16-9l5-7c3-5 8-8 14-8h99"/>\n        </g>\n      </g>\n  </g>\n</svg>';
    }
  });

  // src/res/groups.svg
  var groups_default;
  var init_groups3 = __esm({
    "src/res/groups.svg"() {
      groups_default = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" color="#1f2328">\n  \n  <g transform="translate(-2.43423 -2.16858) scale(1.06258)">\n    <g fill="currentColor" transform="scale(0.0950965824665676)">\n        <path fill-rule="evenodd" d="M125 104h433c23 0 40 17 40 40v253c0 24-17 41-40 41h-93c15-9 24-24 24-42 0-25-20-46-46-46s-46 21-46 46c0 18 9 33 24 42h-48c13-11 20-28 20-47 0-35-27-62-62-62s-62 27-62 62c0 19 7 36 20 47h-47c15-9 23-24 23-42 0-25-20-46-45.5-46s-46 21-46 46c0 18 9 33 23.5 42H125c-24 0-41-17-41-41V144c0-23 17-40 41-40ZM152 141c-10 0-17 7-17 17v50c0 10 7 17 17 17h68c10 0 17-7 17-17v-50c0-10-7-17-17-17ZM273 158a6.5 6.5 0 0 0 0 13h149a6.5 6.5 0 0 0 0-13ZM273 199a6.5 6.5 0 0 0 0 13h97a6.5 6.5 0 0 0 0-13ZM144 257a6.5 6.5 0 0 0 0 13h395a6.5 6.5 0 0 0 0-13ZM144 301a7 7 0 0 0 0 14h272a7 7 0 0 0 0-14Z"/>\n        <circle cx="189" cy="168.5" r="12.5"/>\n        <circle cx="162" cy="175.5" r="9.5"/>\n        <circle cx="215.5" cy="175.5" r="9.5"/>\n        <path d="M169 209c0-13 8-21 20-21s20 8 20 21c0 2-1 3-3 3h-34c-2 0-3-1-3-3ZM144 210c1-14 11-22 23-20-3 5-5 12-5 20ZM216 210c0-8-2-15-6-20 13-2 23 7 23 20Z"/>\n        <ellipse cx="219.5" cy="396.5" rx="35.5" ry="36.5"/>\n        <ellipse cx="331" cy="390.5" rx="50.5" ry="50.5"/>\n        <ellipse cx="443" cy="396.5" rx="35.5" ry="36.5"/>\n        <path d="M207 444c-42 0-63 22-63 56v9c0 12 17 14 70 17 1-37 20-60 57-76-17-5-40-6-64-6ZM458 444c-24 0-47 1-64 6 37 16 56 39 58 76 53-3 71-5 71-17v-9c0-34-23-56-65-56ZM333 450c-62 0-108 33-108 78v17c0 36 217 36 217 0v-17c0-45-46-78-109-78Z"/>\n      </g>\n  </g>\n</svg>';
    }
  });

  // src/res/import.svg
  var import_default;
  var init_import = __esm({
    "src/res/import.svg"() {
      import_default = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" color="#1f2328">\n  \n  <g transform="translate(-7.47368 -8.55728) scale(1.23839)">\n    <g transform="scale(0.095096582)" fill="currentColor">\n        <path d="M310 245c2-10 7-15 15-15 7 0 12 4 14 12l9 32 112-98c13-11 28-7 37 3 11 11 11 25-1 36L383 319l45 17c8 3 11 8 10 14-1 6-6 10-14 11l-104 14c-18 2-28-9-26-26Z"/>\n        <g fill="none" stroke="currentColor" stroke-width="19" stroke-linecap="round" stroke-linejoin="round">\n          <path d="M210 352h-17c-6 0-10 3-13 8l-43 65c-3 5-4 9-4 15v39c0 18 12 31 31 31h343c19 0 31-13 31-31v-39c0-6-1-10-4-15l-43-65c-3-5-8-8-14-8h-17"/>\n          <path d="M134 440h103c7 0 12 3 16 9l4 6c4 6 9 9 17 9h119c8 0 13-3 17-9l4-6c4-6 9-9 16-9h107"/>\n        </g>\n      </g>\n  </g>\n</svg>';
    }
  });

  // src/res/info.svg
  var info_default;
  var init_info = __esm({
    "src/res/info.svg"() {
      info_default = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" color="#1f2328">\n  \n  <g transform="translate(0.21516 0.46944) scale(1.01711)">\n    <g fill="currentColor" transform="scale(0.0950965824665676)">\n        <path fill-rule="evenodd" d="M103 142h449c25 0 45 19 45 43v286c0 23-19 39-42 39H100c-23 0-40-16-40-39V185c0-24 19-43 43-43ZM69 209c37-19 89-30 139-30h316c23 0 43 2 64 7-1-20-17-35-38-35H104c-20 0-35 15-35 34ZM175 198c-40 0-71 29-71 66 0 15 5 29 16 41l-3 18c-2 6 1 9 7 7l25-6c8 3 17 4 26 4 40 0 71-27 71-64s-31-66-71-66ZM276.5 240a5.5 5.5 0 0 0 0 11h140a5.5 5.5 0 0 0 0-11ZM276.5 275a5.5 5.5 0 0 0 0 11h92a5.5 5.5 0 0 0 0-11ZM120 349a5 5 0 0 0 0 10h415a5 5 0 0 0 0-10ZM120 381a5 5 0 0 0 0 10h319a5 5 0 0 0 0-10ZM223 420h207c7 0 13 6 13 13v30c0 7-5 13-12 13H222c-7 0-12-6-12-13v-30c0-6 6-13 13-13ZM223 427c-3 0-5 2-5 5v32c0 3 2 5 5 5h207c3 0 5-2 5-5v-32c0-3-2-5-5-5Z"/>\n        <circle cx="175" cy="230" r="12.5"/>\n        <path d="M160 251h23c3 0 4 1 4 4v37h7c3 0 4 1 4 4v3c0 3-1 4-4 4h-35c-3 0-4-1-4-4v-3c0-3 1-4 4-4h6v-30h-5c-3 0-4-2-4-5v-1c0-3 1-5 4-5Z"/>\n      </g>\n  </g>\n</svg>';
    }
  });

  // src/res/marketplace.svg
  var marketplace_default;
  var init_marketplace3 = __esm({
    "src/res/marketplace.svg"() {
      marketplace_default = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" color="#1f2328">\n  \n  <g transform="translate(2.98507 2.52452) scale(0.92111)">\n    <g fill="currentColor" transform="scale(0.0950965824665676)">\n        <path fill-rule="evenodd" d="M152 127h450c21 0 37 16 37 37v272c0 20-16 36-37 36h-36l21-61c5-13-2-21-14-21H436c-3 0-4-2-5-6l-3-7c-2-7-6-10-14-10h-26c-22 0-23 36-1 36h13l22 69h-98v-57c26-3 37-28 19-47l-46-48v-12c0-15-10-24-25-24H115V164c0-21 16-37 37-37ZM178 161c-9 0-15 6-15 15v62c0 9 6 15 15 15h100c9 0 15-6 15-15v-62c0-9-6-15-15-15ZM329 182a6.5 6.5 0 0 0 0 13h161a6.5 6.5 0 0 0 0-13ZM329 222a6 6 0 0 0 0 12h102a6 6 0 0 0 0-12ZM316 288a6 6 0 0 0 0 12h263a6 6 0 0 0 0-12ZM342 330a6 6 0 0 0 0 12h148a6 6 0 0 0 0-12Z"/>\n        <circle cx="231.5" cy="193.5" r="15"/>\n        <circle cx="199" cy="201.5" r="12"/>\n        <circle cx="264" cy="201.5" r="12"/>\n        <path d="M207 242c0-18 10-28 25-28s26 10 26 28ZM176 240c2-16 13-24 28-22-3 6-5 13-5 22ZM264 240c-1-9-3-16-7-22 15-2 27 6 28 22Z"/>\n        <path d="M55 317v-8c0-10 5-15 15-15h201c10 0 15 5 15 15v8ZM53 327h43l-16 49c-3 18-15 28-30 28-22 0-33-15-23-33ZM109 327h44l-10 50c-2 19-15 28-31 27-19-1-28-14-21-34ZM165 327h37l11 49c5 19-6 28-25 28-21 0-35-11-32-30ZM214 327h40l22 47c9 21-5 31-21 30-16 0-25-8-29-24ZM265 327h24l42 43c22 20-1 43-23 31-10-5-15-14-18-24ZM52 415c12 0 22-3 30-9v78h128v-63h62v87H52ZM98 421h73v47H98ZM288 407c8 6 17 9 27 9v92h-27ZM31 546v-18c0-8 4-11 12-11h287c8 0 12 3 12 11v18Z"/>\n        <path d="M388 377h25c4 0 5 1 6 5l4 13c1 4 4 6 9 6h141c5 0 6 3 4 8l-25 71H453c-10 0-10 12 0 12h99c11 0 11 16 0 16H447c-14 0-22-10-16-23l3-8-28-84h-19c-8 0-8-16 1-16Z"/>\n        <circle cx="451.5" cy="527" r="14"/>\n        <circle cx="532.5" cy="527" r="14"/>\n      </g>\n  </g>\n</svg>';
    }
  });

  // src/res/mop.svg
  var mop_default;
  var init_mop = __esm({
    "src/res/mop.svg"() {
      mop_default = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" color="#1f2328">\n  \n  <g transform="translate(4.99901 3.7225) scale(0.88801)">\n    <g fill="currentColor" transform="scale(.0950965824665676)">\n        <path d="M478 16C491-9 522 10 520 23L428 223 391 207Z"/>\n        <path d="M368 226Q376 211 390 220L419 232Q433 237 427 251L413 283 353 257Z"/>\n        <path d="M352 265C328 262 307 280 284 305 263 329 243 350 221 364 235 371 244 377 254 369 274 356 291 337 305 321 289 351 276 368 257 382 270 387 285 390 296 390 310 390 332 361 344 345 336 368 329 386 324 392 333 394 338 395 343 387 355 369 363 351 370 331L352 391 379 390C386 359 395 324 395 299 394 281 381 278 376 289L347 333C355 312 367 289 366 282 365 272 353 272 343 282L309 316C321 295 337 278 352 265Z"/>\n        <path d="M403 292C425 294 413 336 418 361Q420 377 427 380L399 386C392 382 397 346 402 318Q404 303 403 292Z"/>\n        <path d="M266 309C203 319 145 334 146 374 147 414 224 438 316 436 350 436 380 433 398 426 403 408 423 402 439 410 462 404 480 388 478 369 476 350 457 336 444 331 429 323 426 340 435 350 451 358 463 370 448 384 422 405 334 416 244 407 199 402 169 390 169 375 169 367 172 359 179 355 198 368 215 361 225 349 245 339 258 324 266 309Z"/>\n        <path d="M130 364Q136 363 139 367C137 378 140 389 144 397 124 404 119 395 119 382 119 372 121 366 130 364Z"/>\n        <path d="M140 409 155 410C147 451 157 487 180 501L174 516C142 500 126 459 140 409Z"/>\n        <path d="M170 421C227 446 324 453 391 439 366 475 322 503 269 512 263 507 255 505 247 503L191 489C175 485 173 477 172 461Z"/>\n        <path d="M194 503C199 500 210 504 222 507L246 514C258 517 262 525 255 536 252 541 247 543 239 541L199 531C185 527 180 522 186 511Q189 505 194 503Z"/>\n        <path d="M269 525C327 519 374 485 407 449 400 444 400 432 407 422 416 410 430 411 438 422 447 437 436 452 423 453L415 452C378 499 327 534 267 542Z"/>\n        <path d="M183 538C202 546 241 559 253 553L259 550C343 550 398 505 426 467 444 465 454 449 452 431L451 421 464 418C464 456 452 542 444 609 442 644 404 666 332 666 267 666 213 654 197 625 192 614 190 587 183 538Z"/>\n      </g>\n  </g>\n</svg>';
    }
  });

  // src/res/news.svg
  var news_default;
  var init_news3 = __esm({
    "src/res/news.svg"() {
      news_default = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" color="#1f2328">\n  \n  <g transform="translate(-6.44776 -6.64677) scale(1.27363)">\n    <g fill="currentColor" transform="scale(0.0950965824665676)">\n        <path fill-rule="evenodd" d="M165 121h305c20 0 33 13 33 33v329c0 20-13 34-33 34H165c-20 0-33-14-33-34V154c0-20 13-33 33-33ZM183 166c-5 0-8 3-8 8v84c0 5 3 8 8 8h85c5 0 8-3 8-8v-84c0-5-3-8-8-8ZM307 191a7 7 0 0 0 0 14h140a7 7 0 0 0 0-14ZM307 239a6.5 6.5 0 0 0 0 13h109a6.5 6.5 0 0 0 0-13ZM182 307a7 7 0 0 0 0 14h271a7 7 0 0 0 0-14ZM182 346a7 7 0 0 0 0 14h174a7 7 0 0 0 0-14ZM182 405a7 7 0 0 0 0 14h111a7 7 0 0 0 0-14ZM339 405a7 7 0 0 0 0 14h111a7 7 0 0 0 0-14ZM182 450a6.5 6.5 0 0 0 0 13h111a6.5 6.5 0 0 0 0-13ZM339 450a6.5 6.5 0 0 0 0 13h80a6.5 6.5 0 0 0 0-13Z"/>\n      </g>\n  </g>\n</svg>';
    }
  });

  // src/res/pref.svg
  var pref_default;
  var init_pref = __esm({
    "src/res/pref.svg"() {
      pref_default = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" color="#1f2328">\n  \n  <g transform="translate(-1.64912 -3.85965) scale(1.12281)">\n    <g fill="currentColor" transform="scale(.0950965824665676)">\n        <path fill-rule="evenodd" d="M250 149H293Q308 149 309 163L311 181Q311 185 318 187C333 190 347 196 358 203Q362 205 367 200L383 190Q394 182 405 191L429 214Q440 225 433 237L420 256Q417 260 420 265L429 278Q431 282 429 288L399 358 376 355C386 311 354 258 310 243 263 226 222 245 194 277 163 312 163 355 191 395 214 430 252 441 291 434Q300 432 293 440C273 454 252 458 229 463Q212 468 207 481Q205 488 198 483L188 477Q183 473 177 479L165 487Q153 495 142 486L116 461Q105 450 115 436L127 421C119 407 113 393 111 380Q110 377 103 376L85 373Q72 370 72 357V322Q72 310 85 307L103 303Q109 303 112 296C115 284 120 272 126 263Q129 258 125 254L114 239Q105 226 115 215L140 192Q152 181 163 190L179 202Q183 205 188 202C201 194 216 190 230 185Q233 184 233 178L234 163Q235 149 250 149Z"/>\n        <path fill-rule="evenodd" d="M273 289A48 48 0 1 0 273 385 48 48 0 0 0 273 289ZM273 306A30 30 0 1 0 273 366 30 30 0 0 0 273 306Z"/>\n        <path d="M518 132C531 105 568 121 556 147L439 378 410 367Z"/>\n        <path d="M479 328Q485 315 486 328L487 355Q488 367 479 370L454 376Z"/>\n        <path d="M375 378Q380 368 391 373L445 393Q458 398 453 410L445 427 365 398Z"/>\n        <path d="M360 409C334 436 305 459 260 468 232 473 212 478 215 504 218 529 254 527 282 527 334 527 369 493 385 435Q389 425 388 436C385 483 361 513 326 530Q318 535 327 537C348 543 376 538 388 534 408 526 415 492 420 465Q422 455 422 467C425 495 424 516 414 525Q409 530 418 529L439 524Q449 522 447 513L445 452Q445 442 435 438L367 411Q363 409 360 409ZM242 502C291 495 336 467 362 424 348 478 294 514 251 513Q246 513 242 502Z" fill-rule="evenodd"/>\n        <path d="M467 504C471 497 495 496 502 501 516 513 480 516 470 511Q465 509 467 504ZM477 525C492 515 531 513 546 520 573 537 526 542 499 540 478 540 468 534 477 525ZM412 540C423 535 449 535 459 541 475 553 422 557 411 550Q405 546 412 540Z"/>\n      </g>\n  </g>\n</svg>';
    }
  });

  // src/res/profile.svg
  var profile_default;
  var init_profile3 = __esm({
    "src/res/profile.svg"() {
      profile_default = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" color="#1f2328">\n  \n  <g transform="translate(2.75724 3.59688) scale(0.9265)">\n    <g fill="currentColor" transform="scale(0.0950965824665676)">\n        <path fill-rule="evenodd" d="M82 137H581c26 0 46 20 46 45v287c0 23-17 39-40 39H76c-23 0-39-17-39-39V182c0-25 20-45 45-45ZM48 233c21-8 42-12 65-15 31-23 69-22 102 0 142 9 285 20 400 0v-36c0-19-15-34-34-34H82c-19 0-34 15-34 34ZM164 211c-41 0-74 31-74 70s33 70 74 70 74-31 74-70-33-70-74-70ZM270 258a6 6 0 0 0 0 12h149a6 6 0 0 0 0-12ZM270 299a5.5 5.5 0 0 0 0 11h104a5.5 5.5 0 0 0 0-11ZM97 372a6 6 0 0 0 0 12h467a6 6 0 0 0 0-12ZM98 411a6 6 0 0 0 0 12h356a6 6 0 0 0 0-12ZM77 451a3 3 0 0 0 0 6h511a3 3 0 0 0 0-6Z"/>\n        <ellipse cx="164" cy="260.5" rx="30.5" ry="31.5"/>\n        <path d="M114 318c24-26 76-26 100 0-24 32-76 32-100 0Z"/>\n      </g>\n  </g>\n</svg>';
    }
  });

  // src/res/reels.svg
  var reels_default;
  var init_reels2 = __esm({
    "src/res/reels.svg"() {
      reels_default = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" color="#1f2328">\n  \n  <g transform="translate(-13.14388 -11.43525) scale(1.43885)">\n    <g transform="scale(0.095096582)" fill="currentColor">\n        <path fill-rule="evenodd" d="m194 178 246-25c28-3 50 17 53 46l4 45-345 29-4-47c-3-25 17-44 46-48Zm-1 15c-22 3-36 16-33 38l2 19 23-2 24-57Zm43-5-27 58 43-4 26-59Zm89-9-27 58 43-4 27-59Zm96-10-29 59 90-9-2-21c-2-20-16-34-38-32Z"/>\n        <path fill-rule="evenodd" d="m153 286 344-30 15 151c3 29-16 51-45 55l-236 20c-32 3-59-16-63-49Zm145 23c-8-1-12 5-11 14l8 63c1 9 7 15 16 10l70-36c8-5 8-14-1-18l-76-31c-2-1-4-2-6-2Zm-74 140c-5 1-7 3-7 7s3 6 8 6l18-2c4 0 6-3 6-7-1-4-3-6-7-6Zm54-5c-5 0-7 3-7 7s3 6 8 6l17-1c4-1 7-3 6-8 0-4-3-6-7-5Zm54-5c-5 0-7 3-7 7 1 4 3 7 8 6l18-1c5-1 7-4 7-8-1-4-3-6-8-5Zm55-5c-5 1-7 3-7 7 0 5 3 7 8 6l17-1c5-1 7-4 7-8-1-4-3-6-8-5Zm55-5c-5 0-7 3-7 7 0 5 3 7 8 6l17-2c5 0 7-3 7-7 0-5-3-7-8-6Z"/>\n      </g>\n  </g>\n</svg>';
    }
  });

  // src/res/reset.svg
  var reset_default;
  var init_reset2 = __esm({
    "src/res/reset.svg"() {
      reset_default = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" color="#1f2328">\n  \n  <g transform="translate(-13.28381 -12.6995) scale(1.33556)">\n    <g transform="scale(0.095096582)" fill="currentColor">\n        <path d="M421 210c-25-20-57-30-94-30-86 0-157 67-157 151 0 80 67 144 151 144 17 0 33-2 48-6 6-18 18-26 33-39 2-2 2-3-1-2-23 13-45 20-78 20-71 0-127-51-127-117 0-68 57-125 130-125 28 0 56 8 78 25l-28 24c-10 9-9 18 4 20l73 7c18 1 26-3 23-16l-18-72c-3-14-16-17-25-4Z"/>\n        <path d="M457 335c-3 29-12 47-32 74-3 4-2 5 3 2 18-11 37-27 44-44 5-11 7-20 8-31 1-16-20-17-23-1Z"/>\n        <path d="M174 422c-9 0-14 8-14 20v43c0 24 18 39 44 39h237c21 0 34-12 40-30l-29 7c-5 2-10 2-17 2H207c-17 0-27-7-27-23v-39c0-4 2-6 5-9 5-6 0-10-11-10Z"/>\n        <path fill-rule="evenodd" d="m490 381-94 75c-7 6-10 13-10 23 0 11 4 15 14 16l61 7c7 0 13-3 20-9l63-48c11-10 10-22 1-32l-30-30c-9-10-15-10-25-2Zm9 11-22 17 40 37 15-12c3-3 3-6 0-9Zm-34 28-60 47c-2 2-3 6-2 11l61 7 39-29Z"/>\n        <ellipse cx="527" cy="493" rx="12" ry="8"/>\n        <circle cx="546" cy="475" r="7"/>\n      </g>\n  </g>\n</svg>';
    }
  });

  // src/res/save.svg
  var save_default;
  var init_save = __esm({
    "src/res/save.svg"() {
      save_default = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" color="#1f2328">\n  \n  <g transform="translate(-11.99282 -13.24237) scale(1.37882)">\n    <g transform="scale(0.095096582)" fill="currentColor">\n        <path fill-rule="evenodd" d="M194 174h234c14 0 23 5 33 15l44 45c9 9 13 19 13 32v207c0 25-18 43-43 43H196c-25 0-43-18-43-43V215c0-23 18-41 41-41Zm0 14c-16 0-27 11-27 27v258c0 17 12 28 29 28h7V344c0-17 14-30 31-30h201c17 0 31 13 31 30v157h9c16 0 27-12 28-28h-10c-4 0-5-2-5-7v-7c0-4 2-6 6-6h9V265c0-9-3-15-9-21l-45-46c-7-7-12-10-21-10h-10v72c0 16-12 27-28 27H253c-17 0-28-11-28-27v-72Zm48 0v71c0 8 4 12 12 12h135c7 0 11-4 11-12v-71Zm4 232c-9 0-15 6-15 15v35c0 9 6 15 15 15h178c9 0 15-6 15-15v-35c0-9-6-15-15-15Zm4 9h171c5 0 7 3 7 7v35c0 4-2 6-7 6H249c-5 0-7-2-7-6v-35c0-4 3-7 8-7Z"/>\n        <path d="M365 203h18c4 0 7 2 7 7v37c0 5-3 7-7 7h-18c-4 0-7-2-7-7v-37c0-5 3-7 7-7Z"/>\n      </g>\n  </g>\n</svg>';
    }
  });

  // src/res/search.svg
  var search_default;
  var init_search4 = __esm({
    "src/res/search.svg"() {
      search_default = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" color="#1f2328">\n  \n  <g transform="translate(-3.23077 -8.15385) scale(1.23077)">\n    <g transform="translate(64 0) scale(-1 1)"><ellipse cx="30.4" cy="26.7" rx="12.65" ry="12.1" fill="none" stroke="currentColor" stroke-width="2.9"/>\n      <path fill="currentColor" d="m41.7 36.4 11.7 10.8c1.4 1.3 1.4 2.8.2 4-1.1 1.2-2.8 1.3-4.1-.1L38.9 39.5c1.1-.9 2-1.9 2.8-3.1Z"/></g>\n  </g>\n</svg>';
    }
  });

  // src/res/videos.svg
  var videos_default;
  var init_videos3 = __esm({
    "src/res/videos.svg"() {
      videos_default = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" color="#1f2328">\n  \n  <g transform="translate(3.13598 3.13598) scale(0.90377)">\n    <g fill="currentColor" transform="scale(0.0950965824665676)">\n        <path fill-rule="evenodd" d="M68 141h474c26 0 46 20 46 45v184H404c-20 0-34 14-34 34v20H165c8 12 7 24-2 34h207v48H68c-27 0-46-19-46-45V186c0-25 20-45 46-45ZM83 187c-6 0-10 4-10 10v71c0 7 4 11 10 11h94c7 0 11-4 11-11v-71c0-6-4-10-11-10ZM222 208a6.5 6.5 0 0 0 0 13h144a6.5 6.5 0 0 0 0-13ZM222 253a6.5 6.5 0 0 0 0 13h110a6.5 6.5 0 0 0 0-13ZM80 320a6.5 6.5 0 0 0 0 13h440a6.5 6.5 0 0 0 0-13ZM80 364a5.5 5.5 0 0 0 0 11h214a5.5 5.5 0 0 0 0-11ZM72 424c-5 0-7 3-7 7v20c0 5 2 7 7 7h19v-34ZM106 424v34c0 9 5 12 13 7l33-17c8-4 8-11 0-15l-33-17c-8-4-13-1-13 8Z"/>\n        <rect x="176" y="437" width="75" height="13" rx="6.5"/>\n        <path fill-rule="evenodd" d="M407 382h161c16 0 26 10 26 26v97c0 16-10 26-26 26H407c-16 0-25-10-25-26v-97c0-16 9-26 25-26ZM440 427v55c0 10 5 12 14 8l58-27c10-5 10-12 0-17l-58-27c-9-4-14-2-14 8Z"/>\n        <path d="M603 435c0-6 2-8 7-10l24-11c8-4 16 0 16 9v60c0 9-7 14-15 10l-25-11c-5-2-7-5-7-10Z"/>\n      </g>\n  </g>\n</svg>';
    }
  });

  // src/assets.ts
  var init_assets = __esm({
    "src/assets.ts"() {
      "use strict";
      init_about();
      init_bug();
      init_check();
      init_export();
      init_groups3();
      init_import();
      init_info();
      init_marketplace3();
      init_mop();
      init_news3();
      init_pref();
      init_profile3();
      init_reels2();
      init_reset2();
      init_save();
      init_search4();
      init_videos3();
    }
  });

  // src/ui/icons.ts
  var ICON_CLOSE, ICON_NEW_WINDOW, ICON_TOGGLE_HTML, ICON_DIALOG_HEADER_HTML, ICON_DIALOG_SEARCH_HTML, ICON_DIALOG_FOOTER_HTML, ICON_LEGEND_HTML, ICON_FOOTER_SAVE_HTML, ICON_FOOTER_CHECK_HTML, ICON_FOOTER_EXPORT_HTML, ICON_FOOTER_IMPORT_HTML, ICON_FOOTER_RESET_HTML, ICON_LEGEND_NEWS_HTML, ICON_LEGEND_GROUPS_HTML, ICON_LEGEND_MARKETPLACE_HTML, ICON_LEGEND_VIDEOS_HTML, ICON_LEGEND_PROFILE_HTML, ICON_LEGEND_OTHER_HTML, ICON_LEGEND_REELS_HTML, ICON_LEGEND_PREFERENCES_HTML, ICON_LEGEND_REPORT_BUG_HTML, ICON_LEGEND_TIPS_HTML;
  var init_icons = __esm({
    "src/ui/icons.ts"() {
      "use strict";
      init_icon_html();
      init_assets();
      ICON_CLOSE = '<svg viewBox="0 0 20 20" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M15.543 3.043a1 1 0 1 1 1.414 1.414L11.414 10l5.543 5.542a1 1 0 0 1-1.414 1.415L10 11.414l-5.543 5.543a1 1 0 0 1-1.414-1.415L8.586 10 3.043 4.457a1 1 0 1 1 1.414-1.414L10 8.586z"/></svg>';
      ICON_NEW_WINDOW = '<svg width="16" height="16" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-external-link"><title>Open post in a new window</title><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>';
      ICON_TOGGLE_HTML = buildIconHTML(mop_default, "cmf-icon--toggle");
      ICON_DIALOG_HEADER_HTML = buildIconHTML(mop_default, "cmf-icon--dialog-header");
      ICON_DIALOG_SEARCH_HTML = buildIconHTML(search_default, "cmf-icon--dialog-search");
      ICON_DIALOG_FOOTER_HTML = buildIconHTML(mop_default, "cmf-icon--dialog-footer");
      ICON_LEGEND_HTML = buildIconHTML(mop_default, "cmf-icon--legend");
      ICON_FOOTER_SAVE_HTML = buildIconHTML(save_default, "cmf-icon--footer-save");
      ICON_FOOTER_CHECK_HTML = buildIconHTML(check_default, "cmf-icon--footer-check");
      ICON_FOOTER_EXPORT_HTML = buildIconHTML(export_default, "cmf-icon--footer-export");
      ICON_FOOTER_IMPORT_HTML = buildIconHTML(import_default, "cmf-icon--footer-import");
      ICON_FOOTER_RESET_HTML = buildIconHTML(reset_default, "cmf-icon--footer-reset");
      ICON_LEGEND_NEWS_HTML = buildIconHTML(news_default, "cmf-icon--legend-news");
      ICON_LEGEND_GROUPS_HTML = buildIconHTML(groups_default, "cmf-icon--legend-groups");
      ICON_LEGEND_MARKETPLACE_HTML = buildIconHTML(
        marketplace_default,
        "cmf-icon--legend-marketplace"
      );
      ICON_LEGEND_VIDEOS_HTML = buildIconHTML(videos_default, "cmf-icon--legend-videos");
      ICON_LEGEND_PROFILE_HTML = buildIconHTML(profile_default, "cmf-icon--legend-profile");
      ICON_LEGEND_OTHER_HTML = buildIconHTML(info_default, "cmf-icon--legend-other");
      ICON_LEGEND_REELS_HTML = buildIconHTML(reels_default, "cmf-icon--legend-reels");
      ICON_LEGEND_PREFERENCES_HTML = buildIconHTML(pref_default, "cmf-icon--legend-preferences");
      ICON_LEGEND_REPORT_BUG_HTML = buildIconHTML(bug_default, "cmf-icon--legend-report-bug");
      ICON_LEGEND_TIPS_HTML = buildIconHTML(about_default, "cmf-icon--legend-tips");
    }
  });

  // src/entry/startup.ts
  async function startSession() {
    var _a;
    let stopped = false;
    const state = createState();
    Object.assign(state, {
      iconClose: ICON_CLOSE,
      iconToggleHTML: ICON_TOGGLE_HTML,
      iconDialogHeaderHTML: ICON_DIALOG_HEADER_HTML,
      iconDialogSearchHTML: ICON_DIALOG_SEARCH_HTML,
      iconDialogFooterHTML: ICON_DIALOG_FOOTER_HTML,
      iconFooterSaveHTML: ICON_FOOTER_SAVE_HTML,
      iconFooterCheckHTML: ICON_FOOTER_CHECK_HTML,
      iconLegendHTML: ICON_LEGEND_HTML,
      iconNewWindow: ICON_NEW_WINDOW,
      dialogSectionIcons: {
        DLG_NF: ICON_LEGEND_NEWS_HTML,
        DLG_GF: ICON_LEGEND_GROUPS_HTML,
        DLG_MP: ICON_LEGEND_MARKETPLACE_HTML,
        DLG_VF: ICON_LEGEND_VIDEOS_HTML,
        DLG_PP: ICON_LEGEND_PROFILE_HTML,
        DLG_OTHER: ICON_LEGEND_OTHER_HTML,
        REELS_TITLE: ICON_LEGEND_REELS_HTML,
        DLG_PREFERENCES: ICON_LEGEND_PREFERENCES_HTML,
        DLG_REPORT_BUG: ICON_LEGEND_REPORT_BUG_HTML,
        DLG_TIPS: ICON_LEGEND_TIPS_HTML
      },
      dialogFooterIcons: {
        BTNSave: ICON_FOOTER_SAVE_HTML,
        BTNExport: ICON_FOOTER_EXPORT_HTML,
        BTNImport: ICON_FOOTER_IMPORT_HTML,
        BTNReset: ICON_FOOTER_RESET_HTML
      }
    });
    state.isChromium = !!((_a = globalThis.unsafeWindow) == null ? void 0 : _a.chrome) && /Chrome|CriOS/.test(navigator.userAgent);
    initializeRuntimeAttributes(state);
    const { options, filters, keyWords } = await loadOptions(state);
    const context = { state, options, filters, keyWords, pathInfo };
    const stopPostHistory = startPostHistory(document);
    const stopStoryNavigation = startStoryNavigation(window);
    addCSS(state, options, defaults);
    const extraStylesTimer = window.setTimeout(() => addExtraCSS(state, options, defaults), 150);
    const themeObserver = watchDarkMode(state, () => {
      var _a2;
      if (addCSS(state, options, defaults)) addExtraCSS(state, options, defaults);
      (_a2 = state.syncToggleButtonTheme) == null ? void 0 : _a2.call(state);
    });
    setFeedSettings(state, options, true);
    const optionsService = createOptionsService(context, {
      /** Refresh filtered content only after the application service persists its new settings. */
      applyOptions: () => {
        if (stopped) return;
        setFeedSettings(state, context.options, true);
        addCSS(state, context.options, defaults);
        addExtraCSS(state, context.options, defaults);
        if (resetFeedProcessing(state)) processPage(context, "settings-changed");
      }
    });
    const dialog = initDialog(context, {
      ...optionsService,
      /** Collect a fresh privacy-safe report only when the user requests its preview. */
      buildReport: () => buildBugReport(context),
      getSupportUrl
    });
    openCurrentSettings = () => toggleDialog(state);
    registerSettingsMenu(context.keyWords.GM_MENU_SETTINGS);
    const stopLoop = startLoop(state, {
      /** Reclassify the latest URL using the current in-place options model. */
      updateRoute: () => {
        setFeedSettings(state, context.options);
      },
      /** Route scheduler events through the current feed context rather than captured old settings. */
      process: (reason) => processPage(context, reason)
    });
    return () => {
      var _a2;
      if (stopped) return;
      stopped = true;
      stopLoop();
      stopPostHistory();
      stopStoryNavigation();
      restoreFeedPresentation(state);
      clearDirtyTracking();
      clearPageMediaFacts();
      stopReelsProcessing(state);
      themeObserver == null ? void 0 : themeObserver.disconnect();
      window.clearTimeout(extraStylesTimer);
      dialog.destroyDialog();
      openCurrentSettings = null;
      (_a2 = document.getElementById(state.cssID)) == null ? void 0 : _a2.remove();
      running = null;
    };
  }
  function startUserscript() {
    if (running === null) {
      running = startSession().catch((error) => {
        running = null;
        throw error;
      });
    }
    return running;
  }
  function registerSettingsMenu(caption) {
    const manager = getUserscriptManager();
    if (!(manager == null ? void 0 : manager.registerMenuCommand) || registeredManager === manager) return;
    try {
      manager.registerMenuCommand(caption, () => openCurrentSettings == null ? void 0 : openCurrentSettings());
      registeredManager = manager;
    } catch (e) {
    }
  }
  var running, registeredManager, openCurrentSettings;
  var init_startup = __esm({
    "src/entry/startup.ts"() {
      "use strict";
      init_options_service();
      init_defaults();
      init_feed_rules();
      init_post_history();
      init_bug_report();
      init_dirty_check();
      init_attributes();
      init_story_navigation();
      init_styles();
      init_theme();
      init_reset();
      init_load_options();
      init_loop();
      init_page_media_facts2();
      init_process_page();
      init_routes2();
      init_state3();
      init_userscript_api();
      init_dialog();
      init_icons();
      init_reels();
      running = null;
      openCurrentSettings = null;
    }
  });

  // src/utils/log.ts
  var LOG_PREFIX;
  var init_log = __esm({
    "src/utils/log.ts"() {
      "use strict";
      LOG_PREFIX = "-- fbcmf :: ";
    }
  });

  // src/entry/userscript.ts
  var require_userscript = __commonJS({
    "src/entry/userscript.ts"() {
      init_startup();
      init_log();
      void startUserscript().catch(() => console.warn(`${LOG_PREFIX}Startup could not complete.`));
    }
  });
  require_userscript();
})();
/*! Third-party license: idb-keyval, Copyright 2016, Jake Archibald
Apache License

Version 2.0, January 2004

http://www.apache.org/licenses/

TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

1. Definitions.

"License" shall mean the terms and conditions for use, reproduction, and distribution as defined by Sections 1 through 9 of this document.

"Licensor" shall mean the copyright owner or entity authorized by the copyright owner that is granting the License.

"Legal Entity" shall mean the union of the acting entity and all other entities that control, are controlled by, or are under common control with that entity. For the purposes of this definition, "control" means (i) the power, direct or indirect, to cause the direction or management of such entity, whether by contract or otherwise, or (ii) ownership of fifty percent (50%) or more of the outstanding shares, or (iii) beneficial ownership of such entity.

"You" (or "Your") shall mean an individual or Legal Entity exercising permissions granted by this License.

"Source" form shall mean the preferred form for making modifications, including but not limited to software source code, documentation source, and configuration files.

"Object" form shall mean any form resulting from mechanical transformation or translation of a Source form, including but not limited to compiled object code, generated documentation, and conversions to other media types.

"Work" shall mean the work of authorship, whether in Source or Object form, made available under the License, as indicated by a copyright notice that is included in or attached to the work (an example is provided in the Appendix below).

"Derivative Works" shall mean any work, whether in Source or Object form, that is based on (or derived from) the Work and for which the editorial revisions, annotations, elaborations, or other modifications represent, as a whole, an original work of authorship. For the purposes of this License, Derivative Works shall not include works that remain separable from, or merely link (or bind by name) to the interfaces of, the Work and Derivative Works thereof.

"Contribution" shall mean any work of authorship, including the original version of the Work and any modifications or additions to that Work or Derivative Works thereof, that is intentionally submitted to Licensor for inclusion in the Work by the copyright owner or by an individual or Legal Entity authorized to submit on behalf of the copyright owner. For the purposes of this definition, "submitted" means any form of electronic, verbal, or written communication sent to the Licensor or its representatives, including but not limited to communication on electronic mailing lists, source code control systems, and issue tracking systems that are managed by, or on behalf of, the Licensor for the purpose of discussing and improving the Work, but excluding communication that is conspicuously marked or otherwise designated in writing by the copyright owner as "Not a Contribution."

"Contributor" shall mean Licensor and any individual or Legal Entity on behalf of whom a Contribution has been received by Licensor and subsequently incorporated within the Work.

2. Grant of Copyright License. Subject to the terms and conditions of this License, each Contributor hereby grants to You a perpetual, worldwide, non-exclusive, no-charge, royalty-free, irrevocable copyright license to reproduce, prepare Derivative Works of, publicly display, publicly perform, sublicense, and distribute the Work and such Derivative Works in Source or Object form.

3. Grant of Patent License. Subject to the terms and conditions of this License, each Contributor hereby grants to You a perpetual, worldwide, non-exclusive, no-charge, royalty-free, irrevocable (except as stated in this section) patent license to make, have made, use, offer to sell, sell, import, and otherwise transfer the Work, where such license applies only to those patent claims licensable by such Contributor that are necessarily infringed by their Contribution(s) alone or by combination of their Contribution(s) with the Work to which such Contribution(s) was submitted. If You institute patent litigation against any entity (including a cross-claim or counterclaim in a lawsuit) alleging that the Work or a Contribution incorporated within the Work constitutes direct or contributory patent infringement, then any patent licenses granted to You under this License for that Work shall terminate as of the date such litigation is filed.

4. Redistribution. You may reproduce and distribute copies of the Work or Derivative Works thereof in any medium, with or without modifications, and in Source or Object form, provided that You meet the following conditions:

You must give any other recipients of the Work or Derivative Works a copy of this License; and

You must cause any modified files to carry prominent notices stating that You changed the files; and

You must retain, in the Source form of any Derivative Works that You distribute, all copyright, patent, trademark, and attribution notices from the Source form of the Work, excluding those notices that do not pertain to any part of the Derivative Works; and

If the Work includes a "NOTICE" text file as part of its distribution, then any Derivative Works that You distribute must include a readable copy of the attribution notices contained within such NOTICE file, excluding those notices that do not pertain to any part of the Derivative Works, in at least one of the following places: within a NOTICE text file distributed as part of the Derivative Works; within the Source form or documentation, if provided along with the Derivative Works; or, within a display generated by the Derivative Works, if and wherever such third-party notices normally appear. The contents of the NOTICE file are for informational purposes only and do not modify the License. You may add Your own attribution notices within Derivative Works that You distribute, alongside or as an addendum to the NOTICE text from the Work, provided that such additional attribution notices cannot be construed as modifying the License. You may add Your own copyright statement to Your modifications and may provide additional or different license terms and conditions for use, reproduction, or distribution of Your modifications, or for any such Derivative Works as a whole, provided Your use, reproduction, and distribution of the Work otherwise complies with the conditions stated in this License.

5. Submission of Contributions. Unless You explicitly state otherwise, any Contribution intentionally submitted for inclusion in the Work by You to the Licensor shall be under the terms and conditions of this License, without any additional terms or conditions. Notwithstanding the above, nothing herein shall supersede or modify the terms of any separate license agreement you may have executed with Licensor regarding such Contributions.

6. Trademarks. This License does not grant permission to use the trade names, trademarks, service marks, or product names of the Licensor, except as required for reasonable and customary use in describing the origin of the Work and reproducing the content of the NOTICE file.

7. Disclaimer of Warranty. Unless required by applicable law or agreed to in writing, Licensor provides the Work (and each Contributor provides its Contributions) on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied, including, without limitation, any warranties or conditions of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A PARTICULAR PURPOSE. You are solely responsible for determining the appropriateness of using or redistributing the Work and assume any risks associated with Your exercise of permissions under this License.

8. Limitation of Liability. In no event and under no legal theory, whether in tort (including negligence), contract, or otherwise, unless required by applicable law (such as deliberate and grossly negligent acts) or agreed to in writing, shall any Contributor be liable to You for damages, including any direct, indirect, special, incidental, or consequential damages of any character arising as a result of this License or out of the use or inability to use the Work (including but not limited to damages for loss of goodwill, work stoppage, computer failure or malfunction, or any and all other commercial damages or losses), even if such Contributor has been advised of the possibility of such damages.

9. Accepting Warranty or Additional Liability. While redistributing the Work or Derivative Works thereof, You may choose to offer, and charge a fee for, acceptance of support, warranty, indemnity, or other liability obligations and/or rights consistent with this License. However, in accepting such obligations, You may act only on Your own behalf and on Your sole responsibility, not on behalf of any other Contributor, and only if You agree to indemnify, defend, and hold each Contributor harmless for any liability incurred by, or claims asserted against, such Contributor by reason of your accepting any such warranty or additional liability.

END OF TERMS AND CONDITIONS
*/
