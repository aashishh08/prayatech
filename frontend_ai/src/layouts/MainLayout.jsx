import React, { useEffect, useState } from "react";
import { Box, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import _ from "lodash";
import Maintainance from "pages/Maintainance";
import PassWord from "pages/PassWord/index";
import { decrypt } from "utils/cryptojs";

const MainLayout = ({ children }) => {
  const [maintainance, setMaintainance] = useState(false);
  const [passwordMatch, setPasswordMatch] = useState(false);
  const navigate = useNavigate();

  const pass = localStorage.getItem("item");

  useEffect(() => {
    if (pass) {
      const decrptI = decrypt(pass);
      if (decrptI === "vartik@travel_item") {
        setPasswordMatch(true);
      } else {
        setPasswordMatch(false);
      }
    }
  }, []);

  return maintainance ? (
    <Maintainance />
  ) : (
    <Box>
      {!passwordMatch ? (
        <PassWord />
      ) : (
        <>
          <Button
            onClick={() => navigate(-1)}
            variant="contained"
            sx={{
              position: 'fixed',
              top: 20,
              left: 20,
              zIndex: 9999,
              borderRadius: '50px',
              padding: '8px 20px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
              textTransform: 'none',
              fontWeight: 600,
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              color: '#1a1a1a',
              backdropFilter: 'blur(8px)',
              '&:hover': {
                backgroundColor: '#ffffff',
                transform: 'translateY(-2px)',
                boxShadow: '0 6px 16px rgba(0,0,0,0.3)',
              },
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
            }}
            startIcon={<ArrowBackIcon />}
          >
            Back
          </Button>
          <Box sx={{ minHeight: "100vh" }}>{children}</Box>
        </>
      )}
    </Box>
  );
};

export default MainLayout;
