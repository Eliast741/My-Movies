import React, { useState, useEffect } from "react";
import {
  Box,
  Tabs,
  Tab,
  Grid,
  CircularProgress,
  Typography,
  Stack,
  ThemeProvider,
  createTheme,
} from "@mui/material";
import AllMovies from "../components/library/AllMovies";
import AllCategories from "../components/library/AllCategories";
import AllActors from "../components/library/AllActors";
import Footer from "../sections/Footer";
import LoginHeader from "../sections/Loginheader";
import axiosInstance from "../services/axios";

const theme = createTheme({
  palette: {
    primary: { main: "#3f41b9ff" },
    secondary: { main: "#ffffff" },
  },
  typography: { fontFamily: "Roboto" },
});

//
export default function MyLibrary() {
  const [movies, setMovies] = useState([]);
  const [categories, setCategories] = useState([]);
  const [actors, setActors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [value, setValue] = React.useState(0);
  //
  //Show All Categories
  useEffect(() => {
    const FetchCategories = async () => {
      try {
        const response = await axiosInstance.get(
          "http://testing.abi-edu.net/api/categories"
        );
        console.log("Category API array", response.data.data);
        setCategories(response.data.data);
      } catch (error) {
        console.log("Error Fetching Categories", error);
      } finally {
        setLoading(false);
      }
    };
    FetchCategories();
  }, []);
  //
  //Show All Actors
  useEffect(() => {
    const FetchActors = async () => {
      try {
        const response = await axiosInstance.get(
          "http://testing.abi-edu.net/api/actors"
        );
        console.log("Actors API data", response.data);
        setActors(response.data);
      } catch (error) {
        console.log("Error Fetching Actors", error);
      } finally {
        setLoading(false);
      }
    };
    FetchActors();
  }, []);
  //
  //Show All Movies
  useEffect(() => {
    const FetchMovies = async () => {
      try {
        const response = await axiosInstance.get(
          "http://testing.abi-edu.net/api/movies"
        );
        console.log("Movies API array", response.data.data);
        setMovies(response.data.data);
      } catch (error) {
        console.log("Error Fetching Movies", error);
      } finally {
        setLoading(false);
      }
    };

    FetchMovies();
  }, []);
  //

  const handleChange = (e, newValue) => setValue(newValue);

  //
  const CustomTabPanel = ({ children, index, value }) => (
    <div hidden={value !== index}>
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );

  //
  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          flexGrow: 1,
          backgroundImage: 'url("/images/Cinema.jpg")',
          minHeight: "100vh",
          position: "relative",
        }}
      >
        <LoginHeader />

        <Box sx={{ width: "100%", marginTop: "0.5" }}>
          <Tabs
            value={value}
            onChange={handleChange}
            centered
            TabIndicatorProps={{
              style: { backgroundColor: "#e0e1f0ff" },
            }}
            sx={{
              "& .MuiTab-root": {
                color: "#ffffff",
                fontWeight: 600,
                textTransform: "none",
                fontSize: "16px",
                mx: 1,
                transition: "color 0.3s",
              },
              "& .MuiTab-root:hover": {
                color: "#9c8e8eff",
              },
              "& .Mui-selected": {
                color: "#e2e2ecff",
              },
            }}
          >
            <Tab label="All Movies" />
            <Tab label="All Categories" />
            <Tab label="All Actors" />
          </Tabs>

          <CustomTabPanel value={value} index={0}>
            <Grid container spacing={3}>
              {loading ? (
                <LoadingComponent />
              ) : movies.length ? (
                movies.map((movie) => (
                  <Grid key={movie.id} item xs={12} sm={6} md={4}>
                    <AllMovies movie={movie} />
                  </Grid>
                ))
              ) : (
                function Empty({ text }) {
                  return (
                    <Typography sx={{ color: "white" }}>{text}</Typography>
                  );
                }
              )}
            </Grid>
          </CustomTabPanel>

          <CustomTabPanel value={value} index={1}>
            <Grid container spacing={3}>
              {loading ? (
                <LoadingComponent />
              ) : categories.length ? (
                categories.map((category) => (
                  <Grid key={category.id} item xs={12} sm={6} md={3}>
                    <AllCategories category={category} />
                  </Grid>
                ))
              ) : (
                <Empty text="No Categories Yet" />
              )}
            </Grid>
          </CustomTabPanel>

          <CustomTabPanel value={value} index={2}>
            <Grid container spacing={3}>
              {loading ? (
                <LoadingComponent />
              ) : actors.length ? (
                actors.map((actor) => (
                  <Grid key={actor.id} item xs={12} sm={6} md={3}>
                    <AllActors actor={actor} />
                  </Grid>
                ))
              ) : (
                <Empty text="No Actors Yet" />
              )}
            </Grid>
          </CustomTabPanel>
        </Box>

        <Footer />
      </Box>
    </ThemeProvider>
  );
}
//
function LoadingComponent() {
  return (
    <Box
      sx={{
        marginTop: "5%",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <Stack spacing={2} direction="row">
        <CircularProgress />
      </Stack>
      <Typography sx={{ color: "white" }}>Loading </Typography>
    </Box>
  );
}

//
function Empty({ text }) {
  return <Typography sx={{ color: "white" }}>{text}</Typography>;
}
