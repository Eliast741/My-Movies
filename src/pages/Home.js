import { createTheme, ThemeProvider } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Signup from "../sections/Signupheader";
import Footer from "../sections/Footer";
import LoginHeader from "../sections/Loginheader";
import SignIndialog from "../components/dialog/signindialog";
import axios from "axios";
import { useEffect } from "react";

export default function Home() {
  //Fetching
  useEffect(() => {
    const FetchMovies = async () => {
      try {
        const response = await axios.get(
          "http://testing.abi-edu.net/api/movies"
        );
      } catch (error) {
        console.error("failed fetching Movies", error);
      } finally {
      }
    };

    FetchMovies();
  }, []);

  const theme = createTheme({
    palette: {
      primary: {
        main: "#000000ff",
      },
      secondary: {
        main: "#ffffff",
      },
    },
    typography: {
      fontFamily: "Roboto",
    },
  });

  return (
    <ThemeProvider theme={theme}>
      <Signup />
      <Box
        sx={{
          flexGrow: 1,
          backgroundImage: 'url("/images/bg1.jpeg")',
          backgroundSize: "fit",
          backgroundPosition: "center",
          height: "150vh",
          position: "relative",
        }}
      />
      <Footer />
    </ThemeProvider>
  );
}
