# @kurakit/ui

KuraKit — RimGlass headless and native-CSS React 19 UI primitives.

## Install

```bash
npm install @kurakit/ui
```

Peer dependencies: `react >= 19`, `react-dom >= 19`.

## Usage

Import the stylesheet once in your app entry:

```css
@import "@kurakit/ui/styles.css";
```

Then import components by subpath:

```tsx
import { Button } from "@kurakit/ui/button";
import { Dialog } from "@kurakit/ui/dialog";
import { Toaster, toast } from "@kurakit/ui/toast";
```

Every subpath is ESM only and ships type declarations. Components that need the client runtime carry the `"use client"` directive.

## License

MIT
