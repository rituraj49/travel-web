import { Add, Remove } from "@mui/icons-material";
import { Box, Icon, IconButton, Typography } from "@mui/material";

export function PassengerControl({ type, count, increment, decrement, min, max, icon: Icon, ageRange }: any) {
    
    return (
        <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
            <Icon fontSize="small" />
            <Typography variant="subtitle2" sx={{ ml: 1, minWidth: 42 }}>{type}</Typography>
            <Typography variant="caption" sx={{ color: "#888", ml: 1 }}>({ageRange})</Typography>
            <IconButton
                size="small"
                disabled={count <= min}
                // onClick={() => setCount((c: number) => Math.max(min, c - 1))}
                onClick={decrement}
                sx={{
                    mx: 1.5, borderRadius: "50%", bgcolor: "#f5f5f5", color: "#7686ca",
                    border: "1px solid #e0e0e0", width: 30, height: 30,
                    "&:hover": { bgcolor: "#f4f4fd" },
                }}
            >
                <Remove fontSize="small" />
            </IconButton>
            <Typography sx={{ mx: 0.5, minWidth: 22, textAlign: "center", fontWeight: 600 }}>
                {count}
            </Typography>
            <IconButton
                size="small"
                disabled={count >= max}
                // onClick={() => setCount((c: number) => Math.min(max, c + 1))}
                onClick={increment}
                sx={{
                mx: 0.5, borderRadius: "50%", bgcolor: "#e3ebfa", color: "#2857ec",
                border: "1px solid #b2c1ec", width: 30, height: 30,
                "&:hover": { bgcolor: "#dbe9fa" },
                }}
            >
                <Add fontSize="small" />
            </IconButton>
            </Box>
    );
}

export default PassengerControl;