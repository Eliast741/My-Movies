import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Person2OutlinedIcon from "@mui/icons-material/Person2Outlined";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import Stack from "@mui/material/Stack";
import { useState } from "react";
import Signindialog from "../components/dialog/signindialog";
const theme = createTheme({
  palette: {
    primary: {
      main: "#3f41b9ff",
    },
    secondary: {
      main: "#ffffff",
    },
  },
  typography: {
    fontFamily: "Roboto",
  },
});

export default function Signup() {
  /////////////////////////////////////////////////
  const [open, setOpen] = useState(false);
  //////////////////////////////////////////////////
  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="static">
          <Toolbar>
            <IconButton
              size="large"
              edge="start"
              color="inherit"
              aria-label="menu"
              sx={{ mr: 2 }}
            ></IconButton>
            <Typography
              variant="h4"
              component="div"
              size="large"
              sx={{ flexGrow: 1 }}
            >
              Recommendo
            </Typography>
            <Stack direction={"row"} spacing={1} sx={{ p: 1 }}>
              <Button
                color="inherit"
                variant="outlined"
                onClick={handleClickOpen}
              >
                Sigin
              </Button>
              <Person2OutlinedIcon />
            </Stack>
          </Toolbar>
        </AppBar>
        <Signindialog open={open} onClose={handleClose} />
      </Box>
    </ThemeProvider>
  );
}
