import { Box } from "@mui/material";
import React from "react";
import { Outlet } from "react-router-dom";

interface PrivateLayoutProps {}
const PrivateLayout: React.FC<PrivateLayoutProps> = ({}) => {
  return (
    <Box>
      <Outlet />
    </Box>
  );
};
export default PrivateLayout;
