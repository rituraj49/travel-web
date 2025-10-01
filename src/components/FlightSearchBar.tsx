import { Box } from "@mui/material";

function FlightSearchBar() {
  return (
     <Box
      sx={{
        backgroundImage: "url('/flightsearch-1.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "5vh",
        px: { xs: 1, md: 2 },
        pt: { xs: 2, md: 3 },
        pb: { xs: 2, md: 3 },
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >

    </Box>
  )
}
export default FlightSearchBar;