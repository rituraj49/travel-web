import { createTheme } from "@mui/material";

export const theme = createTheme({

  palette: {
    primary: { main: '#EF7722', light: '#FAA533', dark: '#D65A0A' },
    secondary: { main: '#FAA533' },
    background: { default: '#FFFFFF', paper: '#EBEBEB' },
    error: { main: '#F44336' },
    warning: { main: '#FF9800' },
    info: { main: '#0BA6DF' },
    success: { main: '#4CAF50' },
    divider: '#EBEBEB',
  },


  typography: {
    fontFamily: 'Poppins, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    h1: { fontSize: '2.5rem', fontWeight: 600 },
    h2: { fontSize: '2rem', fontWeight: 600 },
    h3: { fontSize: '1.75rem', fontWeight: 600 },
    h4: { fontSize: '1.5rem', fontWeight: 600 },
    h5: { fontSize: '1.25rem', fontWeight: 600 },
    h6: { fontSize: '1.125rem', fontWeight: 600 },
    body1: { fontSize: '1rem', fontWeight: 400 },
    body2: { fontSize: '0.875rem', fontWeight: 400 },
    button: { fontSize: '0.875rem', fontWeight: 500, textTransform: 'none' },
    // Custom typography variants
    // hero: { 
    //   fontSize: '3.5rem', 
    //   fontWeight: 700, 
    //   lineHeight: 1.1,
    //   letterSpacing: '-0.02em',
    //   fontFamily: 'Playfair Display, serif'
    // },
    // subtitle: { 
    //   fontSize: '1.25rem', 
    //   fontWeight: 400, 
    //   lineHeight: 1.4,
    //   color: '#666666',
    //   fontFamily: 'Poppins, sans-serif'
    // },
  },


  components: {
    MuiTextField: {
      defaultProps: {
        variant: "standard"
      }
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '8px',
          padding: '10px 20px',
          fontSize: '0.875rem',
          fontWeight: 500,
          textTransform: 'none',
          boxShadow: 'none',
          border: 'none !important',
          outline: 'none !important',
          '&:hover': {
            boxShadow: '0 2px 8px rgba(154, 105, 48, 0.15)',
          },
        },
        contained: {
          backgroundColor: '#EF7722',
          color: '#FFFFFF',
          '&:hover': {
            backgroundColor: '#D65A0A',
          },
          '&:disabled': {
            backgroundColor: '#EBEBEB',
            color: '#9E9E9E',
          },
        },
        outlined: {
          borderColor: '#EF7722',
          color: '#EF7722',
          '&:hover': {
            borderColor: '#D65A0A',
            backgroundColor: 'rgba(239, 119, 34, 0.04)',
          },
        },
        text: {
          color: '#EF7722',
          '&:hover': {
            backgroundColor: 'rgba(239, 119, 34, 0.04)',
          },
        },
        sizeSmall: {
          padding: '6px 16px',
          fontSize: '0.75rem',
        },
        sizeLarge: {
          padding: '14px 28px',
          fontSize: '1rem',
        },
      },
    },
  },
});