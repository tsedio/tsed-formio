# Migrate to Tailwind CSS v4

`@tsed/tailwind-formio` now targets **Tailwind CSS v4**. The theme moves from a JavaScript preset to a CSS file (`theme.css`), and
the Tailwind setup in your application changes with it.

::: warning Browser support
Tailwind CSS v4 requires **Safari 16.4+, Chrome 111+ and Firefox 128+**. If you must support older browsers, stay on the
previous major version of `@tsed/tailwind-formio` with Tailwind CSS v3.
:::

## Breaking changes at a glance

| Before (Tailwind v3)                                       | After (Tailwind v4)                                     |
| ---------------------------------------------------------- | ------------------------------------------------------- |
| `@tsed/tailwind-formio/tailwind.preset` (JS preset)        | `@tsed/tailwind-formio/theme.css` (`@theme` variables)  |
| `tailwind.config.js` with `presets`, `content`, `darkMode` | No config file: `@import`, `@source`, `@custom-variant` |
| `postcss.config.js` with `tailwindcss`, `autoprefixer`…    | `@tailwindcss/vite` (or `@tailwindcss/postcss`)         |
| `@tailwind base; @tailwind components; @tailwind utilities;` | `@import "tailwindcss";`                              |

## Step-by-step

### 1. Dependencies

```bash
npm install tailwindcss@^4 @tailwindcss/vite --save-dev
npm uninstall autoprefixer postcss-normalize
```

### 2. Build setup

Add the Vite plugin and delete `postcss.config.js` (unless other PostCSS plugins still need it):

```ts
// vite.config.ts
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [tailwindcss(), react()]
});
```

### 3. Main stylesheet

```diff
-@tailwind base;
-@tailwind components;
-@tailwind utilities;
+@import "tailwindcss";
+@import "@tsed/tailwind-formio/theme.css";
+@source "../node_modules/@tsed/react-formio";
+/* add a @source for every other folder Tailwind must scan */

 @import "@formio/js/dist/formio.full.css";
 @import "@tsed/tailwind-formio/styles/index.css";
```

- Tailwind v4 detects sources automatically but **ignores `node_modules`**. `theme.css` already registers the Form.io
  templates; add `@source` for `@tsed/react-formio` and any other package that ships classes.
- Keep `styles/index.css` in the same stylesheet, after `theme.css`: its rules use `@apply` with the `formio` utilities.
- Relative imports must start with `./` (`@import "./fonts.css"`), otherwise Tailwind resolves them as npm packages.

### 4. Remove `tailwind.config.js`

Move your customizations to CSS:

```diff
-import { tailwindPreset } from "@tsed/tailwind-formio/tailwind.preset";
-
-export default {
-  content: ["./src/**/*.{js,ts,jsx,tsx}", "./node_modules/**/*.{js,jsx,ts,tsx,ejs}"],
-  darkMode: "class",
-  presets: [tailwindPreset],
-  theme: {
-    extend: {
-      colors: { primary: { DEFAULT: "#6d28d9", 600: "#6d28d9" } }
-    }
-  }
-};
```

```css
@import "tailwindcss";
@import "@tsed/tailwind-formio/theme.css";

:root {
  --formio-color-primary: #6d28d9;
  --formio-color-primary-600: #6d28d9;
}
```

See [Design tokens](#design-tokens) for the full list.

- `darkMode: "class"` is provided by `theme.css` (`@custom-variant dark`).
- A JavaScript config can still be loaded with `@config "./tailwind.config.js";` while you migrate, but the preset is no longer
  published.

### 5. Update your own classes

Run the official upgrade tool on **your** code, then review the diff:

```bash
npx @tailwindcss/upgrade
```

Main renames: `shadow-sm` → `shadow-xs`, `shadow` → `shadow-sm`, `rounded-sm` → `rounded-xs`, `rounded` → `rounded-sm`,
`outline-none` → `outline-hidden`, `ring` → `ring-3`, `bg-opacity-50` → `bg-black/50`, `flex-shrink-0` → `shrink-0`.
See the [Tailwind CSS upgrade guide](https://tailwindcss.com/docs/upgrade-guide) for the full list.

::: tip
Check the tool's changes on props and variables: it rewrites any string that looks like a class (for example a prop named
`shadow`).
:::

## Design tokens

`theme.css` does not change the theme of your application. The styles, the Form.io templates and the react-formio
components read their own `--formio-*` variables, declared on `:root` with the values below. Override them on `:root`, or
on any parent element, to map Form.io to your design system.

| Token                                                                                    | Default                                    |
| ---------------------------------------------------------------------------------------- | ------------------------------------------ |
| `--formio-spacing`                                                                       | `0.25rem`                                  |
| `--formio-font-family`                                                                   | `"Source Sans Pro", sans-serif`            |
| `--formio-color-primary`, `--formio-color-primary-{50…900}`                              | `hsla(208, 100%, 43%, 1)` and its shades   |
| `--formio-color-secondary`, `--formio-color-secondary-{50…900}`                          | `hsla(190, 81%, 42%, 1)` and its shades    |
| `--formio-color-gray-{50…950}`, `--formio-color-gray-darker`                             | Tailwind CSS v3 `gray`, `#504747`          |
| `--formio-color-danger-{50…950}`                                                         | Tailwind CSS v3 `red`                      |
| `--formio-color-success-{50…950}`                                                        | Tailwind CSS v3 `green`                    |
| `--formio-color-warning-{50…950}`                                                        | Tailwind CSS v3 `yellow`                   |
| `--formio-color-info-{50…950}`                                                           | Tailwind CSS v3 `blue`                     |
| `--formio-radius-xs`, `--formio-radius-sm`, `--formio-radius-md`, `--formio-radius-full` | `0.125rem`, `0.25rem`, `0.375rem`, `100%`  |
| `--formio-shadow`, `--formio-shadow-xs`, `--formio-shadow-sm`, `--formio-shadow-md`, `--formio-shadow-inner` | Tailwind CSS v4 `shadow`, `shadow-xs`… |

Example, for a design system that ships its own Tailwind theme:

```css
@import "tailwindcss";
@import "@my-company/design-system/theme.css";
@import "@tsed/tailwind-formio/theme.css";
@source "../node_modules/@tsed/react-formio";

@import "@formio/js/dist/formio.full.css";
@import "@tsed/tailwind-formio/styles/index.css";

:root {
  --formio-font-family: var(--font-sans);

  --formio-color-primary: var(--color-brand);
  --formio-color-primary-50: color-mix(in oklab, var(--color-brand) 10%, white);
  --formio-color-primary-600: var(--color-brand);
  --formio-color-primary-700: var(--color-brand-active);

  --formio-color-gray-100: var(--color-grey-50);
  --formio-color-gray-200: var(--color-grey-100);
  --formio-color-gray-300: var(--color-grey-100);
  --formio-color-gray-500: var(--color-grey-400);
  --formio-color-gray-700: var(--color-grey-700);
  --formio-color-gray-800: var(--color-grey-900);

  --formio-color-danger-100: color-mix(in oklab, var(--color-error) 10%, white);
  --formio-color-danger-600: var(--color-error);
  --formio-color-danger-800: var(--color-error-active);

  --formio-radius-sm: var(--radius-sm);
  --formio-radius-md: var(--radius-md);
}
```

- The styles use the utilities `bg-formio-gray-100`, `text-formio-primary`, `rounded-formio-sm`, `shadow-formio-sm`…,
  declared with `@theme inline` under the `formio` name. They do not replace any color, radius or shadow of your theme,
  and you can use them in your own markup.
- The base rules the templates were designed with (borders default to `gray-200`, placeholders use `gray-400`, buttons get
  `cursor: pointer`, the Form.io font) apply inside the Form.io forms, builders and dialogs (`.formio-form`, `.formbuilder`,
  `.formio-dialog`) and the react-formio components only.
- The *Theme tokens* story shows the components with the default tokens and with tokens mapped to another design system.

### Keep the previous global theme

Before, `theme.css` also changed the theme of your application: the Tailwind CSS v3 palette (hex values) for `gray`,
`red`…, the `primary` and `secondary` colors, `--font-sans`, `--radius-full`, `--height-8` and `--max-width-sm` …
`--max-width-5xl` (which win over the `--container-*` sizes of `max-w-*`). If your own classes rely on them, import
`legacy-theme.css` after `theme.css`:

```css
@import "tailwindcss";
@import "@tsed/tailwind-formio/theme.css";
@import "@tsed/tailwind-formio/legacy-theme.css";
```

To keep the previous global base rules for your own elements too, add them to your stylesheet:

```css
@layer base {
  *,
  ::after,
  ::before,
  ::backdrop,
  ::file-selector-button {
    border-color: var(--color-gray-200, currentcolor);
  }

  input::placeholder,
  textarea::placeholder {
    color: var(--color-gray-400);
  }

  button:not(:disabled),
  [role="button"]:not(:disabled) {
    cursor: pointer;
  }
}
```

## Spacing scale

The styles, the Form.io templates and the react-formio components do not depend on the spacing scale of your theme.
They use their own unit, `--formio-spacing` (`0.25rem`), instead of `--spacing`. A design system that ships another
scale (for example `--spacing: calc(1rem / 16)`) does not change the forms, the tables or the modals.

- Override `--formio-spacing` on `:root` to make the forms denser or looser.
- `--spacing-30` and `--spacing-32` are no longer part of the theme: `p-30`, `w-32`… follow your spacing scale.
- The elements rendered by the templates and the components carry named classes (`formio-grid`, `formio-actions`,
  `pagination-group-item`…) instead of spacing utilities. They are declared in `@layer components` in
  `styles/layout.css`, so a utility passed through `className` (`gap-3`, `p-0`…) still overrides them.

## Visual differences to check

- Font size utilities (`text-base`, `text-sm`…) now set a unitless line height. With `text-base` on `body`, smaller texts
  such as badges no longer inherit a fixed `1.5rem` line height: add `line-height: 1.5rem` to `body` to keep the v3 rendering.
- `hover:` variants only apply on devices that support hover.
- `space-x-*` / `space-y-*` use a new selector (margin on all children but the last).
- Styles written outside a CSS layer now always win over Tailwind utilities. Put global resets in `@layer base`.
