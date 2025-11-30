import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Typography,
  Box,
  Snackbar,
  Alert,
} from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import SignUpdialog from "./Signupdialog";

export default function Signindialog({ open, onClose }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [signUpOpen, setSignUpOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const [snackOpen, setSnackOpen] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (event) => {
    event.preventDefault();

    if (!email || !password) {
      alert("Fill All Inputs Please !");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(
        "http://testing.abi-edu.net/api/login",
        {
          email: email,
          password: password,
        }
      );

      console.log("Login successful:", response.data);

      // Reset fields
      setEmail("");
      setPassword("");

      setLoading(false);
      onClose();

      setSnackOpen(true);

      setTimeout(() => {
        navigate("/MyLibrary");
      }, 800);
    } catch (error) {
      console.error("Login failed:", error.response?.data);

      setEmail("");
      setPassword("");
      setLoading(false);
    }
  };

  //

  const theme = createTheme({
    palette: {
      primary: { main: "#3f41b9ff" },
      secondary: { main: "#ffffff" },
    },
    typography: { fontFamily: "Roboto" },
  });

  return (
    <>
      <Dialog open={open} onClose={onClose}>
        <ThemeProvider theme={theme}>
          <DialogTitle>We were waiting for you!</DialogTitle>

          <DialogContent>
            <TextField
              required
              label="Email"
              type="email"
              variant="outlined"
              fullWidth
              margin="dense"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              sx={{ boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.5)" }}
            />

            <TextField
              required
              label="Password"
              type="password"
              variant="outlined"
              fullWidth
              margin="dense"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              sx={{ boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.5)" }}
            />
          </DialogContent>

          <DialogActions sx={{ justifyContent: "space-between" }}>
            <Button
              variant="contained"
              color="primary"
              onClick={handleLogin}
              disabled={loading}
              sx={{
                color: "whitesmoke",
                "&:hover": {
                  color: "#ffffffff",
                  cursor: "default",
                  boxShadow: "0px 4px 20px rgba(255, 251, 251, 0.96)",
                  borderRadius: "10px",
                },
              }}
            >
              {loading ? "Signing in..." : "Sign in"}
            </Button>

            <Box display="flex" alignItems="center" gap={1}>
              <Typography variant="body2" sx={{ fontWeight: "bold" }}>
                You're new here? Join now!
              </Typography>
              <Button
                variant="contained"
                color="primary"
                onClick={() => {
                  onClose();
                  setSignUpOpen(true);
                }}
                sx={{
                  "&:hover": {
                    cursor: "default",
                    boxShadow: "0px 4px 20px rgba(255, 251, 251, 0.96)",
                    borderRadius: "10px",
                  },
                }}
              >
                Sign Up
              </Button>
            </Box>
          </DialogActions>
        </ThemeProvider>
      </Dialog>

      <SignUpdialog open={signUpOpen} onClose={() => setSignUpOpen(false)} />

      <Snackbar
        open={snackOpen}
        autoHideDuration={5000}
        onClose={() => setSnackOpen(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={() => setSnackOpen(false)}
          severity="success"
          variant="filled"
        >
          Logged in successfully! Welcome back 🎉
        </Alert>
      </Snackbar>
    </>
  );
}
