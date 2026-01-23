import React from "react";
import { Container, Typography, Box } from "@mui/material";
import { _menus, _navbar } from "@mock/menus";
import { Link } from "react-router-dom";
import _ from "lodash";

const Navbar = () => {
  return (
    <Box sx={{ backgroundColor: "#2e2e33" }}>
      <Container
        sx={{
          height: "50px",
          zIndex: 100,
          width: "100%",
        }}
        maxWidth="lg"
        className="main-navbar"
      >
        <Box>
          {_.map(_navbar, (item, index) => {
            return (
              <Link
                key={index}
                to={item.path}
                style={{
                  textDecoration: "none",
                  color: "#dadadb",
                  paddingLeft: "30px",
                  fontSize: "15px",
                }}
              >
                {item.label}
              </Link>
            );
          })}
        </Box>
      </Container>
    </Box>
  );
};

export default Navbar;
