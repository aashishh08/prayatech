import { Box, LinearProgress } from "@mui/material";
import { main_loading } from "assets/images";

const MainLoading = () => {
  return (
    <Box
      sx={{
        width: "100%",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(to bottom, #010101, #212121)",
      }}
    >
      <Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            marginBottom: "20px",
          }}
        >
          <Box
            component="img"
            src={main_loading}
            sx={{
              width: {
                xs: 50,
                md: 100,
              },
              marginBottom: {
                xs: "10px",
                md: "20px",
              },
            }}
          />
        </Box>
        <LinearProgress
          sx={{
            width: {
              xs: "100px",
              md: "300px",
            },
          }}
        />
      </Box>
    </Box>
  );
};

export default MainLoading;
