import React, { useState } from "react";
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
    Chip
} from "@mui/material";

interface UserProfileCardProps {
    user: any;
    onSave: (data: any) => void;
}

const sampleUser = {
    firstName: "John",
    lastName: "Doe",
    username: "johnnie",
    email: "john@doe.com",
    phone: "9879879878",
    address: {
        line1: "asdf",
        line2: "iuyt",
        city: "Delhi",
        state: "Delhi",
        country: "India",
        zipCode: "110023"
    }
};

export default function UserProfileCard({ user, onSave }: UserProfileCardProps) {
    const [editMode, setEditMode] = useState(false);
    // const [form, setForm] = useState(user);
    const [form, setForm] = useState(sampleUser);

    const handleChange = (field: string, value: any) => {
        setForm(prev => ({ ...prev, [field]: value }));
    };

    const handleAddressChange = (field: string, value: any) => {
        setForm(prev => ({
            ...prev,
            address: { ...(prev.address || {}), [field]: value }
        }));
    };

    const handleCancel = () => {
        setForm(sampleUser);
        setEditMode(false);
    };

    const handleSave = () => {
        onSave?.(form);
        setEditMode(false);
    };
    
    // useEffect(() => {
    //     console.log("sampleUser updated: ", user);
    //     if (user) {
    //         setForm(user);
    //     }
    // }, [user]);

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
                        {form.firstName.charAt(0)}
                    </Avatar>
                }
                title={
                    <Typography fontWeight={800} fontSize={18}>
                        {form.firstName} {form.lastName}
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
            />

            {/* <Button onClick={() => console.log(form)}>form</Button>
            <Button onClick={() => console.log(user)}>user</Button>
            <Button onClick={() => console.log({ keycloak, initialized })}>ini</Button> */}
            <CardContent sx={{ px: 3, py: 2 }}>
                <Grid container spacing={2}>
                    {[
                        ["firstName", "First Name"],
                        ["lastName", "Last Name"],
                        ["username", "Username"],
                        ["email", "Email"],
                        ["phone", "Phone"]
                    ].map(([field, label]) => (
                        <Grid xs={12} sm={6} key={field}>
                            <Box
                                sx={{
                                    p: 1.5,
                                    borderRadius: 2,
                                    border: "1px solid",
                                    borderColor: "divider",
                                    backgroundColor: "#fff"
                                }}
                            >
                                {editMode ? (
                                    <TextField
                                        size="small"
                                        fullWidth
                                        label={label}
                                        value={(form as any)[field] || ""}
                                        onChange={e =>
                                            handleChange(field, e.target.value)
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
                            </Box>
                        </Grid>
                    ))}

                    {/* Address Header */}
                    <Grid xs={12}>
                        <Stack
                            direction="row"
                            alignItems="center"
                            spacing={1}
                            sx={{
                                mt: 1,
                                p: 1.2,
                                borderRadius: 2,
                                background:
                                    "linear-gradient(#f9fafb,#eef2f7)",
                                border: "1px solid",
                                borderColor: "divider"
                            }}
                        >
                            <Chip
                                label="ADDRESS INFORMATION"
                                size="small"
                                sx={{
                                    fontWeight: 700,
                                    letterSpacing: 0.6
                                }}
                            />
                        </Stack>
                    </Grid>

                    {(
                        [
                            ["line1", "Address Line 1"],
                            ["line2", "Address Line 2"],
                            ["city", "City"],
                            ["state", "State"],
                            ["country", "Country"],
                            ["zipCode", "Zip Code"]
                        ] as const
                    ).map(([field, label]) => (
                        <Grid xs={12} key={field}>
                            <Box
                                sx={{
                                    p: 1.5,
                                    borderRadius: 2,
                                    border: "1px solid",
                                    borderColor: "divider",
                                    backgroundColor: "#fff"
                                }}
                            >
                                {editMode ? (
                                    <TextField
                                        size="small"
                                        fullWidth
                                        label={label}
                                        value={form.address?.[field] || ""}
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
                            </Box>
                        </Grid>
                    ))}
                </Grid>
            </CardContent>

            <Divider />

            <CardActions
                sx={{
                    px: 3,
                    py: 2,
                    justifyContent: "flex-end",
                    backgroundColor: "#fafafa"
                }}
            >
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