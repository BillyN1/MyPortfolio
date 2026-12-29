---
order: 3
title: GeoUIUC bug fix
context: CS 124 Honors
dates: October 2026
points:
  - Fixed a crash on the results screen of a campus map game when a profile picture failed to load
  - Added nine tests
links:
  - { label: See the change, href: "https://github.com/BillyN1/FA26-MP-Codebases-GeoUIUC/commit/46dac59b35847660e5469f899f4b2e328f79c08d" }
  - { label: Original project, href: "https://github.com/CS196Illinois/FA25-Group3" }
---

## Problem

The game draws the profile picture on a canvas to make a map marker. It did not check that the picture had loaded, so a missing or broken picture crashed the results screen.

## Fix

The marker now waits for the picture. If the picture is missing, fails, or takes longer than five seconds, the game uses the default icon.

## Tests

Nine tests cover missing, broken, blocked and slow pictures. They run without a browser.
