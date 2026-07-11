'use client';

import { createTheme } from '@mui/material/styles';

/**
 * MUI theme aligned with the Tailwind/zinc palette used in the app shell.
 * `cssVariables` + colorSchemes keeps MUI in sync with the OS dark mode the
 * Tailwind layer already follows via prefers-color-scheme.
 */
export const theme = createTheme({
  cssVariables: true,
  colorSchemes: { light: true, dark: true },
  typography: {
    fontFamily: 'var(--font-geist-sans), Arial, Helvetica, sans-serif',
  },
  shape: { borderRadius: 8 },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { textTransform: 'none' } },
    },
  },
});
