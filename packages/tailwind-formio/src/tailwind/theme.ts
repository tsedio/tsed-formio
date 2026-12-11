/**
 * Custom colors of the theme: defaults of the `--formio-color-primary-*` and `--formio-color-secondary-*` tokens (`theme.css`)
 * and the `--color-primary-*` and `--color-secondary-*` keys of `legacy-theme.css`.
 * Keep both files in sync.
 */
const primary = "hsla(208, 100%, 43%, 1)";
const secondary = "hsla(190, 81%, 42%, 1)";

export const themeColors = {
  primary: {
    DEFAULT: primary,
    50: "hsla(208, 100%, 91%, 1)",
    100: "hsla(208, 100%, 83%, 1)",
    200: "hsla(208, 100%, 75%, 1)",
    300: "hsla(208, 100%, 67%, 1)",
    400: "hsla(208, 100%, 59%, 1)",
    500: "hsla(208, 100%, 51%, 1)",
    600: primary,
    700: "hsla(208, 100%, 35%, 1)",
    800: "hsla(208, 100%, 27%, 1)",
    900: "hsla(208, 100%, 19%, 1)"
  },
  secondary: {
    DEFAULT: secondary,
    50: "hsla(190, 81%, 90%, 1)",
    100: "hsla(190, 81%, 82%, 1)",
    200: "hsla(190, 81%, 74%, 1)",
    300: "hsla(190, 81%, 66%, 1)",
    400: "hsla(190, 81%, 58%, 1)",
    500: "hsla(190, 81%, 50%, 1)",
    600: secondary,
    700: "hsla(190, 81%, 34%, 1)",
    800: "hsla(190, 81%, 28%, 1)",
    900: "hsla(190, 81%, 20%, 1)"
  },
  "gray-darker": "#504747"
};
