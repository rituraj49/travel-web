import React, { useEffect, useMemo, useState } from "react";
import {
    Card,
    CardHeader,
    CardContent,
    CardActions,
    TextField,
    Typography,
    Grid,
    Button,
    Divider,
    Stack,
    Box,
    Avatar,
    Chip,
    Alert
} from "@mui/material";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";

interface UserProfileCardProps {
    user: any;
    onSave: (data: any) => void;
}

const personalFields = [
    ["firstName", "First Name"],
    ["lastName", "Last Name"],
    ["username", "Username"],
    ["email", "Email"],
    ["phone", "Phone"]
] as const;

const addressFields = [
    ["line1", "Address Line 1"],
    ["line2", "Address Line 2"],
    ["city", "City"],
    ["state", "State"],
    ["country", "Country"],
    ["zipCode", "Zip Code"]
] as const;

const nightsBetween = (checkIn?: string, checkOut?: string) => {
    if (!checkIn || !checkOut) return "";
    const inDate = new Date(checkIn);
    const outDate = new Date(checkOut);
    if (Number.isNaN(inDate.getTime()) || Number.isNaN(outDate.getTime())) return "";
    const diff = outDate.getTime() - inDate.getTime();
    if (diff <= 0) return "";
    const nights = Math.round(diff / (1000 * 60 * 60 * 24));
    return `${nights} night${nights > 1 ? "s" : ""}`;
};

const formatCurrency = (value?: string | number | null, currency?: string) => {
    if (value === undefined || value === null || value === "") return "0.00";
    const parsed = typeof value === "string" ? parseFloat(value) : Number(value);
    if (Number.isNaN(parsed)) return "0.00";
    return `${currency ?? ""} ${parsed.toFixed(2)}`.trim();
};

export default function UserProfileCard({ user, onSave }: UserProfileCardProps) {
    const [editMode, setEditMode] = useState(false);
    const [form, setForm] = useState(user);
    const [dirty, setDirty] = useState(false);

    const handleChange = (field: string, value: any) => {
        setForm(prev => ({ ...prev, [field]: value }));
        setDirty(true);
    };

    const handleAddressChange = (field: string, value: any) => {
        setForm(prev => ({
            ...prev,
            address: { ...(prev?.address || {}), [field]: value }
        }));
        setDirty(true);
    };

    const handleCancel = () => {
        setForm(user);
        setDirty(false);
        setEditMode(false);
    };

    const handleSave = () => {
        onSave?.(form);
        setDirty(false);
        setEditMode(false);
    };

    useEffect(() => {
        if (user) {
            setForm(user);
            setDirty(false);
        }
    }, [user]);

    const statusLabel = useMemo(() => {
        if (editMode) {
            return dirty ? "Editing • Unsaved" : "Editing";
        }
        return "View Mode";
    }, [dirty, editMode]);

    return (
        <Card
            sx={{
                maxWidth: 950,
                mx: "auto",
                mt: 3,
                borderRadius: 3,
                overflow: "hidden",
                background:
                    "linear-gradient(180deg, rgba(255,255,255,0.98), rgba(248,250,252,1))",
                boxShadow: editMode
                    ? "0 20px 50px rgba(239,119,34,0.25)"
                    : "0 12px 34px rgba(0,0,0,0.08)",
                border: editMode ? "2px solid #EF7722" : "1px solid",
                borderColor: editMode ? "#EF7722" : "divider",
                transition: "all 0.25s ease"
            }}
        >
            {/* ===== Header ===== */}
            <CardHeader
                sx={{
                    py: 2,
                    background:
                        "linear-gradient(135deg, #EF7722 0%, #F59E0B 100%)",
                    color: "white"
                }}
                avatar={
                    <Avatar
                        sx={{
                            bgcolor: "white",
                            color: "#EF7722",
                            width: 48,
                            height: 48,
                            fontWeight: 900,
                            boxShadow: "0 6px 16px rgba(0,0,0,0.25)"
                        }}
                    >
                        {form?.firstName?.charAt(0) || 'A'}
                    </Avatar>
                }
                title={
                    <Typography fontWeight={800} fontSize={18}>
                        {form?.firstName} {form?.lastName}
                    </Typography>
                }
                subheader={
                    <Typography
                        variant="body2"
                        sx={{ color: "rgba(255,255,255,0.9)" }}
                    >
                        {form.email}
                    </Typography>
                }
                action={
                    <Chip
                        icon={<EditOutlinedIcon />}
                        label={statusLabel}
                        size="small"
                        color={editMode ? "warning" : "default"}
                        variant={editMode ? "filled" : "outlined"}
                        sx={{ fontWeight: 700 }}
                    />
                }
            />

            {/* <Button onClick={() => console.log(form)}>form</Button>
            <Button onClick={() => console.log(user)}>user</Button>
            <Button onClick={() => console.log({ keycloak, initialized })}>ini</Button> */}
            <CardContent sx={{ px: 3, py: 2 }}>
                {editMode && (
                    <Alert
                        severity="info"
                        icon={<InfoOutlinedIcon />}
                        variant="outlined"
                        sx={{ mb: 2, borderRadius: 2 }}
                    >
                        You are editing your profile. Save your changes to keep them
                        in sync or cancel to revert back to the original values.
                    </Alert>
                )}
                <Grid container spacing={3} sx={{ mt: editMode ? 1 : 0 }}>
                    <Grid sx={{ xs: 12 }}>
                        <SectionBox title="Personal Information">
                            <Grid container spacing={2}>
                                {personalFields.map(([field, label]) => (
                                    <Grid sx={{ xs: 12, sm: 6 }} key={field}>
                                        <FieldContainer>
                                            {editMode ? (
                                                <TextField
                                                    size="small"
                                                    fullWidth
                                                    label={label}
                                                    value={(form as any)[field] || ""}
                                                    onChange={e =>
                                                        handleChange(
                                                            field,
                                                            e.target.value
                                                        )
                                                    }
                                                    sx={{
                                                        "& .MuiInputBase-root": {
                                                            borderRadius: 2,
                                                            fontSize: 14
                                                        }
                                                    }}
                                                />
                                            ) : (
                                                <Display
                                                    label={label}
                                                    value={(form as any)[field]}
                                                />
                                            )}
                                        </FieldContainer>
                                    </Grid>
                                ))}
                            </Grid>
                        </SectionBox>
                    </Grid>
                    <Grid sx={{ xs: 12 }}>
                        <SectionBox title="Address Details">
                            <Grid container spacing={2}>
                                {addressFields.map(([field, label]) => (
                                    <Grid
                                        sx={{ xs: 12, sm: field.startsWith("line") ? 12 : 6 }}
                                        key={field}
                                    >
                                        <FieldContainer>
                                            {editMode ? (
                                                <TextField
                                                    size="small"
                                                    fullWidth
                                                    label={label}
                                                    value={
                                                        form.address?.[field] || ""
                                                    }
                                                    onChange={e =>
                                                        handleAddressChange(
                                                            field,
                                                            e.target.value
                                                        )
                                                    }
                                                    sx={{
                                                        "& .MuiInputBase-root": {
                                                            borderRadius: 2,
                                                            fontSize: 14
                                                        }
                                                    }}
                                                />
                                            ) : (
                                                <Display
                                                    label={label}
                                                    value={form.address?.[field]}
                                                />
                                            )}
                                        </FieldContainer>
                                    </Grid>
                                ))}
                            </Grid>
                        </SectionBox>
                    </Grid>
                    {user?.hotelReservations?.length > 0 && (
                        <Grid sx={{ xs: 12 }}>
                            <SectionBox title="Hotel Reservations">
                                <Stack spacing={2}>
                                    {user.hotelReservations.slice(0, 3).map((hotel: any) => {
                                        const stayLabel = nightsBetween(hotel?.checkInDate, hotel?.checkOutDate);
                                        return (
                                            <Box
                                                key={hotel?.id ?? hotel?.supplierBookingId}
                                                sx={{
                                                    border: "1px solid",
                                                    borderColor: "divider",
                                                    borderRadius: 2,
                                                    p: 2,
                                                    backgroundColor: "#fdfdfd",
                                                    display: "flex",
                                                    flexDirection: "column",
                                                    gap: 0.5
                                                }}
                                            >
                                                <Stack direction="row" alignItems="center" justifyContent="space-between">
                                                    <Typography fontWeight={700}>
                                                        {hotel?.hotelName ?? "Hotel Reservation"}
                                                    </Typography>
                                                    <Chip
                                                        label={hotel?.bookingStatus ?? "Pending"}
                                                        size="small"
                                                        color={hotel?.bookingStatus === "CONFIRMED" ? "success" : "default"}
                                                    />
                                                </Stack>
                                                <Typography variant="body2" color="text.secondary">
                                                    {hotel?.currency ?? "EUR"} {hotel?.totalPrice ?? "N/A"}
                                                    {stayLabel ? ` • ${stayLabel}` : ""}
                                                </Typography>
                                                <Typography variant="body2" color="text.secondary">
                                                    {hotel?.checkInDate ?? ""} → {hotel?.checkOutDate ?? ""}
                                                </Typography>
                                            </Box>
                                        );
                                    })}
                                </Stack>
                            </SectionBox>
                        </Grid>
                    )}
                    {user?.reservations?.length > 0 && (
                        <Grid sx={{ xs: 12 }}>
                            <SectionBox title="Flight Reservations">
                                <Stack spacing={2}>
                                    {user.reservations.slice(0, 3).map((flight: any) => {
                                        const trip = flight?.flightOffer?.trips?.[0];
                                        const origin = trip?.legs?.[0]?.departureAirport ?? "N/A";
                                        const finalLeg = trip?.legs?.[trip?.legs.length - 1];
                                        const destination = finalLeg?.arrivalAirport ?? "N/A";
                                        return (
                                            <Box
                                                key={flight?.orderId}
                                                sx={{
                                                    border: "1px solid",
                                                    borderColor: "divider",
                                                    borderRadius: 2,
                                                    p: 2,
                                                    backgroundColor: "#fdfdfd",
                                                    display: "flex",
                                                    flexDirection: "column",
                                                    gap: 0.5
                                                }}
                                            >
                                                <Stack direction="row" alignItems="center" justifyContent="space-between">
                                                    <Typography fontWeight={700}>
                                                        {flight?.orderId ?? "Flight Reservation"}
                                                    </Typography>
                                                    <Chip
                                                        label={flight?.status ?? "Confirmed"}
                                                        size="small"
                                                        color={flight?.status === "CONFIRMED" ? "success" : "default"}
                                                    />
                                                </Stack>
                                                <Typography variant="body2" color="text.secondary">
                                                    {origin} → {destination}
                                                </Typography>
                                                <Typography variant="body2" color="text.secondary">
                                                    {formatCurrency(
                                                        flight?.flightOffer?.totalPrice,
                                                        flight?.flightOffer?.currencyCode
                                                    )}
                                                </Typography>
                                            </Box>
                                        );
                                    })}
                                </Stack>
                            </SectionBox>
                        </Grid>
                    )}
                </Grid>
            </CardContent>

            <Divider />

            <CardActions
                sx={{
                    px: 3,
                    py: 2,
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 1,
                    backgroundColor: "#fafafa"
                }}
            >
                <Box sx={{ flexGrow: 1 }}>
                    {editMode ? (
                        <Typography
                            variant="caption"
                            color={dirty ? "error" : "success.main"}
                        >
                            {dirty
                                ? "You have unsaved changes"
                                : "All updates are ready to save"}
                        </Typography>
                    ) : (
                        <Typography variant="caption" color="text.secondary">
                            Tap edit to update your profile.
                        </Typography>
                    )}
                </Box>
                {editMode ? (
                    <Stack direction="row" spacing={1}>
                        <Button
                            size="small"
                            variant="outlined"
                            onClick={handleCancel}
                            sx={{
                                textTransform: "none",
                                fontWeight: 700,
                                borderRadius: 2
                            }}
                        >
                            Cancel
                        </Button>
                        <Button
                            size="small"
                            variant="contained"
                            onClick={handleSave}
                            disabled={!dirty}
                            sx={{
                                textTransform: "none",
                                fontWeight: 700,
                                px: 3,
                                borderRadius: 2,
                                boxShadow:
                                    "0 6px 14px rgba(239,119,34,0.4)"
                            }}
                        >
                            Save Changes
                        </Button>
                    </Stack>
                ) : (
                    <Button
                        size="small"
                        variant="contained"
                        onClick={() => setEditMode(true)}
                        sx={{
                            textTransform: "none",
                            fontWeight: 700,
                            px: 3,
                            borderRadius: 2
                        }}
                    >
                        Edit Profile
                    </Button>
                )}
            </CardActions>
        </Card>
    );
}

function Display({ label, value }: { label: string; value: any }) {
    return (
        <Stack spacing={0.4}>
            <Typography
                variant="caption"
                sx={{
                    color: "text.secondary",
                    fontWeight: 600,
                    letterSpacing: 0.4
                }}
            >
                {label}
            </Typography>
            <Typography fontSize={14.5} fontWeight={700}>
                {value || "—"}
            </Typography>
        </Stack>
    );
}

interface SectionBoxProps {
    title: string;
    children: React.ReactNode;
}

function FieldContainer({ children }: { children: React.ReactNode }) {
    return (
        <Box
            sx={{
                p: 1.25,
                borderRadius: 2,
                border: "1px solid",
                borderColor: "divider",
                backgroundColor: "#fff",
                transition: "box-shadow 0.2s ease",
                "&:hover": {
                    boxShadow: "0 12px 30px rgba(15,23,42,0.08)"
                }
            }}
        >
            {children}
        </Box>
    );
}

function SectionBox({ title, children }: SectionBoxProps) {
    return (
        <Box
            sx={{
                p: 2.5,
                borderRadius: 3,
                backgroundColor: "#fff",
                border: "1px solid",
                borderColor: "divider",
                boxShadow: "0 18px 42px rgba(15,23,42,0.08)"
            }}
        >
            <Typography
                variant="subtitle2"
                sx={{ letterSpacing: 0.6, fontWeight: 700, color: "text.secondary" }}
            >
                {title}
            </Typography>
            <Divider sx={{ my: 2 }} />
            {children}
        </Box>
    );
}
