import { Card, CardContent, CardMedia, Typography } from "@mui/material";

export default function CategoryCard({ categoryImage, categoryTitle }) {
  return (
    <Card
      elevation={0}
      sx={{
        cursor: "pointer",
        transition: "all 0.3s",
        "&:hover": {
          transform: "none",
          boxShadow: 0,
        },
      }}
    >
      <CardMedia
        elevation={0}
        sx={{ borderRadius: "10px" }}
        component="img"
        height="240"
        image={categoryImage}
        alt={categoryTitle}
      />
      <CardContent sx={{ textAlign: "center" }}>
        <Typography variant="h6" color="#393280" fontWeight={700}>
          {categoryTitle}
        </Typography>
      </CardContent>
    </Card>
  );
}
