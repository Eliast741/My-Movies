import { Card, CardContent, Typography, Box } from "@mui/material";
import CategoryIcon from "@mui/icons-material/Category";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import EditCalendarIcon from "@mui/icons-material/EditCalendar";
import { Link } from "react-router-dom";

export default function AllCategories({ category }) {
  return (
    <>
      <Card
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 2,
          padding: 2,
          maxWidth: 375,
          borderRadius: "13px",
          backgroundColor: "#3f41b9ff",
          transition: "transform 0.3s ease, box-shadow 0.3s ease",
          "&:hover": {
            boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.5)",
          },
        }}
      >
        <CategoryIcon fontSize="large" sx={{ color: "white" }} />

        <CardContent sx={{ flexGrow: 1, padding: "0 !important" }}>
          <Link to={`/SpecifcCategory/${category.id}`}>
            <Typography variant="h6" color="white" sx={{ mb: 1 }}>
              Category Name
            </Typography>

            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <CalendarMonthIcon fontSize="small" sx={{ color: "white" }} />
              <Typography variant="caption" color="white">
                Created at: 12-5-2024
              </Typography>
            </Box>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                mt: 0.5,
              }}
            >
              <EditCalendarIcon fontSize="small" sx={{ color: "white" }} />
              <Typography variant="caption" color="white">
                Updated at: 20-5-2024
              </Typography>
            </Box>
          </Link>
        </CardContent>
      </Card>
    </>
  );
}
