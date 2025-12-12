import { useEffect, useState } from "react";
import axios from "axios";
// import dayjs from "dayjs";
import { startOfMonth, endOfMonth, format } from "date-fns";

import {
  Box, Button, Typography, TextField, Card, MenuItem
} from "@mui/material";

import { DatePicker } from "@mui/x-date-pickers";
import { DataGrid } from "@mui/x-data-grid";
import { tboBookings } from "../../config/api/admin-endpoints";

const ReservationDashboard = () => {
  // const startOfMonth = dayjs().startOf("month");
  // const endOfMonth = dayjs().endOf("month");

  const [fromDate, setFromDate] = useState(startOfMonth(new Date()));
  const [toDate, setToDate] = useState(endOfMonth(new Date()));
  const [status, setStatus] = useState("CONFIRM");
  const [rows, setRows] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);

  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [totalRecords, setTotalRecords] = useState(0);
  const [loading, setLoading] = useState(false);

  const fetchReservations = async () => {
    setLoading(true);

    const params = {
      from: format(fromDate, "YYYY-MM-DD'T'00:00:00"),
      to: format(toDate, "YYYY-MM-DD'T'23:59:59"),
      status,
      page,
      size: pageSize,
    }

    const res = await tboBookings.getFilteredReservations(params);
    // const res = await axios.get(
    //   "http://localhost:8080/tbo/admin/filter",
    //   {
    //     params: {
    //       from: format(fromDate, "YYYY-MM-DD'T'00:00:00"),
    //       to: format(toDate, "YYYY-MM-DD'T'23:59:59"),
    //       status,
    //       page,
    //       size: pageSize,
    //     },

    //   }
    // );

    setRows(res.data.content);
    setTotalRecords(res.data.totalElements);

    const total = res.data.content.reduce(
      (sum, r) => sum + Number(r.price || 0),
      0
    );
    setTotalAmount(total);

    setLoading(false);
  };

  useEffect(() => {
    fetchReservations();
  }, []);


  useEffect(() => {
    fetchReservations();
  }, [page, pageSize]);

  const columns = [
    { field: "id", headerName: "ID", width: 90 },
    { field: "bookingId", headerName: "Booking ID", width: 170 },
    { field: "pnr", headerName: "PNR", width: 140 },
    { field: "origin", headerName: "From", width: 120 },
    { field: "destination", headerName: "To", width: 120 },
    { field: "price", headerName: "Price", width: 120 },
    { field: "currencyCode", headerName: "Currency", width: 110 },
    { field: "bookingStatus", headerName: "Status", width: 130 },
    { field: "createdAt", headerName: "Booking Date", width: 180 },
  ];

  return (
    <Box p={3} sx={{ bgcolor: "#fafafa", minHeight: "100vh" }}>
      <Typography variant="h5" align="center" fontWeight="bold" mb={3}>
        Admin – Reservation Management
      </Typography>

      {/* FILTER BAR */}
      <Card sx={{ p: 3, mb: 3 }}>
        <Box display="grid" gridTemplateColumns="repeat(5, 1fr)" gap={2}>

          <DatePicker label="Start Date" value={fromDate} onChange={setFromDate} />

          <DatePicker label="End Date" value={toDate} onChange={setToDate} />

          <TextField
            select
            label="Status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <MenuItem value="CONFIRM">CONFIRM</MenuItem>
            <MenuItem value="PENDING">PENDING</MenuItem>
            <MenuItem value="CANCEL">CANCEL</MenuItem>
          </TextField>

          <Button
            variant="contained"
            sx={{ bgcolor: "#f37021" }}
            onClick={fetchReservations}
          >
            Search
          </Button>

        </Box>
      </Card>

      {/* TABLE */}
      <Card sx={{ p: 2 }}>
        <div style={{ height: 420, width: "100%" }}>
          <DataGrid
            rows={rows}
            columns={columns}
            rowCount={totalRecords}
            // page={page}
            // pageSize={pageSize}
            paginationMode="server"
            // onPageChange={(newPage) => setPage(newPage)}
            // onPageSizeChange={(newSize) => setPageSize(newSize)}
            loading={loading}
            getRowId={(row) => row.id}
          />
        </div>

        <Box textAlign="right" mt={2}>
          <Typography variant="h6" fontWeight="bold">
            Total Revenue: {totalAmount}
          </Typography>
        </Box>
      </Card>
    </Box>
  );
};

export default ReservationDashboard;
