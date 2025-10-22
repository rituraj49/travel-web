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
import FlightTakeoffIcon from "@mui/icons-material/FlightTakeoff";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useKeycloak } from "@react-keycloak/web";
import LanguageCurrencySelector from "./LanguageCurrencySelector";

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
          zIndex: 1000,
          backgroundColor: theme.palette.background.default,
          borderBottom: `1px solid ${theme.palette.divider}`,
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          px: { xs: 2, md: 4 },
          boxShadow: '0 2px 20px rgba(0, 0, 0, 0.08)',
          borderBottomLeftRadius: 16,
          borderBottomRightRadius: 16,
        }}
      >
        <Toolbar disableGutters sx={{ justifyContent: "space-between", minHeight: '72px !important' }}>
          {/* Logo */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              cursor: 'pointer',
              '&:hover': { opacity: 0.8 },
              transition: 'opacity 0.2s'
            }}
            onClick={() => navigate("/")}
          >
            <Box sx={{
              p: 1.5,
              borderRadius: 2,
              backgroundColor: `${theme.palette.primary.main}15`,
              mr: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.2s ease',
              '&:hover': {
                backgroundColor: `${theme.palette.primary.main}20`,
                transform: 'scale(1.05)'
              }
            }}>
              <FlightTakeoffIcon sx={{ color: theme.palette.primary.main, fontSize: 28 }} />
            </Box>
            <Typography
              variant="h5"
              sx={{
                color: "black",
                fontWeight: 700,
                letterSpacing: "-0.5px",
                background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}
            >
              BookFlight
            </Typography>
          </Box>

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
                      color: selected === item.label ? theme.palette.primary.main : theme.palette.text.secondary,
                      fontWeight: selected === item.label ? 600 : 500,
                      textTransform: "none",
                      fontSize: "15px",
                      px: 2.5,
                      py: 1,
                      borderRadius: 2,
                      backgroundColor: selected === item.label ? `${theme.palette.primary.main}10` : 'transparent',
                      border: 'none !important',
                      outline: 'none !important',
                      boxShadow: 'none !important',
                      transition: 'all 0.2s ease-in-out',
                      "&:focus": {
                        border: 'none !important',
                        outline: 'none !important',
                        boxShadow: 'none !important',
                      },
                      "&:hover": {
                        color: theme.palette.primary.main,
                        backgroundColor: `${theme.palette.primary.main}08`,
                        transform: 'translateY(-1px)',
                        border: 'none !important',
                        outline: 'none !important',
                        boxShadow: 'none !important',
                      },
                    }}
                  >
                    {t(item.label)}
                  </Button>
                ))}
              </Stack>
            </Box>
          )}
{/* <Button onClick={()=>console.log(keycloak.tokenParsed)}>keycloak</Button>
<Button onClick={()=>console.log(keycloak.token)}>keycloak</Button> */}
          {/* Sign In / Sign Up desktop buttons */}
          {!isMobile && (
            <Stack direction="row" spacing={1.5} alignItems="center">
              <LanguageCurrencySelector />
              {!keycloak?.authenticated ?
                (<>
                  <Button
                    variant="text"
                    onClick={handleLoginLogout}
                    sx={{
                      fontWeight: 500,
                      px: 2.5,
                      border: 'none',
                      '&:hover': {
                        backgroundColor: `${theme.palette.primary.main}08`,
                      }
                    }}
                  >
                    {t("navbar.signIn")}
                  </Button>
                  <Button
                    variant="contained"
                    onClick={handleSignup}
                    sx={{
                      fontWeight: 500,
                      px: 3,
                      borderRadius: 2,
                      border: 'none',
                      boxShadow: `0 4px 12px ${theme.palette.primary.main}30`,
                      '&:hover': {
                        transform: 'translateY(-1px)',
                        boxShadow: `0 6px 16px ${theme.palette.primary.main}40`,
                      }
                    }}
                  >
                    {t("navbar.signUp")}
                  </Button>
                </>) : (
                  <>
                    <Typography variant="body2" sx={{ alignSelf: 'center', color: theme.palette.text.secondary }}>
                      {t("navbar.welcome")}, {keycloak?.tokenParsed?.name || t("navbar.guest")}
                    </Typography>
                    <Button
                      variant="contained"
                      onClick={handleLoginLogout}
                      sx={{
                        fontWeight: 500,
                        px: 3,
                        borderRadius: 2,
                        border: 'none',
                        boxShadow: `0 4px 12px ${theme.palette.primary.main}30`,
                        '&:hover': {
                          transform: 'translateY(-1px)',
                          boxShadow: `0 6px 16px ${theme.palette.primary.main}40`,
                        }
                      }}
                    >
                      {t("navbar.signOut")}
                    </Button>
                  </>
                )
              }
            </Stack>
          )
          }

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
