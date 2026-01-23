import React, { useMemo } from "react";
import { Container, Typography, Box } from "@mui/material";
import { _menus } from "@mock/menus";
import { Link } from "react-router-dom";
import _ from "lodash";
import { useNavigate } from "react-router-dom";
import { config } from "config/config";

const Header = () => {
  const navigate = useNavigate();

  return (
    <Container
      sx={{
        height: "70px",
        display: "flex",
        justfyContent: "space-between !important",
        alignItems: "center",
        zIndex: 100,
        width: "100%",
      }}
      maxWidth="lg"
      className="main-header"
    >
      <Box>
        <Typography
          variant="h6"
          sx={{
            color: "#dadadb",
            fontWeight: "800",
            fontSize: {
              xs: "15px",
              lg: "24px",
            },
            cursor: "pointer",
            fontFamily: config.FONTFAMILY,
          }}
          onClick={() => navigate("/")}
        >
          {config?.SITE_NAME}
          <Typography
            variant="p"
            sx={{
              color: "#dadadb",
              fontWeight: "300",
              fontSize: {
                xs: "9px",
                lg: "10px",
              },
              ml: "5px",
              cursor: "pointer",
              fontFamily: config.FONTFAMILY,
            }}
            onClick={() => {
              window.open("https://chartamio.org/", "_blank");
            }}
          >
            powered by {config?.POWERED_BY}
          </Typography>
        </Typography>
      </Box>
      <Box
        sx={{ display: "flex", justfyContent: "center", alignItems: "center" }}
      >
        <Box>
          {_.map(_menus, (item, index) => {
            return (
              <Link
                key={index}
                to={item.path}
                style={{
                  textDecoration: "none",
                  color: "#dadadb",
                  paddingLeft: "30px",
                  fontSize: "15px",
                  fontFamily: config.FONTFAMILY,
                }}
              >
                {item.label}
              </Link>
            );
          })}
        </Box>
      </Box>
    </Container>
  );
};

export default Header;
