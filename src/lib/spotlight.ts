
import type { CSSProperties, PointerEvent } from "react";

type SpotlightOptions = {
  radius?: number;
  color?: string;
  opacity?: number;
  disabled?: boolean;
};

type SpotlightCSSProperties = CSSProperties & {
  "--mx"?: string;
  "--my"?: string;
  "--spotlight-color"?: string;
  "--spotlight-opacity"?: number;
  "--spotlight-radius"?: string;
};

/**
 * Updates cursor position on the hovered element.
 * Use with React onPointerMove.
 */
export function spotlight(
  event: PointerEvent<HTMLElement>
) {
  const element = event.currentTarget;

  if (
    event.pointerType === "touch" ||
    !window.matchMedia("(pointer: fine)").matches
  ) {
    return;
  }

  const rect = element.getBoundingClientRect();

  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;

  element.style.setProperty("--mx", `${x}px`);
  element.style.setProperty("--my", `${y}px`);
}

/**
 * Clears the spotlight when the pointer leaves.
 */
export function resetSpotlight(
  event: PointerEvent<HTMLElement>
) {
  const element = event.currentTarget;

  element.style.setProperty("--mx", "50%");
  element.style.setProperty("--my", "50%");
}

/**
 * Generates reusable spotlight CSS properties.
 */
export function getSpotlightStyle(
  options: SpotlightOptions = {}
): SpotlightCSSProperties {
  const {
    radius = 420,
    color = "139,92,246",
    opacity = 0.18,
  } = options;

  return {
    "--mx": "50%",
    "--my": "50%",
    "--spotlight-color": color,
    "--spotlight-opacity": opacity,
    "--spotlight-radius": `${radius}px`,
    background: `
      radial-gradient(
        var(--spotlight-radius) circle at var(--mx) var(--my),
        rgba(
          var(--spotlight-color),
          var(--spotlight-opacity)
        ),
        transparent 65%
      )
    `,
  };
}

/**
 * Default violet spotlight.
 */
export const SPOTLIGHT_STYLE = getSpotlightStyle();
