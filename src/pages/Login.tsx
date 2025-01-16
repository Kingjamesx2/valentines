import React, { useState } from "react";
import {
  Container,
  CssBaseline,
  Box,
  Button,
  TextField,
  Typography,
} from "@mui/material";
import background1 from "./../image/background1.jpg"


export const Login: React.FC = () => {

  return (
    <Box
      sx={{
        backgroundImage: `url(${background1})`, // Use the imported variable
        backgroundSize: "cover", // Adjust background size
        backgroundRepeat: "no-repeat",
        backgroundColor: "#59bdff",
        minHeight: "100vh",
        minWidth: "100vw",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Container
        component="main"
        maxWidth="xs"
        sx={{
          backgroundColor: "#fff",
          borderRadius: "5%",
          padding: "3%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <CssBaseline />
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >


          <TextField
            sx={{ mb: 2, mt: "-7%", width: "100%" }}
            id="outlined-textarea"
            label="Username"
            placeholder=""
            multiline
          // value={username}
          // onChange={(e) =>
          // dispatch(setAuthData({ username: e.target.value }))
          // }
          />

          <TextField
            sx={{ mb: 2, width: "100%" }}
            id="password"
            label="Password"
            placeholder=""
            type="password"
            multiline={false}
          // value={password}
          // onChange={(e) => setPassword(e.target.value)}
          />



          <Button
            sx={{
              width: "50%",
              backgroundColor: "#6C3777",
              color: "white",
              borderRadius: "20px",
              mb: "-5%",
            }}
          >
            Login
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default Login;