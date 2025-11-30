import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Container,
  Grid,
  Box,
  Divider,
  Stack,
  CircularProgress,
} from "@mui/material";
import {
  CalendarMonth as CalendarMonthIcon,
  EditCalendar as EditCalendarIcon,
  StarRate as StarRateIcon,
  RecentActors as RecentActorsIcon,
  Category as CategoryIcon,
  Movie as MovieIcon,
} from "@mui/icons-material";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axiosInstance from "../services/axios";

export default function SelectedMovie() {
  const [movies, setMovies] = useState([]);
  const [categories, setCategories] = useState([]);
  const [actors, setActors] = useState([]);
  const [ratedList, setRatedList] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { id } = useParams();

  useEffect(() => {
    const fetchMovies = async () => {
      axiosInstance
        .get("http://testing.abi-edu.net/api/movies")
        .then((response) => {
          setMovies(response.data.data);
          setLoading(false);
        })
        .catch((error) => {
          console.error("Error fetching Movies:", error);

          setError(error);
          setLoading(false);
        });
    };

    const fetchCategories = async () => {
      try {
        const response = await axiosInstance.get(
          "http://testing.abi-edu.net/api/categories"
        );
        setCategories(response.data.data);
      } catch (error) {
        console.log("failed ", error);
      }
    };

    const fetchActors = async () => {
      try {
        const response = await axiosInstance.get(
          "http://testing.abi-edu.net/api/actors"
        );
        setActors(response.data);
      } catch (error) {
        console.log("failed  Actors", error);
      }
    };

    const fetchRatings = async () => {
      try {
        const response = await axiosInstance.get(
          "http://testing.abi-edu.net/api/getRatedMovies"
        );
        console.log("rated list", response.data.data);
        setRatedList(response.data.data);
      } catch (error) {
        console.log("failed  Movies", error);
      }
    };
    fetchMovies();
    fetchCategories();
    fetchActors();
    fetchRatings();
  }, [categories.length, actors.length, ratedList.length]);

  if (error) return <div>Error fetching data: {error.message}</div>;
  const movie = movies.find((movie) => movie.id === parseInt(id));
  if (!movie || loading) {
    return (
      <Box
        sx={{
          width: "100%",
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
        }}
      >
        <Stack sx={{ color: "grey.500" }} spacing={2} direction="row">
          <CircularProgress color="main" />
        </Stack>
      </Box>
    );
  }
  //
  const filmCategory = categories.find(
    (category) => category.id === movie.category_id
  );
  const filmActors = actors.filter((actor) =>
    movie.actor_id?.includes(actor.id)
  ); //
  const filmRating = ratedList.filter((rating) => rating.movie_id === movie.id);

  const theme = createTheme({
    palette: {
      primary: { main: "#3f41b9ff" },
      secondary: { main: "#ffffff" },
    },
    typography: { fontFamily: "Roboto" },
  });

  //

  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          flexGrow: 1,
          backgroundColor: "#b2a2d1ff",
          minHeight: "100vh",
          py: 4,
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            <Grid item xs={12} sm={6}>
              <Card>
                <CardMedia
                  component="img"
                  alt={movie.title ?? "Movie Image"}
                  height="400"
                  image={movie.image ?? "/images/Movies.jpg"}
                  sx={{ objectFit: "cover" }}
                />
              </Card>
            </Grid>

            <Grid item xs={12} sm={6}>
              <Card sx={{ height: "100%" }}>
                <CardContent
                  sx={{ backgroundColor: "#3f41b9ff", color: "white" }}
                >
                  <Typography variant="h4" gutterBottom>
                    {movie.title}
                  </Typography>

                  <Box sx={{ mb: 2 }}>
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <CalendarMonthIcon fontSize="small" />
                      <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                        Created At:
                      </Typography>
                    </Stack>
                    <Typography variant="body2" sx={{ ml: 4, color: "black" }}>
                      {movie.created_at ?? "Not Available"}
                    </Typography>
                    <Divider sx={{ my: 1 }} />
                  </Box>

                  <Box sx={{ mb: 2 }}>
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <EditCalendarIcon fontSize="small" />
                      <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                        Last Update:
                      </Typography>
                    </Stack>
                    <Typography variant="body2" sx={{ ml: 4, color: "black" }}>
                      {movie.updated_at ?? "Not Available"}
                    </Typography>
                    <Divider sx={{ my: 1 }} />
                  </Box>

                  <Box sx={{ mb: 2 }}>
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <StarRateIcon fontSize="small" />
                      <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                        {filmRating.length > 0
                          ? filmRating[0].rate
                          : "No Rating"}{" "}
                      </Typography>
                    </Stack>
                    <Typography variant="body2" sx={{ ml: 4, color: "black" }}>
                      {filmRating}
                    </Typography>
                    <Divider sx={{ my: 1 }} />
                  </Box>

                  <Box sx={{ mb: 2 }}>
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <CategoryIcon fontSize="small" />
                      <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                        {filmCategory?.name ?? "No Category"}{" "}
                      </Typography>
                    </Stack>
                    <Typography variant="body2" sx={{ ml: 4, color: "black" }}>
                      {filmCategory}
                    </Typography>
                    <Divider sx={{ my: 1 }} />
                  </Box>

                  <Box sx={{ mb: 2 }}>
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <RecentActorsIcon fontSize="small" />
                      <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                        {filmActors.map((actor) => actor.name).join(", ") ||
                          "No Actors"}
                      </Typography>
                    </Stack>

                    <Divider sx={{ my: 1 }} />
                  </Box>

                  <Box sx={{ mb: 2 }}>
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <MovieIcon fontSize="small" />
                      <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                        About This Movie:
                      </Typography>
                    </Stack>
                    <Typography variant="body2" sx={{ ml: 4 }}>
                      {movie.description ?? "Not Available"}
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </ThemeProvider>
  );
}
