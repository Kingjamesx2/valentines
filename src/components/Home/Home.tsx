import React, { useState, useEffect } from "react";
import Card from "../../common/card/card";


import "./home.css";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";

import shanAndJames from "../../image/shanAndJames.jpg";
import extravaganza from "../../image/extravaganza.jpg";
import extravaganza1 from "../../image/extravaganza1.jpg";
import milkyway from "../../image/milkyway.jpeg";
import randomMarionJones from "../../image/randomMarionJones.jpeg";
import twentySecondBirthday from "../../image/twentySecondBirthday.jpg";
import twentyThirdBirthday from "../../image/twentyThirdBirthday.jpg";

export const Home: React.FC = () => {
  const images = [
    shanAndJames,
    extravaganza,
    milkyway,
    randomMarionJones,
    twentySecondBirthday,
    twentyThirdBirthday,
  ];

  const [currentIndex, setCurrentIndex] = useState(0); // Track the current slide

  // Change slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000); // 5000ms = 5 seconds

    return () => clearInterval(interval); // Cleanup on unmount
  }, [images.length]);

  return (
    <div>
      <AppBar
        position="fixed"
        sx={{
          backgroundColor: "transparent",
          boxShadow: "none",
          color: "black",
          width: "100vw",
        }}
      >
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            MyApp
          </Typography>
          <Box>
            <Button color="inherit">Login</Button>
          </Box>
        </Toolbar>
      </AppBar>
      {/* Slider Background */}

      <div
        style={{
          // position: "relative",
          height: "100vh",
          width: "100vw",
          overflow: "hidden", // Ensures no content overflows
          marginTop: "0%", // Adjust for navbar height
        }}
      >
        {images.map((image, index) => (
          <div
            key={index}
            style={{
              backgroundImage: `url(${image})`,
              backgroundSize: "cover",
              backgroundPosition: "50% 35%",
              backgroundRepeat: "no-repeat",
              height: "100vh",
              width: "100vw",
              position: "absolute", // Allows stacking slides
              top: 0,
              left: 0,
              opacity: index === currentIndex ? 1 : 0, // Show only the active slide
              transition: "opacity 5s ease-in-out", // Smooth fade-in/out
            }}
          ></div>
        ))}
      </div>

      <div>
        <Card image={extravaganza} title="Shan and James" />
      </div>
    </div>
  );
};

export default Home;
