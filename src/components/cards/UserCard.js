import {
  Card,
  CardContent,
  Typography,
  Avatar,
  Box,
  IconButton,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import React from "react";
import { Link } from "react-router-dom";

export default function UserCard({ actor, onDelete, onEdit }) {
  return (
    <>
      <Card
        sx={{
          display: "flex",
          width: "100%",
          borderRadius: "13px",
          backgroundColor: "#3f41b9ff",

          transition: "transform 0.3s ease, box-shadow 0.3s ease",
          "&:hover": {
            boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.5)",
          },
        }}
      >
        <>
          <Link
            to={`/SelectedActor/${actor.id}`}
            style={{ textDecoration: "none" }}
          >
            <Box display="flex" justifyContent="center" mt={1}>
              <Avatar
                alt="star"
                src="/images/Actors.jpg"
                sx={{ width: 150, height: 170 }}
              />
            </Box>

            <CardContent sx={{ backgroundColor: "#3f41b9ff" }}>
              <Typography variant="h5" component="div">
                {actor.name}
              </Typography>
              <Typography variant="body2" color="white" align="center">
                BirthDate:{actor.birthdate}
              </Typography>
            </CardContent>
          </Link>
        </>
        <Box display="flex" justifyContent="space-between" padding="5px">
          <IconButton
            onClick={() => onDelete()}
            disableRipple
            sx={{
              width: 40,
              height: 40,
              borderRadius: "50%",
              backgroundColor: "transparent",
              boxShadow: "none",
              padding: 0,
              "&:hover": {
                backgroundColor: "rgba(255, 255, 255, 0.2)",
                boxShadow: "none",
                transform: "scale(1.05)",
              },
              "&:focus, &:focus-visible": {
                outline: "none",
                boxShadow: "none",
              },
            }}
          >
            <DeleteIcon fontSize="medium" sx={{ color: "gray" }} />
          </IconButton>
          <IconButton
            onClick={() => onEdit()}
            disableRipple
            sx={{
              width: 40,
              height: 40,
              borderRadius: "50%",
              backgroundColor: "transparent",
              boxShadow: "none",
              padding: 0,
              "&:hover": {
                backgroundColor: "rgba(255, 255, 255, 0.2)",
                boxShadow: "none",
                transform: "scale(1.05)",
              },
              "&:focus, &:focus-visible": {
                outline: "none",
                boxShadow: "none",
              },
            }}
          >
            <EditIcon fontSize="medium" sx={{ color: "gray" }} />
          </IconButton>
        </Box>
      </Card>
    </>
  );
}
