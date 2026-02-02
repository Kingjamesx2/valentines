import React, { useEffect, useState } from "react";
import {
    Box,
    Typography,
    Button,
    Stack,
    Fade,
    Grow,
    keyframes,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import valentineBackground from "../../image/valentineBackground.jpg";
import frogLove from "../../image/Heart Love GIF.gif";

// 💓 Pulse animation for "No"
const pulse = keyframes`
  0% { transform: scale(1); }
  50% { transform: scale(1.15); }
  100% { transform: scale(1); }
`;

// 💖 Floating hearts animation
const floatHeart = keyframes`
  0% { transform: translateY(0) rotate(0deg); opacity: 1; }
  100% { transform: translateY(-120vh) rotate(360deg); opacity: 0; }
`;

// 🎉 Confetti animation
const confettiFall = keyframes`
  0% { transform: translateY(-10px) rotate(0deg); opacity: 1; }
  100% { transform: translateY(100vh) rotate(360deg); opacity: 0; }
`;

const noMessages = [
    "No 😭",
    "You don't love me 💔",
    "Try again 😢",
    "That really hurt...",
    "Wow. Just wow.",
    "I made this for you 😔",
    "Are you SURE?",
    "This is getting awkward...",
    "Please say yes 🥺",
    "Okay now you're just being mean 💀",
];

export const Valentine: React.FC = () => {
    const [visible, setVisible] = useState(false);
    const [noIndex, setNoIndex] = useState(0);
    const [noClicks, setNoClicks] = useState(0);
    const [yesClicked, setYesClicked] = useState(false); // Trigger explosion
    const navigate = useNavigate();

    useEffect(() => {
        setVisible(true);
    }, []);

    const handleClickNo = () => {
        setNoIndex((prev) => (prev + 1) % 10);
        setNoClicks((prev) => prev + 1);
    };

    const handleClickYes = () => {
        setYesClicked(true);

        // Wait for explosion animation to finish
        setTimeout(() => navigate("/yes"), 1000);
    };

    const yesScale = 1 + noClicks * 0.15;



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
        <Fade in={visible} timeout={800}>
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
                {/* Floating hearts + confetti */}
                {hearts}
                {confetti}

                <Grow in={visible} timeout={600}>
                    <Box
                        sx={{
                            width: { xs: "100%", sm: "70%", md: "45%" },
                            maxWidth: 500,
                            backgroundColor: "rgb(251, 101, 131)",
                            borderRadius: 4,
                            boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
                            textAlign: "center",
                            p: 4,
                            position: "relative",
                            zIndex: 1,
                        }}
                    >
                        <Typography
                            sx={{
                                color: "white",
                                fontSize: { xs: "20px", md: "26px" },
                                fontWeight: "bold",
                                mb: 2,
                            }}
                        >
                            Will you be my Valentine? 💗
                        </Typography>

                        <Box
                            component="img"
                            src={frogLove}
                            alt="heart love"
                            sx={{
                                width: "60%",
                                maxWidth: 250,
                                mb: 3,
                            }}
                        />

                        <Stack spacing={2} alignItems="center">
                            {/* YES BUTTON */}
                            <Button
                                variant="contained"
                                onClick={handleClickYes}
                                sx={{
                                    backgroundColor: "green",
                                    borderRadius: 3,
                                    fontSize: "16px",
                                    zIndex: 2,
                                    cursor: "pointer",
                                    transform: yesClicked
                                        ? "scale(50)" // explode across screen
                                        : `scale(${yesScale})`,
                                    position: yesClicked ? "fixed" : "relative", // fixed to cover viewport
                                    top: yesClicked ? "50%" : "auto",
                                    left: yesClicked ? "50%" : "auto",
                                    translate: yesClicked ? "-50%, -50%" : "none",
                                    transition: "transform 1s ease-in-out",
                                    "&:hover": {
                                        backgroundColor: "#1b5e20",
                                    },
                                }}
                            >
                                YES 💕
                            </Button>

                            {/* NO BUTTON */}
                            <Button
                                key={noIndex}
                                variant="contained"
                                onClick={handleClickNo}
                                sx={{
                                    backgroundColor: "red",
                                    borderRadius: 3,
                                    fontSize: "16px",
                                    animation: `${pulse} ${Math.max(0.3, 0.6 - noIndex * 0.05)}s ease-in-out`,
                                    "&:hover": {
                                        backgroundColor: "#b71c1c",
                                    },
                                }}
                            >
                                {noMessages[noIndex]}
                            </Button>
                        </Stack>
                    </Box>
                </Grow>
            </Box>
        </Fade>
    );
};

export default Valentine;
