import { Slider } from "@mui/material";
import { useAppDispatch, useAppSelector } from "../redux/store/hooks";
import { setMaxPrice } from "../redux/slices/flightSearchSlice";

interface SidebarFilterProps {
    priceRange: boolean,
}
function SidebarFilters({
    priceRange = false,

}: SidebarFilterProps) {
    const dispatch = useAppDispatch();
    const { params } = useAppSelector((state) => state.flightSearch);
    return (
        <>
            {
                priceRange && 
                <Slider 
                    value={params.maxPrice}
                    onChange={(_, value) => dispatch(setMaxPrice(value))}
                    min={0}
                    max={200000}
                    valueLabelDisplay="auto"
                    sx={{
                        color: "#3f15c7ff",
                        "& .MuiSlider-thumb": {
                        backgroundColor: "white",
                        boxShadow: "0 0 8px rgba(0, 0, 0, 0.2)",
                        },
                        "& .MuiSlider-track": {
                        background: "linear-gradient(90deg, #151ec7ff, #2196f3)",
                        },
                    }}            
                />
            }
        </>
    );
}

export default SidebarFilters;