import { Card, CardContent, Typography, Avatar, Box } from "@mui/material";
import { Link } from "react-router-dom";
export default function AllActors({ actor }) {
  return (
    <>
      <Card
        sx={{
          maxWidth: 375,
          borderRadius: "13px",
          backgroundColor: "#3f41b9ff",
          padding: 2,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 2,
          transition: "transform 0.3s ease, box-shadow 0.3s ease",
          "&:hover": {
            boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.5)",
          },
        }}
      >
        <>
          <Link to={`/SelectedcActor/${actor.id}`}>
            <Avatar
              alt="actor"
              src="/images/Actors.jpg"
              sx={{ width: 150, height: 200 }}
            />

            <CardContent sx={{ textAlign: "center" }}>
              <Typography variant="h5">Actor Name</Typography>

              <Typography variant="body2" color="text.secondary">
                BirthDate:
              </Typography>
            </CardContent>
          </Link>
        </>
      </Card>
    </>
  );
}
