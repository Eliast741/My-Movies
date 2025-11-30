import {
  TextField,
  Button,
  Grid,
  Box,
  Typography,
  Snackbar,
  Alert,
} from "@mui/material";
import React, { useState } from "react";
import axiosInstance from "../../services/axios";

export default function CategoryCrud() {
  const [myCategories, SetMyCategories] = useState([]);
  const [name, setName] = useState("");
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = React.useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axiosInstance.post(
        "http://testing.abi-edu.net/api/categories",
        { name: name }
      );
      console.log("Category created successfully:", response.data.data);
      SetMyCategories(response.data.data);
      console.log("Categories", myCategories);

      setName("");
      // Loading
      setLoading(false);
      // SnackBar
      setOpen(true);
    } catch (error) {
      console.error("Failed Creating Category", error);

      setName("");
      setLoading(false);
    }
  };

  const handleClose = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }
    setOpen(false);
  };

  return (
    <Box
      sx={{
        fontFamily: "Montserrat",
        backdropFilter: "blur(8px)",
        backgroundColor: "#3f41b9ff",
        boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.5)",
        width: "400px",
        textAlign: "center",
        color: "white",
        padding: "24px",
        borderRadius: "12px",
        marginLeft: "40px",
        marginTop: "40px",
      }}
    >
      {/* Form */}
      <form onSubmit={handleSubmit}>
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <TextField
              label="Category Name"
              variant="outlined"
              type="text"
              fullWidth
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              sx={{
                backgroundColor: "white",
                borderRadius: "6px",
                boxShadow: "0px 4px 20px rgba(58, 52, 54, 0.5)",
              }}
            />
          </Grid>

          <Grid item xs={12}>
            <Button
              variant="contained"
              type="submit"
              loading={loading}
              sx={{
                backgroundColor: "#11ac25ff",
                color: "white",
                fontWeight: "bold",
                paddingX: "24px",
                paddingY: "10px",
                borderRadius: "8px",
                boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.3)",
                "&:hover": {
                  backgroundColor: "#067530ff",
                },
              }}
            >
              Create Category
            </Button>
          </Grid>
        </Grid>
      </form>

      <Box sx={{ marginTop: "30px", textAlign: "left" }}>
        <Typography variant="h6">Created Categories:</Typography>

        {myCategories.length === 0 ? (
          <Typography>No categories yet.</Typography>
        ) : (
          myCategories.map((cat) => (
            <Box
              key={cat.id}
              sx={{
                backgroundColor: "#ffffff33",
                padding: "10px",
                borderRadius: "8px",
                marginTop: "10px",
              }}
            >
              <Typography>- {cat.name}</Typography>
            </Box>
          ))
        )}
      </Box>
      <Snackbar
        open={open}
        autoHideDuration={3000}
        onClose={handleClose}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert onClose={handleClose} severity="success" sx={{ width: "100%" }}>
          Created successfully!
        </Alert>
      </Snackbar>
    </Box>
  );
}
