import { useKeycloak } from "@react-keycloak/web";
import { user } from "../config/api/endpoints";
import { Box, Button, Stack, TextField } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function UserRegistration() {
    const { keycloak, initialized } = useKeycloak();
    const navigate = useNavigate();

    const [showRegistrationForm, setShowRegistrationForm] = useState(false);
    const [form, setForm] = useState({
        line1: "",
        line2: "",
        city: "",
        state: "",
        country: "",
        zip: ""
    });

    const handleChange = (e: any) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e: any) => {
        e.preventDefault();
        console.log("Form submitted:", form);
        try {
            const res = await user.userRegister(form);
            console.log("res reg: ", res);
            if (res.status == 200) {
                navigate("/");
            }
        } catch (error) {
            console.error("something went wrong while registering user: ", error);
        }

    };

    const checkUserExists = async () => {
        try {
            const res = await user.userExists();
            // console.log('useprofiler exists res', res)
            if (res.data == false) {
                setShowRegistrationForm(true);
            } else {
                navigate("/");
            }
        } catch (error) {
            console.error("error while checkign user status", error);
        }
    }

    useEffect(() => {
        if (initialized && keycloak?.authenticated) {
            checkUserExists();
        } else if (initialized && !keycloak?.authenticated) {
            navigate("/");
        }
    }, [initialized]);

    return (
        <Box sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            minHeight: "100vh"
        }}>
            {/* <Button onClick={() => checkUserExists()}>status</Button>
            <Button onClick={() => console.log({ keycloak, initialized })}>keycloak</Button> */}
            {
                showRegistrationForm &&
                <Box component="form" onSubmit={handleSubmit} sx={{ maxWidth: 500 }}>
                    <Stack spacing={2}>
                        <TextField
                            label="Address Line 1"
                            name="line1"
                            value={form.line1}
                            onChange={handleChange}
                            required
                        />

                        <TextField
                            label="Address Line 2"
                            name="line2"
                            value={form.line2}
                            onChange={handleChange}
                        />

                        <TextField
                            label="City"
                            name="city"
                            value={form.city}
                            onChange={handleChange}
                            required
                        />

                        <TextField
                            label="State"
                            name="state"
                            value={form.state}
                            onChange={handleChange}
                        />

                        <TextField
                            label="Country"
                            name="country"
                            value={form.country}
                            onChange={handleChange}
                            required
                        />

                        <TextField
                            label="Zip Code"
                            name="zip"
                            value={form.zip}
                            onChange={handleChange}
                        />

                        <Button variant="contained" type="submit">
                            Save
                        </Button>
                    </Stack>
                </Box>
            }
        </Box>
    )
}

export default UserRegistration