import React, { useMemo } from "react";
import CLIENT_CONFIG from "./clients.config";
import { Box } from "@mui/material";

type ClientConfig = typeof CLIENT_CONFIG;
type ClientId = keyof ClientConfig;

export default function useClientConfig() {
  const activeClientId = (import.meta.env.VITE_ACTIVE_CLIENT_ID) as ClientId;
  const clientConfig = useMemo(() => {
    return CLIENT_CONFIG[activeClientId]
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
      <Box
        component="img"
        src={clientConfig.logoImage}
        alt="Logo"
        sx={{
          height: 'auto',
          maxHeight: { xs: '48px', sm: '56px' },
          maxWidth: { xs: '150px', sm: '180px' },
          objectFit: 'contain'
        }}
      />
    </Box>
  );

  return { ...clientConfig, Logo }
}