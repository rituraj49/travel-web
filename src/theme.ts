import { createTheme, alpha } from "@mui/material";

// Modern 2026 Color Palette
const palette = {
  primary: { 
    main: '#EF7722', 
    light: '#FAA533', 
    dark: '#D65A0A',
    contrastText: '#FFFFFF'
  },
  secondary: { 
    main: '#0BA6DF',
    light: '#40C4F7',
    dark: '#0884B2',
    contrastText: '#FFFFFF'
  },
  neutral: {
    50: '#F8FAFC',
    100: '#F1F5F9',
    200: '#E2E8F0',
    300: '#CBD5E1',
    400: '#94A3B8',
    500: '#64748B',
    600: '#475569',
    700: '#334155',
    800: '#1E293B',
    900: '#0F172A',
  },
  background: { 
    default: '#FFFFFF', 
    paper: '#FFFFFF',
    subtle: '#F8FAFC' 
  },
  glass: {
    main: alpha('#FFFFFF', 0.8),
    border: alpha('#FFFFFF', 0.2),
    dark: alpha('#0F172A', 0.8),
  },
  error: { main: '#EF4444' },
  warning: { main: '#F59E0B' },
  info: { main: '#3B82F6' },
  success: { main: '#10B981' },
  divider: '#E2E8F0',
};

// Custom Shadows for Depth (Modern 2026 style: soft and deep)
const shadows = [
  'none',
  '0 2px 4px rgba(0,0,0,0.02)',
  '0 4px 8px rgba(0,0,0,0.04)',
  '0 8px 16px rgba(0,0,0,0.06)',
  '0 12px 24px rgba(0,0,0,0.08)',
  '0 16px 32px rgba(0,0,0,0.1)',
  '0 20px 40px rgba(0,0,0,0.12)',
  '0 24px 48px rgba(15, 23, 42, 0.15)', // Premium Elevation
  ...Array(17).fill('none') // Fill the rest to match MUI's 25 levels
];

export const theme = createTheme({
  palette,
  // @ts-ignore - custom shadows
  shadows,
  shape: {
    borderRadius: 12,
  },
  typography: {
    fontFamily: '"Outfit", "Inter", "Poppins", sans-serif',
    h1: { fontSize: '3.5rem', fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.1 },
    h2: { fontSize: '2.5rem', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.2 },
    h3: { fontSize: '2rem', fontWeight: 700, letterSpacing: '-0.02em' },
    h4: { fontSize: '1.5rem', fontWeight: 700, letterSpacing: '-0.01em' },
    h5: { fontSize: '1.25rem', fontWeight: 600 },
    h6: { fontSize: '1.125rem', fontWeight: 600 },
    body1: { fontSize: '1rem', lineHeight: 1.6, color: palette.neutral[700] },
    body2: { fontSize: '0.875rem', lineHeight: 1.5, color: palette.neutral[500] },
    button: { fontSize: '0.875rem', fontWeight: 700, textTransform: 'none' },
    overline: { letterSpacing: '0.2em', fontWeight: 800, textTransform: 'uppercase' },
  },

  components: {
    MuiContainer: {
      defaultProps: {
        maxWidth: 'lg',
      },
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: '100px', // More organic modern pill shape
          padding: '12px 24px',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 8px 20px rgba(239, 119, 34, 0.2)',
          },
          '&:active': {
            transform: 'translateY(0)',
          },
        },
        containedPrimary: {
          backgroundImage: `linear-gradient(135deg, ${palette.primary.main} 0%, ${palette.primary.dark} 100%)`,
          '&:hover': {
            backgroundImage: `linear-gradient(135deg, ${palette.primary.light} 0%, ${palette.primary.main} 100%)`,
          },
        },
        outlined: {
          borderWidth: '2px',
          '&:hover': {
            borderWidth: '2px',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: '24px',
          boxShadow: shadows[4],
          border: `1px solid ${palette.neutral[100]}`,
          transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            boxShadow: shadows[7],
            transform: 'translateY(-8px)',
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 700,
          borderRadius: '8px',
        },
        sizeSmall: {
          height: 24,
          fontSize: '0.7rem',
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        variant: "outlined",
      },
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: '12px',
            backgroundColor: palette.neutral[50],
            '& fieldset': {
              borderColor: palette.neutral[200],
            },
            '&:hover fieldset': {
              borderColor: palette.primary.main,
            },
          },
        },
      },
    },
  },
});