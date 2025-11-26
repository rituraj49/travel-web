import React, { useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Button,
  Card,
  CardContent,
  CardActions,
  Checkbox,
  FormControlLabel,
  Stack,
  Divider,
  Chip,
  Grid,
  Alert,
} from "@mui/material";
import {
  Restaurant as RestaurantIcon,
  FlightTakeoff as FlightIcon,
  Security as InsuranceIcon,
  Luggage as BaggageIcon,
  Wifi as WifiIcon,
  FastForward as PriorityIcon,
} from "@mui/icons-material";
import { useAppSelector } from "../../redux/store/hooks";

interface AddOnsProps {
  onNext: () => void;
  onBack: () => void;
}

interface AddOn {
  id: string;
  name: string;
  description: string;
  price: number;
  icon: React.ReactNode;
  category: "meal" | "baggage" | "insurance" | "comfort" | "priority";
  selected: boolean;
  quantity?: number;
  maxQuantity?: number;
}

const AddOns: React.FC<AddOnsProps> = ({ onNext, onBack }) => {
  const { selectedFlight, passengersCount } = useAppSelector((state) => state.booking);
  
  // Mock add-ons data - in a real app, this would come from an API
  const [addOns, setAddOns] = useState<AddOn[]>([
    // Meals
    {
      id: "meal_continental",
      name: "Continental Breakfast",
      description: "Light breakfast with coffee, juice, and pastries",
      price: 450,
      icon: <RestaurantIcon />,
      category: "meal",
      selected: false,
      maxQuantity: passengersCount,
    },
    {
      id: "meal_indian",
      name: "Indian Vegetarian Meal",
      description: "Traditional Indian vegetarian meal with rice, dal, and vegetables",
      price: 550,
      icon: <RestaurantIcon />,
      category: "meal",
      selected: false,
      maxQuantity: passengersCount,
    },
    {
      id: "meal_nonveg",
      name: "Non-Vegetarian Meal",
      description: "Chicken curry with rice and seasonal vegetables",
      price: 650,
      icon: <RestaurantIcon />,
      category: "meal",
      selected: false,
      maxQuantity: passengersCount,
    },
    
    // Baggage
    {
      id: "extra_baggage_15kg",
      name: "Extra Baggage (15kg)",
      description: "Additional 15kg checked baggage allowance",
      price: 2500,
      icon: <BaggageIcon />,
      category: "baggage",
      selected: false,
      maxQuantity: passengersCount,
    },
    {
      id: "extra_baggage_20kg",
      name: "Extra Baggage (20kg)",
      description: "Additional 20kg checked baggage allowance",
      price: 3500,
      icon: <BaggageIcon />,
      category: "baggage",
      selected: false,
      maxQuantity: passengersCount,
    },
    
    // Insurance
    {
      id: "travel_insurance",
      name: "Travel Insurance",
      description: "Comprehensive travel insurance covering medical emergencies and trip cancellation",
      price: 800,
      icon: <InsuranceIcon />,
      category: "insurance",
      selected: false,
      maxQuantity: passengersCount,
    },
    
    // Comfort
    {
      id: "wifi_access",
      name: "In-flight WiFi",
      description: "High-speed internet access throughout your flight",
      price: 1200,
      icon: <WifiIcon />,
      category: "comfort",
      selected: false,
      maxQuantity: passengersCount,
    },
    {
      id: "priority_boarding",
      name: "Priority Boarding",
      description: "Skip the queue and board the aircraft first",
      price: 600,
      icon: <PriorityIcon />,
      category: "priority",
      selected: false,
      maxQuantity: passengersCount,
    },
  ]);

  const [selectedAddOns, setSelectedAddOns] = useState<{ [key: string]: number }>({});

  // Handle add-on selection
  const handleAddOnToggle = (addOnId: string, checked: boolean) => {
    setAddOns(prev => 
      prev.map(addOn => 
        addOn.id === addOnId ? { ...addOn, selected: checked } : addOn
      )
    );

    if (checked) {
      setSelectedAddOns(prev => ({ ...prev, [addOnId]: 1 }));
    } else {
      setSelectedAddOns(prev => {
        const newSelected = { ...prev };
        delete newSelected[addOnId];
        return newSelected;
      });
    }
  };

  // Handle quantity change
  const handleQuantityChange = (addOnId: string, quantity: number) => {
    const addOn = addOns.find(a => a.id === addOnId);
    if (!addOn || quantity < 1 || quantity > (addOn.maxQuantity || 1)) return;

    setSelectedAddOns(prev => ({ ...prev, [addOnId]: quantity }));
  };

  // Calculate total add-on cost
  const calculateTotalAddOnCost = () => {
    return Object.entries(selectedAddOns).reduce((total, [addOnId, quantity]) => {
      const addOn = addOns.find(a => a.id === addOnId);
      return total + (addOn ? addOn.price * quantity : 0);
    }, 0);
  };

  // Get add-ons by category
  const getAddOnsByCategory = (category: AddOn["category"]) => {
    return addOns.filter(addOn => addOn.category === category);
  };

  // Get category display name
  const getCategoryName = (category: AddOn["category"]) => {
    const names = {
      meal: "Meals & Beverages",
      baggage: "Baggage",
      insurance: "Insurance",
      comfort: "Comfort",
      priority: "Priority Services",
    };
    return names[category];
  };

  // Get category icon
  const getCategoryIcon = (category: AddOn["category"]) => {
    const icons = {
      meal: <RestaurantIcon />,
      baggage: <BaggageIcon />,
      insurance: <InsuranceIcon />,
      comfort: <WifiIcon />,
      priority: <PriorityIcon />,
    };
    return icons[category];
  };

  const totalAddOnCost = calculateTotalAddOnCost();
  const hasSelectedAddOns = Object.keys(selectedAddOns).length > 0;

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

  const categories: AddOn["category"][] = ["meal", "baggage", "insurance", "comfort", "priority"];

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
          Add-ons & Extras
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Enhance your travel experience with our premium services
        </Typography>
        
        {!hasSelectedAddOns && (
          <Alert severity="info" sx={{ mb: 2 }}>
            You can skip this step if you don't need any add-ons. All add-ons can be purchased later.
          </Alert>
        )}
      </Paper>

      {/* Add-ons by Category */}
      {categories.map(category => {
        const categoryAddOns = getAddOnsByCategory(category);
        if (categoryAddOns.length === 0) return null;

        return (
          <Paper 
            key={category}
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
            <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
              {getCategoryIcon(category)}
              <Typography variant="h6" sx={{ fontWeight: 600, ml: 1 }}>
                {getCategoryName(category)}
              </Typography>
            </Box>

            <Grid container spacing={2}>
              {categoryAddOns.map((addOn) => (
                <Grid item xs={12} sm={6} md={4} key={addOn.id}>
                  <Card 
                    sx={{ 
                      height: "100%",
                      border: addOn.selected ? 2 : 1,
                      borderColor: addOn.selected ? "#EF7722" : "divider",
                      bgcolor: addOn.selected ? "#fff8f5" : "background.paper",
                      "&:hover": {
                        boxShadow: 4,
                        borderColor: "#EF7722",
                      },
                      transition: "all 0.2s ease-in-out",
                    }}
                  >
                    <CardContent sx={{ pb: 1 }}>
                      <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                        <Box sx={{ color: "#EF7722", mr: 1 }}>
                          {addOn.icon}
                        </Box>
                        <Typography variant="h6" sx={{ fontWeight: 500, flex: 1 }}>
                          {addOn.name}
                        </Typography>
                        <Typography variant="h6" sx={{ fontWeight: 600, color: "#EF7722" }}>
                          {selectedFlight.currencyCode} {addOn.price}
                        </Typography>
                      </Box>
                      
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                        {addOn.description}
                      </Typography>

                      {addOn.maxQuantity && addOn.maxQuantity > 1 && (
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
                          <Typography variant="body2" color="text.secondary">
                            Quantity:
                          </Typography>
                          <Box sx={{ display: "flex", gap: 1 }}>
                            <Button
                              size="small"
                              variant="outlined"
                              onClick={() => handleQuantityChange(addOn.id, (selectedAddOns[addOn.id] || 1) - 1)}
                              disabled={!addOn.selected || (selectedAddOns[addOn.id] || 1) <= 1}
                              sx={{ minWidth: 32, height: 32 }}
                            >
                              -
                            </Button>
                            <Typography variant="body2" sx={{ minWidth: 24, textAlign: "center", alignSelf: "center" }}>
                              {selectedAddOns[addOn.id] || 1}
                            </Typography>
                            <Button
                              size="small"
                              variant="outlined"
                              onClick={() => handleQuantityChange(addOn.id, (selectedAddOns[addOn.id] || 1) + 1)}
                              disabled={!addOn.selected || (selectedAddOns[addOn.id] || 1) >= addOn.maxQuantity}
                              sx={{ minWidth: 32, height: 32 }}
                            >
                              +
                            </Button>
                          </Box>
                        </Box>
                      )}
                    </CardContent>
                    
                    <CardActions sx={{ pt: 0 }}>
                      <FormControlLabel
                        control={
                          <Checkbox
                            checked={addOn.selected}
                            onChange={(e) => handleAddOnToggle(addOn.id, e.target.checked)}
                            sx={{ color: "#EF7722", "&.Mui-checked": { color: "#EF7722" } }}
                          />
                        }
                        label="Add to booking"
                        sx={{ ml: 1 }}
                      />
                    </CardActions>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Paper>
        );
      })}

      {/* Selected Add-ons Summary */}
      {hasSelectedAddOns && (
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
            Selected Add-ons
          </Typography>
          
          <Stack spacing={2}>
            {Object.entries(selectedAddOns).map(([addOnId, quantity]) => {
              const addOn = addOns.find(a => a.id === addOnId);
              if (!addOn) return null;
              
              const totalPrice = addOn.price * quantity;
              
              return (
                <Box key={addOnId} sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <Box sx={{ display: "flex", alignItems: "center" }}>
                    {addOn.icon}
                    <Box sx={{ ml: 2 }}>
                      <Typography variant="body2" fontWeight={500}>
                        {addOn.name}
                      </Typography>
                      {quantity > 1 && (
                        <Typography variant="caption" color="text.secondary">
                          Quantity: {quantity}
                        </Typography>
                      )}
                    </Box>
                  </Box>
                  <Typography variant="body2" fontWeight={500}>
                    {selectedFlight.currencyCode} {totalPrice}
                  </Typography>
                </Box>
              );
            })}
            
            <Divider />
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Typography variant="h6" fontWeight={600}>
                Add-ons Total
              </Typography>
              <Typography variant="h6" fontWeight={600} sx={{ color: "#EF7722" }}>
                {selectedFlight.currencyCode} {totalAddOnCost}
              </Typography>
            </Box>
          </Stack>
        </Paper>
      )}

      {/* Flight Summary */}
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
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
          Booking Summary
        </Typography>
        
        <Stack spacing={2}>
          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <Typography variant="body2" color="text.secondary">
              Flight: {firstLeg.departureAirport} → {lastLeg.arrivalAirport}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {selectedFlight.currencyCode} {selectedFlight.totalPrice}
            </Typography>
          </Box>
          
          {hasSelectedAddOns && (
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Typography variant="body2" color="text.secondary">
                Add-ons
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {selectedFlight.currencyCode} {totalAddOnCost}
              </Typography>
            </Box>
          )}

          <Divider />

          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Typography variant="h6" fontWeight={600}>
              Total Amount
            </Typography>
            <Typography variant="h5" fontWeight={600} sx={{ color: "#EF7722" }}>
              {selectedFlight.currencyCode} {selectedFlight.totalPrice + totalAddOnCost}
            </Typography>
          </Box>
        </Stack>
      </Paper>

      {/* Action Buttons */}
      <Box sx={{ display: "flex", justifyContent: "space-between", gap: 2 }}>
        <Button
          variant="outlined"
          color="secondary"
          onClick={onBack}
          sx={{ textTransform: "none", px: 4, py: 1.5 }}
        >
          Back to Seat Selection
        </Button>
        
        <Button
          variant="contained"
          onClick={onNext}
          sx={{
            bgcolor: "#EF7722",
            "&:hover": { bgcolor: "#D65A0A" },
            textTransform: "none",
            px: 4,
            py: 1.5,
          }}
        >
          Review & Confirm Booking
        </Button>
      </Box>
    </Box>
  );
};

export default AddOns;
