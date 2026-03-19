import { Box, Button, Container, Paper, Typography, CircularProgress, Stack } from "@mui/material";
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
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
                p: 2,
            }}
        >
            <Container maxWidth="sm">
                <Paper
                    elevation={6}
                    sx={{
                        borderRadius: 4,
                        p: 4,
                        textAlign: "center",
                    }}
                >
                    {/* <Typography variant="h5" fontWeight={600} mb={3}>
                        Your Profile
                    </Typography> */}
                    {/* <Button onClick={() => console.log(keycloak)}>kcv</Button>
                    <Button onClick={() => console.log(initialized)}>init</Button>
                    <Button onClick={() => console.log(userData)}>user</Button>
                    <Button onClick={() => fetchUserDetails()}>fet</Button> */}
                    {(loading || !initialized) && (
                        <Stack alignItems="center" spacing={1} sx={{ py: 4 }}>
                            <CircularProgress size={36} />
                            <Typography variant="body2" color="text.secondary">
                                Loading profile…
                            </Typography>
                        </Stack>
                    )}
                    {!loading && initialized && userData && (
                        <UserProfileCard
                            user={userData}
                            onSave={(e: any) => updateUserDetails(e)}
                        />
                    )}
                </Paper>
            </Container>
        </Box>
    )
}

export default UserProfile
