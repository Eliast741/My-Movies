import {
  Card,
  CardContent,
  Typography,
  Container,
  Grid,
  Box,
  Divider,
  Chip,
  Avatar,
  Stack,
  CircularProgress,
} from "@mui/material";

import {
  CalendarMonth as CalendarMonthIcon,
  EditCalendar as EditCalendarIcon,
  Today as TodayIcon,
  LocalMovies as LocalMoviesIcon,
} from "@mui/icons-material";

import { createTheme, ThemeProvider } from "@mui/material/styles";
import { useParams } from "react-router";
import { useEffect, useState } from "react";
import axiosInstance from "../services/axios";

export default function SelectedActor() {
  const [actors, setActors] = useState([]);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  const { id } = useParams();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const resActors = await axiosInstance.get(
          "http://testing.abi-edu.net/api/actors"
        );
        setActors(resActors.data.data);

        const resMovies = await axiosInstance.get(
          "http://testing.abi-edu.net/api/movies"
        );
        setMovies(resMovies.data.data);

        setLoading(false);
      } catch (error) {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Loading state
  if (loading) {
    return (
      <Box
        sx={{
          width: "100%",
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: "#d6c4f7",
        }}
      >
        <CircularProgress color="primary" />
      </Box>
    );
  }

  // Find actor details
  const actor = actors.find((a) => a.id === parseInt(id));

  if (!actor) {
    return (
      <Box
        sx={{
          width: "100%",
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: "#d6c4f7",
        }}
      >
        <Typography variant="h5" color="error">
          Actor Not Found
        </Typography>
      </Box>
    );
  }

  // Get actor movies
  const movieTitles = movies.filter((m) => m.actor_id === actor.id);

  const theme = createTheme({
    palette: {
      primary: { main: "#3f41b9ff" },
      secondary: { main: "#ffffff" },
    },
    typography: { fontFamily: "Roboto" },
  });

  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          flexGrow: 1,
          backgroundColor: "#d6c4f7",
          minHeight: "100vh",
          py: 4,
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={4} justifyContent="center">
            <Grid item xs={12}>
              <Card sx={{ backgroundColor: "#3f41b9ff" }}>
                <CardContent sx={{ color: "white" }}>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Typography variant="h4">{actor.name}</Typography>

                    <Avatar
                      alt="actor"
                      src="/images/Actors.jpg"
                      sx={{
                        width: 70,
                        height: 70,
                        border: "2px solid white",
                      }}
                    />
                  </Box>

                  <Box mt={2}>
                    <Stack spacing={0.5} mb={1}>
                      <Stack direction="row" alignItems="center" spacing={1}>
                        <CalendarMonthIcon fontSize="small" />
                        <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                          Created At:
                        </Typography>
                      </Stack>
                      <Typography sx={{ ml: 4, color: "black" }}>
                        {actor.created_at
                          ? actor.created_at.slice(0, 19)
                          : "Not Available"}
                      </Typography>
                      <Divider sx={{ opacity: 0.3, my: 1 }} />
                    </Stack>

                    <Stack spacing={0.5} mb={1}>
                      <Stack direction="row" alignItems="center" spacing={1}>
                        <EditCalendarIcon fontSize="small" />
                        <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                          Last Update:
                        </Typography>
                      </Stack>
                      <Typography sx={{ ml: 4, color: "black" }}>
                        {actor.updated_at
                          ? actor.updated_at.slice(0, 19)
                          : "Not Available"}
                      </Typography>
                      <Divider sx={{ opacity: 0.3, my: 1 }} />
                    </Stack>

                    {/* Birthdate */}
                    <Stack spacing={0.5} mb={1}>
                      <Stack direction="row" alignItems="center" spacing={1}>
                        <TodayIcon fontSize="small" />
                        <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                          Birthdate:
                        </Typography>
                      </Stack>
                      <Typography sx={{ ml: 4, color: "black" }}>
                        {actor.birthdate ? actor.birthdate : "Not Available"}
                      </Typography>
                      <Divider sx={{ opacity: 0.3, my: 1 }} />
                    </Stack>

                    <Stack spacing={0.5}>
                      <Stack direction="row" alignItems="center" spacing={1}>
                        <LocalMoviesIcon fontSize="small" />
                        <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                          Movies:
                        </Typography>
                      </Stack>

                      <Box
                        sx={{
                          ml: 4,
                          mt: 0.5,
                          display: "flex",
                          flexWrap: "wrap",
                        }}
                      >
                        {movieTitles.length > 0 ? (
                          movieTitles.map((movie) => (
                            <Chip
                              key={movie.id}
                              label={movie.title}
                              sx={{
                                mr: 0.5,
                                mb: 0.5,
                                backgroundColor: "white",
                                color: "#3f41b9ff",
                                fontWeight: "bold",
                              }}
                            />
                          ))
                        ) : (
                          <Typography sx={{ color: "black" }}>
                            No movies added for this actor yet.
                          </Typography>
                        )}
                      </Box>
                    </Stack>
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
