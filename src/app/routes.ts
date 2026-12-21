import { createBrowserRouter } from "react-router";
import { ClipLink } from "./components/ClipLink";
import { Layout } from "./components/Layout";
import { Landing } from "./components/Landing";
import { NotFound } from "./components/NotFound";
import { Support } from "./components/Support";

/*
 * The design is a single page; /support is the App Store listing's Support URL.
 * The legal pages the listing needs go here the same way. Each extra route also
 * gets a real HTML file at build time (STATIC_ROUTES in vite.config.ts).
 *
 * /s/:code and /c/:code are the App Clip's links. They can't have files of
 * their own, so Pages serves them from 404.html (src/404-head.html).
 */

/*
 * Where the site is mounted.
 *
 * A GitHub Pages project site always serves the repo from its own path segment
 * (wemps.github.io/trackedout-website/), so routes declared as "/" match nothing
 * there and every request falls through to NotFound. Everywhere else — dev, and
 * trackedout.app once DNS moves — the site is at the root.
 *
 * Read from the URL rather than baked in so the same build serves both. Vite's
 * BASE_URL is no help here: the base is relative (see vite.config.ts), which is
 * what makes the assets portable but leaves no absolute path to hand the router.
 */
const basename = location.hostname.endsWith(".github.io")
  ? `/${location.pathname.split("/")[1]}`
  : "/";

export const router = createBrowserRouter(
  [
    {
      path: "/",
      Component: Layout,
      children: [
        { index: true, Component: Landing },
        { path: "support", Component: Support },
        { path: "s/:code", Component: ClipLink },
        { path: "c/:code", Component: ClipLink },
        { path: "*", Component: NotFound },
      ],
    },
  ],
  { basename },
);
