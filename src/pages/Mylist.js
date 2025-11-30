import Box from "@mui/material/Box";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import WishList from "../components/Wishlist";
import LoginHeader from "../sections/Loginheader";

export default function Lists() {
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

  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          flexGrow: 1,
          backgroundImage: 'url("/images/Cinema.jpg")',
          backgroundSize: "fit",
          backgroundPosition: "center",
          height: "150vh",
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
        >
          <LoginHeader />
          <Box
            sx={{
              position: "relative",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              flexDirection: "column",
              zIndex: 1,
              marginTop: "8%",
              margin: "5px",
            }}
          >
            <WishList />
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
}
