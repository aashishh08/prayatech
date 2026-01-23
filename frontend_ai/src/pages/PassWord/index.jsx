import React, { useState } from "react";
import {
  Container,
  TextField,
  InputAdornment,
  IconButton,
  Box,
  Typography,
  Paper,
  alpha,
} from "@mui/material";
import { Lock, LockOpen, TravelExplore } from "@mui/icons-material";
import { encrypt } from "utils/cryptojs";

const PassWord = () => {
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  let password_original = "vartik@travel_item";

  const handlePassword = () => {
    if (password_original === password) {
      localStorage.setItem("item", encrypt(password_original));
      window.location.reload(false);
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handlePassword();
    }
  };

  return (
    <Box
      sx={{
        background: "linear-gradient(to bottom, #0a0e27 0%, #1a1f3a 100%)",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background decoration */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background:
            "radial-gradient(circle at 50% 50%, rgba(102, 126, 234, 0.1) 0%, transparent 50%)",
        }}
      />

      <Container maxWidth="sm" sx={{ position: "relative", zIndex: 1 }}>
        <Paper
          elevation={24}
          sx={{
            background: alpha("#1e2139", 0.95),
            backdropFilter: "blur(20px)",
            borderRadius: "32px",
            p: { xs: 4, md: 6 },
            border: `1px solid ${alpha("#fff", 0.1)}`,
            textAlign: "center",
          }}
        >
          {/* Logo/Icon */}
          <Box
            sx={{
              width: 80,
              height: 80,
              borderRadius: "20px",
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 24px",
            }}
          >
            <TravelExplore sx={{ fontSize: 48, color: "#fff" }} />
          </Box>

          {/* Title */}
          <Typography
            variant="h4"
            sx={{
              color: "#fff",
              fontWeight: 800,
              mb: 1,
              background: "linear-gradient(135deg, #fff 0%, #a8b5ff 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Welcome Back
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: alpha("#fff", 0.6),
              mb: 4,
            }}
          >
            Enter your password to access the travel planner
          </Typography>

          {/* Password Input */}
          <TextField
            placeholder="Enter password"
            fullWidth
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyPress={handleKeyPress}
            error={error}
            helperText={error ? "Incorrect password. Please try again." : ""}
            sx={{
              "& .MuiOutlinedInput-root": {
                background: alpha("#fff", 0.05),
                borderRadius: "16px",
                color: "#fff",
                "& fieldset": {
                  borderColor: error
                    ? "#f44336"
                    : alpha("#fff", 0.1),
                },
                "&:hover fieldset": {
                  borderColor: error
                    ? "#f44336"
                    : alpha("#fff", 0.2),
                },
                "&.Mui-focused fieldset": {
                  borderColor: error ? "#f44336" : "#667eea",
                },
              },
              "& .MuiOutlinedInput-input": {
                color: "#fff",
                py: 2,
                "&::placeholder": {
                  color: alpha("#fff", 0.5),
                  opacity: 1,
                },
              },
              "& .MuiFormHelperText-root": {
                color: "#f44336",
                mt: 1,
              },
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Lock sx={{ color: alpha("#fff", 0.5) }} />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={handlePassword}
                    sx={{
                      background:
                        "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                      color: "#fff",
                      "&:hover": {
                        background:
                          "linear-gradient(135deg, #764ba2 0%, #667eea 100%)",
                      },
                    }}
                  >
                    <LockOpen />
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          <Typography
            variant="caption"
            sx={{
              color: alpha("#fff", 0.4),
              mt: 3,
              display: "block",
            }}
          >
            Press Enter or click the unlock button to continue
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
};

export default PassWord;
