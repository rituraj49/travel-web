import React from "react";
import {
  AppBar,
  Box,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Stack,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { useNavigate, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useKeycloak } from "@react-keycloak/web";
import LanguageCurrencySelector from "./LanguageCurrencySelector";
import useClientConfig from "../config/clients/useClientConfig";
import { Person, Person2, Person2TwoTone, Person4TwoTone, PersonOffSharp, PersonTwoTone } from "@mui/icons-material";

const Navbar: React.FC = () => {
  const { t } = useTranslation();
  const { keycloak } = useKeycloak();
  const { Logo } = useClientConfig();
  const [selected, setSelected] = React.useState("Search Flight");
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const isMobile = useMediaQuery("(max-width:1000px)");
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();

  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isHome = location.pathname === "/" || location.pathname === "/hotels";
  const isTransparent = isHome && !scrolled;

  const textColor = isTransparent ? "white" : "#475569";
  const textHoverColor = isTransparent ? "rgba(255,255,255,0.8)" : "#0f172a";
  const activeColor = isTransparent ? "white" : "#0f172a";
  const activeBgColor = isTransparent ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.03)";
  const hoverBgColor = isTransparent ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.05)";

  const toggleMobileMenu = () => setMobileOpen(!mobileOpen);
  const handleNavigation = (item: { label: string; path: string }) => {
    setSelected(item.label);
    navigate(item.path);
    if (isMobile) setMobileOpen(false);
  };

  const handleLoginLogout = () => {
    if (keycloak?.authenticated) {
      keycloak.logout();
    } else {
      keycloak?.login();
    }
  }

  const handleSignup = () => {
    keycloak.register();
  }

  const MobileDrawer = () => (
    <Box sx={{ width: 280, height: '100%' }}>
      <Box sx={{ p: 3, borderBottom: `1px solid ${theme.palette.divider}` }}>
        <Typography variant="h5" sx={{ fontWeight: 700, color: theme.palette.primary.main, textAlign: 'center' }}>
          SkyHub
        </Typography>
      </Box>

      <List sx={{ py: 2 }}>
        {/* Navigation items moved to search bar */}
      </List>

      <Box sx={{ p: 3, mt: 'auto' }}>
        <Stack spacing={2}>
          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 1 }}>
            <LanguageCurrencySelector isTransparent={false} />
          </Box>
          <Button onClick={() => {
            if (!keycloak?.authenticated) {
              console.log("not auth...");
            } else {
              console.log("auth true...");
            }
          }}>kc</Button>
          {
            !keycloak?.authenticated ? (
              <>
                <Button onClick={handleLoginLogout} variant="text" fullWidth sx={{ py: 1.5, fontSize: '16px', fontWeight: 500, border: 'none' }}>
                  {t("navbar.signIn")}
                </Button>
                <Button onClick={handleSignup} variant="contained" fullWidth sx={{ py: 1.5, fontSize: '16px', fontWeight: 500, border: 'none' }}>
                  {t("navbar.signUp")}
                </Button>
              </>
            ) : (
              <Stack direction="row" spacing={2} alignItems="center">
                <Typography variant="body2" sx={{ fontWeight: 600, color: theme.palette.text.primary }}>
                  {t("navbar.welcome")}, &nbsp;
                  <Box component="span" onClick={() => navigate("/profile")} sx={{
                    color: theme.palette.primary.main,
                    // fontWeight: 850,
                    border: 'none',
                    background: 'none',
                    cursor: 'pointer',
                  }}>
                    <Typography variant="button" component="span" sx={{ fontWeight: 700, textDecoration: 'underline' }}>
                      {keycloak?.tokenParsed?.name || t("navbar.guest")}
                    </Typography>
                    <IconButton
                      sx={{
                        bgcolor: "#EF7722",
                        color: "white",
                        width: 30,
                        height: 30,
                        ml: 1,
                        borderRadius: "100px",
                        "&:hover": {
                          bgcolor: "#d65a0a",
                          transform: "scale(1.05) rotate(10deg)"
                        },
                        transition: "all 0.3s ease"
                      }}
                    >
                      <PersonTwoTone />
                    </IconButton>
                  </Box>
                </Typography>
                <Button
                  variant="outlined"
                  onClick={handleLoginLogout}
                  sx={{
                    borderRadius: '100px',
                    textTransform: 'none',
                    borderWidth: '2px',
                    px: 3,
                    color: "#0f172a",
                    borderColor: theme.palette.divider,
                    bgcolor: theme.palette.primary.main,
                    '&:hover': { borderWidth: '2px', borderColor: theme.palette.primary.main, bgcolor: theme.palette.action.hover }
                  }}
                >
                  {t("navbar.signOut")}
                </Button>
              </Stack>
            )}

        </Stack>
      </Box>
    </Box>
  );

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        color="transparent"
        sx={{
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1100,
          background: isTransparent ? 'transparent !important' : 'rgba(255, 255, 255, 0.9) !important',
          backdropFilter: isTransparent ? 'none' : 'blur(12px)',
          WebkitBackdropFilter: isTransparent ? 'none' : 'blur(12px)',
          borderBottom: isTransparent ? 'none' : '1px solid rgba(0, 0, 0, 0.05)',
          boxShadow: 'none !important',
          px: { xs: 2.5, md: 6 },
          transition: 'all 0.3s ease'
        }}
      >
        <Toolbar disableGutters sx={{ justifyContent: "space-between", minHeight: '80px !important' }}>
          {/* Logo */}
          <Box sx={{ cursor: 'pointer', filter: isTransparent ? 'brightness(0) invert(1)' : 'none', transition: 'filter 0.3s ease' }}>
            <Logo onClick={() => navigate("/")} />
          </Box>

          {/* Center nav for desktop - Removed items per user request */}
          {!isMobile && (
            <Box sx={{ flexGrow: 1 }} />
          )}

          {/* Right side Actions */}
          {!isMobile && (
            <Stack direction="row" spacing={2} alignItems="center">
              <LanguageCurrencySelector isTransparent={isTransparent} />
              {!keycloak?.authenticated ? (
                <>
                  {/* Sign In — solid dark pill */}
                  <Button
                    variant="outlined"
                    onClick={handleLoginLogout}
                    sx={{
                      fontWeight: 600,
                      color: `${textColor} !important`,
                      textTransform: 'none',
                      fontSize: '0.875rem',
                      bgcolor: '#1a1a2e',
                      // color: '#fff',
                      boxShadow: '0 4px 14px rgba(0,0,0,0.25)',
                      '&:hover': {
                        bgcolor: '#2d2d44',
                        boxShadow: '0 8px 20px rgba(0,0,0,0.3)',
                        transform: 'translateY(-2px)',
                      },
                      transition: 'all 0.3s ease',
                    }}
                  >
                    {t("navbar.signIn")}
                  </Button>

                  {/* Sign Up — solid orange pill (primary CTA) */}
                  <Button
                    variant="contained"
                    onClick={handleSignup}
                    sx={{
                      fontWeight: 700,
                      px: 3.5,
                      py: 1.2,
                      borderRadius: '100px',
                      textTransform: 'none',
                      fontSize: '0.875rem',
                      bgcolor: '#EF7722',
                      color: '#fff',
                      boxShadow: '0 6px 18px rgba(239,119,34,0.25)',
                      '&:hover': {
                        bgcolor: '#D65A0A',
                        boxShadow: '0 10px 22px rgba(239,119,34,0.35)',
                        transform: 'translateY(-2px)',
                      },
                      transition: 'all 0.3s ease',
                    }}
                  >
                    {t("navbar.signUp")}
                  </Button>
                </>
              ) : (
                <Stack direction="row" spacing={2} alignItems="center">
                  <Typography variant="body2" sx={{ fontWeight: 600, color: textColor }}>
                    {t("navbar.welcome")}, &nbsp;
                    <Box component="span" onClick={() => navigate("/profile")} sx={{
                      color: activeColor,
                      // fontWeight: 850,
                      border: 'none',
                      background: 'none',
                      cursor: 'pointer',
                    }}>
                      <Typography variant="button" component="span" sx={{ fontWeight: 700, textDecoration: 'underline' }}>
                        {keycloak?.tokenParsed?.name || t("navbar.guest")}
                      </Typography>
                      <IconButton
                        sx={{
                          bgcolor: "#EF7722",
                          color: "white",
                          width: 30,
                          height: 30,
                          ml: 1,
                          borderRadius: "100px",
                          "&:hover": {
                            bgcolor: "#d65a0a",
                            transform: "scale(1.05) rotate(10deg)"
                          },
                          transition: "all 0.3s ease"
                        }}
                      >
                        <PersonTwoTone />
                      </IconButton>
                    </Box>
                  </Typography>
                  <Button
                    variant="outlined"
                    onClick={handleLoginLogout}
                    sx={{
                      borderRadius: '100px',
                      textTransform: 'none',
                      borderWidth: '2px',
                      px: 3,
                      color: activeColor,
                      borderColor: activeBgColor,
                      '&:hover': { borderWidth: '2px', borderColor: activeColor, bgcolor: hoverBgColor }
                    }}
                  >
                    {t("navbar.signOut")}
                  </Button>
                </Stack>
              )}
            </Stack>
          )}

          {/* Mobile toggle button */}
          {isMobile && (
            <IconButton
              onClick={toggleMobileMenu}
              sx={{
                p: 1.5,
                borderRadius: 2,
                border: 'none',
                color: activeColor,
                backgroundColor: isTransparent ? 'rgba(255,255,255,0.1)' : `${theme.palette.primary.main}10`,
                '&:hover': {
                  backgroundColor: isTransparent ? 'rgba(255,255,255,0.2)' : `${theme.palette.primary.main}20`,
                }
              }}
            >
              <MenuIcon sx={{ fontSize: 24 }} />
            </IconButton>
          )}
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={toggleMobileMenu}
        ModalProps={{
          keepMounted: true,
          BackdropProps: {
            sx: {
              backgroundColor: 'rgba(0, 0, 0, 0.3)',
              backdropFilter: 'blur(4px)',
              zIndex: 999
            }
          }
        }}
        sx={{
          zIndex: 1001,
          '& .MuiDrawer-paper': {
            borderTopLeftRadius: 16,
            borderBottomLeftRadius: 16,
            border: 'none',
            boxShadow: '-4px 0 24px rgba(0, 0, 0, 0.1)',
            top: 0,
            height: '100vh'
          }
        }}
      >
        <MobileDrawer />
      </Drawer>

      {/* Spacer for fixed navbar */}
      {!isHome && <Box sx={{ height: '72px' }} />}
    </>
  );
};

export default Navbar;
