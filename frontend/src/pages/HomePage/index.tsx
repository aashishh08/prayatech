import {
  Box,
  Button,
  Container,
  Grid,
  Typography,
  Card,
  CardContent,
  IconButton,
  alpha,
  TextField,
  InputAdornment,
} from "@mui/material";
import {
  Explore,
  TravelExplore,
  AutoAwesome,
  ArrowForward,
  Login,
  Menu,
  Search,
} from "@mui/icons-material";
import React, { useState } from "react";


interface HomePageProps {}

const HomePage: React.FC<HomePageProps> = ({}) => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [leadForm, setLeadForm] = useState({
    name: "",
    email: "",
    phone: "",
    destination: "",
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const features = [
    {
      icon: <TravelExplore sx={{ fontSize: 48 }} />,
      title: "Smart Destination Discovery",
      description:
        "Explore curated destinations powered by intelligent recommendations tailored to your preferences and travel style.",
      gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    },
    {
      icon: <AutoAwesome sx={{ fontSize: 48 }} />,
      title: "AI-Powered Itineraries",
      description:
        "Generate personalized travel plans in seconds with our advanced AI that understands your interests and budget.",
      gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    },
    {
      icon: <Explore sx={{ fontSize: 48 }} />,
      title: "Immersive Experiences",
      description:
        "Discover authentic local experiences, hidden gems, and cultural insights that make your journey unforgettable.",
      gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    },
  ];

    const destinations = [
    {
      name: "Santorini, Greece",
      image:
        "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=1200&q=90",
      description: "White-washed villages & azure waters",
    },
    {
      name: "Swiss Alps",
      image:
        "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=1200&q=90",
      description: "Majestic peaks & pristine nature",
    },
    {
      name: "Kyoto, Japan",
      image:
        "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1200&q=90",
      description: "Ancient temples & cherry blossoms",
    },
    {
      name: "Dubai, UAE",
      image:
        "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1200&q=90",
      description: "Futuristic skyline & luxury",
    },
    {
      name: "Maldives",
      image:
        "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1200&q=90",
      description: "Overwater villas & coral reefs",
    },
    {
      name: "Paris, France",
      image:
        "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1200&q=90",
      description: "Romance & iconic landmarks",
    },
    {
      name: "Bali, Indonesia",
      image:
        "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1200&q=90",
      description: "Rice terraces & spiritual culture",
    },
    {
      name: "New York City",
      image:
        "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=1200&q=90",
      description: "Urban energy & endless possibilities",
    },
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Redirect to assistant page with query parameter
      const encodedQuery = encodeURIComponent(searchQuery.trim());
      window.open(`http://localhost:3001/assistant?q=${encodedQuery}`, "_blank");
    }
  };

  const handleLeadFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the data to your backend
    console.log("Lead form submitted:", leadForm);
    setFormSubmitted(true);
    // Reset form after 3 seconds
    setTimeout(() => {
      setFormSubmitted(false);
      setLeadForm({ name: "", email: "", phone: "", destination: "" });
    }, 3000);
  };

  const handleLeadFormChange = (field: string, value: string) => {
    setLeadForm((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <Box
      sx={{
        background: "linear-gradient(to bottom, #0a0e27 0%, #1a1f3a 100%)",
        minHeight: "100vh",
        color: "#fff",
        overflow: "hidden",
      }}
    >
      {/* Navigation */}
      <Box
        sx={{
          position: "sticky",
          top: 0,
          zIndex: 1000,
          backdropFilter: "blur(20px)",
          background: alpha("#0a0e27", 0.8),
          borderBottom: `1px solid ${alpha("#fff", 0.1)}`,
        }}
      >
        <Container maxWidth="xl">
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              py: 2,
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: "12px",
                  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <TravelExplore sx={{ color: "#fff" }} />
              </Box>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 700,
                  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  display: { xs: "none", sm: "block" },
                }}
              >
                TravelAI
              </Typography>
            </Box>

            <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
              <Button
                variant="text"
                sx={{
                  color: "#fff",
                  display: { xs: "none", md: "flex" },
                  "&:hover": { background: alpha("#fff", 0.1) },
                }}
              >
                Features
              </Button>
              <Button
                variant="text"
                sx={{
                  color: "#fff",
                  display: { xs: "none", md: "flex" },
                  "&:hover": { background: alpha("#fff", 0.1) },
                }}
              >
                Destinations
              </Button>
              <Button
                variant="contained"
                startIcon={<Login />}
                onClick={() => window.open("http://localhost:3001", "_blank")}
                sx={{
                  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  borderRadius: "12px",
                  px: 3,
                  py: 1,
                  textTransform: "none",
                  fontWeight: 600,
                  boxShadow: "0 8px 32px rgba(102, 126, 234, 0.3)",
                  "&:hover": {
                    background: "linear-gradient(135deg, #764ba2 0%, #667eea 100%)",
                    boxShadow: "0 12px 48px rgba(102, 126, 234, 0.4)",
                  },
                }}
              >
                Get Started
              </Button>
              <IconButton
                sx={{
                  display: { xs: "flex", md: "none" },
                  color: "#fff",
                }}
              >
                <Menu />
              </IconButton>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Hero Section */}
      <Container maxWidth="xl">
        <Box
          sx={{
            pt: { xs: 8, md: 16 },
            pb: { xs: 8, md: 12 },
            textAlign: "center",
          }}
        >
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: "2.5rem", md: "4.5rem", lg: "6rem" },
              fontWeight: 800,
              mb: 3,
              background: "linear-gradient(135deg, #fff 0%, #a8b5ff 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
            }}
          >
            Your Journey
            <br />
            Starts Here
          </Typography>

          <Typography
            variant="h5"
            sx={{
              fontSize: { xs: "1rem", md: "1.5rem" },
              color: alpha("#fff", 0.7),
              mb: 4,
              maxWidth: "800px",
              mx: "auto",
              fontWeight: 300,
              lineHeight: 1.6,
            }}
          >
            Experience the future of travel planning with AI-powered
            recommendations, personalized itineraries, and seamless booking.
          </Typography>

          {/* Search Bar */}
          <Box
            component="form"
            onSubmit={handleSearchSubmit}
            sx={{
              maxWidth: "700px",
              mx: "auto",
              mb: 6,
            }}
          >
            <TextField
              fullWidth
              placeholder="Ask me anything about travel... (e.g., 'Best places to visit in Paris')"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              sx={{
                "& .MuiOutlinedInput-root": {
                  background: alpha("#fff", 0.1),
                  backdropFilter: "blur(20px)",
                  borderRadius: "20px",
                  fontSize: "1.1rem",
                  py: 1,
                  "& fieldset": {
                    borderColor: alpha("#fff", 0.2),
                    borderWidth: "2px",
                  },
                  "&:hover fieldset": {
                    borderColor: alpha("#fff", 0.3),
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#667eea",
                    borderWidth: "2px",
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
                    <Search sx={{ color: alpha("#fff", 0.5), fontSize: 28 }} />
                  </InputAdornment>
                ),
                endAdornment: searchQuery && (
                  <InputAdornment position="end">
                    <IconButton
                      type="submit"
                      sx={{
                        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                        color: "#fff",
                        "&:hover": {
                          background: "linear-gradient(135deg, #764ba2 0%, #667eea 100%)",
                        },
                      }}
                    >
                      <ArrowForward />
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
            <Typography
              variant="caption"
              sx={{
                color: alpha("#fff", 0.4),
                mt: 1,
                display: "block",
              }}
            >
              Press Enter or click the arrow to ask our AI assistant
            </Typography>
          </Box>

          <Box
            sx={{
              display: "flex",
              gap: 3,
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Button
              variant="contained"
              size="large"
              endIcon={<ArrowForward />}
              onClick={() => window.open("http://localhost:3001", "_blank")}
              sx={{
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                borderRadius: "16px",
                px: 5,
                py: 2,
                fontSize: "1.1rem",
                textTransform: "none",
                fontWeight: 600,
                boxShadow: "0 12px 48px rgba(102, 126, 234, 0.4)",
                "&:hover": {
                  background: "linear-gradient(135deg, #764ba2 0%, #667eea 100%)",
                  transform: "translateY(-2px)",
                  boxShadow: "0 16px 64px rgba(102, 126, 234, 0.5)",
                },
                transition: "all 0.3s ease",
              }}
            >
              Start Planning
            </Button>
            <Button
              variant="outlined"
              size="large"
              sx={{
                borderColor: alpha("#fff", 0.3),
                color: "#fff",
                borderRadius: "16px",
                px: 5,
                py: 2,
                fontSize: "1.1rem",
                textTransform: "none",
                fontWeight: 600,
                "&:hover": {
                  borderColor: "#fff",
                  background: alpha("#fff", 0.1),
                },
              }}
            >
              Explore Destinations
            </Button>
          </Box>
        </Box>

        {/* Features Section */}
        <Box sx={{ py: { xs: 8, md: 12 } }}>
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: "2rem", md: "3.5rem" },
              fontWeight: 700,
              mb: 2,
              textAlign: "center",
            }}
          >
            Why Choose Us
          </Typography>
          <Typography
            variant="body1"
            sx={{
              fontSize: { xs: "1rem", md: "1.25rem" },
              color: alpha("#fff", 0.6),
              mb: 8,
              textAlign: "center",
              maxWidth: "600px",
              mx: "auto",
            }}
          >
            Cutting-edge technology meets personalized service
          </Typography>

          <Grid container spacing={4}>
            {features.map((feature, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Card
                  onMouseEnter={() => setHoveredCard(index)}
                  onMouseLeave={() => setHoveredCard(null)}
                  sx={{
                    height: "100%",
                    background:
                      hoveredCard === index
                        ? alpha("#fff", 0.1)
                        : alpha("#fff", 0.05),
                    backdropFilter: "blur(20px)",
                    border: `1px solid ${alpha("#fff", hoveredCard === index ? 0.2 : 0.1)}`,
                    borderRadius: "24px",
                    transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                    transform:
                      hoveredCard === index
                        ? "translateY(-12px)"
                        : "translateY(0)",
                    boxShadow:
                      hoveredCard === index
                        ? "0 24px 64px rgba(0, 0, 0, 0.4)"
                        : "0 8px 32px rgba(0, 0, 0, 0.2)",
                    cursor: "pointer",
                  }}
                >
                  <CardContent sx={{ p: 4 }}>
                    <Box
                      sx={{
                        width: 80,
                        height: 80,
                        borderRadius: "20px",
                        background: feature.gradient,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        mb: 3,
                        transition: "all 0.4s ease",
                        transform:
                          hoveredCard === index ? "scale(1.1)" : "scale(1)",
                      }}
                    >
                      {React.cloneElement(feature.icon, { sx: { color: "#fff" } })}
                    </Box>
                    <Typography
                      variant="h5"
                      sx={{
                        fontWeight: 700,
                        mb: 2,
                        color: "#fff",
                      }}
                    >
                      {feature.title}
                    </Typography>
                    <Typography
                      variant="body1"
                      sx={{
                        color: alpha("#fff", 0.7),
                        lineHeight: 1.8,
                      }}
                    >
                      {feature.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Destinations Section */}
        <Box sx={{ py: { xs: 8, md: 12 } }}>
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: "2rem", md: "3.5rem" },
              fontWeight: 700,
              mb: 2,
              textAlign: "center",
            }}
          >
            Popular Destinations
          </Typography>
          <Typography
            variant="body1"
            sx={{
              fontSize: { xs: "1rem", md: "1.25rem" },
              color: alpha("#fff", 0.6),
              mb: 8,
              textAlign: "center",
              maxWidth: "600px",
              mx: "auto",
            }}
          >
            Discover breathtaking locations around the world
          </Typography>

          <Grid container spacing={3}>
            {destinations.map((destination, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Box
                  sx={{
                    position: "relative",
                    borderRadius: "24px",
                    overflow: "hidden",
                    height: 400,
                    cursor: "pointer",
                    transition: "all 0.4s ease",
                    "&:hover": {
                      transform: "scale(1.05)",
                      "& .overlay": {
                        background:
                          "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.3) 100%)",
                      },
                      "& .content": {
                        transform: "translateY(-10px)",
                      },
                    },
                  }}
                >
                  <Box
                    component="img"
                    src={destination.image}
                    alt={destination.name}
                    sx={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                  <Box
                    className="overlay"
                    sx={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      background:
                        "linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.2) 100%)",
                      transition: "all 0.4s ease",
                    }}
                  />
                  <Box
                    className="content"
                    sx={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      right: 0,
                      p: 3,
                      transition: "all 0.4s ease",
                    }}
                  >
                    <Typography
                      variant="h5"
                      sx={{
                        fontWeight: 700,
                        mb: 1,
                        color: "#fff",
                      }}
                    >
                      {destination.name}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        color: alpha("#fff", 0.8),
                      }}
                    >
                      {destination.description}
                    </Typography>
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Lead Capture Form Section */}
        <Box sx={{ py: { xs: 8, md: 12 } }}>
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: "2rem", md: "3.5rem" },
              fontWeight: 700,
              mb: 2,
              textAlign: "center",
            }}
          >
            Plan Your Dream Trip
          </Typography>
          <Typography
            variant="body1"
            sx={{
              fontSize: { xs: "1rem", md: "1.25rem" },
              color: alpha("#fff", 0.6),
              mb: 6,
              textAlign: "center",
              maxWidth: "600px",
              mx: "auto",
            }}
          >
            Share your details and let our AI create a personalized itinerary just for you
          </Typography>

          <Box
            component="form"
            onSubmit={handleLeadFormSubmit}
            sx={{
              maxWidth: "700px",
              mx: "auto",
              background: `linear-gradient(135deg, ${alpha("#fff", 0.08)} 0%, ${alpha("#fff", 0.04)} 100%)`,
              backdropFilter: "blur(20px)",
              borderRadius: "32px",
              p: { xs: 4, md: 6 },
              border: `2px solid ${alpha("#fff", 0.1)}`,
              boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)",
              position: "relative",
              overflow: "hidden",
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
            {formSubmitted ? (
              <Box sx={{ textAlign: "center", py: 4 }}>
                <Typography
                  variant="h4"
                  sx={{
                    color: "#4ade80",
                    mb: 2,
                    fontWeight: 700,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 2,
                  }}
                >
                  <TravelExplore sx={{ fontSize: 48 }} />
                  Thank You!
                </Typography>
                <Typography
                  variant="body1"
                  sx={{ color: alpha("#fff", 0.8), fontSize: "1.1rem" }}
                >
                  We'll get back to you soon with an amazing itinerary! ✈️
                </Typography>
              </Box>
            ) : (
              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    required
                    label="Your Name"
                    value={leadForm.name}
                    onChange={(e) => handleLeadFormChange("name", e.target.value)}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        background: alpha("#fff", 0.05),
                        borderRadius: "16px",
                        "& fieldset": {
                          borderColor: alpha("#fff", 0.2),
                        },
                        "&:hover fieldset": {
                          borderColor: alpha("#fff", 0.3),
                        },
                        "&.Mui-focused fieldset": {
                          borderColor: "#667eea",
                        },
                      },
                      "& .MuiInputLabel-root": {
                        color: alpha("#fff", 0.6),
                      },
                      "& .MuiOutlinedInput-input": {
                        color: "#fff",
                      },
                    }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    required
                    type="email"
                    label="Email Address"
                    value={leadForm.email}
                    onChange={(e) => handleLeadFormChange("email", e.target.value)}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        background: alpha("#fff", 0.05),
                        borderRadius: "16px",
                        "& fieldset": {
                          borderColor: alpha("#fff", 0.2),
                        },
                        "&:hover fieldset": {
                          borderColor: alpha("#fff", 0.3),
                        },
                        "&.Mui-focused fieldset": {
                          borderColor: "#667eea",
                        },
                      },
                      "& .MuiInputLabel-root": {
                        color: alpha("#fff", 0.6),
                      },
                      "& .MuiOutlinedInput-input": {
                        color: "#fff",
                      },
                    }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    required
                    type="tel"
                    label="Phone Number"
                    value={leadForm.phone}
                    onChange={(e) => handleLeadFormChange("phone", e.target.value)}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        background: alpha("#fff", 0.05),
                        borderRadius: "16px",
                        "& fieldset": {
                          borderColor: alpha("#fff", 0.2),
                        },
                        "&:hover fieldset": {
                          borderColor: alpha("#fff", 0.3),
                        },
                        "&.Mui-focused fieldset": {
                          borderColor: "#667eea",
                        },
                      },
                      "& .MuiInputLabel-root": {
                        color: alpha("#fff", 0.6),
                      },
                      "& .MuiOutlinedInput-input": {
                        color: "#fff",
                      },
                    }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    required
                    label="Dream Destination"
                    value={leadForm.destination}
                    onChange={(e) => handleLeadFormChange("destination", e.target.value)}
                    placeholder="e.g., Paris, Tokyo, Bali"
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        background: alpha("#fff", 0.05),
                        borderRadius: "16px",
                        "& fieldset": {
                          borderColor: alpha("#fff", 0.2),
                        },
                        "&:hover fieldset": {
                          borderColor: alpha("#fff", 0.3),
                        },
                        "&.Mui-focused fieldset": {
                          borderColor: "#667eea",
                        },
                      },
                      "& .MuiInputLabel-root": {
                        color: alpha("#fff", 0.6),
                      },
                      "& .MuiOutlinedInput-input": {
                        color: "#fff",
                      },
                    }}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    fullWidth
                    endIcon={<ArrowForward />}
                    sx={{
                      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                      borderRadius: "16px",
                      py: 2,
                      fontSize: "1.1rem",
                      textTransform: "none",
                      fontWeight: 700,
                      boxShadow: "0 12px 48px rgba(102, 126, 234, 0.4)",
                      "&:hover": {
                        background: "linear-gradient(135deg, #764ba2 0%, #667eea 100%)",
                        transform: "translateY(-2px)",
                        boxShadow: "0 16px 64px rgba(102, 126, 234, 0.5)",
                      },
                      transition: "all 0.3s ease",
                    }}
                  >
                    Get My Free Itinerary
                  </Button>
                </Grid>
                <Grid item xs={12}>
                  <Typography
                    variant="caption"
                    sx={{
                      color: alpha("#fff", 0.5),
                      textAlign: "center",
                      display: "block",
                    }}
                  >
                    🔒 Your information is safe and will never be shared
                  </Typography>
                </Grid>
              </Grid>
            )}
          </Box>
        </Box>

        {/* CTA Section */}
        <Box
          sx={{
            py: { xs: 8, md: 12 },
            textAlign: "center",
          }}
        >
          <Box
            sx={{
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              borderRadius: "32px",
              p: { xs: 6, md: 10 },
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
            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: "2rem", md: "3.5rem" },
                fontWeight: 800,
                mb: 3,
                position: "relative",
              }}
            >
              Ready to Explore?
            </Typography>
            <Typography
              variant="h6"
              sx={{
                fontSize: { xs: "1rem", md: "1.5rem" },
                mb: 5,
                opacity: 0.9,
                position: "relative",
                maxWidth: "700px",
                mx: "auto",
              }}
            >
              Join thousands of travelers who trust us to plan their perfect
              journey
            </Typography>
            <Button
              variant="contained"
              size="large"
              endIcon={<ArrowForward />}
              onClick={() => window.open("http://localhost:3001", "_blank")}
              sx={{
                background: "#fff",
                color: "#667eea",
                borderRadius: "16px",
                px: 6,
                py: 2,
                fontSize: "1.2rem",
                textTransform: "none",
                fontWeight: 700,
                position: "relative",
                boxShadow: "0 12px 48px rgba(0, 0, 0, 0.3)",
                "&:hover": {
                  background: "#f0f0f0",
                  transform: "translateY(-4px)",
                  boxShadow: "0 16px 64px rgba(0, 0, 0, 0.4)",
                },
                transition: "all 0.3s ease",
              }}
            >
              Start Your Journey
            </Button>
          </Box>
        </Box>
      </Container>

      {/* Footer */}
      <Box
        sx={{
          borderTop: `1px solid ${alpha("#fff", 0.1)}`,
          py: 6,
          mt: 8,
        }}
      >
        <Container maxWidth="xl">
          <Grid container spacing={4}>
            <Grid item xs={12} md={4}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}>
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: "12px",
                    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <TravelExplore sx={{ color: "#fff" }} />
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  TravelAI
                </Typography>
              </Box>
              <Typography
                variant="body2"
                sx={{ color: alpha("#fff", 0.6), lineHeight: 1.8 }}
              >
                Transforming the way you discover and experience the world
                through intelligent travel solutions.
              </Typography>
            </Grid>
            <Grid item xs={12} md={8}>
              <Grid container spacing={4}>
                <Grid item xs={6} md={3}>
                  <Typography
                    variant="subtitle2"
                    sx={{ fontWeight: 700, mb: 2 }}
                  >
                    Product
                  </Typography>
                  <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                    <Typography
                      variant="body2"
                      sx={{ color: alpha("#fff", 0.6), cursor: "pointer" }}
                    >
                      Features
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ color: alpha("#fff", 0.6), cursor: "pointer" }}
                    >
                      Pricing
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ color: alpha("#fff", 0.6), cursor: "pointer" }}
                    >
                      API
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={6} md={3}>
                  <Typography
                    variant="subtitle2"
                    sx={{ fontWeight: 700, mb: 2 }}
                  >
                    Company
                  </Typography>
                  <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                    <Typography
                      variant="body2"
                      sx={{ color: alpha("#fff", 0.6), cursor: "pointer" }}
                    >
                      About
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ color: alpha("#fff", 0.6), cursor: "pointer" }}
                    >
                      Blog
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ color: alpha("#fff", 0.6), cursor: "pointer" }}
                    >
                      Careers
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={6} md={3}>
                  <Typography
                    variant="subtitle2"
                    sx={{ fontWeight: 700, mb: 2 }}
                  >
                    Resources
                  </Typography>
                  <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                    <Typography
                      variant="body2"
                      sx={{ color: alpha("#fff", 0.6), cursor: "pointer" }}
                    >
                      Documentation
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ color: alpha("#fff", 0.6), cursor: "pointer" }}
                    >
                      Help Center
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ color: alpha("#fff", 0.6), cursor: "pointer" }}
                    >
                      Community
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={6} md={3}>
                  <Typography
                    variant="subtitle2"
                    sx={{ fontWeight: 700, mb: 2 }}
                  >
                    Legal
                  </Typography>
                  <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                    <Typography
                      variant="body2"
                      sx={{ color: alpha("#fff", 0.6), cursor: "pointer" }}
                    >
                      Privacy
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ color: alpha("#fff", 0.6), cursor: "pointer" }}
                    >
                      Terms
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ color: alpha("#fff", 0.6), cursor: "pointer" }}
                    >
                      Security
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
          <Box
            sx={{
              borderTop: `1px solid ${alpha("#fff", 0.1)}`,
              mt: 6,
              pt: 4,
              textAlign: "center",
            }}
          >
            <Typography variant="body2" sx={{ color: alpha("#fff", 0.5) }}>
              © 2026 TravelAI. All rights reserved.
            </Typography>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default HomePage;
