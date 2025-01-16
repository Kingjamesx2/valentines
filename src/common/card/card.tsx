import React from "react";
import { Box } from "@mui/material";
import Typography from "@mui/material/Typography";

interface CardProps {
  image: string;
  title: string;
}

export const Card: React.FC<CardProps> = ({ image, title }) => {
  return (
    <Box
      sx={{
        width: "100vw",
        height: "100vh",
        display: "flex",
        padding: "10% 10% 10% 10%",
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          width: "30%",
          height: "40%",
          border: "1px solid black",
          padding: "1%",
          color: "black",
          position: "relative",
          overflow: "hidden", // Ensures the image does not overflow the box
          borderRadius: "8px", // Optional: Adds rounded corners
        }}
      >
        <img
          src={image}
          alt={title}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </Box>
      <Box
        sx={{
          width: "15%",
          height: "5%",
          padding: "2%",
          border: "1px solid black",
          position: "relative",
          backgroundColor: "white",
          top: "37%",
          left: "-25%",
          color: "black",
        }}
      >
        <Typography sx={{ fontSize: "110%" }}> {title}</Typography>
      </Box>
    </Box>
  );
};

export default Card;
