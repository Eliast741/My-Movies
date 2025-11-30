import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import {
  useMediaQuery,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
} from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import Stack from "@mui/material/Stack";
import CircularProgress from "@mui/material/CircularProgress";
import Footer from "../sections/Footer";
import LoginHeader from "../sections/Loginheader";
import { useEffect, useState } from "react";
import CategoryCrud from "../components/cruds/CategoryCrud";
import axiosInstance from "../../../my-movies/src/services/axios";
import CategoryCard from "../components/cards/Categorycard";

export default function Category() {
  const theme = createTheme({
    palette: {
      primary: { main: "#3f41b9ff" },
      secondary: { main: "#ffffff" },
    },
    typography: { fontFamily: "Roboto" },
  });

  const isLargeOrDown = useMediaQuery(theme.breakpoints.down("lg"));

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const [openDelete, setOpenDelete] = useState(false);
  const [open, setOpen] = useState(false);

  const [selectedCategory, setSelectedCategory] = useState({
    id: "",
    name: "",
  });
  const [currentCategoryId, setCurrentCategoryId] = useState(null);

  const [loadingButton, setLoadingButton] = useState(false);

  // FETCH CATEGORIES FIRST TIME
  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await axiosInstance.get(
        "http://testing.abi-edu.net/api/categories"
      );
      console.log("Categories API", response.data.data);
      setCategories(response.data.data);
    } catch (error) {
      console.error("failed fetching Categories", error);
    } finally {
      setLoading(false);
    }
  };

  // UPDATE CATEGORY
  const handleSave = () => {
    setLoadingButton(true);

    axiosInstance
      .post(
        `http://testing.abi-edu.net/api/categories/${selectedCategory.id}`,
        {
          _method: "PUT",
          name: selectedCategory.name,
        }
      )
      .then((response) => {
        setCategories(
          categories.map((category) =>
            category.id === selectedCategory.id ? response.data.data : category
          )
        );

        fetchCategories();
        setLoadingButton(false);
        setOpen(false);
      })
      .catch((error) => {
        console.error("Error updating category:", error);

        setLoadingButton(false);
      });
  };

  const handleClose = () => setOpen(false);

  // DELETE CATEGORY
  const handleDeleteCategory = async () => {
    setLoadingButton(true);

    try {
      await axiosInstance.delete(
        `http://testing.abi-edu.net/api/categories/${currentCategoryId}`
      );

      fetchCategories();
      setLoadingButton(false);
      setOpenDelete(false);
    } catch (error) {
      console.error("Error deleting category:", error);

      setLoadingButton(false);
    }
  };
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
            alignItems: "flex-start",
            padding: "20px",
            marginTop: "5%",
            gap: "30px",
          }}
        >
          <Box sx={{ width: isLargeOrDown ? "95%" : "35%" }}>
            <Typography
              variant={isLargeOrDown ? "h6" : "h4"}
              sx={{
                fontFamily: "Montserrat",
                textAlign: "center",
                color: "white",
                padding: "18px",
              }}
            >
              Add Your Category
            </Typography>

            <CategoryCrud
              addCategory={(newCat) =>
                setCategories((prev) => [...prev, newCat])
              }
            />
          </Box>

          <Box
            sx={{
              width: isLargeOrDown ? "100%" : "50%",
              maxHeight: "500px",
              overflowY: "auto",
              paddingRight: "10px",
              display: "flex",
              flexDirection: "column",
              gap: 2,
            }}
          >
            {loading ? (
              <Box
                sx={{
                  marginTop: "5%",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                <Stack spacing={2}>
                  <CircularProgress />
                </Stack>
                <Typography sx={{ color: "white" }}>please Wait</Typography>
              </Box>
            ) : categories.length === 0 ? (
              <Typography sx={{ color: "white", textAlign: "center" }}>
                There is No Categories In Library
              </Typography>
            ) : (
              categories.map((category) => (
                <CategoryCard
                  key={category.id}
                  category={category}
                  onDelete={() => {
                    setSelectedCategory(category);
                    setCurrentCategoryId(category.id);
                    setOpenDelete(true);
                  }}
                  onEdit={() => {
                    setSelectedCategory(category);
                    setOpen(true);
                  }}
                />
              ))
            )}
          </Box>
        </Box>

        <Footer />
      </Box>

      <Dialog open={open} onClose={handleClose}>
        <DialogTitle sx={{ fontFamily: "Montserrat", fontWeight: "bolder" }}>
          Edit Category
        </DialogTitle>

        <DialogContent sx={{ margin: "8px" }}>
          <TextField
            fullWidth
            required
            margin="dense"
            label="Category Name"
            value={selectedCategory?.name || ""}
            onChange={(e) =>
              setSelectedCategory({
                ...selectedCategory,
                name: e.target.value,
              })
            }
          />
        </DialogContent>

        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleSave} disabled={loadingButton}>
            {loadingButton ? "Saving..." : "Save"}
          </Button>
        </DialogActions>
      </Dialog>
      <Dialog
        open={openDelete}
        onClose={() => setOpenDelete(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>Are You Sure....?</DialogTitle>

        <DialogContent>You Want To Delete This Item?</DialogContent>

        <DialogActions>
          <Button onClick={() => setOpenDelete(false)}>No</Button>
          <Button
            onClick={handleDeleteCategory}
            disabled={loadingButton}
            color="error"
          >
            {loadingButton ? "Deleting..." : "Yes"}
          </Button>
        </DialogActions>
      </Dialog>
    </ThemeProvider>
  );
}
