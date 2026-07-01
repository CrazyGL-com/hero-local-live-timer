<sub>*Hero made by [@ybouane](https://x.com/ybouane).*</sub>
<p align="center">
  <img src="https://crazygl.com/heroes/hero-local-live-timer/banner-full.png" alt="Local Live Timer" width="640">
</p>

# @crazygl/hero-local-live-timer

A live countdown to a target date — DD : HH : MM : SS with tabular numerals, smooth digit flip, and customisable label.

## Demo
[Local Live Timer](https://crazygl.com/hero/local-live-timer)

## Install

```bash
npm install @crazygl/hero-local-live-timer
```

## Usage

```tsx
import LocalLiveTimer from '@crazygl/hero-local-live-timer';

export default function Page() {
  return (
    <LocalLiveTimer
      label="LAUNCHING IN"
      targetIso="2026-12-31T23:59:59Z"
      expiredLabel="LIVE NOW"
    />
  );
}
```

## Customise

- **Content** — `label` (top label), `targetIso` (ISO target date), `expiredLabel`, `fallbackSeconds` (countdown length if `targetIso` is empty).
- **Display** — `showDays`, `showLabels` (per-unit DAYS/HRS/MIN/SEC captions).
- **Typography** — `textColor`, `labelColor`, `digitSize` (px), `headingFontFamily` (Google font, default JetBrains Mono), `headingFontWeight`.
- **Backdrop** — `transparentBackground`, `bgColor`.

## Best for

- Product launch and pre-order pages with a hard deadline
- Webinar, drop, sale or event countdowns
- Waitlist / "coming soon" landing pages
- Any section that needs a precise, monospaced ticking timer



This hero is part of [CrazyGL](https://crazygl.com), a collection of production-ready WebGL, canvas, 3D, and typography effects. Every CrazyGL hero ships with an agent-ready `SKILL.md` file that helps developers and coding agents adapt the effect into custom landing pages and interactive experiences.
