import { createContext, useContext } from 'react';

export type Theme = 'dark' | 'light';

export interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

export interface CanvasSagePalette {
  isDark: boolean;
  base: [number, number, number, number];
  mid: [number, number, number];
  bright: [number, number, number];
  peak: [number, number, number];
}

export const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

/** Access the current dark/light theme and toggle function. */
export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return ctx;
}

/** Return the botanical emerald + obsidian/alabaster canvas palette for the active theme. */
export function getSageCanvasPalette(): CanvasSagePalette {
  const isDark = document.documentElement.classList.contains('dark');
  return {
    isDark,
    base: isDark ? [244, 242, 245, 0.08] : [20, 19, 22, 0.10],
    mid: isDark ? [66, 132, 86] : [118, 174, 132],
    bright: isDark ? [118, 189, 132] : [63, 133, 82],
    peak: isDark ? [168, 226, 179] : [37, 94, 54],
  };
}

/** Interpolate an emerald green rgba fill string for a normalized energy value [0, 1]. */
export function resolveSageFill(
  palette: CanvasSagePalette,
  energy: number,
  maxAlphaDark = 0.84,
  maxAlphaLight = 0.78
): string {
  if (energy < 0.04) {
    return `rgba(${palette.base[0]}, ${palette.base[1]}, ${palette.base[2]}, ${palette.base[3]})`;
  }
  let [r, g, b] = palette.mid;
  if (energy > 0.72) {
    const k = (energy - 0.72) / 0.28;
    r = Math.round(palette.bright[0] + (palette.peak[0] - palette.bright[0]) * k);
    g = Math.round(palette.bright[1] + (palette.peak[1] - palette.bright[1]) * k);
    b = Math.round(palette.bright[2] + (palette.peak[2] - palette.bright[2]) * k);
  } else if (energy > 0.3) {
    const k = (energy - 0.3) / 0.42;
    r = Math.round(palette.mid[0] + (palette.bright[0] - palette.mid[0]) * k);
    g = Math.round(palette.mid[1] + (palette.bright[1] - palette.mid[1]) * k);
    b = Math.round(palette.mid[2] + (palette.bright[2] - palette.mid[2]) * k);
  }
  const alpha = palette.isDark ? 0.16 + energy * maxAlphaDark : 0.18 + energy * maxAlphaLight;
  return `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
}

/** Precompute a 16-bucket rgba lookup table so canvas loops allocate zero strings per frame. */
export function buildSageFillLUT(
  palette: CanvasSagePalette,
  steps = 16,
  maxAlphaDark = 0.82,
  maxAlphaLight = 0.74
): string[] {
  return Array.from({ length: steps }, (_, i) => {
    const energy = i === 0 ? 0 : i / (steps - 1);
    return resolveSageFill(palette, energy, maxAlphaDark, maxAlphaLight);
  });
}
