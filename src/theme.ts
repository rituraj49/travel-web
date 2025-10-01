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
    fontFamily: 'Inter, system-ui, sans-serif',
    h1: { fontSize: '2.5rem', fontWeight: 600 },
    h2: { fontSize: '2rem', fontWeight: 600 },
    h3: { fontSize: '1.75rem', fontWeight: 600 },
    h4: { fontSize: '1.5rem', fontWeight: 600 },
    h5: { fontSize: '1.25rem', fontWeight: 600 },
    h6: { fontSize: '1.125rem', fontWeight: 600 },
    body1: { fontSize: '1rem', fontWeight: 400 },
    body2: { fontSize: '0.875rem', fontWeight: 400 },
    button: { fontSize: '0.875rem', fontWeight: 500, textTransform: 'none' },
  },
});