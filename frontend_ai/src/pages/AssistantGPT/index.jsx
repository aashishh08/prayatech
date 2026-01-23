import React, { useState, useRef, useEffect } from "react";
import {
  TextField,
  InputAdornment,
  IconButton,
  Box,
  Typography,
  Avatar,
  Button,
  Paper,
  Container,
  alpha,
} from "@mui/material";
import {
  Send,
  SmartToy,
  Person,
  Home,
  TravelExplore,
} from "@mui/icons-material";
import { addPushAssistent, assisstentAsync } from "redux/chatgpt/chatgpt";
import { useDispatch, useSelector } from "react-redux";
import _ from "lodash";
import BarProgress from "components/BarProgress/index";
import { useNavigate } from "react-router-dom";

const AssistantGPT = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const messagesEndRef = useRef(null);

  const [prompt, setPrompt] = useState("");
  const [hasAutoSubmitted, setHasAutoSubmitted] = useState(false);

  const { assisstentLoader, assisstentIn, userLocation } = useSelector(
    (state) => state.Itinerary
  );

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [assisstentIn, assisstentLoader]);

  // Auto-submit query from URL parameter
  useEffect(() => {
    if (!hasAutoSubmitted) {
      const urlParams = new URLSearchParams(window.location.search);
      const queryParam = urlParams.get('q');

      if (queryParam) {
        setPrompt(queryParam);
        setHasAutoSubmitted(true);

        // Auto-submit after a short delay to ensure UI is ready
        setTimeout(() => {
          const _userPrompt = {
            role: "user",
            content: _.startCase(queryParam),
          };
          let _value = _.map(assisstentIn, (item) => item);
          _value = _.reverse(_value);
          dispatch(
            assisstentAsync({
              _old: _value,
              prompt: queryParam,
              ...(userLocation && { location: userLocation }),
            })
          );
          dispatch(addPushAssistent(_userPrompt));
          setPrompt(""); // Clear the input after submission
        }, 500);
      }
    }
  }, [hasAutoSubmitted, assisstentIn, userLocation, dispatch]);

  const handleAssistent = (e) => {
    e.preventDefault();
    if (Boolean(prompt)) {
      const _userPrompt = {
        role: "user",
        content: _.startCase(prompt),
      };
      let _value = _.map(assisstentIn, (item) => item);
      _value = _.reverse(_value);
      dispatch(
        assisstentAsync({
          _old: _value,
          prompt,
          ...(userLocation && { location: userLocation }), // Pass location if available
        })
      );
      dispatch(addPushAssistent(_userPrompt));
      setPrompt("");
    }
  };

  const allMessages = [
    ...assisstentIn,
    {
      role: "assistant",
      content: userLocation
        ? `Hello! 👋 I'm your AI travel assistant focused on ${userLocation}. Ask me anything about attractions, local culture, dining, activities, or travel tips for ${userLocation}!`
        : `Hello! 👋 I'm your AI travel assistant. I have extensive knowledge about destinations worldwide. Ask me anything about travel planning, attractions, local culture, or recommendations!`,
    },
  ];

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        overflow: "hidden",
        background: "linear-gradient(135deg, #0a0e27 0%, #1a1f3a 100%)",
      }}
    >
      {/* Animated Background with Travel Images */}
      <Box
        sx={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 0,
          opacity: 0.15,
          background: `url('https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1920&q=80')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
          filter: "blur(2px)",
          "&::after": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "linear-gradient(135deg, rgba(102, 126, 234, 0.3) 0%, rgba(118, 75, 162, 0.3) 100%)",
          },
        }}
      />

      {/* Header with Premium Design */}
      <Box
        sx={{
          position: "relative",
          zIndex: 10,
          background: "linear-gradient(135deg, rgba(102, 126, 234, 0.95) 0%, rgba(118, 75, 162, 0.95) 100%)",
          backdropFilter: "blur(20px)",
          borderBottom: `1px solid ${alpha("#fff", 0.2)}`,
          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)",
        }}
      >
        <Container maxWidth="lg">
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              py: 2.5,
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Box
                sx={{
                  width: 56,
                  height: 56,
                  borderRadius: "16px",
                  background: alpha("#fff", 0.25),
                  backdropFilter: "blur(10px)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: `2px solid ${alpha("#fff", 0.3)}`,
                  boxShadow: "0 8px 24px rgba(0, 0, 0, 0.2)",
                }}
              >
                <SmartToy sx={{ fontSize: 32, color: "#fff" }} />
              </Box>
              <Box>
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 700, color: "#fff", fontSize: "1.3rem" }}
                >
                  AI Travel Assistant
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    color: alpha("#fff", 0.9),
                    display: "flex",
                    alignItems: "center",
                    gap: 0.5,
                    fontSize: "0.9rem",
                  }}
                >
                  <TravelExplore sx={{ fontSize: 16 }} />
                  {userLocation
                    ? `Focused on ${userLocation}`
                    : "Explore destinations worldwide"}
                </Typography>
              </Box>
            </Box>
            <Button
              variant="outlined"
              startIcon={<Home />}
              onClick={() => navigate("/")}
              sx={{
                color: "#fff",
                borderColor: alpha("#fff", 0.4),
                borderRadius: "12px",
                textTransform: "none",
                fontWeight: 600,
                px: 3,
                py: 1,
                backdropFilter: "blur(10px)",
                background: alpha("#fff", 0.1),
                "&:hover": {
                  borderColor: "#fff",
                  background: alpha("#fff", 0.2),
                },
              }}
            >
              Back to Home
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Chat Container */}
      <Container
        maxWidth="lg"
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          py: 4,
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Messages Area */}
        <Paper
          elevation={24}
          sx={{
            flex: 1,
            background: "linear-gradient(135deg, rgba(30, 33, 57, 0.85) 0%, rgba(26, 31, 58, 0.9) 100%)",
            backdropFilter: "blur(40px)",
            borderRadius: "28px",
            border: `2px solid ${alpha("#fff", 0.15)}`,
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            mb: 3,
            boxShadow: "0 20px 60px rgba(0, 0, 0, 0.4), 0 0 100px rgba(102, 126, 234, 0.1)",
            position: "relative",
            "&::before": {
              content: '""',
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: "4px",
              background: "linear-gradient(90deg, #667eea 0%, #764ba2 50%, #667eea 100%)",
              backgroundSize: "200% 100%",
              animation: "shimmer 3s linear infinite",
            },
            "@keyframes shimmer": {
              "0%": { backgroundPosition: "200% 0" },
              "100%": { backgroundPosition: "-200% 0" },
            },
          }}
        >
          <Box
            sx={{
              flex: 1,
              overflowY: "auto",
              p: 3,
              display: "flex",
              flexDirection: "column-reverse",
              "&::-webkit-scrollbar": {
                width: "8px",
              },
              "&::-webkit-scrollbar-track": {
                background: alpha("#fff", 0.05),
                borderRadius: "4px",
              },
              "&::-webkit-scrollbar-thumb": {
                background: alpha("#fff", 0.2),
                borderRadius: "4px",
                "&:hover": {
                  background: alpha("#fff", 0.3),
                },
              },
            }}
          >
            <div ref={messagesEndRef} />
            {assisstentLoader && (
              <Box sx={{ mb: 2 }}>
                <BarProgress />
              </Box>
            )}
            {_.map(allMessages, (item, index) => {
              const isAssistant = item.role === "assistant";
              return (
                <Box
                  key={index}
                  sx={{
                    display: "flex",
                    gap: 2,
                    mb: 3,
                    alignItems: "flex-start",
                  }}
                >
                  <Avatar
                    sx={{
                      bgcolor: isAssistant
                        ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                        : alpha("#fff", 0.1),
                      width: 48,
                      height: 48,
                      background: isAssistant
                        ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                        : alpha("#fff", 0.1),
                    }}
                  >
                    {isAssistant ? (
                      <SmartToy sx={{ fontSize: 24 }} />
                    ) : (
                      <Person sx={{ fontSize: 24 }} />
                    )}
                  </Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Typography
                      variant="caption"
                      sx={{
                        color: alpha("#fff", 0.5),
                        fontWeight: 600,
                        mb: 0.5,
                        display: "block",
                      }}
                    >
                      {isAssistant ? "AI Assistant" : "You"}
                    </Typography>
                    <Paper
                      elevation={0}
                      sx={{
                        background: isAssistant
                          ? alpha("#667eea", 0.1)
                          : alpha("#fff", 0.05),
                        border: `1px solid ${isAssistant
                          ? alpha("#667eea", 0.3)
                          : alpha("#fff", 0.1)
                          }`,
                        borderRadius: "16px",
                        p: 2,
                      }}
                    >
                      <Typography
                        variant="body1"
                        sx={{
                          color: "#fff",
                          lineHeight: 1.7,
                          whiteSpace: "pre-wrap",
                        }}
                      >
                        {item?.content}
                      </Typography>
                    </Paper>
                  </Box>
                </Box>
              );
            })}
          </Box>
        </Paper>

        {/* Input Area */}
        <Paper
          elevation={24}
          sx={{
            background: alpha("#1e2139", 0.95),
            backdropFilter: "blur(20px)",
            borderRadius: "20px",
            border: `1px solid ${alpha("#fff", 0.1)}`,
            p: 2,
          }}
        >
          <form onSubmit={handleAssistent}>
            <TextField
              placeholder="Ask me anything about travel destinations, planning, or recommendations..."
              fullWidth
              multiline
              maxRows={4}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              sx={{
                "& .MuiOutlinedInput-root": {
                  background: alpha("#fff", 0.05),
                  borderRadius: "12px",
                  color: "#fff",
                  "& fieldset": {
                    border: "none",
                  },
                },
                "& .MuiOutlinedInput-input": {
                  color: "#fff",
                  "&::placeholder": {
                    color: alpha("#fff", 0.5),
                    opacity: 1,
                  },
                },
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <TravelExplore sx={{ color: alpha("#fff", 0.5) }} />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    {Boolean(prompt) && (
                      <IconButton
                        onClick={handleAssistent}
                        type="submit"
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
                        <Send />
                      </IconButton>
                    )}
                  </InputAdornment>
                ),
              }}
            />
          </form>
          <Typography
            variant="caption"
            sx={{
              color: alpha("#fff", 0.4),
              mt: 1,
              display: "block",
              textAlign: "center",
            }}
          >
            Press Enter to send or click the send button
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
};

export default AssistantGPT;
