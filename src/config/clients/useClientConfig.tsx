import React, { useMemo } from "react";
import CLIENT_CONFIG from "./clients.config";
import { Box, Typography } from "@mui/material";
import { theme } from "../../theme";
import FlightTakeoffIcon from "@mui/icons-material/FlightTakeoff";

type ClientConfig = typeof CLIENT_CONFIG;
type ClientId = keyof ClientConfig;

export default function useClientConfig() {
    const activeClientId = (import.meta.env.VITE_ACTIVE_CLIENT_ID || "skyhub") as ClientId;
    const clientConfig = useMemo(() => {
        return CLIENT_CONFIG[activeClientId] || {}
    }, [activeClientId]);

    const Logo = ({ onClick }: { onClick: () => void }) => (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              cursor: 'pointer',
              '&:hover': { opacity: 0.8 },
              transition: 'opacity 0.2s'
            }}
            onClick={onClick}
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
        );

    return { ...clientConfig, Logo }
}