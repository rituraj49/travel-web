import React, { useEffect, useState } from "react";
import {
    Box, Grid, Typography, Button, Avatar, TextField, Stack, Card, Tabs, Tab, Chip,
    Dialog, DialogTitle, DialogContent, DialogActions, IconButton, Divider
} from "@mui/material";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import FlightIcon from "@mui/icons-material/Flight";
import HotelIcon from "@mui/icons-material/Hotel";
import CloseIcon from "@mui/icons-material/Close";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import PersonIcon from "@mui/icons-material/Person";

interface UserProfileCardProps {
    user: any;
    onSave: (data: any) => void;
}

const personalFields = [
    ["firstName", "First Name"],
    ["lastName", "Last Name"],
    ["username", "Username"],
    ["email", "Email Address"],
    ["phone", "Phone Number"]
] as const;

const addressFields = [
    ["line1", "Address Line 1"],
    ["line2", "Address Line 2"],
    ["city", "City"],
    ["state", "State"],
    ["country", "Country"],
    ["zipCode", "Postal Code"]
] as const;

const formatCurrency = (value?: string | number | null, currency?: string) => {
    if (value === undefined || value === null || value === "") return "0.00";
    const parsed = typeof value === "string" ? parseFloat(value) : Number(value);
    if (Number.isNaN(parsed)) return "0.00";
    return `${currency ?? ""} ${parsed.toFixed(2)}`.trim();
};

const sharedCardSx = {
    borderRadius: 4, 
    border: "none",
    boxShadow: "0 4px 24px rgba(0,0,0,0.03)",
    backgroundColor: "#ffffff",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
    "&:hover": {
        transform: "translateY(-4px)",
        boxShadow: "0 12px 32px rgba(0,0,0,0.06)",
    }
};

const StatusBadge = ({ status }: { status?: string }) => {
    const s = status?.toUpperCase() || "";
    const isConfirmed = s === "CONFIRMED" || s === "CONFIRM";
    return (
        <Chip 
            label={status || "Pending"} 
            size="small" 
            sx={{
                fontWeight: 700, fontSize: "0.75rem",
                bgcolor: isConfirmed ? "#f0fdf4" : "#f8fafc", 
                color: isConfirmed ? "#16a34a" : "#64748b",
            }} 
        />
    )
};

const FlightBookingCard = ({ flight, onViewTicket }: { flight: any; onViewTicket: (f: any) => void }) => {
    const trip = flight?.flightOffer?.trips?.[0];
    const firstLeg = trip?.legs?.[0];
    const finalLeg = trip?.legs?.[trip?.legs.length - 1];
    
    // Fallback logic for different API structures
    const origin = flight?.origin || firstLeg?.departureAirport || "N/A";
    const destination = flight?.destination || finalLeg?.arrivalAirport || "N/A";
    const date = (flight?.createdAt || firstLeg?.departureDateTime)?.split('T')[0] ?? "Date TBD";
    
    const rawPrice = flight?.price || flight?.flightOffer?.totalPrice;
    const currency = flight?.currencyCode || flight?.flightOffer?.currencyCode;
    const price = formatCurrency(rawPrice, currency);

    const pnr = flight?.bookingId || flight?.id || flight?.orderId || "N/A";
    const status = flight?.bookingStatus || flight?.status || "Pending";

    return (
        <Card sx={{ ...sharedCardSx, p: 3, height: '100%', display: 'flex', flexDirection: 'column', bgcolor: "#ffffff" }}>
            <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={2}>
                <Box>
                    <Typography variant="h6" fontWeight={800} color="#0f172a" sx={{ letterSpacing: "-0.5px" }}>
                        {origin} <span style={{ color: '#cbd5e1', fontWeight: 500, margin: '0 4px' }}>→</span> {destination}
                    </Typography>
                    <Typography variant="caption" color="#64748b" fontWeight={600} mt={0.5} display="block">
                        {date} &nbsp;•&nbsp; Booking ID: {pnr}
                    </Typography>
                </Box>
                <StatusBadge status={status} />
            </Stack>
            <Stack direction="row" justifyContent="space-between" alignItems="flex-end" mt="auto" pt={2} sx={{ borderTop: "1px dashed #f1f5f9" }}>
                <Box>
                    <Typography variant="caption" color="#94a3b8" fontWeight={600} display="block">Total Price</Typography>
                    <Typography variant="h6" fontWeight={800} color="#0f172a">{price}</Typography>
                </Box>
                <Button 
                    variant="outlined" 
                    size="small" 
                    onClick={() => onViewTicket(flight)}
                    sx={{ fontWeight: 700, borderRadius: 2, color: "#0f172a", borderColor: "#e2e8f0", textTransform: "none" }}
                >
                    View Ticket
                </Button>
            </Stack>
        </Card>
    );
};

const HotelBookingCard = ({ hotel }: any) => {
    const name = hotel?.hotelName ?? "Unknown Hotel";
    const checkIn = hotel?.checkInDate ?? "??";
    const checkOut = hotel?.checkOutDate ?? "??";
    
    const rawPrice = hotel?.price || hotel?.totalPrice;
    const currency = hotel?.currencyCode || hotel?.currency;
    const price = formatCurrency(rawPrice, currency);
    
    const status = hotel?.bookingStatus || "Pending";

    return (
        <Card sx={{ ...sharedCardSx, p: 3, height: '100%', display: 'flex', flexDirection: 'column', bgcolor: "#ffffff" }}>
            <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={2}>
                <Box pr={2}>
                    <Typography variant="h6" fontWeight={800} color="#0f172a" sx={{ letterSpacing: "-0.5px", lineHeight: 1.2 }}>
                        {name}
                    </Typography>
                    <Typography variant="caption" color="#64748b" fontWeight={600} mt={0.5} display="block">
                        {checkIn} to {checkOut} &nbsp;•&nbsp; {hotel?.roomType ?? "Standard"}
                    </Typography>
                </Box>
                <StatusBadge status={status} />
            </Stack>
            <Stack direction="row" justifyContent="space-between" alignItems="flex-end" mt="auto" pt={2} sx={{ borderTop: "1px dashed #f1f5f9" }}>
                <Box>
                    <Typography variant="caption" color="#94a3b8" fontWeight={600} display="block">Total Price</Typography>
                    <Typography variant="h6" fontWeight={800} color="#0f172a">{price}</Typography>
                </Box>
                <Button variant="outlined" size="small" sx={{ fontWeight: 700, borderRadius: 2, color: "#0f172a", borderColor: "#e2e8f0", textTransform: "none" }}>
                    View Booking
                </Button>
            </Stack>
        </Card>
    );
};

const FlightDetailsDialog = ({ open, onClose, flight }: { open: boolean; onClose: () => void; flight: any }) => {
    if (!flight) return null;

    let details: any = null;
    try {
        details = typeof flight.bookingResponse === 'string' ? JSON.parse(flight.bookingResponse) : flight.bookingResponse;
    } catch (e) {
        details = null;
    }

    const offer = details?.flightOffers?.[0];
    const itineraries = offer?.itineraries || [];
    const travelers = details?.travelers || [];

    return (
        <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: 4, p: 1 } }}>
            <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', pb: 1 }}>
                <Typography variant="h6" fontWeight={800} color="#0f172a">Flight Ticket Details</Typography>
                <IconButton onClick={onClose} size="small" sx={{ color: "#64748b" }}><CloseIcon /></IconButton>
            </DialogTitle>
            <DialogContent>
                <Box sx={{ bgcolor: "#f8fafc", borderRadius: 3, p: 3, mb: 3 }}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                        <Box>
                            <Typography variant="h5" fontWeight={900} color="#0f172a">{flight.origin}</Typography>
                            <Typography variant="body2" color="#64748b" fontWeight={600}>Departure</Typography>
                        </Box>
                        <Stack alignItems="center" spacing={0.5}>
                            <FlightIcon sx={{ color: "#cbd5e1", transform: "rotate(90deg)" }} />
                            <Divider sx={{ width: 100, borderStyle: 'dashed' }} />
                        </Stack>
                        <Box textAlign="right">
                            <Typography variant="h5" fontWeight={900} color="#0f172a">{flight.destination}</Typography>
                            <Typography variant="body2" color="#64748b" fontWeight={600}>Arrival</Typography>
                        </Box>
                    </Stack>
                </Box>

                <Typography variant="subtitle2" fontWeight={800} color="#0f172a" mb={2} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <AccessTimeIcon fontSize="small" /> Itinerary Information
                </Typography>
                {itineraries.map((it: any, i: number) => (
                    <Box key={i} sx={{ mb: 2 }}>
                        {it.segments?.map((seg: any, si: number) => (
                            <Box key={si} sx={{ p: 2, borderLeft: '2px solid #e2e8f0', ml: 1, position: 'relative' }}>
                                <Box sx={{ position: 'absolute', left: -5, top: 0, width: 8, height: 8, bgcolor: '#0f172a', borderRadius: '50%' }} />
                                <Typography variant="body2" fontWeight={700} color="#0f172a">
                                    Flight {seg.carrierCode} {seg.number}
                                </Typography>
                                <Typography variant="caption" color="#64748b" fontWeight={600}>
                                    {seg.departure?.at?.split('T')[0]} • {seg.departure?.at?.split('T')[1]?.slice(0, 5)} → {seg.arrival?.at?.split('T')[1]?.slice(0, 5)}
                                </Typography>
                            </Box>
                        ))}
                    </Box>
                ))}

                <Divider sx={{ my: 3 }} />

                <Typography variant="subtitle2" fontWeight={800} color="#0f172a" mb={2} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <PersonIcon fontSize="small" /> Passengers
                </Typography>
                <Stack spacing={1}>
                    {travelers.map((t: any, i: number) => (
                        <Box key={i} sx={{ p: 2, bgcolor: "#f1f5f9", borderRadius: 2, display: 'flex', justifyContent: 'space-between' }}>
                            <Typography variant="body2" fontWeight={700} color="#0f172a">
                                {t.name?.firstName} {t.name?.lastName}
                            </Typography>
                            <Chip label={t.gender || "Adult"} size="small" sx={{ fontWeight: 700, bgcolor: "#fff", color: "#0f172a" }} />
                        </Box>
                    ))}
                    {travelers.length === 0 && <Typography variant="body2" color="#64748b">No passenger details available.</Typography>}
                </Stack>
            </DialogContent>
            <DialogActions sx={{ p: 3, pt: 0 }}>
                <Button fullWidth variant="contained" onClick={onClose} disableElevation sx={{ bgcolor: "#0f172a", color: "#fff", fontWeight: 700, borderRadius: 2, py: 1.5 }}>
                    Close
                </Button>
            </DialogActions>
        </Dialog>
    );
};

const DataField = ({ label, value, editMode, onChange }: any) => {
    return (
        <Box sx={{ mb: editMode ? 2 : 1.5 }}>
            <Typography variant="caption" fontWeight={600} color="#64748b" display="block" mb={0.5}>
                {label}
            </Typography>
            {editMode ? (
                <TextField
                    fullWidth size="small" value={value || ""} onChange={(e) => onChange(e.target.value)}
                    sx={{
                        "& .MuiOutlinedInput-root": {
                            bgcolor: "#f8fafc", borderRadius: 2,
                            "& fieldset": { borderColor: "transparent" },
                            "&.Mui-focused fieldset": { borderColor: "#0f172a", borderWidth: "1px" },
                        },
                        "& .MuiInputBase-input": { fontSize: "0.9rem", fontWeight: 600, color: "#0f172a" }
                    }}
                />
            ) : (
                <Typography variant="body2" fontWeight={700} color={value ? "#0f172a" : "#94a3b8"}>
                    {value || "—"}
                </Typography>
            )}
        </Box>
    );
};

export default function UserProfileCard({ user, onSave }: UserProfileCardProps) {
    const [editMode, setEditMode] = useState(false);
    const [form, setForm] = useState(user);
    const [dirty, setDirty] = useState(false);
    const [tab, setTab] = useState(0);
    const [selectedFlight, setSelectedFlight] = useState<any>(null);

    const handleChange = (field: string, value: any) => { setForm((prev: any) => ({ ...prev, [field]: value })); setDirty(true); };
    const handleAddressChange = (field: string, value: any) => { setForm((prev: any) => ({ ...prev, address: { ...(prev?.address || {}), [field]: value } })); setDirty(true); };
    const handleCancel = () => { setForm(user); setDirty(false); setEditMode(false); };
    const handleSave = () => { onSave?.(form); setDirty(false); setEditMode(false); };

    useEffect(() => { if (user) { setForm(user); setDirty(false); } }, [user]);

    const flights = user?.reservations || [];
    const hotels = user?.hotelReservations || [];

    return (
        <Box sx={{ width: "100%", fontFamily: "'Inter', sans-serif" }}>
            <Grid container spacing={4}>
                {/* LEFT COLUMN */}
                <Grid size={{ xs: 12, lg: 4 }}>
                    <Card sx={{ borderRadius: 4, border: "none", boxShadow: "0 4px 24px rgba(0,0,0,0.03)", bgcolor: "#ffffff", mb: 4, p: 4, textAlign: 'center' }}>
                        <Avatar sx={{ width: 88, height: 88, mx: "auto", bgcolor: "#f1f5f9", color: "#0f172a", fontSize: 32, fontWeight: 800, mb: 2 }}>
                            {form?.firstName?.charAt(0)?.toUpperCase()}
                        </Avatar>
                        <Stack direction="row" alignItems="center" justifyContent="center" spacing={0.5} mb={0.5}>
                            <Typography variant="h5" fontWeight={800} color="#0f172a" letterSpacing="-0.5px">
                                {form?.firstName} {form?.lastName}
                            </Typography>
                            <CheckCircleIcon sx={{ fontSize: 18, color: "#10b981" }} />
                        </Stack>
                        <Typography variant="body2" color="#64748b" fontWeight={500} mb={3}>{form?.email}</Typography>
                        
                        {editMode ? (
                            <Stack direction="row" spacing={1.5}>
                                <Button fullWidth variant="outlined" onClick={handleCancel} sx={{ color: "#64748b", borderColor: "#cbd5e1", fontWeight: 700, borderRadius: 2 }}>Cancel</Button>
                                <Button fullWidth variant="contained" onClick={handleSave} disabled={!dirty} disableElevation sx={{ bgcolor: "#0f172a", color: "#fff", fontWeight: 700, borderRadius: 2, "&:hover": { bgcolor: "#1e293b" } }}>Save</Button>
                            </Stack>
                        ) : (
                            <Button fullWidth variant="outlined" onClick={() => setEditMode(true)} startIcon={<EditOutlinedIcon />} sx={{ color: "#0f172a", borderColor: "#e2e8f0", fontWeight: 700, borderRadius: 2 }}>
                                Edit Profile
                            </Button>
                        )}
                    </Card>

                    <Card sx={{ borderRadius: 4, border: "none", boxShadow: "0 4px 24px rgba(0,0,0,0.03)", bgcolor: "#ffffff", mb: 4, p: 4 }}>
                        <Typography variant="subtitle1" fontWeight={800} color="#0f172a" mb={3}>Personal Information</Typography>
                        <Grid container spacing={2}>
                            {personalFields.map(([field, label]) => (
                                <Grid size={{ xs: 12, sm: 6, lg: 12, xl: 6 }} key={field}>
                                    <DataField label={label} value={form?.[field]} editMode={editMode} onChange={(v: any) => handleChange(field, v)} />
                                </Grid>
                            ))}
                        </Grid>
                    </Card>

                    <Card sx={{ borderRadius: 4, border: "none", boxShadow: "0 4px 24px rgba(0,0,0,0.03)", bgcolor: "#ffffff", p: 4 }}>
                        <Typography variant="subtitle1" fontWeight={800} color="#0f172a" mb={3}>Address Details</Typography>
                        <Grid container spacing={2}>
                            {addressFields.map(([field, label]) => (
                                <Grid size={{ xs: 12, sm: field.startsWith("line") ? 12 : 6, lg: 12, xl: field.startsWith("line") ? 12 : 6 }} key={field}>
                                    <DataField label={label} value={form?.address?.[field]} editMode={editMode} onChange={(v: any) => handleAddressChange(field, v)} />
                                </Grid>
                            ))}
                        </Grid>
                    </Card>
                </Grid>

                {/* RIGHT COLUMN */}
                <Grid size={{ xs: 12, lg: 8 }}>
                    <Typography variant="h4" fontWeight={800} color="#0f172a" letterSpacing="-1px" mb={3}>
                        My Bookings
                    </Typography>

                    <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 4 }}>
                        <Tabs value={tab} onChange={(e, v) => setTab(v)} sx={{ "& .MuiTab-root": { textTransform: "none", fontWeight: 700, fontSize: "1rem", color: "#64748b" }, "& .Mui-selected": { color: "#0f172a !important" }, "& .MuiTabs-indicator": { backgroundColor: "#0f172a", height: 3, borderTopLeftRadius: 3, borderTopRightRadius: 3 } }}>
                            <Tab icon={<FlightIcon sx={{ fontSize: 20, mr: 1 }} />} iconPosition="start" label={`Flights (${flights.length})`} />
                            <Tab icon={<HotelIcon sx={{ fontSize: 20, mr: 1 }} />} iconPosition="start" label={`Hotels (${hotels.length})`} />
                        </Tabs>
                    </Box>

                    {tab === 0 && (
                        flights.length > 0 ? (
                            <Grid container spacing={3}>
                                {flights.map((f: any) => (
                                    <Grid size={{ xs: 12, md: 6 }} key={f.orderId}>
                                        <FlightBookingCard 
                                            flight={f} 
                                            onViewTicket={(flight) => setSelectedFlight(flight)} 
                                        />
                                    </Grid>
                                ))}
                            </Grid>
                        ) : (
                            <Typography color="#94a3b8" fontWeight={600}>No flights booked yet.</Typography>
                        )
                    )}

                    {tab === 1 && (
                        hotels.length > 0 ? (
                            <Grid container spacing={3}>
                                {hotels.map((h: any) => (
                                    <Grid size={{ xs: 12, md: 6 }} key={h.id ?? h.supplierBookingId}>
                                        <HotelBookingCard hotel={h} />
                                    </Grid>
                                ))}
                            </Grid>
                        ) : (
                            <Typography color="#94a3b8" fontWeight={600}>No hotels booked yet.</Typography>
                        )
                    )}
                </Grid>
            </Grid>

            {/* FLIGHT DETAILS DIALOG */}
            <FlightDetailsDialog 
                open={!!selectedFlight} 
                onClose={() => setSelectedFlight(null)} 
                flight={selectedFlight} 
            />
        </Box>
    );
}

