import React, { useState } from "react";
import {
  Container,
  Typography,
  Box,
  TextField,
  InputAdornment,
  IconButton,
  Grid,
  Chip,
  Paper,
  alpha,
  Button,
} from "@mui/material";
import {
  Search,
  TravelExplore,
  Explore,
  Hiking,
  BeachAccess,
  Business,
  Groups,
  Person,
  Favorite,
  People,
} from "@mui/icons-material";
import ItineraryItem from "components/ItineraryItem";
import _ from "lodash";
import { useDispatch, useSelector } from "react-redux";
import { getItineraryAsync, setUserLocation } from "redux/chatgpt/chatgpt";
import BarProgress from "components/BarProgress/index";
import { useTheme } from "@mui/material/styles";
import { config } from "config/config";

const HomePage = () => {
  const theme = useTheme();
  const dispatch = useDispatch();

  const [itineraryIn, setItineraryIn] = useState({
    location: config.LOCATION,
    days: "2",
  });

  const [trip, setTrip] = useState("");
  const [more, setMore] = useState("");

  const { itineraryLoader, itinerary } = useSelector(
    (state) => state.Itinerary
  );

  const handleSearch = () => {
    // Save the location to Redux for use in assistant
    dispatch(setUserLocation(itineraryIn.location));

    dispatch(
      getItineraryAsync({
        location: itineraryIn.location,
        days: Number(itineraryIn.days),
        ...(trip && { trip: trip }),
        ...(more && { filter: more }),
      })
    );
  };

  const tripTypes = [
    { label: "Couple", icon: <Favorite />, value: "couple" },
    { label: "Family", icon: <Groups />, value: "family" },
    { label: "Solo", icon: <Person />, value: "solo" },
    { label: "Friends", icon: <People />, value: "friends" },
  ];

  const travelStyles = [
    { label: "Adventure", icon: <Hiking />, value: "adventure" },
    { label: "Leisure", icon: <BeachAccess />, value: "leisure" },
    { label: "Business", icon: <Business />, value: "business" },
  ];

  return (
    <Box
      sx={{
        background: "linear-gradient(to bottom, #0a0e27 0%, #1a1f3a 100%)",
        minHeight: "100vh",
        pb: 6,
      }}
    >
      {/* Hero Section */}
      <Box
        sx={{
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          py: { xs: 6, md: 10 },
          position: "relative",
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background:
              "radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)",
          }}
        />
        <Container maxWidth="lg" sx={{ position: "relative" }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 3 }}>
            <Box
              sx={{
                width: 60,
                height: 60,
                borderRadius: "16px",
                background: alpha("#fff", 0.2),
                backdropFilter: "blur(10px)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <TravelExplore sx={{ fontSize: 36, color: "#fff" }} />
            </Box>
            <Typography
              variant="h3"
              sx={{
                fontWeight: 800,
                color: "#fff",
                fontSize: { xs: "1.75rem", md: "3rem" },
              }}
            >
              Plan Your Perfect Journey
            </Typography>
          </Box>
          <Typography
            variant="h6"
            sx={{
              color: alpha("#fff", 0.9),
              fontWeight: 300,
              fontSize: { xs: "1rem", md: "1.25rem" },
              maxWidth: "800px",
              lineHeight: 1.6,
            }}
          >
            Create personalized travel itineraries powered by AI. Discover
            destinations, plan activities, and make unforgettable memories.
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ mt: -4, position: "relative", zIndex: 2 }}>
        {/* Search Card */}
        <Paper
          elevation={24}
          sx={{
            background: alpha("#1e2139", 0.95),
            backdropFilter: "blur(20px)",
            borderRadius: "24px",
            p: { xs: 3, md: 4 },
            border: `1px solid ${alpha("#fff", 0.1)}`,
            mb: 4,
          }}
        >
          {/* Trip Type Selection */}
          <Typography
            variant="subtitle1"
            sx={{
              color: alpha("#fff", 0.7),
              mb: 2,
              fontWeight: 600,
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            <Groups sx={{ fontSize: 20 }} />
            Who's Traveling?
          </Typography>
          <Box sx={{ display: "flex", gap: 1.5, mb: 4, flexWrap: "wrap" }}>
            {tripTypes.map((item) => (
              <Chip
                key={item.value}
                icon={item.icon}
                label={item.label}
                onClick={() => setTrip(trip === item.value ? "" : item.value)}
                sx={{
                  background:
                    trip === item.value
                      ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                      : alpha("#fff", 0.05),
                  color: "#fff",
                  border: `1px solid ${trip === item.value
                    ? "transparent"
                    : alpha("#fff", 0.1)
                    }`,
                  px: 2,
                  py: 2.5,
                  fontSize: "0.95rem",
                  fontWeight: 600,
                  transition: "all 0.3s ease",
                  "&:hover": {
                    background:
                      trip === item.value
                        ? "linear-gradient(135deg, #764ba2 0%, #667eea 100%)"
                        : alpha("#fff", 0.1),
                    transform: "translateY(-2px)",
                  },
                  "& .MuiChip-icon": {
                    color: "#fff",
                  },
                }}
              />
            ))}
          </Box>

          {/* Travel Style Selection */}
          <Typography
            variant="subtitle1"
            sx={{
              color: alpha("#fff", 0.7),
              mb: 2,
              fontWeight: 600,
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            <Explore sx={{ fontSize: 20 }} />
            Travel Style
          </Typography>
          <Box sx={{ display: "flex", gap: 1.5, mb: 4, flexWrap: "wrap" }}>
            {travelStyles.map((item) => (
              <Chip
                key={item.value}
                icon={item.icon}
                label={item.label}
                onClick={() => setMore(more === item.value ? "" : item.value)}
                sx={{
                  background:
                    more === item.value
                      ? "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
                      : alpha("#fff", 0.05),
                  color: "#fff",
                  border: `1px solid ${more === item.value
                    ? "transparent"
                    : alpha("#fff", 0.1)
                    }`,
                  px: 2,
                  py: 2.5,
                  fontSize: "0.95rem",
                  fontWeight: 600,
                  transition: "all 0.3s ease",
                  "&:hover": {
                    background:
                      more === item.value
                        ? "linear-gradient(135deg, #f5576c 0%, #f093fb 100%)"
                        : alpha("#fff", 0.1),
                    transform: "translateY(-2px)",
                  },
                  "& .MuiChip-icon": {
                    color: "#fff",
                  },
                }}
              />
            ))}
          </Box>

          {/* Location and Days Input */}
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <TextField
                placeholder={`Where do you want to go? (e.g., ${config.LOCATION})`}
                fullWidth
                value={itineraryIn.location}
                onChange={(e) =>
                  setItineraryIn({
                    ...itineraryIn,
                    location: e.target.value,
                  })
                }
                sx={{
                  "& .MuiOutlinedInput-root": {
                    background: alpha("#fff", 0.05),
                    borderRadius: "12px",
                    color: "#fff",
                    "& fieldset": {
                      borderColor: alpha("#fff", 0.1),
                    },
                    "&:hover fieldset": {
                      borderColor: alpha("#fff", 0.2),
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#667eea",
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
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                placeholder="How many days? (e.g., 2)"
                fullWidth
                value={itineraryIn.days}
                onChange={(e) => {
                  const value = e.target.value;
                  if (/^\d*$/.test(value)) {
                    setItineraryIn({
                      ...itineraryIn,
                      days: value,
                    });
                  }
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    background: alpha("#fff", 0.05),
                    borderRadius: "12px",
                    color: "#fff",
                    "& fieldset": {
                      borderColor: alpha("#fff", 0.1),
                    },
                    "&:hover fieldset": {
                      borderColor: alpha("#fff", 0.2),
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#667eea",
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
                  endAdornment: (
                    <InputAdornment position="end">
                      {_.every(itineraryIn, (value) => !_.isEmpty(value)) && (
                        <IconButton
                          onClick={handleSearch}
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
                          <Search />
                        </IconButton>
                      )}
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
          </Grid>

          {_.every(itineraryIn, (value) => !_.isEmpty(value)) && (
            <Box sx={{ mt: 3, display: "flex", justifyContent: "center" }}>
              <Button
                variant="contained"
                size="large"
                onClick={handleSearch}
                startIcon={<Search />}
                sx={{
                  background:
                    "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  borderRadius: "12px",
                  px: 6,
                  py: 1.5,
                  fontSize: "1.1rem",
                  textTransform: "none",
                  fontWeight: 600,
                  boxShadow: "0 12px 48px rgba(102, 126, 234, 0.4)",
                  "&:hover": {
                    background:
                      "linear-gradient(135deg, #764ba2 0%, #667eea 100%)",
                    transform: "translateY(-2px)",
                    boxShadow: "0 16px 64px rgba(102, 126, 234, 0.5)",
                  },
                  transition: "all 0.3s ease",
                }}
              >
                Generate Itinerary
              </Button>
            </Box>
          )}
        </Paper>

        {/* Results Section */}
        {itineraryLoader ? (
          <Paper
            elevation={12}
            sx={{
              background: alpha("#1e2139", 0.95),
              backdropFilter: "blur(20px)",
              borderRadius: "24px",
              p: 4,
              border: `1px solid ${alpha("#fff", 0.1)}`,
            }}
          >
            <BarProgress />
          </Paper>
        ) : (
          <ItineraryItem {...{ itinerary }} />
        )}
      </Container>
    </Box>
  );
};

export default HomePage;
