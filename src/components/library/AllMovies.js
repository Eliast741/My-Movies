import React, { useState, useEffect } from "react";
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
} from "@mui/material";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";

import FavoriteIcon from "@mui/icons-material/Favorite";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import StarRateIcon from "@mui/icons-material/StarRate";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import CategoryIcon from "@mui/icons-material/Category";

import axiosInstance from "../../services/axios";
import RateDialog from "../dialog/Ratedialog";
import { Link } from "react-router-dom";
export default function AllMovies({ movie, onDelete, onEdit }) {
  // Initializing
  const [open, setOpen] = useState(false);
  const [categories, setCategories] = useState([]);
  const [actors, setActors] = useState([]);
  const [ratedList, setRatedList] = useState([]);
  const [openWishlist, setOpenWishlist] = useState(false);
  const [openRate, setOpenRate] = useState(false);
  const [openSnack, setOpenSnack] = useState(false);
  const [loading, setLoading] = useState(false);
  const [wishList, setWishList] = useState([]);

  //////////////////////////////////////////////////
  // Fetching Data
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axiosInstance.get(
          "http://testing.abi-edu.net/api/categories"
        );
        setCategories(res.data.data);
      } catch (error) {
        console.error("failed fetching Categories", error);
      }
    };

    const fetchActors = async () => {
      try {
        const res = await axiosInstance.get(
          "http://testing.abi-edu.net/api/actors"
        );
        setActors(res.data);
      } catch (error) {}
    };

    const fetchRatings = async () => {
      try {
        const res = await axiosInstance.get(
          "http://testing.abi-edu.net/api/getRatedMovies"
        );
        setRatedList(res.data.data);
      } catch (error) {}
    };

    const fetchWishList = async () => {
      try {
        const res = await axiosInstance.get(
          "http://testing.abi-edu.net/api/get-wishlist"
        );
        setWishList(res.data.data);
      } catch (error) {}
    };

    fetchCategories();
    fetchActors();
    fetchRatings();
    fetchWishList();
  }, []);

  const filmCategory = categories.find((cat) => cat.id === movie.category_id);
  const filmActors = actors.filter((a) => a.id === movie.actor_id);
  const filmRating = ratedList.filter((r) => r.movie_id === movie.id);
  const inRatedList = ratedList.find((r) => r.movie_id === movie.id);
  const inWishList = wishList.find((w) => w.id === movie.id);

  //////////////////////////////////////////////////
  // Add To WishList
  const handleWishList = async () => {
    setLoading(true);
    try {
      await axiosInstance.get(
        `http://testing.abi-edu.net/api/add-to-wishlist/${movie.id}`
      );
      setLoading(false);
      setOpenWishlist(false);
      setOpenSnack(true);
    } catch (error) {
      console.error("Error when adding movie to wishlist:", error);
      setLoading(false);
    }
  };

  //
  const handleClickOpen = () => {
    setOpenRate(true);
  };
  const handleClose = () => setOpen(false);

  //

  const StyledCard = styled(Card)({
    width: "275px",
    borderRadius: "16px",
    position: "relative",
    overflow: "hidden",
    boxShadow: "0 4px 20px rgba(0,0,0,0.7)",
    backgroundColor: "#3f41b9ff",
    color: "white",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  });

  const Screen = styled(CardMedia)({
    height: "200px",
    position: "relative",
  }); //////////////////////////////////////////////////

  return (
    <StyledCard
      sx={{
        transition: "transform 0.4s ease, box-shadow 0.3s ease",
        "&:hover": {
          transform: "scale(0.97)",
          boxShadow: "0px 4px 25px rgba(0,0,0,0.6)",
        },
      }}
    >
      <Screen image="/images/Movies.jpg" title="Movies">
        <Link to={`/SelectedMovie/${movie.id}`}>
          <PlayArrowIcon
            fontSize="large"
            sx={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              color: "#fff",
              zIndex: 1,
            }}
          />
        </Link>
      </Screen>
      <CardContent sx={{ paddingBottom: "10px" }}>
        <Typography variant="h6" fontWeight="bold" sx={{ mb: 0.5 }}>
          {movie.title}
        </Typography>

        <Box sx={{ display: "flex", alignItems: "center", mb: 0.5 }}>
          <StarRateIcon sx={{ color: "#d4e157" }} />
          <Typography variant="body2" sx={{ ml: 0.5 }}>
            {filmRating.length ? filmRating[0].rating : "0"}
          </Typography>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
          <CategoryIcon sx={{ fontSize: "16px", mr: 0.5 }} />
          <Typography variant="body2">
            {filmCategory ? filmCategory.name : "Unknown"}
          </Typography>
        </Box>

        {filmActors.length > 0 && (
          <Chip
            label={filmActors[0].name}
            size="small"
            sx={{
              backgroundColor: "white",
              color: "black",
              fontWeight: "bold",
            }}
          />
        )}

        <Typography
          variant="caption"
          sx={{
            display: "-webkit-box",
            WebkitBoxOrient: "vertical",
            WebkitLineClamp: 3,
            overflow: "hidden",
            mt: 1,
            opacity: 0.9,
          }}
        >
          {movie.description}
        </Typography>
      </CardContent>

      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "8px 15px",
          backgroundColor: "rgba(0,0,0,0.25)",
        }}
      >
        <Box>
          <IconButton
            sx={{ color: "yellow" }}
            onClick={() => setOpenRate(true)}
          >
            <StarBorderIcon />
          </IconButton>

          <IconButton
            sx={{ color: inWishList ? "red" : "white" }}
            onClick={() => {
              setOpen(false);
              setOpenWishlist(true);
            }}
          >
            <FavoriteIcon />
          </IconButton>
        </Box>

        <Box>
          <IconButton sx={{ color: "white" }} onClick={onEdit}>
            <EditIcon />
          </IconButton>

          <IconButton sx={{ color: "#ff5252" }} onClick={onDelete}>
            <DeleteIcon />
          </IconButton>
        </Box>
      </Box>

      <Dialog
        fullWidth
        maxWidth="sm"
        open={openWishlist}
        onClose={() => setOpenWishlist(false)}
      >
        <DialogTitle>Are you sure?</DialogTitle>
        <DialogContent>You want to add this movie to wishlist?</DialogContent>
        <DialogActions>
          <Button
            sx={{ color: "black" }}
            onClick={() => setOpenWishlist(false)}
          >
            No
          </Button>
          <Button sx={{ color: "black" }} onClick={handleWishList}>
            Yes
          </Button>
        </DialogActions>
      </Dialog>
      <RateDialog
        open={openRate}
        onClose={() => setOpenRate(false)}
        movie={movie}
      />
    </StyledCard>
  );
}
