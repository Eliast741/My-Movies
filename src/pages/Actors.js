import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import {
  useMediaQuery,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Grid,
} from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import Stack from "@mui/material/Stack";
import CircularProgress from "@mui/material/CircularProgress";
import { useState } from "react";
import Footer from "../sections/Footer";
import LoginHeader from "../sections/Loginheader";
import UserCard from "../components/cards/UserCard"; // افترضنا موجود
import ActorsCrud from "../components/cruds/ActorsCrud"; // افترضنا موجود

export default function Actors() {
  const theme = createTheme({
    palette: {
      primary: { main: "#3f41b9ff" },
      secondary: { main: "#ffffff" },
    },
    typography: { fontFamily: "Roboto" },
  });

  //
  const [actors, setActors] = useState([
    { id: 1, name: "Tom Cruise", birthdate: "1962-07-03" },
    { id: 2, name: "Scarlett Johansson", birthdate: "1984-11-22" },
  ]);
  const [loading, setLoading] = useState(false);
  const [loadingButton, setLoadingButton] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [currentActorId, setCurrentActorId] = useState(null);
  const [open, setOpen] = useState(false);
  const [selectedActor, setSelectedActor] = useState({
    id: "",
    name: "",
    birthdate: "",
  });

  const isLargeOrDown = useMediaQuery(theme.breakpoints.down("lg"));

  const handleDeleteActor = (id) => {
    setActors((prev) => prev.filter((actor) => actor.id !== id));
    setOpenDelete(false);
  };

  const handleEditActor = (actor) => {
    setSelectedActor(actor);
    setOpen(true);
  };

  const handleSaveActor = () => {
    setActors((prev) =>
      prev.map((actor) =>
        actor.id === selectedActor.id ? selectedActor : actor
      )
    );
    setOpen(false);
  };

  const handleChange = (field, value) => {
    setSelectedActor({ ...selectedActor, [field]: value });
  };

  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          flexGrow: 1,
          backgroundImage: 'url("/images/Cinema.jpg")',
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "150vh",
          position: "relative",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.65)",
          }}
        />
        <LoginHeader />

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            flexDirection: isLargeOrDown ? "column" : "row",
            margin: "8px",
            gap: "20px",
            zIndex: 1,
            position: "relative",
          }}
        >
          <Box
            sx={{
              width: "400px",
              textAlign: "center",
              padding: "24px",
              width: isLargeOrDown ? "100%" : "35%",
              margin: isLargeOrDown ? "20px 0" : "5px 40px 5px 5px",
            }}
          >
            <Typography
              variant={isLargeOrDown ? "h6" : "h4"}
              sx={{
                fontFamily: "Montserrat",
                backgroundColor: "rgba(26, 26, 26, 0.2)",
                width: "100%",
                textAlign: "center",
                color: "white",
                padding: "18px",
                marginBottom: "16px",
              }}
            >
              Add Your Favourite Actors
            </Typography>
            <ActorsCrud />
          </Box>

          <Box
            sx={{
              overflowY: "auto",
              maxHeight: "500px",
              width: isLargeOrDown ? "100%" : "55%",
              marginLeft: isLargeOrDown ? 0 : "20px",
              marginTop: isLargeOrDown ? "20px" : 0,
            }}
          >
            <Grid container spacing={3}>
              {actors.length === 0 ? (
                <Box
                  sx={{
                    width: "100%",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    marginTop: "5%",
                  }}
                >
                  <Stack sx={{ color: "grey.500" }} spacing={2} direction="row">
                    <CircularProgress color="primary" />
                  </Stack>
                  <Typography sx={{ color: "white" }}>
                    Please wait, no actors yet
                  </Typography>
                </Box>
              ) : (
                actors.map((actor) => (
                  <Grid item xs={12} sm={6} key={actor.id}>
                    <UserCard
                      actor={actor}
                      onEdit={() => handleEditActor(actor)}
                      onDelete={() => {
                        setCurrentActorId(actor.id);
                        setOpenDelete(true);
                      }}
                    />
                  </Grid>
                ))
              )}
            </Grid>
          </Box>
        </Box>

        <Dialog open={open} onClose={() => setOpen(false)}>
          <DialogTitle>Edit Actor</DialogTitle>
          <DialogContent>
            <TextField
              fullWidth
              margin="dense"
              label="Actor Name"
              value={selectedActor.name}
              onChange={(e) => handleChange("name", e.target.value)}
            />
            <TextField
              fullWidth
              margin="dense"
              type="date"
              label="Birthdate"
              value={selectedActor.birthdate}
              onChange={(e) => handleChange("birthdate", e.target.value)}
              InputLabelProps={{ shrink: true }}
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={handleSaveActor}>Save</Button>
          </DialogActions>
        </Dialog>

        <Dialog
          open={openDelete}
          onClose={() => setOpenDelete(false)}
          fullWidth
          maxWidth="sm"
        >
          <DialogTitle>Are You Sure?</DialogTitle>
          <DialogContent>You want to delete this actor?</DialogContent>
          <DialogActions>
            <Button onClick={() => setOpenDelete(false)}>No</Button>
            <Button onClick={() => handleDeleteActor(currentActorId)}>
              Yes
            </Button>
          </DialogActions>
        </Dialog>

        <Footer />
      </Box>
    </ThemeProvider>
  );
}
