import React from "react";
import { Box } from "@mui/material";
import { useTranslation } from "react-i18next";

interface TripTypeSelectorProps {
    tripType: string;
    onTripTypeChange: (type: string) => void;
}

/**
 * Modern segmented control for trip type selection
 * Follows industry-standard design patterns from Google Flights, Skyscanner, Kayak
 */
function TripTypeSelector({ tripType, onTripTypeChange }: TripTypeSelectorProps) {
    const { t } = useTranslation();

    const options = [
        { value: "roundtrip", label: t("fsForm.roundTrip") },
        { value: "oneway", label: t("fsForm.oneWay") },
        { value: "multicity", label: t("fsForm.multiCity") },
    ];

    return (
        <Box sx={{
            mb: { xs: 1.5, sm: 3, md: 3.5 },
            display: "flex",
            justifyContent: "flex-start",
        }}>
            <Box
                sx={{
                    display: "inline-flex",
                    gap: 0.5,
                    p: 0.5,
                    borderRadius: 2,
                    bgcolor: "grey.100",
                    border: "1px solid",
                    borderColor: "grey.200",
                }}
            >
                {options.map((option) => (
                    <Box
                        key={option.value}
                        onClick={() => onTripTypeChange(option.value)}
                        sx={{
                            px: { xs: 2, sm: 3 },
                            py: { xs: 0.75, sm: 1 },
                            borderRadius: 1.5,
                            cursor: "pointer",
                            fontSize: { xs: "0.75rem", sm: "0.875rem" },
                            fontWeight: tripType === option.value ? 600 : 500,
                            color: tripType === option.value ? "primary.main" : "text.secondary",
                            bgcolor: tripType === option.value ? "white" : "transparent",
                            boxShadow: tripType === option.value
                                ? "0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)"
                                : "none",
                            transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
                            userSelect: "none",
                            "&:hover": {
                                bgcolor: tripType === option.value ? "white" : "grey.50",
                            },
                        }}
                    >
                        {option.label}
                    </Box>
                ))}
            </Box>
        </Box>
    );
}

export default TripTypeSelector;
