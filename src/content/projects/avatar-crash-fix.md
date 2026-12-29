---
order: 3
title: Fixing a crash in someone else’s code
summary: A campus map-guessing game could crash on its results screen when a player’s picture failed to load. I fixed it and added nine tests.
context: CS 124 Honors, working in an existing team’s codebase
dates: October 2026
builtWith: Next.js, Canvas and Node’s test runner
part:
  - Found that the results screen drew the picture without checking it had loaded
  - Made the marker fall back to a default icon when the picture is missing, broken, blocked or slower than five seconds
  - Covered each of those cases with a test that runs without a browser
links:
  - { label: See the change, href: "https://github.com/BillyN1/FA26-MP-Codebases-GeoUIUC/commit/46dac59b35847660e5469f899f4b2e328f79c08d" }
  - { label: Original project, href: "https://github.com/CS196Illinois/FA25-Group3" }
---

GeoUIUC is a GeoGuessr-style game set on the Illinois campus. A CS 124 Honors team built it in Fall 2025. I joined the code a year later, as part of a course assignment to improve a project somebody else wrote.

## The problem

After each round, the game draws the player’s profile picture onto a canvas to make a map marker. The picture started loading when the page’s code was first read, and the results screen drew it without checking that it had arrived. A missing or broken picture made the drawing step throw an error, and that took the results screen down with it.

## The fix

I moved the marker into its own function that always gives back something usable. It waits for the picture before drawing. If the address is empty, the request fails, the server never answers within five seconds, or the browser refuses to export the canvas, the player gets the default icon and the game carries on.

## The tests

The function takes its image and canvas as arguments, so the tests can hand it broken ones without a browser. Nine cases cover the failures above, plus two that are easy to miss: a slow picture that arrives just before the limit, and a late one that arrives after it.
