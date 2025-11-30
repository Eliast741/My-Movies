import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  IconButton,
  Box,
  styled,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Chip,
  Snackbar,
  Alert,
} from "@mui/material";

import FavoriteIcon from "@mui/icons-material/Favorite";
import StarRateIcon from "@mui/icons-material/StarRate";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import CategoryIcon from "@mui/icons-material/Category";
import { useState, useEffect } from "react";
import RateDialog from "../dialog/Ratedialog";
import axiosInstance from "../../services/axios";

export default function MovieCard({ movie, onDelete, onEdit }) {
  //

  const [categories, setCategories] = useState([]);
  const [actors, setActors] = useState([]);
  const [ratedList, setRatedList] = useState([]);
  const [wishList, setWishList] = useState([]);

  const [openRate, setOpenRate] = useState(false);
  const [loading, setLoading] = useState(false);

  const [openWishlist, setOpenWishlist] = useState(false);
  const [openSnack, setOpenSnack] = useState(false);

  // FETCHING

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axiosInstance.get(
          "http://testing.abi-edu.net/api/categories"
        );
        setCategories(response.data.data);
      } catch (error) {
        console.error("failed fetching Categories", error);
      }
    };

    const fetchActors = async () => {
      try {
        const response = await axiosInstance.get(
          "http://testing.abi-edu.net/api/actors"
        );
        setActors(response.data);
      } catch (error) {
        console.error("failed fetching Actors", error);
      }
    };

    const fetchRatings = async () => {
      try {
        const response = await axiosInstance.get(
          "http://testing.abi-edu.net/api/getRatedMovies"
        );
        setRatedList(response.data.data);
      } catch (error) {
        console.error("failed fetching Rated Movies", error);
      }
    };

    const fetchWishList = async () => {
      try {
        const response = await axiosInstance.get(
          "http://testing.abi-edu.net/api/get-wishlist"
        );
        setWishList(response.data.data);
      } catch (error) {
        console.error("failed fetching WishList", error);
      }
    };

    fetchCategories();
    fetchActors();
    fetchRatings();
    fetchWishList();
  }, [ratedList.length, wishList.length]);

  const filmCategory = categories.find(
    (category) => category.id === movie.category_id
  );

  const filmActors = actors.filter((actor) => actor.id === movie.actor_id);

  const filmRating = ratedList.filter((rating) => rating.movie_id === movie.id);

  const inRatedList = ratedList.find(
    (element) => element.movie_id === movie.id
  );

  const inWishList = wishList.find((element) => element.id === movie.id);

  // ==
  const handleWishList = async () => {
    setLoading(true);
    try {
      await axiosInstance.get(
        `http://testing.abi-edu.net/api/add-to-wishlist/${movie.id}`
      );
      setOpenWishlist(false);
      setOpenSnack(true);
    } catch (error) {
      console.error("Error adding movie to wishlist:", error);
    }
    setLoading(false);
  };

  const handleCloseSnack = (event, reason) => {
    if (reason === "clickaway") return;
    setOpenSnack(false);
  };

  //
  const StyledCard = styled(Card)({
    width: 275,
    borderRadius: 16,
    overflow: "hidden",
    backgroundColor: "#27296d",
    color: "white",
    boxShadow: "0px 4px 20px rgba(0,0,0,0.6)",
    transition: "0.3s",
    cursor: "pointer",
  });

  const Screen = styled(CardMedia)({
    height: 200,
  });

  return (
    <>
      <StyledCard
        sx={{
          "&:hover": {
            transform: "scale(0.97)",
            boxShadow: "0 6px 25px rgba(0,0,0,0.7)",
          },
        }}
      >
        <Screen image="/images/Movies.jpg" />

        <CardContent>
          <Typography variant="h6" fontWeight="bold" sx={{ mb: 1 }}>
            {movie?.title || "Movie Title"}
          </Typography>

          <Box display="flex" alignItems="center" mb={1}>
            <StarRateIcon sx={{ color: "#ffe066", mr: 1 }} />
            <Typography variant="body2">
              {filmRating.length > 0 ? filmRating[0].rating : 0}
            </Typography>
          </Box>

          <Box display="flex" alignItems="center" mb={1}>
            <CategoryIcon sx={{ fontSize: 18, mr: 1, color: "#c5cae9" }} />
            <Typography variant="body2">
              {filmCategory?.name || "No Category"}
            </Typography>
          </Box>

          <Box sx={{ mb: 1 }}>
            {(filmActors || []).map((actor, index) => (
              <Chip
                key={index}
                label={actor.name}
                size="small"
                sx={{
                  backgroundColor: "#fff",
                  color: "#27296d",
                  fontWeight: "bold",
                  mr: 1,
                }}
              />
            ))}
          </Box>

          <Typography
            variant="body2"
            sx={{
              color: "#e0e0e0",
              mb: 2,
              display: "-webkit-box",
              WebkitBoxOrient: "vertical",
              WebkitLineClamp: 2,
              overflow: "hidden",
            }}
          >
            {movie?.description || "Movie Description"}
          </Typography>

          <Box display="flex" justifyContent="space-between">
            <IconButton
              sx={{ color: inRatedList ? "#ff9800" : "#ffd700" }}
              onClick={() => setOpenRate(true)}
            >
              <StarRateIcon />
            </IconButton>

            <IconButton
              sx={{ color: inWishList ? "#ff4081" : "#b39ddb" }}
              onClick={() => setOpenWishlist(true)}
            >
              <FavoriteIcon />
            </IconButton>

            <IconButton sx={{ color: "#ef5350" }} onClick={onDelete}>
              <DeleteIcon />
            </IconButton>

            <IconButton sx={{ color: "#29b6f6" }} onClick={onEdit}>
              <EditIcon />
            </IconButton>
          </Box>
        </CardContent>
      </StyledCard>

      <RateDialog
        open={openRate}
        onClose={() => setOpenRate(false)}
        movie={movie}
      />

      <Dialog open={openWishlist} onClose={() => setOpenWishlist(false)}>
        <DialogTitle>Add to Wishlist?</DialogTitle>
        <DialogContent>
          Do you want to add this movie to wishlist?
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenWishlist(false)}>No</Button>
          <Button onClick={handleWishList} disabled={loading}>
            {loading ? "Adding..." : "Yes"}
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={openSnack}
        autoHideDuration={3000}
        onClose={handleCloseSnack}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert severity="success" onClose={handleCloseSnack}>
          Added to wishlist!
        </Alert>
      </Snackbar>
    </>
  );
}
