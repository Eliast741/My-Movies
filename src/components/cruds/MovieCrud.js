import React, { useState, useEffect } from "react";
import {
  TextField,
  Button,
  Grid,
  Box,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  Stack,
  CircularProgress,
  Typography,
} from "@mui/material";
import axiosInstance from "../../services/axios";

export default function MovieCrud({ onCreate }) {
  //////////////////////////////
  // Local States
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  //
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");

  const [actors, setActors] = useState([]);
  const [selectedActor, setSelectedActor] = useState("");

  // Loading states
  const [loading, setLoading] = useState(true); // fetching categories/actors
  const [submitting, setSubmitting] = useState(false); // submitting the form

  //////////////////////////////
  // Fetch Categories & Actors (once)
  useEffect(() => {
    let mounted = true;
    const fetchAll = async () => {
      setLoading(true);
      try {
        const [catRes, actorsRes] = await Promise.all([
          axiosInstance.get("http://testing.abi-edu.net/api/categories"),
          axiosInstance.get("http://testing.abi-edu.net/api/actors"),
        ]);

        if (!mounted) return;
        setCategories(catRes.data.data || []);
        setActors(actorsRes.data || []);
      } catch (err) {
        console.error("Error fetching categories or actors:", err);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchAll();

    return () => {
      mounted = false;
    };
  }, []);

  //////////////////////////////
  // Submit Handler (with submitting loading)
  const handleSubmit = async (e) => {
    e.preventDefault();
    // تعطيل الزر ومنع الsubmits المتكررة
    setSubmitting(true);

    try {
      // نمرّر على onCreate لكي يتعامل الـ parent (أو يمكنك عمل POST هنا)
      await Promise.resolve(
        onCreate?.({
          title,
          desc,
          category: selectedCategory,
          actor: selectedActor,
        })
      );

      // Reset form
      setTitle("");
      setDesc("");
      setSelectedCategory("");
      setSelectedActor("");
    } catch (err) {
      console.error("Error in onCreate:", err);
      alert("there is a problem,please try again");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <Box
        sx={{
          width: "420px",
          height: "220px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#2e3192",
          color: "white",
          borderRadius: 2,
          marginLeft: "40px",
          marginTop: "40px",
          boxShadow: "0px 4px 20px rgba(0,0,0,0.5)",
        }}
        aria-busy="true"
      >
        <Stack spacing={2} alignItems="center">
          <CircularProgress color="inherit" />
          <Typography>Loading options…</Typography>
        </Stack>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        fontFamily: "Montserrat",
        backdropFilter: "blur(8px)",
        backgroundColor: "#2e3192",
        boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.5)",
        width: "420px",
        textAlign: "center",
        color: "white",
        padding: "28px",
        borderRadius: "16px",
        marginLeft: "40px",
        marginTop: "40px",
      }}
    >
      <form onSubmit={handleSubmit}>
        <Grid container spacing={2}>
          {/* Movie Title */}
          <Grid item xs={12}>
            <TextField
              label="Movie Title"
              fullWidth
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              sx={{
                backgroundColor: "#f5f5f5",
                borderRadius: "6px",
                boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.3)",
              }}
              disabled={submitting}
            />
          </Grid>

          {/* Movie Description */}
          <Grid item xs={12}>
            <Stack>
              <TextField
                label="Movie Description"
                fullWidth
                required
                multiline
                rows={5}
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                sx={{
                  backgroundColor: "#f5f5f5",
                  borderRadius: "6px",
                  boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.3)",
                }}
                disabled={submitting}
              />
            </Stack>
          </Grid>

          {/* Category Select from API */}
          <Grid item xs={12}>
            <FormControl fullWidth required disabled={submitting}>
              <InputLabel>Category</InputLabel>
              <Select
                value={selectedCategory}
                label="Category"
                onChange={(e) => setSelectedCategory(e.target.value)}
                sx={{
                  backgroundColor: "#f5f5f5",
                  borderRadius: "6px",
                  boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.3)",
                }}
              >
                <MenuItem value="">
                  <em>Select Category</em>
                </MenuItem>
                {categories.map((cat) => (
                  <MenuItem key={cat.id} value={cat.id}>
                    {cat.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          {/* Actors Select from API */}
          <Grid item xs={12}>
            <FormControl fullWidth required disabled={submitting}>
              <InputLabel>Actor</InputLabel>
              <Select
                value={selectedActor}
                label="Actor"
                onChange={(e) => setSelectedActor(e.target.value)}
                sx={{
                  backgroundColor: "#f5f5f5",
                  borderRadius: "6px",
                  boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.3)",
                }}
              >
                <MenuItem value="">
                  <em>Select Actor</em>
                </MenuItem>
                {actors.map((actor) => (
                  <MenuItem key={actor.id} value={actor.id}>
                    {actor.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          {/* Submit */}
          <Grid item xs={12}>
            <Button
              variant="contained"
              type="submit"
              disabled={submitting}
              sx={{
                backgroundColor: "#11ac25ff",
                color: "white",
                fontWeight: "bold",
                paddingX: "24px",
                paddingY: "10px",
                borderRadius: "8px",
                boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.3)",
                "&:hover": {
                  backgroundColor: "#067530ff",
                },
              }}
            >
              {submitting ? (
                <Stack direction="row" spacing={1} alignItems="center">
                  <CircularProgress size={18} color="inherit" />
                  <span>Creating...</span>
                </Stack>
              ) : (
                "Create Movie"
              )}
            </Button>
          </Grid>
        </Grid>
      </form>
    </Box>
  );
}
