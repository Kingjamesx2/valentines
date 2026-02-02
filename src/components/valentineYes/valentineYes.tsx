import React, { useEffect, useState } from "react";
import { Box, Typography, Grow, Fade, keyframes } from "@mui/material";
import valentineBackground from "../../image/valentineBackground.jpg";
import kissing from "../../image/kissing.jpeg";


// 💖 Floating hearts animation
const floatHeart = keyframes`
  0% { transform: translateY(0) rotate(0deg); opacity: 1; }
  100% { transform: translateY(-100vh) rotate(360deg); opacity: 0; }
`;

// 🎉 Confetti animation
const confettiFall = keyframes`
  0% { transform: translateY(-10px) rotate(0deg); opacity: 1; }
  100% { transform: translateY(100vh) rotate(360deg); opacity: 0; }
`;

export const ValentineYes: React.FC = () => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        setVisible(true);
    }, []);

    // Generate floating hearts
    const hearts = Array.from({ length: 15 }).map((_, i) => (
        <Box
            key={i}
            component="span"
            sx={{
                position: "absolute",
                bottom: 0,
                left: `${Math.random() * 100}%`,
                fontSize: `${12 + Math.random() * 18}px`,
                color: "pink",
                animation: `${floatHeart} ${5 + Math.random() * 5}s linear infinite`,
                animationDelay: `${Math.random() * 2}s`,
            }}
        >
            ❤️
        </Box>
    ));

    // Generate confetti
    const confetti = Array.from({ length: 25 }).map((_, i) => (
        <Box
            key={i}
            component="span"
            sx={{
                position: "absolute",
                top: 0,
                left: `${Math.random() * 100}%`,
                width: "8px",
                height: "8px",
                backgroundColor: ["#FFC107", "#FF5252", "#4CAF50", "#2196F3"][
                    Math.floor(Math.random() * 4)
                ],
                borderRadius: "50%",
                animation: `${confettiFall} ${3 + Math.random() * 4}s linear infinite`,
                animationDelay: `${Math.random() * 2}s`,
            }}
        />
    ));

    return (
        <Fade in={visible} timeout={1000}>
            <Box
                sx={{
                    minHeight: "100vh",
                    minWidth: "100vw",
                    backgroundImage: `url(${valentineBackground})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    px: 2,
                    overflow: "hidden",
                    position: "relative",
                }}
            >
                {/* Animated hearts and confetti */}
                {hearts}
                {confetti}

                <Grow in={visible} timeout={800}>
                    <Box
                        sx={{
                            width: { xs: "100%", sm: "75%", md: "50%" },
                            maxWidth: 550,
                            backgroundColor: "rgba(251, 101, 131, 0.95)",
                            borderRadius: 5,
                            boxShadow: "0 12px 40px rgba(0,0,0,0.35)",
                            textAlign: "center",
                            p: { xs: 3, md: 5 },
                            position: "relative",
                            zIndex: 1, // make sure card is above hearts/confetti
                        }}
                    >
                        <Typography
                            sx={{
                                color: "white",
                                fontSize: { xs: "22px", md: "28px" },
                                fontWeight: "bold",
                                mb: 3,
                                letterSpacing: 1,
                            }}
                        >
                            I knew you would say YES! 💕
                        </Typography>

                        <Box
                            component="img"
                            src={kissing}
                            alt="celebration"
                            sx={{
                                width: "70%",
                                maxWidth: 300,
                                borderRadius: 3,
                                boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
                                mb: 4,
                            }}
                        />

                        <Typography
                            sx={{
                                color: "white",
                                fontSize: { xs: "16px", md: "18px" },
                                fontWeight: 500,
                                mt: 3,
                            }}
                        >
                            Time to celebrate love! 🎉💖
                        </Typography>
                    </Box>
                </Grow>
            </Box>
        </Fade>
    );
};

export default ValentineYes;
