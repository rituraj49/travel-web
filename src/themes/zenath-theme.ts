import { createTheme } from "@mui/material";

export const zenathTheme = createTheme({

    palette: {
        primary: {
            main: '#1c170bff',
            light: '#2a2826ff',
            dark: '#000000ff',
            contrastText: '#FFFFFF',
        },
        secondary: {
            main: '#cc0000ff', // Deep blue - complementary to orange
            light: '#ff3333ff',
            dark: '#990000ff',
            contrastText: '#FFFFFF',
        },
        background: {
            default: '#FFFFFF',
            paper: '#F8F9FA', // Slightly warmer than pure white
        },
        error: { main: '#F44336' },
        warning: { main: '#FF9800' },
        info: {
            main: '#0066CC', // Matching secondary for consistency
            light: '#E3F2FD',
            dark: '#004499',
        },
        success: { main: '#4CAF50' },
        divider: '#E0E0E0',
        text: {
            primary: '#1A1A1A', // Deep charcoal for better contrast
            secondary: '#4A4A4A', // Medium grey
            disabled: '#9E9E9E',
        },
        // Custom colors for commonly used shades
        grey: {
            50: '#FAFAFA',
            100: '#F5F5F5',
            200: '#EEEEEE',
            300: '#E0E0E0',
            400: '#BDBDBD',
            500: '#9E9E9E',
            600: '#757575',
            700: '#616161',
            800: '#424242',
            900: '#212121',
        },
        // Custom accent colors that work with orange
        common: {
            white: '#FFFFFF',
            black: '#000000',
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
                    transition: 'all 0.3s ease',
                    '&:hover': {
                        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                        transform: 'translateY(-1px)',
                    },
                },
                contained: {
                    '&.MuiButton-containedPrimary': {
                        background: 'linear-gradient(135deg, #050200ff 0%, #827d7bff 100%)',
                        '&:hover': {
                            background: 'linear-gradient(135deg, #474442ff 0%, #090401ff 100%)',
                            boxShadow: '0 6px 16px rgba(239, 119, 34, 0.4)',
                        },
                    },
                    '&.MuiButton-containedSecondary': {
                        background: 'linear-gradient(135deg, #0066CC 0%, #004499 100%)',
                        '&:hover': {
                            background: 'linear-gradient(135deg, #004499 0%, #003366 100%)',
                            boxShadow: '0 6px 16px rgba(0, 102, 204, 0.4)',
                        },
                    },
                    '&:disabled': {
                        color: '#9E9E9E',
                        // backgroundColor: '#F5F5F5',
                        opacity: 0.6,
                    },
                },
                outlined: {
                    '&.MuiButton-outlinedPrimary': {
                        borderColor: '#EF7722',
                        color: '#EF7722',
                        '&:hover': {
                            borderColor: '#D65A0A',
                            backgroundColor: 'rgba(239, 119, 34, 0.08)',
                            borderWidth: '2px',
                        },
                    },
                    '&.MuiButton-outlinedSecondary': {
                        borderColor: '#0066CC',
                        color: '#0066CC',
                        '&:hover': {
                            borderColor: '#004499',
                            backgroundColor: 'rgba(0, 102, 204, 0.08)',
                            borderWidth: '2px',
                        },
                    },
                },
                text: {
                    '&.MuiButton-textPrimary': {
                        color: '#4d4845ff',
                        '&:hover': {
                            backgroundColor: 'rgba(239, 119, 34, 0.08)',
                        },
                    },
                    '&.MuiButton-textSecondary': {
                        color: '#0066CC',
                        '&:hover': {
                            backgroundColor: 'rgba(0, 102, 204, 0.08)',
                        },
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
        MuiPaper: {
            styleOverrides: {
                root: {
                    backgroundImage: 'none',
                },
                elevation1: {
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
                },
                elevation2: {
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                },
                elevation3: {
                    boxShadow: '0 6px 16px rgba(0, 0, 0, 0.12)',
                },
            },
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    borderRadius: '12px',
                    border: '1px solid #E0E0E0',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.12)',
                        transform: 'translateY(-2px)',
                    },
                },
            },
        },
        MuiChip: {
            styleOverrides: {
                root: {
                    borderRadius: '6px',
                },
                colorPrimary: {
                    backgroundColor: 'rgba(239, 119, 34, 0.1)',
                    color: '#5d5955ff',
                    border: '1px solid rgba(239, 119, 34, 0.3)',
                },
                colorSecondary: {
                    backgroundColor: 'rgba(0, 102, 204, 0.1)',
                    color: '#0066CC',
                    border: '1px solid rgba(0, 102, 204, 0.3)',
                },
            },
        },
        MuiAlert: {
            styleOverrides: {
                root: {
                    borderRadius: '8px',
                },
                standardInfo: {
                    backgroundColor: 'rgba(0, 102, 204, 0.08)',
                    color: '#004499',
                    border: '1px solid rgba(0, 102, 204, 0.2)',
                    '& .MuiAlert-icon': {
                        color: '#0066CC',
                    },
                },
                standardSuccess: {
                    backgroundColor: 'rgba(76, 175, 80, 0.08)',
                    border: '1px solid rgba(76, 175, 80, 0.2)',
                },
                standardWarning: {
                    backgroundColor: 'rgba(255, 152, 0, 0.08)',
                    border: '1px solid rgba(255, 152, 0, 0.2)',
                },
                standardError: {
                    backgroundColor: 'rgba(244, 67, 54, 0.08)',
                    border: '1px solid rgba(244, 67, 54, 0.2)',
                },
            },
        },
    },
});