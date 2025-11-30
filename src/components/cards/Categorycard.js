import { Card, CardContent, Typography, IconButton, Box } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import CategoryIcon from "@mui/icons-material/CategoryTwoTone";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import EditCalendarIcon from "@mui/icons-material/EditCalendar";
import { Link } from "react-router-dom";

export default function CategoryCard({ category, onDelete, onEdit }) {
  return (
    <Card
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 2,
        padding: 2,
        maxWidth: 380,
        borderRadius: "13px",
        backgroundColor: "#3f41b9ff",
        transition: "0.3s",
        "&:hover": {
          boxShadow: "0px 4px 20px rgba(0,0,0,0.5)",
          transform: "scale(1.02)",
        },
      }}
    >
      <CategoryIcon sx={{ fontSize: 48, color: "white" }} />

      <CardContent sx={{ flexGrow: 1, padding: "0 !important" }}>
        <Link to={`/SelctedCategory/${category.id}`}>
          <Typography
            variant="h6"
            sx={{ color: "white", fontWeight: "bold" }}
          ></Typography>

          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <CalendarMonthIcon sx={{ color: "white" }} />
            <Typography variant="caption" sx={{ color: "white" }}>
              Created:
            </Typography>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mt: 0.5 }}>
            <EditCalendarIcon sx={{ color: "white" }} />
            <Typography variant="caption" sx={{ color: "white" }}>
              Updated:
            </Typography>
          </Box>

          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              gap: 1,
              mt: 2,
            }}
          >
            <IconButton onClick={() => onDelete(category.id)}>
              <DeleteIcon sx={{ color: "white" }} />
            </IconButton>

            <IconButton onClick={() => onEdit(category.id)}>
              <EditIcon sx={{ color: "white" }} />
            </IconButton>
          </Box>
        </Link>
      </CardContent>
    </Card>
  );
}
