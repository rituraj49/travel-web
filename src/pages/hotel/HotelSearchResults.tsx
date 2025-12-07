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

const hotelOffers = [
    {
        "type": "hotel-offers",
        "hotel": {
            "type": "hotel",
            "hotelId": "ALNYC647",
            "chainCode": "AL",
            "brandCode": null,
            "dupeId": "501447323",
            "name": "Aloft Manhattan Downtown Financial District",
            "cityCode": "NYC",
            "latitude": 40.71041,
            "longitude": -74.00666
        },
        "available": true,
        "offers": [
            {
                "type": null,
                "id": "EO0URNNJGX",
                "checkInDate": "2025-12-10",
                "checkOutDate": "2025-12-15",
                "roomQuantity": null,
                "rateCode": "RAC",
                "rateFamilyEstimated": null,
                "category": null,
                "description": null,
                "commission": null,
                "boardType": null,
                "room": {
                    "type": "LDB",
                    "typeEstimated": {
                        "category": null,
                        "beds": 1,
                        "bedType": "KING"
                    },
                    "description": {
                        "text": "Long Term Stay rate\nSleeps 2, Fast & free WiFi throughout the\nhotel, 1 King, 210sqft/19sqm-230sqft/21sqm,",
                        "lang": "EN"
                    }
                },
                "guests": {
                    "adults": 2
                },
                "price": {
                    "currency": "USD",
                    "base": "2152.50",
                    "total": "2487.50",
                    "variations": {
                        "average": {
                            "base": "430.50"
                        },
                        "changes": [
                            {
                                "startDate": "2025-12-10",
                                "endDate": "2025-12-11",
                                "total": null
                            },
                            {
                                "startDate": "2025-12-11",
                                "endDate": "2025-12-12",
                                "total": null
                            },
                            {
                                "startDate": "2025-12-12",
                                "endDate": "2025-12-13",
                                "total": null
                            },
                            {
                                "startDate": "2025-12-13",
                                "endDate": "2025-12-14",
                                "total": null
                            },
                            {
                                "startDate": "2025-12-14",
                                "endDate": "2025-12-15",
                                "total": null
                            }
                        ]
                    }
                },
                "policies": {
                    "paymentType": "guarantee",
                    "cancellation": null,
                    "guarantee": null,
                    "deposit": null,
                    "prepay": null,
                    "holdTime": null,
                    "checkInOut": null
                },
                "self": "https://test.api.amadeus.com/v3/shopping/hotel-offers/EO0URNNJGX?lang=en"
            }
        ],
        "self": "https://test.api.amadeus.com/v3/shopping/hotel-offers?hotelIds=ALNYC647&adults=2&checkInDate=2025-12-10&checkOutDate=2025-12-15&countryOfResidence=US&currency=USD&lang=en&roomQuantity=1"
    },
    {
        "type": "hotel-offers",
        "hotel": {
            "type": "hotel",
            "hotelId": "FNNYCLMF",
            "chainCode": "FN",
            "brandCode": null,
            "dupeId": "700222829",
            "name": "Fairfield Inn by Marriott New York Manhattan Financial District",
            "cityCode": "NYC",
            "latitude": 40.70604,
            "longitude": -74.00502
        },
        "available": true,
        "offers": [
            {
                "type": null,
                "id": "H2HQ01CT02",
                "checkInDate": "2025-12-10",
                "checkOutDate": "2025-12-15",
                "roomQuantity": null,
                "rateCode": "RAC",
                "rateFamilyEstimated": null,
                "category": null,
                "description": null,
                "commission": null,
                "boardType": null,
                "room": {
                    "type": "LDE",
                    "typeEstimated": {
                        "category": null,
                        "beds": 2,
                        "bedType": "TWIN"
                    },
                    "description": {
                        "text": "Stay more Save more, Grab and Go breakfast daily, WiFi\n2 Twin, Mini fridge, Wireless internet,\ncomplimentary, Wired internet, complimentary,",
                        "lang": "EN"
                    }
                },
                "guests": {
                    "adults": 2
                },
                "price": {
                    "currency": "USD",
                    "base": "1988.00",
                    "total": "2298.72",
                    "variations": {
                        "average": {
                            "base": "397.60"
                        },
                        "changes": [
                            {
                                "startDate": "2025-12-10",
                                "endDate": "2025-12-11",
                                "total": null
                            },
                            {
                                "startDate": "2025-12-11",
                                "endDate": "2025-12-12",
                                "total": null
                            },
                            {
                                "startDate": "2025-12-12",
                                "endDate": "2025-12-13",
                                "total": null
                            },
                            {
                                "startDate": "2025-12-13",
                                "endDate": "2025-12-14",
                                "total": null
                            },
                            {
                                "startDate": "2025-12-14",
                                "endDate": "2025-12-15",
                                "total": null
                            }
                        ]
                    }
                },
                "policies": {
                    "paymentType": "guarantee",
                    "cancellation": null,
                    "guarantee": null,
                    "deposit": null,
                    "prepay": null,
                    "holdTime": null,
                    "checkInOut": null
                },
                "self": "https://test.api.amadeus.com/v3/shopping/hotel-offers/H2HQ01CT02?lang=en"
            }
        ],
        "self": "https://test.api.amadeus.com/v3/shopping/hotel-offers?hotelIds=FNNYCLMF&adults=2&checkInDate=2025-12-10&checkOutDate=2025-12-15&countryOfResidence=US&currency=USD&lang=en&roomQuantity=1"
    },
]

function HotelSearchResults() {
    const { t } = useTranslation();
    const sortOptions: any = [
        {
            key: 'publishedFare',
            label: t('sortFilter.priceLowHigh'),
            direction: 'asc'
        },
        {
            key: 'publishedFare',
            label: t('sortFilter.priceHighLow'),
            direction: 'desc'
        }
    ];

    const filterOptions: FilterOption[] = [
        {
            key: 'publishedFare',
            label: t('sortFilter.priceRange'),
            type: 'slider',
            min: 100,
            max: 100000,
            step: 10
        },
    ];

    const [selectedHotelItem, setSelectedHotelItem] = useState(null);
    const [open, setOpen] = useState<string>("");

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
    }

    const handleClose = () => {
        setOpen("");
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
                <SortAndFilter
                    data={hotelOffers}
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
                />
            </Box>

            <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, mb: 4 }}>
                {hotelOffers.map((hotelItem, index) => {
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

            {selectedHotelItem && (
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
                            {selectedHotelItem.hotel.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            {selectedHotelItem.hotel.cityCode}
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
                                    {selectedHotelItem.offers[0]?.room?.description?.text || "No room description."}
                                </Typography>

                                <Box sx={{ mt: 2 }}>
                                    <Typography variant="h6">Bed Type</Typography>
                                    <Typography variant="body2">
                                        {selectedHotelItem.offers[0]?.room?.typeEstimated?.bedType} —{" "}
                                        {selectedHotelItem.offers[0]?.room?.typeEstimated?.beds} beds
                                    </Typography>
                                </Box>

                                <Box sx={{ mt: 2 }}>
                                    <Typography variant="h6">Stay Duration</Typography>
                                    <Typography variant="body2">
                                        Check-in: {selectedHotelItem.offers[0]?.checkInDate}
                                        <br />
                                        Check-out: {selectedHotelItem.offers[0]?.checkOutDate}
                                    </Typography>
                                </Box>

                                <Box sx={{ mt: 2 }}>
                                    <Typography variant="h6">Guests</Typography>
                                    <Typography variant="body2">
                                        Adults: {selectedHotelItem.offers[0]?.guests?.adults}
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
                                        Base Price: {selectedHotelItem.offers[0]?.price?.currency} {selectedHotelItem.offers[0]?.price?.base}
                                    </Typography>

                                    <Typography sx={{ mt: 1, fontWeight: 600, color: "green" }}>
                                        Total: {selectedHotelItem.offers[0]?.price?.currency} {selectedHotelItem.offers[0]?.price?.total}
                                    </Typography>

                                    {/* Policies */}
                                    <Box sx={{ mt: 3 }}>
                                        <Typography variant="h6">Policies</Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            Payment Type: {selectedHotelItem.offers[0]?.policies?.paymentType || "N/A"}
                                        </Typography>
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
                            onClick={() => console.log(selectedHotelItem)}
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