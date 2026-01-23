import React, { useState } from "react";
import {
  Container,
  Typography,
  Box,
  TextField,
  InputAdornment,
  IconButton,
  Grid,
  useMediaQuery,
} from "@mui/material";
import { SearchOutlined } from "@ant-design/icons";
import ItineraryItem from "components/ItineraryItem";
import _ from "lodash";
import {
  _itinerary,
  _itinerary_updated,
  _itinerary_info,
} from "@mock/itinerary";
import { useDispatch, useSelector } from "react-redux";
import { getBestHotelsAsync, getItineraryAsync } from "redux/chatgpt/chatgpt";
import BarProgress from "components/BarProgress/index";
import BannerImage from "assets/banner.jpg";
import { LazyLoadImage } from "react-lazy-load-image-component";
import { useTheme } from "@mui/material/styles";
import { inputstyle } from "assets/makestyles/input";
import { config } from "config/config";

const HomePage = () => {
  const theme = useTheme();
  const downsm = useMediaQuery(theme.breakpoints.down("sm"));

  const dispatch = useDispatch();
  const inputstyleIn = inputstyle();
  const [itineraryIn, setItineraryIn] = useState({
    location: config.LOCATION,
    days: "2",
  });

  const [trip, setTrip] = useState("");
  const [more, setMore] = useState("");

  const { itineraryLoader, itinerary, bestHotels } = useSelector(
    (state) => state.Itinerary
  );

  const handleSearch = () => {
    dispatch(
      getItineraryAsync({
        location: itineraryIn.location,
        days: Number(itineraryIn.days),
        ...(trip && { trip: trip }),
        ...(more && { filter: more }),
      })
    );
  };

  const _handleBestHotels = () => {
    dispatch(getBestHotelsAsync({ location: itinerary?._extract?.title }));
  };

  return (
    <>
      <Container
        sx={{ p: "0px !important", m: "0px !important" }}
        maxWidth={false}
      >
        <LazyLoadImage
          alt={"travel picture"}
          effect="blur"
          src={BannerImage}
          width="100%"
          style={{
            objectFit: "cover",
            height: downsm ? "150px" : "250px",
          }}
        />
      </Container>

      <Container sx={{ py: "30px" }} maxWidth="lg">
        <Typography
          variant="h6"
          sx={{
            color: "#dadadb",
            fontWeight: "700",
            fontSize: {
              xs: "22px",
              lg: "35px",
            },
            fontFamily: config.FONTFAMILY,
          }}
        >
          👋 Welcome to {config.SITE_NAME}
        </Typography>
        <Typography
          variant="h6"
          sx={{
            color: "#acacac",
            fontWeight: "400",
            fontSize: {
              xs: "14px",
              lg: "16px",
            },
            py: "10px",
            lineHeight: {
              xs: "23px",
              lg: "26px",
            },
            fontFamily: config.FONTFAMILY,
          }}
        >
          {config.SITE_NAME} is an tool that helps travelers plan their
          itinerary by providing comprehensive information about tourist
          destinations, activities, and We also help users find the best hotels
          and restaurants
        </Typography>
        <Box sx={{ mt: "10px" }}>
          <Grid container sx={{ mb: "15px" }} spacing={2}>
            <Grid item lg={6} xs={6}>
              {/* <Typography
                variant="h6"
                sx={{
                  color: "#dadadb",
                  fontWeight: "500",
                  fontSize: {
                    xs: "5px",
                    lg: "18px",
                  },
                  fontFamily: config.FONTFAMILY,
                  mb: "10px",
                }}
              >
                Trip Filter
              </Typography> */}
              <Box sx={{ display: "flex" }}>
                {_.map(
                  [
                    { label: "Couple Trip", icon: "👩‍❤‍👩", value: "couple" },
                    { label: "Family Trip", icon: "👨‍👨‍👧‍👦", value: "family" },
                    { label: "Solo Trip", icon: "🧑🏻‍🎤", value: "solo" },
                    { label: "Friends Trip", icon: "🧑🏻", value: "friends" },
                  ],
                  (item, index) => {
                    const _match = Boolean(item.value === trip);
                    return (
                      <Typography
                        variant="h6"
                        sx={{
                          color: "#dadadb",
                          fontWeight: "500",
                          fontSize: {
                            xs: "5px",
                            lg: "15px",
                          },
                          fontFamily: config.FONTFAMILY,
                          backgroundColor: "#2e2e33",
                          p: "12px 14px",
                          mr: "18px",
                          borderRadius: "10px",
                          cursor: "pointer",
                          border: _match && "1px solid #2196f3",
                        }}
                        onClick={() => {
                          if (_match) {
                            setTrip("");
                          } else {
                            setTrip(item.value);
                          }
                        }}
                      >
                        <span style={{ marginRight: "5px" }}>{item.icon}</span>
                        {item.label}
                      </Typography>
                    );
                  }
                )}
              </Box>
            </Grid>
            <Grid item lg={6} xs={6}>
              {/* <Typography
                variant="h6"
                sx={{
                  color: "#dadadb",
                  fontWeight: "500",
                  fontSize: {
                    xs: "5px",
                    lg: "18px",
                  },
                  fontFamily: config.FONTFAMILY,
                  mb: "10px",
                }}
              >
                More Filter
              </Typography> */}
              <Box sx={{ display: "flex" }}>
                {_.map(
                  [
                    { label: "Adventure", icon: "👩‍❤‍👩", value: "adventure" },
                    { label: "Leisure", icon: "👨‍👨‍👧‍👦", value: "leisure" },
                    { label: "Business Travel", icon: "🧑🏻‍🎤", value: "business" },
                  ],
                  (item, index) => {
                    const _match = Boolean(item.value === more);
                    return (
                      <Typography
                        variant="h6"
                        sx={{
                          color: "#dadadb",
                          fontWeight: "500",
                          fontSize: {
                            xs: "5px",
                            lg: "15px",
                          },
                          fontFamily: config.FONTFAMILY,
                          backgroundColor: "#2e2e33",
                          p: "12px 14px",
                          mr: "18px",
                          borderRadius: "10px",
                          cursor: "pointer",
                          border: _match && "1px solid #2196f3",
                        }}
                        onClick={() => {
                          if (_match) {
                            setMore("");
                          } else {
                            setMore(item.value);
                          }
                        }}
                      >
                        <span style={{ marginRight: "5px" }}>{item.icon}</span>
                        {item.label}
                      </Typography>
                    );
                  }
                )}
                {/* <Typography
                  variant="h6"
                  sx={{
                    color: "#dadadb",
                    fontWeight: "500",
                    fontSize: {
                      xs: "5px",
                      lg: "15px",
                    },
                    fontFamily: config.FONTFAMILY,
                    backgroundColor: "#2e2e33",
                    p: "12px 15px",
                    mr: "18px",
                    borderRadius: "10px",
                    cursor: "pointer",
                  }}
                >
                  Generate Itinenary
                </Typography> */}
              </Box>
            </Grid>
          </Grid>
          <Grid container spacing={2}>
            <Grid item lg={6} xs={6}>
              <TextField
                placeholder={`Location where you want to go? example - ${config.LOCATION}`}
                fullWidth
                value={itineraryIn.location}
                onChange={(e) =>
                  setItineraryIn({
                    ...itineraryIn,
                    location: e.target.value,
                  })
                }
                sx={{
                  border: "1px solid white",
                  backgroundColor: "#2e2e33",
                  borderRadius: "6px",
                  fontFamily: config.FONTFAMILY,
                }}
                className={inputstyleIn.root}
              />
            </Grid>
            <Grid item lg={6} xs={6}>
              <TextField
                placeholder="How many days want to go? example - 2"
                fullWidth
                value={itineraryIn.days}
                sx={{
                  border: "1px solid white",
                  backgroundColor: "#2e2e33",
                  borderRadius: "6px",
                  fontFamily: config.FONTFAMILY,
                }}
                className={inputstyleIn.root}
                onChange={(e) => {
                  const _valueitems = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
                  let value = e.target.value;
                  const exist = _.every(value, (digit) =>
                    _.includes(_valueitems, Number(digit))
                  );
                  if (exist) {
                    setItineraryIn({
                      ...itineraryIn,
                      days: value,
                    });
                  }
                }}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      {_.every(itineraryIn, (value) => !_.isEmpty(value)) && (
                        <IconButton
                          onClick={() => {
                            handleSearch();
                          }}
                        >
                          <SearchOutlined
                            style={{
                              color: "white",
                              fontSize: "25px",
                            }}
                          />
                        </IconButton>
                      )}
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
          </Grid>
        </Box>
        {itineraryLoader ? (
          <Box sx={{ mt: 2 }}>
            <BarProgress />
          </Box>
        ) : (
          <ItineraryItem {...{ itinerary }} />
        )}
        {/* {Boolean(itinerary?._extract) && (
          <Box sx={{ display: "flex", mt: "16px" }}>
            {_.map(
              [
                { label: "Best Hotels", icon: "👩‍❤‍👩", value: "besthotel" },
                { label: "Best Foods", icon: "👨‍👨‍👧‍👦", value: "bestfood" },
                { label: "Map", icon: "🧑🏻‍🎤", value: "map" },
              ],
              (item, index) => {
                const _match = Boolean(item.value === more);
                return (
                  <Typography
                    variant="h6"
                    sx={{
                      color: "#dadadb",
                      fontWeight: "500",
                      fontSize: {
                        xs: "5px",
                        lg: "15px",
                      },
                      fontFamily: config.FONTFAMILY,
                      backgroundColor: "#2e2e33",
                      p: "12px 14px",
                      mr: "18px",
                      borderRadius: "10px",
                      cursor: "pointer",
                      border: _match && "1px solid #2196f3",
                    }}
                    onClick={() => {
                      if (Boolean(item?.value === "besthotel")) {
                        _handleBestHotels();
                      }
                    }}
                  >
                    <span style={{ marginRight: "5px" }}>{item.icon}</span>
                    {item.label}
                  </Typography>
                );
              }
            )}
          </Box>
        )} */}
      </Container>
    </>
  );
};

export default HomePage;
