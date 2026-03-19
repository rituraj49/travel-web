import React, { useState } from "react";
import { Box, Typography, Stack, Divider, Button, Dialog, DialogTitle, DialogContent, Table, TableBody, TableCell, TableRow, TableHead, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import FlightIcon from "@mui/icons-material/Flight";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import { formatDateTime } from "../../utils/dateFormatter";

interface CancellationPolicyProps {
  flight: any;
  currencySymbol?: string;
}

const CancellationPolicy: React.FC<CancellationPolicyProps> = ({
  flight,
  currencySymbol = "₹",
}) => {
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const legs = flight.trips[0].legs;
  const departureDateTime = legs[0].departureDateTime;
  const routeLabel = legs.map((leg: any) => leg.departureAirport).concat(legs[legs.length - 1].arrivalAirport).join(' → ');
  const departureDate = new Date(departureDateTime);
  const cutOffDate = new Date(departureDate);
  cutOffDate.setDate(cutOffDate.getDate() - 1);

  const lowPenalty = 1015;
  const highPenalty = 23624;

  return (
    <>
      <Box>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 3, flexWrap: 'wrap', gap: 2 }}>
          <Box>
             <Typography variant="h5" sx={{ fontWeight: 800, color: "text.primary", textTransform: 'uppercase', letterSpacing: '-0.02em', mb: 0.5 }}>
               Cancellation & Date Change
             </Typography>
             <Typography variant="body1" sx={{ color: "text.secondary", fontWeight: 500 }}>
               Review your fare rules and penalty amounts.
             </Typography>
          </Box>
          <Button
            variant="outlined"
            onClick={handleOpen}
            color="primary"
            sx={{ fontWeight: 700, borderWidth: '2px', textTransform: 'none', borderRadius: '8px', '&:hover': { borderWidth: '2px' } }}
          >
            View Full Policy
          </Button>
        </Box>

        <Stack direction="row" spacing={1.5} alignItems="center" mb={4} sx={{ p: 2, bgcolor: 'secondary.light', opacity: 0.15, borderRadius: '12px' }}>
          <FlightIcon sx={{ color: "secondary.main" }} />
          <Typography sx={{ fontWeight: 800, color: 'text.primary', fontSize: '1.05rem' }}>
            {routeLabel}
          </Typography>
        </Stack>

        {/* Penalty Range */}
        <Box mb={4} position="relative" sx={{ p: 3, border: '1px solid', borderColor: 'divider', borderRadius: '16px' }}>
          <Typography sx={{ fontWeight: 800, mb: 2, color: 'text.primary' }}>
            Penalty Timeline
          </Typography>
          
          <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
            <Typography sx={{ fontWeight: 700, color: "text.secondary", fontSize: '0.9rem' }}>
              Low Penalty ({currencySymbol}{lowPenalty.toLocaleString()})
            </Typography>
            <Typography sx={{ fontWeight: 700, color: "text.secondary", fontSize: '0.9rem' }}>
              High Penalty ({currencySymbol}{highPenalty.toLocaleString()})
            </Typography>
          </Stack>
          
          <Box sx={{ display: 'flex', height: 16 }}>
             <Box sx={{ flex: 1, bgcolor: 'success.main' }} />
             <Box sx={{ width: 4, bgcolor: 'primary.main' }} />
             <Box sx={{ flex: 0.3, bgcolor: 'error.main' }} />
          </Box>
          
          <Box sx={{ position: "relative", mt: 1 }}>
            <Box sx={{ position: "absolute", left: "70%", transform: "translateX(-50%)", textAlign: "center" }}>
              <Box sx={{ width: 2, height: 10, bgcolor: "primary.main", margin: "0 auto 4px auto" }} />
              <Typography sx={{ fontWeight: 800, color: "text.primary", fontSize: '0.8rem' }}>
                {formatDateTime(cutOffDate)}
              </Typography>
            </Box>
          </Box>
        </Box>

        <Stack direction="row" spacing={1} alignItems="center">
          <AccessTimeIcon fontSize="small" color="primary" />
          <Typography sx={{ color: "text.secondary", fontWeight: 600, fontSize: '0.85rem' }}>
            Timings are in Indian Standard Time (IST)
          </Typography>
        </Stack>
      </Box>

      {/* Modal */}
      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: { borderRadius: '24px', border: '2px solid', borderColor: 'primary.main', boxShadow: '8px 8px 0px', color: 'primary.main' }
        }}
      >
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', pb: 2 }}>
          <Typography sx={{ fontWeight: 800, fontSize: '1.4rem', color: 'text.primary', textTransform: 'uppercase', letterSpacing: '-0.02em' }}>
            Fare Rules
          </Typography>
          <IconButton onClick={handleClose} color="primary">
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <Divider sx={{ borderColor: 'divider', borderBottomWidth: 2 }} />
        <DialogContent sx={{ p: 4, color: 'text.primary' }}>
          <Typography sx={{ fontWeight: 800, mb: 3, fontSize: "1.1rem", color: 'text.primary' }}>
            {routeLabel}
          </Typography>

          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: 800, color: "text.primary", borderBottom: '2px solid', borderColor: 'divider' }}>
                  Time Frame (From Departure)
                </TableCell>
                <TableCell sx={{ fontWeight: 800, color: "text.primary", borderBottom: '2px solid', borderColor: 'divider' }}>
                  Fees & Charges
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow>
                <TableCell sx={{ fontWeight: 600, color: 'text.secondary', borderBottom: '1px solid', borderColor: 'divider' }}>0 to 24 hours</TableCell>
                <TableCell sx={{ fontWeight: 600, color: 'text.secondary', borderBottom: '1px solid', borderColor: 'divider' }}>Non Changeable</TableCell>
              </TableRow>
              <TableRow>
                <TableCell sx={{ fontWeight: 600, color: 'text.secondary', borderBottom: 'none' }}>24 hours to 365 days</TableCell>
                <TableCell sx={{ fontWeight: 600, color: 'text.secondary', borderBottom: 'none' }}>
                  {currencySymbol}8,909 + {currencySymbol}700 + Fare Difference
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>

          <Box mt={4} p={3} sx={{ bgcolor: "warning.light", borderLeft: '4px solid', borderColor: 'warning.main' }}>
            <Typography sx={{ color: "warning.dark", lineHeight: 1.6, fontWeight: 600 }}>
              <WarningAmberIcon sx={{ verticalAlign: "middle", mr: 1, mb: 0.5 }} />
              <strong>Important:</strong> The airline fee is indicative and not guaranteed. All fees are per passenger. Date change charges apply only when selecting the same airline on a new date.
            </Typography>
          </Box>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default CancellationPolicy;
