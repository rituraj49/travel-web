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
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useKeycloak } from "@react-keycloak/web";
import LanguageCurrencySelector from "./LanguageCurrencySelector";
import useClientConfig from "../config/clients/useClientConfig";

const navItems = [
  { path: "/", label: "navbar.searchFlight" },
  { path: "/hotels", label: "navbar.hotelSearch" },
  { path: "/cars", label: "navbar.carRental" },
  { path: "/packages", label: "navbar.packages" },
  { path: "/activities", label: "navbar.activities" },
  { path: "/check-booking", label: "navbar.fetchBooking" },
];

const Navbar: React.FC = () => {
  const { t } = useTranslation();
  const { keycloak } = useKeycloak();
  const { Logo } = useClientConfig();
  const [selected, setSelected] = React.useState("Search Flight");
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const isMobile = useMediaQuery("(max-width:1000px)");
  const navigate = useNavigate();
  const theme = useTheme();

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
          BookFlight
        </Typography>
      </Box>

      <List sx={{ py: 2 }}>
        {navItems.map((item) => (
          <ListItem key={item.label} disablePadding sx={{ mx: 1, mb: 0.5 }}>
            <ListItemButton
              onClick={() => handleNavigation(item)}
              sx={{
                borderRadius: 2,
                backgroundColor: selected === item.label ? `${theme.palette.primary.main}15` : 'transparent',
                border: 'none !important',
                outline: 'none !important',
                boxShadow: 'none !important',
                transition: 'all 0.2s ease-in-out',
                '&:focus': {
                  border: 'none !important',
                  outline: 'none !important',
                  boxShadow: 'none !important',
                },
                '&:hover': {
                  backgroundColor: `${theme.palette.primary.main}10`,
                  border: 'none !important',
                  outline: 'none !important',
                  boxShadow: 'none !important',
                }
              }}
            >
              <ListItemText
                primary={t(item.label)}
                primaryTypographyProps={{
                  sx: {
                    fontWeight: selected === item.label ? 600 : 500,
                    color: selected === item.label ? theme.palette.primary.main : theme.palette.text.primary,
                    fontSize: '16px'
                  },
                }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>

      <Box sx={{ p: 3, mt: 'auto' }}>
        <Stack spacing={2}>
          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 1 }}>
            <LanguageCurrencySelector />
          </Box>
          <Button onClick={handleLoginLogout} variant="text" fullWidth sx={{ py: 1.5, fontSize: '16px', fontWeight: 500, border: 'none' }}>
            {t("navbar.signIn")}
          </Button>
          <Button onClick={handleSignup} variant="contained" fullWidth sx={{ py: 1.5, fontSize: '16px', fontWeight: 500, border: 'none' }}>
            {t("navbar.signUp")}
          </Button>
        </Stack>
      </Box>
    </Box>
  );

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1100,
          backgroundColor: 'rgba(255, 255, 255, 0.8)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(0, 0, 0, 0.05)',
          px: { xs: 2.5, md: 6 },
          transition: 'all 0.3s ease'
        }}
      >
        <Toolbar disableGutters sx={{ justifyContent: "space-between", minHeight: '80px !important' }}>
          {/* Logo */}
          <Logo onClick={() => navigate("/")} />

          {/* Center nav for desktop */}
          {!isMobile && (
            <Box sx={{ flexGrow: 1, display: "flex", justifyContent: "center" }}>
              <Stack direction="row" spacing={1}>
                {navItems.map((item) => (
                  <Button
                    key={item.label}
                    onClick={() => handleNavigation(item)}
                    disableRipple
                    sx={{
                      color: selected === item.label ? '#0f172a' : '#64748b',
                      fontWeight: selected === item.label ? 700 : 500,
                      textTransform: "none",
                      fontSize: "15px",
                      px: 2.5,
                      py: 1,
                      borderRadius: '12px',
                      backgroundColor: selected === item.label ? 'rgba(0,0,0,0.03)' : 'transparent',
                      transition: 'all 0.2s ease',
                      "&:hover": {
                        color: '#0f172a',
                        backgroundColor: 'rgba(0,0,0,0.05)',
                        transform: 'translateY(-1px)'
                      },
                    }}
                  >
                    {t(item.label)}
                  </Button>
                ))}
              </Stack>
            </Box>
          )}

          {/* Right side Actions */}
          {!isMobile && (
            <Stack direction="row" spacing={2} alignItems="center">
              <LanguageCurrencySelector />
              {!keycloak?.authenticated ? (
                <>
                  <Button
                    onClick={handleLoginLogout}
                    sx={{
                      fontWeight: 600,
                      color: '#475569',
                      textTransform: 'none',
                      '&:hover': { color: '#0f172a', bgcolor: 'transparent' }
                    }}
                  >
                    {t("navbar.signIn")}
                  </Button>
                  <Button
                    variant="contained"
                    onClick={handleSignup}
                    sx={{
                      fontWeight: 700,
                      px: 4,
                      py: 1.2,
                      borderRadius: '100px',
                      textTransform: 'none',
                      bgcolor: '#EF7722',
                      boxShadow: '0 8px 16px rgba(239, 119, 34, 0.2)',
                      '&:hover': {
                        bgcolor: '#d6651a',
                        boxShadow: '0 12px 20px rgba(239, 119, 34, 0.3)',
                        transform: 'translateY(-2px)'
                      },
                      transition: 'all 0.3s ease'
                    }}
                  >
                    {t("navbar.signUp")}
                  </Button>
                </>
              ) : (
                <Stack direction="row" spacing={2} alignItems="center">
                  <Typography variant="body2" sx={{ fontWeight: 600, color: '#475569' }}>
                    {t("navbar.welcome")}, <Box component="span" sx={{ color: '#0f172a' }}>{keycloak?.tokenParsed?.name || t("navbar.guest")}</Box>
                  </Typography>
                  <Button
                    variant="outlined"
                    onClick={handleLoginLogout}
                    sx={{
                      borderRadius: '100px',
                      textTransform: 'none',
                      borderWidth: '2px',
                      px: 3,
                      '&:hover': { borderWidth: '2px' }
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
                backgroundColor: `${theme.palette.primary.main}10`,
                '&:hover': {
                  backgroundColor: `${theme.palette.primary.main}20`,
                }
              }}
            >
              <MenuIcon sx={{ color: theme.palette.primary.main, fontSize: 24 }} />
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
      <Box sx={{ height: '72px' }} />
    </>
  );
};

export default Navbar;
