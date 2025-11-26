import { useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Button,
  Stack,
  Divider,
  Alert,
} from "@mui/material";
import {
  Chair as ChairIcon,
  Accessible as AccessibleIcon,
  ChildCare as ChildIcon,
} from "@mui/icons-material";
import { useAppSelector } from "../../redux/store/hooks";

interface SeatSelectionProps {
  onNext: () => void;
  onBack: () => void;
}

interface Seat {
  id: string;
  row: number;
  letter: string;
  price: number;
  isOccupied: boolean;
  isSelected: boolean;
  type: "economy" | "premium" | "business";
  features: string[];
}

interface SeatMap {
  [key: string]: Seat[];
}

const SeatSelection: React.FC<SeatSelectionProps> = ({ onNext, onBack }: SeatSelectionProps) => {
  const { selectedFlight, passengersCount } = useAppSelector((state) => state.booking);
  
  // Mock seat data - in a real app, this would come from an API
  const [seatMap, setSeatMap] = useState<SeatMap>({
    business: [
      { id: "B1A", row: 1, letter: "A", price: 0, isOccupied: false, isSelected: false, type: "business", features: ["extra_legroom"] },
      { id: "B1B", row: 1, letter: "B", price: 0, isOccupied: true, isSelected: false, type: "business", features: ["extra_legroom"] },
      { id: "B1C", row: 1, letter: "C", price: 0, isOccupied: false, isSelected: false, type: "business", features: ["extra_legroom"] },
      { id: "B1D", row: 1, letter: "D", price: 0, isOccupied: false, isSelected: false, type: "business", features: ["extra_legroom"] },
      { id: "B2A", row: 2, letter: "A", price: 0, isOccupied: false, isSelected: false, type: "business", features: ["extra_legroom"] },
      { id: "B2B", row: 2, letter: "B", price: 0, isOccupied: false, isSelected: false, type: "business", features: ["extra_legroom"] },
      { id: "B2C", row: 2, letter: "C", price: 0, isOccupied: false, isSelected: false, type: "business", features: ["extra_legroom"] },
      { id: "B2D", row: 2, letter: "D", price: 0, isOccupied: false, isSelected: false, type: "business", features: ["extra_legroom"] },
    ],
    economy: [
      { id: "E3A", row: 3, letter: "A", price: 500, isOccupied: false, isSelected: false, type: "economy", features: ["window"] },
      { id: "E3B", row: 3, letter: "B", price: 0, isOccupied: false, isSelected: false, type: "economy", features: [] },
      { id: "E3C", row: 3, letter: "C", price: 0, isOccupied: false, isSelected: false, type: "economy", features: [] },
      { id: "E3D", row: 3, letter: "D", price: 500, isOccupied: false, isSelected: false, type: "economy", features: ["window"] },
      { id: "E4A", row: 4, letter: "A", price: 800, isOccupied: false, isSelected: false, type: "economy", features: ["window", "extra_legroom"] },
      { id: "E4B", row: 4, letter: "B", price: 300, isOccupied: false, isSelected: false, type: "economy", features: ["extra_legroom"] },
      { id: "E4C", row: 4, letter: "C", price: 300, isOccupied: false, isSelected: false, type: "economy", features: ["extra_legroom"] },
      { id: "E4D", row: 4, letter: "D", price: 800, isOccupied: false, isSelected: false, type: "economy", features: ["window", "extra_legroom"] },
      { id: "E5A", row: 5, letter: "A", price: 500, isOccupied: true, isSelected: false, type: "economy", features: ["window"] },
      { id: "E5B", row: 5, letter: "B", price: 0, isOccupied: false, isSelected: false, type: "economy", features: [] },
      { id: "E5C", row: 5, letter: "C", price: 0, isOccupied: true, isSelected: false, type: "economy", features: [] },
      { id: "E5D", row: 5, letter: "D", price: 500, isOccupied: false, isSelected: false, type: "economy", features: ["window"] },
      { id: "E6A", row: 6, letter: "A", price: 500, isOccupied: false, isSelected: false, type: "economy", features: ["window"] },
      { id: "E6B", row: 6, letter: "B", price: 0, isOccupied: false, isSelected: false, type: "economy", features: [] },
      { id: "E6C", row: 6, letter: "C", price: 0, isOccupied: false, isSelected: false, type: "economy", features: [] },
      { id: "E6D", row: 6, letter: "D", price: 500, isOccupied: false, isSelected: false, type: "economy", features: ["window"] },
    ]
  });

  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [totalSeatCost, setTotalSeatCost] = useState(0);

  // Handle seat selection
  const handleSeatClick = (seatId: string, seat: Seat) => {
    if (seat.isOccupied) return; // Can't select occupied seats

    const newSeatMap = { ...seatMap };
    
    // Toggle seat selection
    Object.keys(newSeatMap).forEach(section => {
      newSeatMap[section] = newSeatMap[section].map(s => 
        s.id === seatId ? { ...s, isSelected: !s.isSelected } : s
      );
    });

    setSeatMap(newSeatMap);

    // Update selected seats list and calculate cost
    let newSelectedSeats: string[];
    if (selectedSeats.includes(seatId)) {
      newSelectedSeats = selectedSeats.filter(id => id !== seatId);
    } else {
      // Check if we can select more seats (based on passenger count)
      if (selectedSeats.length >= passengersCount) {
        // Remove the first selected seat and add the new one
        newSelectedSeats = [...selectedSeats.slice(1), seatId];
      } else {
        newSelectedSeats = [...selectedSeats, seatId];
      }
    }

    setSelectedSeats(newSelectedSeats);
    
    // Calculate total seat cost
    const totalCost = newSelectedSeats.reduce((sum, id) => {
      const seat = Object.values(newSeatMap).flat().find(s => s.id === id);
      return sum + (seat?.price || 0);
    }, 0);
    setTotalSeatCost(totalCost);
  };

  // Get seat color based on status
  const getSeatColor = (seat: Seat) => {
    if (seat.isOccupied) return "#e0e0e0"; // Gray for occupied
    if (seat.isSelected) return "#EF7722"; // Orange for selected
    if (seat.price > 0) return "#fff3e0"; // Light orange for premium
    return "#f5f5f5"; // Default gray
  };

  // Get seat border color
  const getSeatBorderColor = (seat: Seat) => {
    if (seat.isOccupied) return "#bdbdbd";
    if (seat.isSelected) return "#D65A0A";
    if (seat.price > 0) return "#ffb74d";
    return "#e0e0e0";
  };

  // Get feature icon
  const getFeatureIcon = (features: string[]) => {
    if (features.includes("accessible")) return <AccessibleIcon fontSize="small" />;
    if (features.includes("child")) return <ChildIcon fontSize="small" />;
    return <ChairIcon fontSize="small" />;
  };

  // Check if user can proceed
  const canProceed = selectedSeats.length === passengersCount;

  if (!selectedFlight) {
    return (
      <Paper sx={{ p: 3, textAlign: "center" }}>
        <Typography variant="h6" color="error">
          No flight selected. Please go back and select a flight.
        </Typography>
        <Button variant="outlined" color="secondary" onClick={onBack} sx={{ mt: 2 }}>
          Go Back
        </Button>
      </Paper>
    );
  }

  const trip = selectedFlight.trips[0];
  const firstLeg = trip.legs[0];
  const lastLeg = trip.legs[trip.legs.length - 1];

  return (
    <Box sx={{ maxWidth: 1200, mx: "auto", p: 3 }}>
      {/* Header */}
      <Paper 
        elevation={8}
        sx={{ 
          p: 3, 
          mb: 3, 
          borderRadius: 2, 
          bgcolor: "background",
          boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
          width: "100%"
        }}
      >
        <Typography variant="h5" sx={{ fontWeight: 600, color: "#EF7722", mb: 1 }}>
          Choose Your Seats
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Select seats for {passengersCount} passenger{passengersCount > 1 ? "s" : ""} • {firstLeg.departureAirport} → {lastLeg.arrivalAirport}
        </Typography>
        
        {!canProceed && (
          <Alert severity="info" sx={{ mb: 2 }}>
            Please select seats for all {passengersCount} passenger{passengersCount > 1 ? "s" : ""}
          </Alert>
        )}
      </Paper>

      {/* Seat Map */}
      <Paper 
        elevation={8}
        sx={{ 
          p: 3, 
          mb: 3, 
          borderRadius: 2, 
          bgcolor: "background",
          boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
          width: "100%"
        }}
      >
        {/* Aircraft Layout */}
        <Box sx={{ textAlign: "center", mb: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 500, mb: 1 }}>
            Aircraft Layout
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Window seats are marked with premium pricing
          </Typography>
        </Box>

        {/* Seat Sections */}
        {Object.entries(seatMap).map(([section, seats]) => (
          <Box key={section} sx={{ mb: 4 }}>
            <Typography variant="h6" sx={{ fontWeight: 500, mb: 2, textTransform: "capitalize" }}>
              {section} Class
            </Typography>
            
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, justifyContent: "center" }}>
              {seats.map((seat) => (
                <Box key={seat.id}>
                  <Button
                    variant="outlined"
                    onClick={() => handleSeatClick(seat.id, seat)}
                    disabled={seat.isOccupied}
                    sx={{
                      minWidth: 60,
                      height: 60,
                      p: 1,
                      bgcolor: getSeatColor(seat),
                      borderColor: getSeatBorderColor(seat),
                      borderWidth: 2,
                      "&:hover": {
                        bgcolor: seat.isOccupied ? getSeatColor(seat) : "#fff8e1",
                        borderColor: seat.isOccupied ? getSeatBorderColor(seat) : "#ffb74d",
                      },
                      "&:disabled": {
                        bgcolor: getSeatColor(seat),
                        borderColor: getSeatBorderColor(seat),
                        opacity: 0.6,
                      },
                    }}
                  >
                    <Box sx={{ textAlign: "center" }}>
                      <Typography variant="caption" sx={{ fontWeight: 600, display: "block" }}>
                        {seat.row}{seat.letter}
                      </Typography>
                      {seat.price > 0 && (
                        <Typography variant="caption" sx={{ fontSize: "0.65rem", color: "#EF7722" }}>
                          +{seat.price}
                        </Typography>
                      )}
                      <Box sx={{ mt: 0.5 }}>
                        {getFeatureIcon(seat.features)}
                      </Box>
                    </Box>
                  </Button>
                </Box>
              ))}
            </Box>
          </Box>
        ))}

        {/* Legend */}
        <Divider sx={{ my: 3 }} />
        <Box sx={{ display: "flex", justifyContent: "center", gap: 3, flexWrap: "wrap" }}>
          <Stack direction="row" spacing={1} alignItems="center">
            <Box sx={{ width: 20, height: 20, bgcolor: "#f5f5f5", border: 1, borderColor: "#e0e0e0" }} />
            <Typography variant="caption">Available</Typography>
          </Stack>
          <Stack direction="row" spacing={1} alignItems="center">
            <Box sx={{ width: 20, height: 20, bgcolor: "#EF7722", border: 1, borderColor: "#D65A0A" }} />
            <Typography variant="caption">Selected</Typography>
          </Stack>
          <Stack direction="row" spacing={1} alignItems="center">
            <Box sx={{ width: 20, height: 20, bgcolor: "#fff3e0", border: 1, borderColor: "#ffb74d" }} />
            <Typography variant="caption">Premium</Typography>
          </Stack>
          <Stack direction="row" spacing={1} alignItems="center">
            <Box sx={{ width: 20, height: 20, bgcolor: "#e0e0e0", border: 1, borderColor: "#bdbdbd" }} />
            <Typography variant="caption">Occupied</Typography>
          </Stack>
        </Box>
      </Paper>

      {/* Selected Seats Summary */}
      {selectedSeats.length > 0 && (
        <Paper 
          elevation={8}
          sx={{ 
            p: 3, 
            mb: 3, 
            borderRadius: 2, 
            bgcolor: "background",
            boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
            width: "100%"
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: 500, mb: 2 }}>
            Selected Seats
          </Typography>
          
          <Stack spacing={2}>
            {selectedSeats.map((seatId, index) => {
              const seat = Object.values(seatMap).flat().find(s => s.id === seatId);
              if (!seat) return null;
              
              return (
                <Box key={seatId} sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <Box>
                    <Typography variant="body2" fontWeight={500}>
                      Passenger {index + 1}: Seat {seat.row}{seat.letter}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {seat.type.charAt(0).toUpperCase() + seat.type.slice(1)} Class
                      {seat.features.length > 0 && ` • ${seat.features.join(", ")}`}
                    </Typography>
                  </Box>
                  <Typography variant="body2" fontWeight={500}>
                    {seat.price > 0 ? `+${selectedFlight.currencyCode} ${seat.price}` : "Free"}
                  </Typography>
                </Box>
              );
            })}
            
            {totalSeatCost > 0 && (
              <>
                <Divider />
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <Typography variant="h6" fontWeight={600}>
                    Seat Selection Total
                  </Typography>
                  <Typography variant="h6" fontWeight={600} sx={{ color: "#EF7722" }}>
                    +{selectedFlight.currencyCode} {totalSeatCost}
                  </Typography>
                </Box>
              </>
            )}
          </Stack>
        </Paper>
      )}

      {/* Action Buttons */}
      <Box sx={{ display: "flex", justifyContent: "space-between", gap: 2 }}>
        <Button
          variant="outlined"
          color="secondary"
          onClick={onBack}
          sx={{ textTransform: "none", px: 4, py: 1.5 }}
        >
          Back to Payment
        </Button>
        
        <Button
          variant="contained"
          onClick={onNext}
          disabled={!canProceed}
          sx={{
            bgcolor: "#EF7722",
            "&:hover": { bgcolor: "#D65A0A" },
            textTransform: "none",
            px: 4,
            py: 1.5,
          }}
        >
          Continue to Add-ons
        </Button>
      </Box>
    </Box>
  );
};

export default SeatSelection;
