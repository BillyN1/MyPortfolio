---
# title, context, dates and points: word for word from the resume
order: 2
title: What’s next?
context: CS 124 Project
dates: October 2026 - December 2026
points:
  - Built a scheduling web app that notifies UIUC students when to leave for classes or events
  - Worked with Claude Code to develop features including calendar import and estimated travel times
  - Made updates to fix bugs and add new features based on feedback from classmates
links:
  - { label: billyn1.github.io/whatsnext, href: "https://billyn1.github.io/whatsnext/" }
images:
  - { src: ./images/whats-next-week.webp, alt: "The week view in What’s next?, showing an example week of classes from Monday to Friday", caption: Week view with an example schedule }
  - { src: ./images/whats-next-leave-by.webp, alt: "The Next up screen on a phone, showing a physics lecture and the time to leave for it", caption: "Next up on a phone, with the time to leave" }
---

## Travel time

The app finds the straight distance between you and the building with the haversine formula and multiplies it by 1.3, because paths are longer than a straight line. It divides the result by a fixed speed and adds time for parking or waiting.

| Way to travel | Speed | Added time |
| --- | --- | --- |
| Walk | 80 m/min | none |
| Bike | 268 m/min | none |
| Bus | 322 m/min | 10 min |
| Car | 402 m/min | 5 min |

This is a rough estimate. It does not know bus schedules or traffic, so the app links to Google Maps for a real route.

## Calendar import

The app reads calendar files with ical.js, including weekly classes, cancelled classes and time zones. The file is read on the device and never uploaded.

## Updates

**November 2, 2026:** warnings for time conflicts, and cancelling a single class

**November 3, 2026:** backup and restore

**November 9, 2026:** warnings when there is too little time between classes

**November 14, 2026:** semesters, arriving early, and cancelling classes for a break

**November 28, 2026:** removing old events when a calendar is imported again
