import { createTheme } from "@mui/material";

export const theme = createTheme({

  palette: {
    primary: { main: '#EF7722', light: '#FAA533', dark: '#D65A0A' },
    secondary: { main: '#c74c1bff' },
    background: { default: '#FFFFFF', paper: '#EBEBEB' },
    error: { main: '#F44336' },
    warning: { main: '#FF9800' },
    info: { main: '#1976d2' }, // Updated to match #1976d2 used in components
    success: { main: '#4CAF50' },
    divider: '#EBEBEB',
    // Custom colors for commonly used shades
    grey: {
      50: '#fafafa',
      100: '#f5f5f5',
      200: '#eeeeee',
      300: '#e0e0e0',
      400: '#bdbdbd',
      500: '#9e9e9e',
      600: '#757575',
      700: '#616161',
      800: '#424242',
      900: '#212121',
    },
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
    MuiSelect: {
      defaultProps: {
        variant: "standard"
      }
    },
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
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
          },
        },
        // Note: Material-UI will automatically use primary colors from palette
        // These styles will work with the theme colors defined above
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