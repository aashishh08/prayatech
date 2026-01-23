import React from "react";
import { Container, Typography, Box } from "@mui/material";
import { config } from "config/config";

const Footer = () => {
  return (
    <Container
      sx={{
        height: "40px",
        display: "flex",
        justfyContent: "center !important",
        alignItems: "center",
        zIndex: 100,
        width: "100%",
        backgroundColor: "#2e2e33",
        mt: 10
      }}
      maxWidth={false}
      className="main-footer" 
    >
      <Typography
        variant="p"
        sx={{
          display: "flex",
          alignItems: "center",
          color: "#dadadb",
          fontWeight: "300",
          fontSize: {
            xs: "10px",
            lg: "14px",
          },
        }}
      >
        Copyright © 2023 {config?.SITE_NAME} |{" "}
        <Typography
          sx={{
            ml: "5px",
            fontWeight: "300",
            fontSize: {
              xs: "10px",
              lg: "14px",
            },
            cursor: "pointer",
          }}
          onClick={() => window.open("https://chartamio.org", "_blank")}
        >
          powered by {config?.POWERED_BY}
        </Typography>
      </Typography>
    </Container>
  );
};

export default Footer;
