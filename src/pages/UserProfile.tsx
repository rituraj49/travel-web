import { Box, Container, CircularProgress, Stack, Typography } from "@mui/material";
import { useKeycloak } from "@react-keycloak/web";
import { useEffect, useState } from "react";
import { user } from "../config/api/endpoints";
import UserProfileCard from "../components/UserProfileCard";

function UserProfile() {
    const { keycloak, initialized } = useKeycloak();
    const [userData, setUserData] = useState(null);
    const [loading, setLoading] = useState(false);

    const fetchUserDetails = async () => {
        try {
            setLoading(true);
            const res = await user.getProfile();
            setUserData(res.data);
        } catch (error) {
            console.error("error while fetching user details: ", error);
        } finally {
            setLoading(false);
        }
    }

    const updateUserDetails = async (data: any) => {
        try {
            const res = await user.updateProfile(data);
            // console.log("user update res: ", res.data);
            // setUserData(res.data);
            fetchUserDetails();
        } catch (error) {
            console.error("error while updating user details: ", error);
        }
    }

    useEffect(() => {
        console.log('initialized:', initialized);
        console.log('keycloak:', keycloak);
        if (initialized) {
            fetchUserDetails();
        }
    }, [initialized]);

    return (
        <Box
            sx={{
                minHeight: "100vh",
                bgcolor: "#f8fafc",
                pt: { xs: 4, md: 8 },
                pb: { xs: 6, md: 10 },
                px: { xs: 2, sm: 4, md: 6 }
            }}
        >
            <Container maxWidth="xl" disableGutters>
                {(loading || !initialized) && (
                    <Stack alignItems="center" spacing={2} sx={{ py: 10 }}>
                        <CircularProgress size={40} thickness={4} sx={{ color: "#0f172a" }} />
                        <Typography variant="body1" color="text.secondary" fontWeight={500}>
                            Loading dashboard…
                        </Typography>
                    </Stack>
                )}
                {!loading && initialized && userData && (
                    <UserProfileCard
                        user={userData}
                        onSave={(e: any) => updateUserDetails(e)}
                    />
                )}
            </Container>
        </Box>
    )
}

export default UserProfile;
