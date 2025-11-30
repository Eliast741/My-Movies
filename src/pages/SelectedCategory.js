import {
  Card,
  CardContent,
  Typography,
  Container,
  Grid,
  Box,
  Divider,
  Stack,
  Chip,
} from "@mui/material";
import {
  CalendarMonth as CalendarMonthIcon,
  EditCalendar as EditCalendarIcon,
  LocalMovies as LocalMoviesIcon,
  Category as CategoryIcon,
} from "@mui/icons-material";
import { createTheme, ThemeProvider } from "@mui/material/styles";

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axiosInstance from "../services/axios";

export default function SelectedCategory() {
  const [categories, setCategories] = useState([]);
  const [movies, setMovies] = useState([]);
  const { id } = useParams();

  useEffect(() => {
    const FetchCategories = async () => {
      try {
        const response = await axiosInstance.get(
          "http://testing.abi-edu.net/api/categories"
        );
        setCategories(response.data.data);
      } catch (error) {
        console.log("failed fetching Categories", error);
      }
    };

    const FetchMovies = async () => {
      try {
        const response = await axiosInstance.get(
          "http://testing.abi-edu.net/api/movies"
        );
        setMovies(response.data.data);
      } catch (error) {
        console.log("failed fetching Movies", error);
      }
    };

    FetchMovies();
    FetchCategories();
  }, []);

  const movieTitles = movies
    .filter((movie) => movie.category_id == id)
    .map((movie) => movie.title);

  //

  const theme = createTheme({
    palette: {
      primary: { main: "#3f41b9ff" },
      secondary: { main: "#ffffff" },
    },
    typography: { fontFamily: "Roboto" },
  });
  const category = categories.find((category) => category.id === parseInt(id));
  if (category === undefined)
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
          <Container maxWidth="md">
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
                      <Typography variant="h4">{category.name}</Typography>
                      <CategoryIcon fontSize="large" color="inherit" />
                    </Box>

                    <Box mt={2}>
                      <Stack spacing={0.5} mb={1}>
                        <Stack direction="row" alignItems="center" spacing={1}>
                          <CalendarMonthIcon fontSize="small" color="inherit" />
                          <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                            Created At:
                          </Typography>
                        </Stack>

                        <Typography
                          sx={{ fontSize: "small", color: "black" }}
                          component="div"
                        >
                          {" "}
                          {category.created_at.slice(0, 19)}
                        </Typography>

                        <Divider
                          sx={{
                            backgroundColor: "rgba(255,255,255,0.3)",
                            my: 1,
                          }}
                        />
                      </Stack>
                      <Stack spacing={0.5} mb={1}>
                        <Stack direction="row" alignItems="center" spacing={1}>
                          <EditCalendarIcon fontSize="small" color="inherit" />
                          <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                            Last Update:
                          </Typography>
                        </Stack>

                        <Typography
                          sx={{ fontSize: "small", color: "black" }}
                          component="div"
                        >
                          {" "}
                          {category.updated_at.slice(0, 19)}
                        </Typography>

                        <Divider
                          sx={{
                            backgroundColor: "rgba(255,255,255,0.3)",
                            my: 1,
                          }}
                        />
                      </Stack>

                      <Stack spacing={0.5}>
                        <Stack direction="row" alignItems="center" spacing={1}>
                          <LocalMoviesIcon fontSize="small" color="inherit" />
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
                            movieTitles.map((title, index) => (
                              <Chip
                                key={index}
                                label={title}
                                sx={{ mr: 0.5, mb: 0.5 }}
                                color="secondary"
                              />
                            ))
                          ) : (
                            <Typography sx={{ color: "yellow" }}>
                              No Movies in This Category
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
