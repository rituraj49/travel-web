import { Box, Button, Typography } from "@mui/material"
import FlightSearchBar from "../components/flights/FlightSearchBar"
import PopularDestinations from "../components/PopularDestinations"
import en from "../config/languages/en.json"
import { useTranslation } from "react-i18next"
import useClientConfig from "../config/clients/useClientConfig"
import { useEffect } from "react"
import { resetBooking } from "../redux/slices/bookingSlice"
import { useAppDispatch } from "../redux/store/hooks"
import HotelSearchBar from "../components/hotels/HotelSearchBar"

interface HomeProps {
  searchType?: 'flights' | 'hotels';
}

function Home({ searchType = 'flights' }: HomeProps) {
  const { t, i18n } = useTranslation();
  const { backgroundImage } = useClientConfig();
  const dispatch = useAppDispatch();

  useEffect(() => {
    // reset previous booking data
    dispatch(resetBooking());
  }, []);
  return (
    <>
      <Box
        sx={{
          minHeight: "58vh",
          // backgroundImage: "url('/assets/skyhub/flightsearch-1.png')",
          // backgroundImage: `url('${imagepath')`,
          backgroundImage: `url('${backgroundImage}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "flex-start",
          px: 2,
          py: 6,
          pt: 8,
          borderRadius: "0 0 24px 24px",
        }}
      >
        {/* Header Section */}
        <Box sx={{
          textAlign: "center",
          mb: 2,
          maxWidth: "1000px",
          mx: "auto",
          // px: 2
        }}>
          <Typography
            variant="h1"
            sx={{
              color: "white",
              mb: 0,
              textShadow: "2px 2px 8px rgba(0,0,0,0.7)",
              fontSize: { xs: "2.5rem", sm: "3rem", md: "3.5rem", lg: "3.5rem" },
              fontWeight: 200,
              fontFamily: 'Playfair Display, serif',
              lineHeight: 1.1,
              letterSpacing: '-0.03em',
              display: 'block'
            }}
          >
            {t("headerHome")}
          </Typography>
        </Box>
        {searchType === 'flights' ? <FlightSearchBar /> : <HotelSearchBar />}
      </Box>
      <PopularDestinations />
    </>
  )
}
export default Home