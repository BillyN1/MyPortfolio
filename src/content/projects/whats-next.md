---
order: 1
title: What’s next?
summary: A web app that tells UIUC students when to leave for their next class.
context: CS 124 project
dates: October to December 2026
builtWith: React, ical.js and browser storage, developed with Claude Code
part:
  - Imports a Google or Apple calendar file, with repeating events, cancellations and time zones
  - Estimates walking, biking, bus and driving time from where you are, then shows a leave-by time
  - Warns when two classes overlap or sit too far apart to make it
  - Reads the schedule on the device and never uploads it
links:
  - { label: Open the app, href: "https://billyn1.github.io/whatsnext/" }
  - { label: Published code, href: "https://github.com/BillyN1/whatsnext" }
images:
  - { src: ./images/whats-next-week.webp, alt: "The week view in What’s next?, showing an example week of classes laid out from Monday to Friday", caption: Week view with an example schedule }
  - { src: ./images/whats-next-leave-by.webp, alt: "The Next up screen on a phone, showing a physics lecture and the time to leave for it", caption: "Next up on a phone, with the time to leave" }
---

## The estimate behind “leave by”

The app measures the straight-line distance from you to the building with the haversine formula, then multiplies it by 1.3, because campus paths don’t run straight. It divides that by a fixed speed for each way of travelling, and adds fixed time where a trip has some.

| Way of travelling | Speed used | Added time |
| --- | --- | --- |
| Walk | 80 m/min | none |
| Bike | 268 m/min | none |
| Bus | 322 m/min | 10 min to reach the stop and wait |
| Car | 402 m/min | 5 min to park |

You can also ask to arrive a few minutes early. With a 15-minute trip and a 5-minute margin, a 10:00 class shows a leave-by time of 9:40.

The same estimate checks back-to-back classes and warns you when the gap is too short.

## Where the estimate stops

- It is a rough estimate. It doesn’t know bus schedules, traffic or hills, so the app links out to Google Maps and Transit for a real route.
- Moving between rooms in one building isn’t estimated, and the app says so.
- If it doesn’t recognise a building, the time is shown as unknown.

## Reading other people’s calendars

Calendar files are messier than they look: weekly classes that skip a week, single meetings that moved, events saved in another time zone. The app uses ical.js to parse them. Importing the same calendar again updates what was imported before, makes no copies, and leaves anything you added by hand alone.

A web page can’t alert you once it’s closed, so reminders work the other way around: the app writes a calendar file with an alert before each event, and your phone’s own calendar does the rest.

## What changed after people used it

Classmates tried it, and I kept releasing fixes and features from their feedback.

- **November 2:** time-conflict warnings, one-time cancellations, larger text and tap targets
- **November 3:** backup and restore
- **November 9:** warnings when there isn’t enough time to get between classes
- **November 14:** separate semesters, an early-arrival margin, cancelling every class over a break
- **November 28:** re-importing a calendar can remove events that are no longer in it
