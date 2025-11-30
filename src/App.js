import { createTheme, ThemeProvider } from "@mui/material/styles";
import ButtonAppBar from "./sections/Signupheader";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import SignUpdialog from "./components/dialog/Signupdialog";
import SignIndialog from "./components/dialog/signindialog";
import CategoryCard from "./components/cards/Categorycard";
import { CardContent } from "@mui/material";
import MovieCard from "./components/cards/MovieCard";
import ActorsCrud from "./components/cruds/ActorsCrud";
import CategoryCrud from "./components/cruds/CategoryCrud";
import MovieCrud from "./components/cruds/MovieCrud";
import AllActors from "./components/library/AllActors";
import AllMovies from "./components/library/AllMovies";
import LogedinHeader from "./sections/Loginheader";
import Actors from "./pages/Actors";
import Category from "./pages/Category";
import Movies from "./pages/Movies";
import SelectedMovie from "./pages/Selectedmovie";
import SelectedCategory from "./pages/SelectedCategory";
import SelectedcActor from "./pages/SelectedActor";
import WishList from "./components/Wishlist";
import Lists from "./pages/Mylist";
import MyLibrary from "./pages/MyLibrary";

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

function App() {
  return (
    <ThemeProvider theme={theme}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/MyLibrary" element={<MyLibrary />} />
          <Route path="Movie" element={<Movies />} />
          <Route path="/Actor" element={<Actors />} />
          <Route path="/Category" element={<Category />} />
          <Route path="Lists" element={<Lists />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
