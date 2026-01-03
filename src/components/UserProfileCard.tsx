import React, { useEffect, useState } from "react";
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
    Stack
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
}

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
        <Card>
            <CardHeader title="User Profile" />
            <Divider />
            {/* <Button onClick={() => console.log(form)}>form</Button>
            <Button onClick={() => console.log(user)}>user</Button>
            <Button onClick={() => console.log({ keycloak, initialized })}>ini</Button> */}
            <CardContent>
                <Grid container spacing={2}>
                    <Grid sx={{ xs: 12, sm: 6 }}>
                        {editMode ? (
                            <TextField
                                fullWidth
                                label="First Name"
                                value={form.firstName || ""}
                                onChange={e => handleChange("firstName", e.target.value)}
                            />
                        ) : (
                            <Display label="First Name" value={sampleUser.firstName} />
                        )}
                    </Grid>

                    <Grid sx={{ xs: 12, sm: 6 }}>
                        {editMode ? (
                            <TextField
                                fullWidth
                                label="Last Name"
                                value={form.lastName || ""}
                                onChange={e => handleChange("lastName", e.target.value)}
                            />
                        ) : (
                            <Display label="Last Name" value={sampleUser.lastName} />
                        )}
                    </Grid>

                    <Grid sx={{ xs: 12, sm: 6 }}>
                        {editMode ? (
                            <TextField
                                fullWidth
                                label="Username"
                                value={form.username || ""}
                                onChange={e => handleChange("username", e.target.value)}
                            />
                        ) : (
                            <Display label="Username" value={sampleUser.username} />
                        )}
                    </Grid>

                    <Grid sx={{ xs: 12, sm: 6 }}>
                        {editMode ? (
                            <TextField
                                fullWidth
                                type="email"
                                label="Email"
                                value={form.email || ""}
                                onChange={e => handleChange("email", e.target.value)}
                            />
                        ) : (
                            <Display label="Email" value={sampleUser.email} />
                        )}
                    </Grid>

                    <Grid sx={{ xs: 12, sm: 6 }}>
                        {editMode ? (
                            <TextField
                                fullWidth
                                label="Phone"
                                value={form.phone || ""}
                                onChange={e => handleChange("phone", e.target.value)}
                            />
                        ) : (
                            <Display label="Phone" value={sampleUser.phone} />
                        )}
                    </Grid>

                    <Grid sx={{ xs: 12 }}>
                        <Typography variant="h6" sx={{ mt: 2 }}>
                            Address
                        </Typography>
                        <Divider sx={{ mb: 2 }} />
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
                        <Grid sx={{ xs: 12, sm: 6 }} key={field}>
                            {editMode ? (
                                <TextField
                                    fullWidth
                                    label={label}
                                    value={form.address?.[field] || ""}
                                    onChange={e => handleAddressChange(field, e.target.value)}
                                />
                            ) : (
                                <Display label={label} value={sampleUser.address?.[field]} />
                            )}
                        </Grid>
                    ))}
                </Grid>
            </CardContent>

            <CardActions sx={{ justifyContent: "flex-end" }}>
                {editMode ? (
                    <Stack direction="row" spacing={1}>
                        <Button variant="outlined" onClick={handleCancel}>
                            Cancel
                        </Button>
                        <Button variant="contained" onClick={handleSave}>
                            Save
                        </Button>
                    </Stack>
                ) : (
                    <Button variant="contained" onClick={() => setEditMode(true)}>
                        Edit
                    </Button>
                )}
            </CardActions>
        </Card>
    );
}

function Display({ label, value }: { label: string; value: any }) {
    return (
        <Stack spacing={0.5} flexDirection={"column"}>
            <Typography variant="caption" color="text.secondary">
                {label}
            </Typography>
            <Typography variant="body1">
                {value || "—"}
            </Typography>
        </Stack>
    );
}