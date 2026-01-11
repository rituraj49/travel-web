import { AppBar, Box, Button, Divider, Drawer, IconButton, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Toolbar, Typography } from '@mui/material';
import { Outlet, useNavigate } from 'react-router-dom';
import MenuIcon from "@mui/icons-material/Menu";
import DashboardIcon from "@mui/icons-material/Dashboard";
import FlightTakeoffIcon from "@mui/icons-material/FlightTakeoff";
import PeopleIcon from "@mui/icons-material/People";
import SettingsIcon from "@mui/icons-material/Settings";
import { useState } from 'react';
import { useKeycloak } from '@react-keycloak/web';
import PriceChangeIcon from '@mui/icons-material/PriceChange';
import DashboardCustomizeIcon from '@mui/icons-material/DashboardCustomize';
const drawerWidth = 240;

function AdminLayout() {
  const { keycloak } = useKeycloak();
  const [mobileOpen, setMobileOpen] = useState(false);

  const location = window.location.pathname;
  const navigate = useNavigate();

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const drawer = (
    <div>
      <Toolbar>
        <Typography variant="h6" noWrap>
          Admin Panel
        </Typography>
      </Toolbar>
      <Divider />
      <List>
        {[
          // { text: "Dashboard", icon: <DashboardIcon /> },
          { key: 'bookings', text: "Bookings", icon: <DashboardIcon /> },
          { key: 'flights', text: "Flights", icon: <FlightTakeoffIcon /> },
          { key: 'users', text: "Users", icon: <PeopleIcon /> },
          { key: 'settings', text: "Settings", icon: <SettingsIcon /> },
          { key: 'price-rules', text: "Price Rules", icon: <PriceChangeIcon /> },
          { key: 'reservation-dashboard', text: "Reservation Dashboard", icon: <DashboardCustomizeIcon /> },
        ].map((item) => (
          <ListItem
            key={item.text}
            disablePadding
            sx={{ backgroundColor: `${location.includes(item.key) ? 'primary.main' : 'inherit'}`, color: `${location.includes(item.key) ? 'white' : 'inherit'}` }}
            onClick={() => navigate(`/admin/${item.key}`)}
          >
            <ListItemButton>
              <ListItemIcon>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </div>
  );
  return (
    <>
      <AppBar
        position="fixed"
        sx={{
          // width: { sm: `calc(100% - ${drawerWidth}px)` },
          // ml: { sm: `${drawerWidth}px` },
          bgcolor: "primary.light",
          color: "white",
        }}
      >
        <Toolbar>
          <Box>
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ mr: 2, display: {} }}
            >
              <MenuIcon />
            </IconButton>
            <Typography variant="h6" noWrap component="div">
              Admin Dashboard
            </Typography>
          </Box>
          <Box sx={{ flexGrow: 1 }}>
            {
              keycloak.authenticated ? (
                <>
                  <Typography variant="body1" align="right">
                    Logged in as: {keycloak.tokenParsed?.preferred_username}
                    <Button variant='contained' onClick={() => keycloak.logout()}>Logout</Button>
                  </Typography>
                </>
              ) : null
            }
          </Box>
        </Toolbar>
      </AppBar>
      <Box
        component="nav"
        sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
        aria-label="admin sidebar"
      >
        {/* Mobile View */}
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            // display: { xs: "block", sm: "none" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
            },
          }}
        >
          {drawer}
        </Drawer>

        {/* Desktop View */}
        {/* <Drawer
          variant="permanent"
          sx={{
            display: { xs: "none", sm: "block" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
            },
          }}
          open
        >
          {drawer}
        </Drawer> */}
      </Box>
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          // width: { sm: `calc(100% - ${drawerWidth}px)` },
          mt: 8,
        }}
      >
        <Outlet />
      </Box>
    </>
  )
}

export default AdminLayout