import 'styled-components';

export const theme = {
  colors: {
    bg: '#f5f5f7',
    surface: '#ffffff',
    surfaceHover: '#f9f9fb',
    surfaceActive: '#f0f0f4',
    header: '#ffffff',
    headerBorder: '#e5e5ea',
    border: '#e5e5ea',
    borderFocus: '#4a7cff',
    primary: '#4a7cff',
    // primaryHover: '#3a6ae8',
    // primaryLight: 'rgba(74, 124, 255, 0.08)',
    text: '#1d1d1f',
    textSecondary: '#6e6e73',
    textMuted: '#9a9aa0',
    error: '#e53935',
    errorBg: 'rgba(229, 57, 53, 0.06)',
    errorBorder: 'rgba(229, 57, 53, 0.15)',
    amazonOrange: '#ff9900',
    amazonOrangeHover: '#e88b00',
    skeleton: '#ebebf0',
    skeletonShine: '#f5f5f7',
  },
  fonts: {
    body: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  },
  radii: {
    sm: '6px',
    md: '10px',
    lg: '12px',
    xl: '20px',
    full: '9999px',
  },
  shadows: {
    sm: '0 1px 3px rgba(0, 0, 0, 0.06)',
    md: '0 4px 12px rgba(0, 0, 0, 0.08)',
    lg: '0 8px 24px rgba(0, 0, 0, 0.1)',
    glow: '0 0 0 3px rgba(74, 124, 255, 0.15)',
    cardHover: '0 4px 16px rgba(0, 0, 0, 0.1)',
  },
  transitions: {
    fast: '0.15s ease',
    normal: '0.2s ease',
    slow: '0.3s ease',
  },
  headerHeight: '56px',
  maxWidth: '720px',
};

export type Theme = typeof theme;

declare module 'styled-components' {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type, @typescript-eslint/no-empty-interface
  export interface DefaultTheme extends Theme {}
}
