import { Box, Button } from "@mui/material";
import { useKeycloak } from "@react-keycloak/web";
import { useEffect, useState } from "react";
import { user } from "../config/api/endpoints";
import UserProfileCard from "../components/UserProfileCard";

function UserProfile() {
    const { keycloak, initialized } = useKeycloak();
    const [userData, setUserData] = useState(null);

    const fetchUserDetails = async () => {
        try {
            const res = await user.getProfile();
            console.log("user profile res: ", res.data);
            setUserData(res.data);
        } catch (error) {
            console.error("error while fetching user details: ", error)
        }
    }

    const updateUserDetails = async (data: any) => {
        try {
            const res = await user.updateProfile(data);
            console.log("user update res: ", res.data);
            setUserData(res.data);
        } catch (error) {
            console.error("error while updating user details: ", error);
        }
    }

    useEffect(() => {
        if (initialized) {
            fetchUserDetails();
        }
    }, [initialized]);

    return (
        <Box>
            {/* <Button onClick={() => console.log(keycloak)}>kcv</Button>
            <Button onClick={() => console.log(userData)}>user</Button>
            <Button onClick={() => fetchUserDetails()}>fet</Button> */}
            <UserProfileCard
                user={userData}
                onSave={(e: any) => updateUserDetails(e)}
            />
        </Box>
    )
}

export default UserProfile