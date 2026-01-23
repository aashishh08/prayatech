import React, { useEffect, useState } from "react";
import { Box } from "@mui/material";
import _ from "lodash";
import Maintainance from "pages/Maintainance";
import PassWord from "pages/PassWord/index";
import { decrypt } from "utils/cryptojs";

const MainLayout = ({ children }) => {
  const [maintainance, setMaintainance] = useState(false);

  const [passwordMatch, setPasswordMatch] = useState(false);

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
          <Box sx={{ minHeight: "100vh" }}>{children}</Box>
        </>
      )}
    </Box>
  );
};

export default MainLayout;
