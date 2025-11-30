import {
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  TextField,
  DialogActions,
  ThemeProvider,
  createTheme,
} from "@mui/material";
import { useState } from "react";
import axios from "axios";

export default function SignUpdialog({ open, onClose }) {
  const theme = createTheme({
    palette: {
      primary: { main: "#3f41b9ff" },
      secondary: { main: "#ffffff" },
    },
    typography: { fontFamily: "Roboto" },
  });

  // ==========================
  // STATES (بدون c_password)
  // ==========================
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // ==========================
  // REGISTER HANDLER (بدون c_password)
  // ==========================
  const handleRegister = async (event) => {
    event.preventDefault();

    if (name && email && password) {
      setLoading(true);
    }

    try {
      const response = await axios.post(
        "http://testing.abi-edu.net/api/register",
        {
          name,
          email,
          password,
        }
      );

      console.log("Registration successful:", response.data);

      // Reset fields
      setName("");
      setEmail("");
      setPassword("");

      setLoading(false);

      onClose();
    } catch (error) {
      console.error("Registration failed:", error.response?.data);
      alert("There Is Some Problem In Register , Please Try Later :(");

      setName("");
      setEmail("");
      setPassword("");

      setLoading(false);
    }
  };

  return (
    <>
      <Dialog open={open} onClose={onClose}>
        <ThemeProvider theme={theme}>
          <DialogTitle>Be part of our community!</DialogTitle>

          <DialogContent>
            <TextField
              required
              label="Username"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              variant="outlined"
              fullWidth
              margin="dense"
              sx={{ boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.5)" }}
            />

            <TextField
              required
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              variant="outlined"
              fullWidth
              margin="dense"
              sx={{ boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.5)" }}
            />

            <TextField
              required
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              variant="outlined"
              fullWidth
              margin="dense"
              sx={{ boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.5)" }}
            />
          </DialogContent>

          <DialogActions>
            <Button
              variant="contained"
              color="primary"
              onClick={handleRegister}
              disabled={loading}
              sx={{
                color: "whitesmoke",
                "&:hover": {
                  cursor: "default",
                  boxShadow: "0px 4px 20px rgba(255, 251, 251, 0.96)",
                  borderRadius: "10px",
                },
              }}
            >
              {loading ? "Signing Up..." : "Sign Up"}
            </Button>
          </DialogActions>
        </ThemeProvider>
      </Dialog>
    </>
  );
}
