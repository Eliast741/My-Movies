import React, { useState } from "react";
import { TextField, Button, Grid, Box, Snackbar, Alert } from "@mui/material";
import axiosInstance from "../../services/axios";
import UserCard from "../cards/UserCard";

export default function ActorsCrud() {
  const [myActors, SetMyActors] = useState([]);
  const [name, setName] = useState("");
  const [birthdate, setBirthdate] = useState("");
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = React.useState(false);
  /////////////////////////////////////////////////
  //Add Actor
  const handleSubmit = async (e) => {
    setLoading(true);
    e.preventDefault();
    try {
      const response = await axiosInstance.post(
        "http://testing.abi-edu.net/api/actors",
        { name: name, birthdate: birthdate }
      );
      SetMyActors(response.data);
      console.log("Actors", myActors);

      setName("");
      setBirthdate("");

      setLoading(false);

      setOpen(true);
    } catch (error) {
      console.error("Failed Creating Actor", error);
      setName("");
      setBirthdate("");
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
      <form onSubmit={handleSubmit}>
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <TextField
              label="Actor Name"
              variant="outlined"
              type="text"
              fullWidth
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              sx={{
                backgroundColor: "white",
                borderRadius: "6px",
                boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.5)",
              }}
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              type="date"
              variant="outlined"
              fullWidth
              required
              value={birthdate}
              onChange={(e) => setBirthdate(e.target.value)}
              InputLabelProps={{
                shrink: true,
              }}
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
              disabled={loading}
              sx={{
                backgroundColor: loading ? "#6bbf72" : "#11ac25ff",
                color: "white",
                fontWeight: "bold",
                paddingX: "24px",
                paddingY: "10px",
                borderRadius: "8px",
                boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.3)",
                "&:hover": {
                  backgroundColor: !loading && "#067530ff",
                },
              }}
            >
              {loading ? "Creating..." : "Create Actor"}
            </Button>
          </Grid>
        </Grid>
      </form>
      <Box
        sx={{
          display: "flex",
          mt: 3,
        }}
      >
        {myActors.map((actor, i) => (
          <UserCard key={i} actor={actor} />
        ))}
      </Box>
      <Snackbar
        open={open}
        autoHideDuration={3000}
        onClose={handleClose}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert onClose={handleClose} severity="success" sx={{ width: "100%" }}>
          Movie action completed!
        </Alert>
      </Snackbar>
    </Box>
  );
}
