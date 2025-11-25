import { useEffect, useState } from "react";
import { tboBookings } from "../../config/api/admin-endpoints";
import { DataGrid, type GridColDef } from "@mui/x-data-grid";
import { Avatar, Button, Dialog, DialogActions, DialogContent, DialogTitle, Grid, Stack, Typography } from "@mui/material";
import { formatDateWithWeekday } from "../../utils/dateFormatter";
import { flights } from "../../config/api/endpoints";
import type { TboFetchFlightBookingRequest } from "../../types/flightTypes";
import BookingConfirmationPage from "../../components/booking/BookingConfirmationPage";

const BookingStatus = {
    PENDING: "PENDING",
    CONFIRM: "CONFIRM",
    CANCELLED: "CANCELLED"
} as const;

interface BookingRow {
    id: number;
    bookingId: string;
    pnr: string;
    origin: string;
    destination: string;
    bookingStatus: string;
    travelerFirstName: string;
    travelerLastName: string;
    phone: string;
    email: string;
    domestic: boolean;
    currencyCode: string;
    price: string;
    lcc: boolean;
    lastTicketDate: Date | string;
}

function AdminBookings() {
    const [fetchedBookings, setFetchedBookings] = useState<BookingRow[]>([]);
    const [loading, setLoading] = useState(false);
    const [selectedBooking, setSelectedBooking] = useState<BookingRow | null>(null);
    const [fetchedBooking, setFetchedBooking] = useState<any>(null);
    const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 5
});

const [rowCount, setRowCount] = useState(0);


    const [open, setOpen] = useState("");

    const fetchBookings = async () => {
  try {
    setLoading(true);

    const res = await tboBookings.fetchAll({
      page: paginationModel.page,
      size: paginationModel.pageSize
    });

    const data = res.data;

    const rows = data.content.map((item, index) => ({
      id: index + 1 + data.pageNumber * data.pageSize,   // important for unique ids
      bookingId: item.bookingId,
      pnr: item.pnr,
      bookingStatus: item.bookingStatus,
      travelerFirstName: item.travelerFirstName,
      travelerLastName: item.travelerLastName,
      phone: item.phone,
      email: item.email,
      domestic: item.domestic,
      currencyCode: item.currencyCode,
      price: item.price,
      lcc: item.lcc,
      origin: item.origin,
      destination: item.destination,
      lastTicketDate: item.lastTicketDate
    }));

    setFetchedBookings(rows);
    setRowCount(data.totalElements);   // REQUIRED for pagination
  } finally {
    setLoading(false);
  }
};


    const fetchSingleBooking = async (bookingId: string) => {
        try {
            const params: TboFetchFlightBookingRequest = { bookingId };

            const response = await flights.fetchTboFlightBooking(params);
            console.log("Fetched single booking: ", response.data);
            setFetchedBooking(response.data);
            setOpen("view-booking-details");
        } catch (error) {
            console.error("Error fetching booking: ", error);
        }
    }

    const columns: GridColDef[] = [
        { field: 'id', headerName: 'ID', width: 90 },
        { field: 'bookingId', headerName: 'Booking Reference', width: 150 },
        { field: 'pnr', headerName: 'PNR', width: 150 },
        { field: 'bookingStatus', headerName: 'Booking Status', width: 150 },
        { 
            field: 'lastTicketDate', 
            renderCell: (params: any) => {
                const date = new Date(params.row.lastTicketDate);
                const year = date.getFullYear();
                if(year !== 1970) {
                    return (
                       <Typography>
                           {formatDateWithWeekday(date)}
                       </Typography>
                    );
                } else {
                    return (
                        <Typography>N/A</Typography>
                    );
                }
            },
            headerName: 'Last Ticket Date', 
            width: 150 
        },
        { 
            field: 'travelerFirstName',
            // valueGetter: (params: any) => `${params?.row.travelerFirstName || ""} ${params?.row.travelerLastName}`, 
            headerName: 'Traveler Name', 
            renderCell: (params: any) => (
                <Stack direction="column" alignItems="center" spacing={1}>
                    <Avatar sx={{ width: 20, height: 20 }}>
                        <Typography fontSize={14}>{params?.row?.travelerFirstName?.[0]}</Typography>
                    </Avatar>
                    <Typography>
                        {params?.row?.travelerFirstName} {params?.row?.travelerLastName}
                    </Typography>
                </Stack>
                ),
            width: 150 
        },
        { field: 'phone', headerName: 'Phone Number', width: 150 },
        { field: 'email', headerName: 'Email', width: 150 },
        { 
            field: 'domestic',
            renderCell: (params: any) => (
                <Typography>{params.row.domestic ? "Domestic" : "International"}</Typography>
            ),
            headerName: 'Type of Flight', width: 150
        },
        {
            field: "actions",
            headerName: "Actions",
            width: 180,
            renderCell: (params: any) => (
                <Stack direction="row" spacing={1}>
                    {
                        params.row.bookingStatus === "PENDING" &&
                        <Button
                            size="small"
                            variant="contained"
                            color="primary"
                            onClick={() => {
                                setSelectedBooking(params.row);
                                setOpen("update-confirm")
                                // handleUpdtateBooking(params.row)
                            }}
                        >
                            Confirm
                        </Button>
                    }
                        <Button
                            size="small"
                            variant="outlined"
                            color="primary"
                            onClick={() => {
                                setSelectedBooking(params.row);
                                fetchSingleBooking(params.row.bookingId);
                            }}
                        >
                            View
                        </Button>
                        <Button
                            size="small"
                            variant="outlined"
                            color="primary"
                            onClick={() => {
                                setSelectedBooking(params.row);
                                // setOpen("view-booking-details");
                            }}
                        >
                            Cancel
                        </Button>
                </Stack>
            )
        }
    ];

    const handleUpdtateBooking = async (booking: BookingRow) => {
        console.log("Update booking: ", booking);
        try {
            const newStatus = booking.bookingStatus === BookingStatus.PENDING ? BookingStatus.CONFIRM : booking.bookingStatus;
            const res = await tboBookings.updateBookingStatus({ bookingId: booking.bookingId, status: newStatus });
            console.log("Booking status updated: ", res.data);
            fetchBookings();
        } catch (error) {    
            console.error("Error updating booking status: ", error);
        } finally {
            
        }
    }

    const handleClose = () => {
        setOpen("");
        setSelectedBooking(null);
    }

    useEffect(() => {
        fetchBookings();
    }, [paginationModel]);

  return (
    <>
        <DataGrid
    loading={loading}
    disableRowSelectionOnClick
    rows={fetchedBookings}
    columns={columns}

    pagination
    paginationMode="server"
    rowCount={rowCount}
    paginationModel={paginationModel}
    onPaginationModelChange={setPaginationModel}
    pageSizeOptions={[5, 10, 20]}

    getRowHeight={() => "auto"}
    sx={{
        "& .MuiDataGrid-cell": {
            whiteSpace: "normal",
            display: "flex",
            alignItems: "center",
            lineHeight: "1.4",
            paddingY: "8px",
        },
    }}
/>


        <Dialog
            open={open === "update-confirm"}
            onClose={handleClose}
            maxWidth="sm"
            fullWidth
            aria-labelledby="udate-confirmation-dialog"
        >
            <DialogTitle id="update-confirmation-dialog" sx={{ fontSize: { xs: "1.25rem", md: "1.5rem" } }}>
                Are you sure you want to confirm the booking with following details?
            </DialogTitle>
            <DialogContent>
                <Stack spacing={2} mt={2}>
                    <Typography><strong>Booking Reference:</strong> {selectedBooking?.bookingId}</Typography>
                    <Typography><strong>PNR:</strong> {selectedBooking?.pnr}</Typography>
                    <Typography><strong>Traveler Name:</strong> {selectedBooking?.travelerFirstName} {selectedBooking?.travelerLastName}</Typography>
                    <Typography><strong>Email:</strong> {selectedBooking?.email}</Typography>
                    <Typography><strong>Phone:</strong> {selectedBooking?.phone}</Typography>
                </Stack>
            </DialogContent>
            <DialogActions>
                <Button onClick={handleClose} color="primary" variant="outlined">
                    Cancel
                </Button>
                <Button
                    onClick={async () => {
                        if (selectedBooking) {
                            await handleUpdtateBooking(selectedBooking);
                        }
                        setOpen("");
                    }}
                    color="primary"
                    variant="contained"
                >
                    Confirm
                </Button>
            </DialogActions>
        </Dialog>
      
        <Dialog
            open={open === "view-booking"}
            onClose={() => setOpen("")}
            maxWidth="sm"
            fullWidth
            aria-labelledby="udate-confirmation-dialog"
        >
            <DialogTitle id="update-confirmation-dialog" sx={{ fontSize: { xs: "1.25rem", md: "1.5rem" } }}>
                Are you sure you want to confirm the booking with following details?
            </DialogTitle>
            <DialogContent>
                <Stack spacing={2} mt={2}>
                    <Typography><strong>Booking Reference:</strong> {selectedBooking?.bookingId}</Typography>
                    <Typography><strong>PNR:</strong> {selectedBooking?.pnr}</Typography>
                    <Typography><strong>Traveler Name:</strong> {selectedBooking?.travelerFirstName} {selectedBooking?.travelerLastName}</Typography>
                    <Typography><strong>Email:</strong> {selectedBooking?.email}</Typography>
                    <Typography><strong>Phone:</strong> {selectedBooking?.phone}</Typography>
                </Stack>
            </DialogContent>
            <DialogActions>
                <Button onClick={() => setOpen("")} color="primary" variant="outlined">
                    Cancel
                </Button>
                <Button
                    onClick={async () => {
                        if (selectedBooking) {
                            await handleUpdtateBooking(selectedBooking);
                        }
                        setOpen("");
                    }}
                    color="primary"
                    variant="contained"
                >
                    Confirm
                </Button>
            </DialogActions>
        </Dialog>

        <Dialog
            open={open === "view-booking-details"}
            onClose={handleClose}
            maxWidth="sm"
            fullWidth
        >
             <DialogContent dividers>
                {/* <Grid container spacing={2}>
                    <Grid item xs={6}>
                        <Typography variant="subtitle2">Booking ID</Typography>
                        <Typography>{selectedBooking?.bookingId}</Typography>
                    </Grid>

                    <Grid item xs={6}>
                        <Typography variant="subtitle2">PNR</Typography>
                        <Typography>{selectedBooking?.pnr}</Typography>
                    </Grid>

                    <Grid item xs={6}>
                        <Typography variant="subtitle2">Traveler</Typography>
                        <Typography>
                        {selectedBooking?.travelerFirstName} {selectedBooking?.travelerLastName}
                        </Typography>
                    </Grid>

                    <Grid item xs={6}>
                        <Typography variant="subtitle2">Contact</Typography>
                        <Typography>
                        {selectedBooking?.phone} <br /> {selectedBooking?.email}
                        </Typography>
                    </Grid>

                    <Grid item xs={6}>
                        <Typography variant="subtitle2">Route</Typography>
                        <Typography>
                        {selectedBooking?.origin} → {selectedBooking?.destination}
                        </Typography>
                    </Grid>

                    <Grid item xs={6}>
                        <Typography variant="subtitle2">Booking Status</Typography>
                        <Typography>{selectedBooking?.bookingStatus}</Typography>
                    </Grid>

                    <Grid item xs={6}>
                        <Typography variant="subtitle2">Fare</Typography>
                        <Typography>
                        {selectedBooking?.currencyCode} {selectedBooking?.price}
                        </Typography>
                    </Grid>

                    <Grid item xs={6}>
                        <Typography variant="subtitle2">Ticket Type</Typography>
                        <Typography>
                        {selectedBooking?.domestic ? "Domestic" : "International"}{" "}
                        {selectedBooking?.lcc && "(LCC)"}
                        </Typography>
                    </Grid>

                    <Grid item xs={6}>
                        <Typography variant="subtitle2">Last Ticket Date</Typography>
                        <Typography>
                         {new Date(selectedBooking?.lastTicketDate).toLocaleString()}
                        </Typography>
                    </Grid>
                </Grid> */}
                <BookingConfirmationPage bookingData={[fetchedBooking]}/>
            </DialogContent>

            <DialogActions>
                <Button onClick={handleClose} variant="contained">
                Close
                </Button>
            </DialogActions>
        </Dialog>
    </>
  )
}

export default AdminBookings