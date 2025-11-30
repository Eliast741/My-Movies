import Box from "@mui/material/Box";
import { Grid, Snackbar, Alert, CircularProgress, Stack } from "@mui/material";
import Typography from "@mui/material/Typography";
import {
  useMediaQuery,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
} from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import MovieCrud from "../components/cruds/MovieCrud";
import MovieCard from "../components/cards/MovieCard";
import Footer from "../sections/Footer";
import { useState, useEffect } from "react";
import LoginHeader from "../sections/Loginheader";
import axiosInstance from "../services/axios";

export default function Movies() {
  const theme = createTheme({
    palette: {
      primary: { main: "#3f41b9ff" },
      secondary: { main: "#ffffff" },
    },
    typography: { fontFamily: "Roboto" },
  });

  const [movies, setMovies] = useState([]);
  const [currentMovieId, setCurrentMovieId] = useState(null);
  const [categories, setCategories] = useState([]);
  const [actors, setActors] = useState([]);
  const [open, setOpen] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadingButton, setLoadingButton] = useState(false);
  const [openSnack, setOpenSnack] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState({
    id: "",
    title: "",
    description: "",
    image: "",
    actor_id: "",
    category_id: "",
  });

  useEffect(() => {
    fetchMovies();
  }, []);
  useEffect(() => {
    fetchMovies();
  }, [movies.length]);

  //fetching
  useEffect(() => {
    axiosInstance
      .get("http://testing.abi-edu.net/api/categories")
      .then((response) => setCategories(response.data.data))
      .catch((error) => {
        console.error("Error fetching categories:", error);
      });

    axiosInstance
      .get("http://testing.abi-edu.net/api/actors")
      .then((response) => setActors(response.data.data))
      .catch((error) => {
        console.error("Error fetching actors:", error);
      });
  }, []);

  const fetchMovies = async () => {
    try {
      const response = await axiosInstance.get(
        "http://testing.abi-edu.net/api/movies"
      );
      console.log("Movies API", response.data.data);
      setMovies(response.data.data);
    } catch (error) {
      console.log("Error Fetching Movies", error);
    } finally {
      setLoading(false);
    }
  };

  //Update Movie
  const handleSave = () => {
    setLoadingButton(true);
    console.log("selected Movie id", selectedMovie.id);
    console.log("selected Movie Name after Editing", selectedMovie.title);
    const formData = new FormData();
    formData.append("title", selectedMovie.title);
    formData.append("description", selectedMovie.description);
    formData.append("category_id", selectedMovie.category_id);
    formData.append("actor_id", selectedMovie.actor_id);
    formData.append("_method", "PUT");
    axiosInstance
      .post(
        `http://testing.abi-edu.net/api/movies/${selectedMovie.id}`,
        formData
      )
      .then((response) => {
        setMovies(
          movies.map((movie) =>
            movie.id === selectedMovie.id ? response.data.data : movie
          )
        );
        console.log("Updating Movie Success", response.data.data);
        fetchMovies();
        setLoadingButton(false);

        setOpen(false);
        setOpenSnack(true);
      })
      .catch((error) => {
        console.error("Error updating movies:", error);

        setLoadingButton(false);
      });
  };

  //Close Updating Dialog
  const handleClose = () => {
    setOpen(false);
  };
  //
  const handleDeleteMovie = async (id) => {
    setLoadingButton(true);
    try {
      await axiosInstance.delete(
        `http://testing.abi-edu.net/api/movies/${currentMovieId}`
      );
      console.log("deleting movie success");
      fetchMovies();
      setLoadingButton(false);
      setOpenDelete(false);
      setOpenSnack(true);
    } catch (error) {
      console.error("Error deleting movie:", error);

      setLoadingButton(false);
    }
  };
  //
  const handleCloseSnack = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }
    setOpenSnack(false);
  };

  //
  const isLargeOrDown = useMediaQuery(theme.breakpoints.down("lg"));
  //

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
            inset: 0,
            backgroundColor: "rgba(0, 0, 0, 0.65)",
            zIndex: 0,
          }}
        />

        <LoginHeader />

        <Box
          sx={{
            position: "relative",
            display: "flex",
            flexDirection: isLargeOrDown ? "column" : "row",
            justifyContent: "center",
            alignItems: isLargeOrDown ? "center" : "flex-start",
            padding: "20px",
            marginTop: "5%",
            gap: "30px",
          }}
        >
          <Box sx={{ width: isLargeOrDown ? "95%" : "40%" }}>
            <Typography
              variant={isLargeOrDown ? "h6" : "h4"}
              sx={{
                fontFamily: "Montserrat",
                width: "100%",
                textAlign: "center",
                color: "white",
                padding: "18px",
              }}
            >
              Add Your Movie
            </Typography>
            <MovieCrud
              onCreate={(movieData) => setMovies((p) => [...p, movieData])}
            />
          </Box>

          <Box
            sx={{
              overflowY: "auto",
              maxHeight: "500px",
              width: isLargeOrDown ? "100%" : "50%",
              paddingRight: "10px",
            }}
          >
            <Grid container spacing={3}>
              {loading ? (
                <Grid item xs={12}>
                  <Box
                    sx={{
                      marginTop: "5%",
                      width: "100%",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                    }}
                  >
                    <Stack
                      sx={{ color: "grey.500" }}
                      spacing={2}
                      direction="row"
                    >
                      <CircularProgress />
                    </Stack>
                    <Typography sx={{ color: "white" }}>please wait</Typography>
                  </Box>
                </Grid>
              ) : movies.length === 0 ? (
                <Grid item xs={12}>
                  <Typography
                    sx={{
                      color: "white",
                      textAlign: "center",
                      marginTop: "20px",
                    }}
                  >
                    There are no movies in the library.
                  </Typography>
                </Grid>
              ) : (
                movies.map((movie) => (
                  <Grid item xs={12} sm={6} md={6} key={movie.id}>
                    <MovieCard
                      movie={movie}
                      onDelete={() => {
                        setCurrentMovieId(movie.id);
                        setOpenDelete(true);
                      }}
                      onEdit={() => {
                        setSelectedMovie(movie);
                        setOpen(true);
                      }}
                    />
                  </Grid>
                ))
              )}
            </Grid>
          </Box>
        </Box>

        {/* EDIT MOVIE DIALOG */}
        <Dialog
          open={open}
          onClose={() => setOpen(false)}
          maxWidth="sm"
          fullWidth
        >
          <DialogTitle>Edit Movie</DialogTitle>
          <DialogContent>
            <TextField
              fullWidth
              required
              margin="dense"
              label="Movie Name"
              value={selectedMovie?.title ?? ""}
              onChange={(e) =>
                setSelectedMovie((s) => ({ ...s, title: e.target.value }))
              }
            />
            <TextField
              fullWidth
              required
              margin="dense"
              label="Movie Description"
              value={selectedMovie?.description ?? ""}
              onChange={(e) =>
                setSelectedMovie((s) => ({ ...s, description: e.target.value }))
              }
            />

            <FormControl fullWidth required margin="dense">
              <InputLabel>Category</InputLabel>
              <Select
                value={selectedMovie?.category_id ?? ""}
                onChange={(e) =>
                  setSelectedMovie((s) => ({
                    ...s,
                    category_id: e.target.value,
                  }))
                }
              >
                <MenuItem value="">
                  <em>Select Category</em>
                </MenuItem>
                {categories.map((category) => (
                  <MenuItem key={category.id} value={category.id}>
                    {category.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl fullWidth required margin="dense">
              <InputLabel>Actors</InputLabel>
              <Select
                value={selectedMovie?.actor_id ?? ""}
                onChange={(e) =>
                  setSelectedMovie((s) => ({ ...s, actor_id: e.target.value }))
                }
                sx={{ textAlign: "start" }}
              >
                <MenuItem value="">
                  <em>Select Actor</em>
                </MenuItem>
                {actors.map((actor) => (
                  <MenuItem key={actor.id} value={actor.id}>
                    {actor.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </DialogContent>

          <DialogActions>
            <Button onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={handleSave} disabled={loadingButton}>
              {loadingButton ? "Saving..." : "Save"}
            </Button>
          </DialogActions>
        </Dialog>

        <Dialog open={openDelete} onClose={() => setOpenDelete(false)}>
          <DialogTitle>Are you sure?</DialogTitle>
          <DialogContent>You want to delete this item?</DialogContent>
          <DialogActions>
            <Button onClick={() => setOpenDelete(false)}>No</Button>
            <Button disabled={loadingButton} onClick={handleDeleteMovie}>
              {loadingButton ? "Deleting..." : "Yes"}
            </Button>
          </DialogActions>
        </Dialog>

        <Snackbar
          open={openSnack}
          autoHideDuration={3000}
          onClose={handleCloseSnack}
          anchorOrigin={{ vertical: "top", horizontal: "center" }}
        >
          <Alert
            onClose={handleCloseSnack}
            severity="success"
            sx={{ width: "100%" }}
          >
            Movie action completed!
          </Alert>
        </Snackbar>

        <Footer />
      </Box>
    </ThemeProvider>
  );
}
