import React from "react";
import { Typography, Box, Paper, alpha } from "@mui/material";
import AccordionCustom from "components/AccordionCustom";
import { LocationOn } from "@mui/icons-material";

const ItineraryItem = ({ itinerary }) => {
  return (
    Boolean(itinerary?._extract) && (
      <Paper
        elevation={24}
        sx={{
          background: alpha("#1e2139", 0.95),
          backdropFilter: "blur(20px)",
          borderRadius: "24px",
          p: { xs: 3, md: 4 },
          border: `1px solid ${alpha("#fff", 0.1)}`,
        }}
      >
        {/* Header */}
        <Box
          sx={{
            mb: 4,
            pb: 3,
            borderBottom: `1px solid ${alpha("#fff", 0.1)}`,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2 }}>
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: "12px",
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <LocationOn sx={{ color: "#fff", fontSize: 28 }} />
            </Box>
            <Typography
              variant="h4"
              sx={{
                color: "#fff",
                fontWeight: 800,
                fontSize: { xs: "1.5rem", md: "2rem" },
                background: "linear-gradient(135deg, #fff 0%, #a8b5ff 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {itinerary?._extract?.title}
            </Typography>
          </Box>
          <Typography
            variant="body1"
            sx={{
              color: alpha("#fff", 0.8),
              lineHeight: 1.8,
              fontSize: { xs: "0.95rem", md: "1.1rem" },
            }}
          >
            {itinerary?._extract?.description}
          </Typography>
        </Box>

        {/* Itinerary Details */}
        <AccordionCustom data={itinerary?._extractIn} />
      </Paper>
    )
  );
};

export default ItineraryItem;
