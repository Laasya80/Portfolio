/** Colors for the WebGL scenes; three.js cannot read CSS tokens, so they mirror src/styles.css. */
export const scenePalette = {
  dark: {
    core: "#6d4bff",
    violet: "#8b6cff",
    cyan: "#4fd8f0",
    lavender: "#c9b8ff",
    particle: "#bcd9ff",
    line: "#8b6cff",
  },
  light: {
    core: "#6a45f0",
    violet: "#6a45f0",
    cyan: "#0e8fae",
    lavender: "#8a63d2",
    particle: "#5b3fd6",
    line: "#6a45f0",
  },
} as const;

export type SceneProps = {
  /** False when the visitor prefers reduced motion: the scene renders one still frame. */
  animate: boolean;
  /** False while the scene is scrolled out of view, so it stops drawing. */
  active: boolean;
  dark: boolean;
  onReady: () => void;
};
