import React, { useEffect, useState } from "react";
import { Box, Typography, Grid, Button } from "@mui/material";
import { CaretLeftOutlined, RocketOutlined } from "@ant-design/icons";
import { useNavigate, useParams } from "react-router-dom";
import bgImage from "../../../assets/bg.png";
import TripType1 from "../../../assets/triptype1.png";
import TripType2 from "../../../assets/triptype2.png";
import TripType3 from "../../../assets/triptype2.png";

const TripType = () => {
  const navigate = useNavigate();
  const strng = window.location.search;
  const params = new URLSearchParams(strng);

  const [triptype, setTriptype] = useState({
    gowith: "",
    destination: "",
    days: null,
    triptype: "",
  });

  useEffect(() => {
    if (params) {
      const destination = params.get("destination");
      const days = params.get("days");
      const gowith = params.get("gowith");
      setTriptype({
        ...triptype,
        destination,
        days,
        gowith,
      });
    }
  }, [params]);

  return (
    <Box sx={{ width: "100vw" }}>
      <Box
        sx={{
          width: "100vw",
          height: "100vh",
          backgroundImage: `url(${bgImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Box
          sx={{
            width: "1200px",
            padding: "40px 0",
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
            }}
          >
            <CaretLeftOutlined
              style={{ color: "#fff", fontSize: "25px" }}
              onClick={() => navigate("/")}
            />
            <Typography
              sx={{
                color: "#fff",
                fontSize: "22px",
                fontWeight: 500,
                marginLeft: "500px",
              }}
            >
              Your trip type?
            </Typography>
          </Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              marginTop: "30px",
            }}
          >
            <Grid
              container
              sx={{
                width: "1000px",
              }}
            >
              {[
                {
                  image: TripType1,
                  label: "Leisure",
                },
                {
                  image: TripType2,
                  label: "Adventure",
                },
                {
                  image: TripType3,
                  label: "Business",
                  lg: 12,
                },
              ].map((r) => {
                return (
                  <Grid item lg={r?.lg ?? 6}>
                    <Box
                      sx={{
                        height: "230px",
                        backgroundImage: `url("${r.image}")`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        display: "flex",
                        justifyContent: "center",
                        border: `${
                          triptype.triptype === r?.label ? "2px" : "1px"
                        } solid ${
                          triptype.triptype === r?.label ? "#fad033" : "#fff"
                        }`,
                        margin: "6px",
                        alignItems: "center",
                        "&:hover": {
                          border: "2px solid #fad033",
                        },
                      }}
                      onClick={() => {
                        setTriptype({
                          ...triptype,
                          triptype: r?.label,
                        });
                      }}
                    >
                      <Typography
                        sx={{
                          color: "#fff",
                          fontSize: "22px",
                          fontWeight: 500,
                        }}
                      >
                        {r?.label}
                      </Typography>
                    </Box>
                  </Grid>
                );
              })}
            </Grid>
          </Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
            }}
          >
            <Button
              sx={{
                textTransform: "capitalize",
                backgroundColor: "#6d94a3",
                color: "#fff",
                border: "1px solid #D9D9D9",
                borderRadius: "36px",
                padding: "10px 31px",
                height: "45px",
                marginTop: "15px",
                "&:hover": {
                  backgroundColor: "#6d94a3",
                  color: "#fff",
                  border: "1px solid #D9D9D9",
                },
              }}
              startIcon={<RocketOutlined />}
              onClick={() =>
                navigate(
                  `/itinerary?destination=${triptype.destination}&days=${triptype.days}&gowith=${triptype.gowith}&triptype=${triptype.triptype}`
                )
              }
              disabled={!triptype?.triptype}
            >
              Generate Itinerary
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default TripType;
