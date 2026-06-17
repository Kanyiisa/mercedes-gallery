import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Grid,
} from "@mui/material";

interface Car {
  name: string;
  image: string;
}

interface Props {
  images: Car[];
}

function Gallery({ images }: Props) {
  return (
    <Grid container spacing={4} sx={{ padding: 4, justifyContent: "center" }}>
      {images.map((car, index) => (
        <Grid item key={index} xs={12} sm={6} md={4} lg={3}> 
          <Card
            sx={{
              backgroundColor: "#121212",
              backgroundImage: "linear-gradient(rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.05))",
              color: "white",
              borderRadius: 0, // Sharp edges look more "luxury car" than round ones
              border: "1px solid #333",
              transition: "transform 0.3s ease-in-out",
              "&:hover": {
                transform: "translateY(-10px)",
                borderColor: "#666",
              },
            }}
          >
            <CardMedia
              component="img"
              height="200"
              image={car.image}
              alt={car.name}
              sx={{ objectFit: "cover" }}
            />
            <CardContent sx={{ textAlign: "center", paddingY: 3 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 600, letterSpacing: 1 }}>
                {car.name.toUpperCase()}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}

export default Gallery;