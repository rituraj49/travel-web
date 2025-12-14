import { useEffect, useState } from "react";
import axios from "axios";
import { DatePicker } from "@mui/x-date-pickers";
import { format } from "date-fns";

import {
  Box,
  Button,
  TextField,
  Checkbox,
  FormControlLabel,
  Typography,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { tboBookings } from "../../config/api/admin-endpoints";

const API_URL = "http://localhost:8080/admin/pricing";

function PriceRuleAdmin() {
  const [rules, setRules] = useState([]);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    reason: "",
    percentage: "",
    startDate: "",
    endDate: "",
    active: true,
  });

  useEffect(() => {
    fetchRules();
  }, []);

  const fetchRules = async () => {
    const res = await tboBookings.getPricingRules();
    setRules(res.data);
  };

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      // await axios.put(`${API_URL}/${editId}`, form);
      await tboBookings.updatePricingRule(editId, form);
    } else {
      // await axios.post(API_URL, form);
      await tboBookings.createPricingRule(form);
    }

    resetForm();
    fetchRules();
  };

  const handleEdit = (row) => {
    setForm({
      reason: row.reason,
      percentage: row.percentage,
      startDate: row.startDate,
      endDate: row.endDate,
      active: row.active,
    });
    setEditId(row.id);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this rule?")) {
      await axios.delete(`${API_URL}/${id}`);
      fetchRules();
    }
  };

  const resetForm = () => {
    setForm({
      reason: "",
      percentage: "",
      startDate: "",
      endDate: "",
      active: true,
    });
    setEditId(null);
  };

  const columns = [
    { field: "id", headerName: "ID", width: 70 },
    { field: "reason", headerName: "Reason", width: 200 },
    { field: "percentage", headerName: "%", width: 80 },
    { field: "startDate", headerName: "Start", width: 140 },
    { field: "endDate", headerName: "End", width: 140 },
    {
      field: "active",
      headerName: "Active",
      width: 100,
      renderCell: (params) => (params.value ? "✅" : "❌"),
    },
    {
      field: "actions",
      headerName: "Actions",
      width: 200,
      renderCell: (params) => (
        <>
          <Button
            variant="contained"
            color="success"
            size="small"
            sx={{ mr: 1 }}
            onClick={() => handleEdit(params.row)}
          >
            Edit
          </Button>
          <Button
            variant="contained"
            color="error"
            size="small"
            onClick={() => handleDelete(params.row.id)}
          >
            Delete
          </Button>
        </>
      ),
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" align="center" mb={3}>
        Admin - Price Rule Management
      </Typography>

      {/* ✅ SINGLE LINE FORM */}
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          mb: 3,
          p: 2,
          backgroundColor: "#f9fafb",
          borderRadius: 2,
        }}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(9, auto)",
            gap: 2,
            alignItems: "center",
          }}
        >
          <TextField
            name="reason"
            label="Reason"
            value={form.reason}
            onChange={handleChange}
            size="small"
            required
            sx={{ width: 180 }}
          />

          <TextField
            name="percentage"
            label="Percentage"
            type="number"
            value={form.percentage}
            onChange={handleChange}
            size="small"
            required
            sx={{ width: 120 }}
          />

          <DatePicker
            label="Start Date"
            value={form.startDate ? new Date(form.startDate) : null}
            onChange={(newValue) =>
              setForm({
                ...form,
                startDate: newValue
                  ? format(newValue, "yyyy-MM-dd")
                  : "",
              })
            }
            minDate={new Date()}
            slotProps={{
              textField: { size: "small", sx: { width: 150 } },
            }}
          />

          <DatePicker
            label="End Date"
            value={form.endDate ? new Date(form.endDate) : null}
            onChange={(newValue) =>
              setForm({
                ...form,
                endDate: newValue
                  ? format(newValue, "yyyy-MM-dd")
                  : "",
              })
            }
            minDate={form.startDate ? new Date(form.startDate) : new Date()}
            slotProps={{
              textField: { size: "small", sx: { width: 150 } },
            }}
          />

          <FormControlLabel
            control={
              <Checkbox
                checked={form.active}
                name="active"
                onChange={handleChange}
              />
            }
            label="Active"
          />

          <Button type="submit" variant="contained">
            {editId ? "Update Rule" : "Create Rule"}
          </Button>

          {editId && (
            <Button variant="outlined" onClick={resetForm}>
              Cancel
            </Button>
          )}
        </Box>
      </Box>

      {/* ✅ DATA GRID TABLE */}
      <Box sx={{ height: 420, background: "white" }}>
        <DataGrid
          rows={rules}
          columns={columns}
          pageSizeOptions={[5]}
          initialState={{
            pagination: { paginationModel: { pageSize: 5, page: 0 } },
          }}
        />
      </Box>
    </Box>
  );
}

export default PriceRuleAdmin;
