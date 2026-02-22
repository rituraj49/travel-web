import {
    Card,
    CardActionArea,
    CardContent,
    CardMedia,
    Typography,
    Grid,
    Box,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Divider,
} from "@mui/material";
import SortAndFilter, { type FilterOption } from "../../components/SortAndFilter";
import { useTranslation } from "react-i18next";
import axiosInstance from "../../config/api/axios.config";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../redux/store/hooks";
import { confirmHotelPricing, setSelectedHotel } from "../../redux/slices/hotelBookingSlice";
import HotelSortAndFilter from "../../components/hotels/HotelSortAndFilter";

function HotelSearchResults() {
    const { t } = useTranslation();
    const dispatch = useAppDispatch();
    const { hotels } = useAppSelector((state) => state.hotelSearch);
    const { selectedHotelOffer } = useAppSelector((state) => state.hotelBooking);

    const navigate = useNavigate();
    const [selectedHotelItem, setSelectedHotelItem] = useState(null);
    const [open, setOpen] = useState<string>("");
    const [filteredHotels, setFilteredHotels] = useState<any[]>(hotels);

    if (!hotels || hotels.length === 0) navigate("/hotels");

    const getNights = (offer) => {
        const start: any = new Date(offer.checkInDate);
        const end: any = new Date(offer.checkOutDate);
        return Math.round((end - start) / (1000 * 60 * 60 * 24));
    };

    const selectHotelItem = async (hotelItem: any) => {
        setSelectedHotelItem(hotelItem);
        setOpen("hotelDetails");
        // try {
        //     const res = await axiosInstance.get(`/hotels/offer-details?offerId=${hotelItem.offers[0].id}`);
        //     console.log('offer details: ', res);
        //     setSelectedOffer(res.data)
        // } catch (error) {
        //     console.error("Error selecting hotel item:", error);
        // }

        dispatch(confirmHotelPricing(hotelItem.offers[0].id)).unwrap()
            .then((data) => {
                // navigate("/hotels/booking");
                console.log("fetched confirmed hotel pricing ", selectedHotelOffer)
            })
            .catch((error) => {
                console.error("error while fetching offer details: ", error);
            });
    }

    const handleFilteredHotels = (filteredHotels: any[]) => {
        setFilteredHotels(filteredHotels);
    }

    const handleClose = () => {
        setOpen("");
    }

    const handleBookNow = (hotelItem: any) => {
        console.log("Booking hotel item: ", hotelItem);
        dispatch(setSelectedHotel(hotelItem));
        navigate("/hotels/booking");
    }

    return (
        <Box sx={{ mt: 2, display: "flex", flexDirection: "row", gap: 2 }}>
            <Box
                sx={{
                    width: { md: 320, lg: 360 },
                    minWidth: { md: 320, lg: 360 },
                    bgcolor: 'white',
                    border: '1px solid',
                    borderColor: 'grey.300',
                    position: 'sticky',
                    top: 0,
                    mt: 2,
                    borderRadius: { md: '20px 0 0 20px', lg: '20px' },
                    ml: { md: 2 },
                    alignSelf: 'flex-start',
                    maxHeight: 'calc(100vh - 120px)',
                    overflowY: 'auto',
                    // display: { sm: 'none', md: 'block'}
                }}
            >
                {/* <SortAndFilter
                    data={hotels}
                    onFilteredDataChange={(filteredData) => {
                        console.log("Filtered Data:", filteredData);
                    }}
                    sortOptions={sortOptions}
                    filterOptions={filterOptions}
                    title={t('sortFilter.title')}
                // defaultSort={{
                //     key: 'publishedFare',
                //     label: t('sortFilter.priceLowHigh'),
                //     direction: 'asc'
                // }}
                // customFilterLogic={customFilterLogic}
                /> */}
                <HotelSortAndFilter
                    hotels={hotels}
                    onFilteredHotelsChange={(filteredHotels) => {
                        handleFilteredHotels(filteredHotels);
                    }}
                />
            </Box>

            <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, mb: 4 }}>
                {filteredHotels.map((hotelItem, index) => {
                    const offer = hotelItem.offers?.[0]; // Using first available offer
                    const nights = offer ? getNights(offer) : 0;

                    return (
                        <Card
                            key={index}
                            elevation={3}
                            sx={{
                                borderRadius: 3,
                                overflow: "hidden",
                                width: "100%",
                                ":hover": { boxShadow: 6, cursor: "pointer" },
                            }}
                            onClick={() => selectHotelItem(hotelItem)}
                        >
                            <CardActionArea sx={{ display: "flex", alignItems: "stretch" }}>
                                {/* Thumbnail Image (left side) */}
                                {/* <CardMedia
                                    component="img"
                                    sx={{
                                        width: 240,
                                        height: "100%",
                                        objectFit: "cover",
                                        border: '2px solid red'
                                    }}
                                    image={`https://plus.unsplash.com/premium_photo-1661964071015-d97428970584?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0`}
                                    alt={hotelItem.hotel.name}
                                /> */}
                                <CardMedia
                                    component="img"
                                    image={`https://plus.unsplash.com/premium_photo-1661964071015-d97428970584?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0`}
                                    alt={hotelItem.hotel.name}
                                    sx={{
                                        width: 120,
                                        height: 120,
                                        objectFit: "cover",
                                        flexShrink: 0,
                                    }}
                                />

                                {/* Content (right side) */}
                                <CardContent sx={{ flex: 1 }}>
                                    <Typography variant="h6" fontWeight={600}>
                                        {hotelItem.hotel.name}
                                    </Typography>

                                    <Typography variant="body2" color="text.secondary">
                                        {hotelItem.hotel.cityCode}
                                    </Typography>

                                    {offer && (
                                        <Box sx={{ mt: 1 }}>
                                            <Typography variant="body2">
                                                <strong>{nights}</strong> nights •{" "}
                                                {offer.room?.typeEstimated?.bedType || "Room"}
                                            </Typography>

                                            <Typography
                                                variant="h6"
                                                sx={{ mt: 1, color: "primary.main" }}
                                            >
                                                {offer.price?.currency} {offer.price?.total}
                                            </Typography>
                                        </Box>
                                    )}
                                </CardContent>
                            </CardActionArea>
                        </Card>
                    );
                })}
            </Box>

            {selectedHotelOffer && (
                <Dialog
                    open={open === "hotelDetails"}
                    onClose={handleClose}
                    fullWidth
                    maxWidth="md"
                >
                    <Box
                        sx={{
                            height: 220,
                            backgroundImage: `url(https://plus.unsplash.com/premium_photo-1661964071015-d97428970584?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0`,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                        }}
                    />

                    {/* -------- TITLE -------- */}
                    <DialogTitle sx={{ pb: 1 }}>
                        <Typography variant="h5" fontWeight={700}>
                            {selectedHotelOffer.hotel.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            {selectedHotelOffer.hotel.cityCode}
                        </Typography>
                    </DialogTitle>

                    <Divider />

                    {/* -------- CONTENT -------- */}
                    <DialogContent dividers>
                        <Grid container spacing={3}>
                            {/* LEFT COLUMN — HOTEL INFO */}
                            <Grid sx={{ xs: 12, md: 7 }}>
                                <Typography variant="h6" sx={{ mb: 1 }}>
                                    Room Details
                                </Typography>

                                <Typography variant="body2" sx={{ whiteSpace: "pre-line" }}>
                                    {selectedHotelOffer.offers[0]?.room?.description?.text || "No room description."}
                                </Typography>

                                <Box sx={{ mt: 2 }}>
                                    <Typography variant="h6">Bed Type</Typography>
                                    <Typography variant="body2">
                                        {selectedHotelOffer.offers[0]?.room?.typeEstimated?.bedType} —{" "}
                                        {selectedHotelOffer.offers[0]?.room?.typeEstimated?.beds} beds
                                    </Typography>
                                </Box>

                                <Box sx={{ mt: 2 }}>
                                    <Typography variant="h6">Stay Duration</Typography>
                                    <Typography variant="body2">
                                        Check-in: {selectedHotelOffer.offers[0]?.checkInDate}
                                        <br />
                                        Check-out: {selectedHotelOffer.offers[0]?.checkOutDate}
                                    </Typography>
                                </Box>

                                <Box sx={{ mt: 2 }}>
                                    <Typography variant="h6">Guests</Typography>
                                    <Typography variant="body2">
                                        Adults: {selectedHotelOffer.offers[0]?.guests?.adults}
                                    </Typography>
                                </Box>
                            </Grid>

                            {/* RIGHT COLUMN — PRICE + POLICIES */}
                            <Grid sx={{ xs: 12, md: 5 }}>
                                <Box
                                    sx={{
                                        p: 2,
                                        bgcolor: "#f9f9f9",
                                        borderRadius: 2,
                                        border: "1px solid #eee",
                                    }}
                                >
                                    <Typography variant="h6" gutterBottom>
                                        Price Details
                                    </Typography>

                                    <Typography>
                                        Base Price: {selectedHotelOffer.offers[0]?.price?.currency} {selectedHotelOffer.offers[0]?.price?.base}
                                    </Typography>

                                    <Typography sx={{ mt: 1, fontWeight: 600, color: "green" }}>
                                        Total: {selectedHotelOffer.offers[0]?.price?.currency} {selectedHotelOffer.offers[0]?.price?.total}
                                    </Typography>

                                    {/* Policies */}
                                    <Box sx={{ mt: 3 }}>
                                        <Typography variant="h6">Policies</Typography>
                                        <Box>
                                            <Typography variant="body2" color="text.secondary">
                                                Payment Type: {selectedHotelOffer.offers[0]?.policies?.paymentType || "N/A"}
                                            </Typography>
                                            {/* <Typography variant="body2" color="text.secondary">
                                                {selectedHotelOffer.offers[0]?.description.text || ""}
                                            </Typography> */}
                                        </Box>
                                    </Box>
                                </Box>
                            </Grid>
                        </Grid>
                    </DialogContent>

                    {/* -------- ACTIONS -------- */}
                    <DialogActions sx={{ p: 2 }}>
                        <Button onClick={handleClose}>Close</Button>

                        <Button
                            variant="contained"
                            color="primary"
                            onClick={() => handleBookNow(selectedHotelOffer)}
                        >
                            Book Now
                        </Button>
                    </DialogActions>
                </Dialog>
            )}
        </Box>
    )
}

export default HotelSearchResults