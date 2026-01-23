import React, { useState } from "react";
import {
  Typography,
  Box,
  List,
  ListItem,
  ListItemText,
  Button,
  LinearProgress,
} from "@mui/material";
import _ from "lodash";
import BarProgress from "components/BarProgress/index";
import { useDispatch, useSelector } from "react-redux";
import TableCustom from "components/TableCustom/index";
import {
  getBestFoodItemsAsync,
  getBestHotelsAsync,
} from "redux/chatgpt/chatgpt";

// https://www.google.com/maps/search/Columbus+ohio
// https://www.google.com/maps/search/Taj%20Mahal,%20Agra+India
// https://www.google.com/maps/place/Taj+Mahal

const Itinerary = ({
  itineraryIn,
  valueIn,
  item: {
    destination,
    description,
    day,
    activities,
    bestHotels,
    bestFoodItems,
    taxi,
  },
}) => {
  const dispatch = useDispatch();
  const [isRunner, setIsRunner] = useState();
  const { bestHotelLoader, itinerary, bestFoodItemsLoader } = useSelector(
    (state) => state.Itinerary
  );

  const _somethingButton = [
    {
      key: "best_hotels",
      label: "Best Hotels",
    },
    {
      key: "best_food_items",
      label: "Best Food Items",
    },
    {
      key: "google_map_images",
      label: "Google Map Images",
    },
  ];

  const handleRequestMore = (items, index) => {
    const _find = itinerary[index];
    if (items.key === "best_hotels" && _find) {
      dispatch(
        getBestHotelsAsync({
          location: _find.destination,
        })
      ).then((response) => {
        setIsRunner();
        // dispatch(leftTokensAsync());
      });
    } else if (items.key === "best_food_items" && _find) {
      dispatch(
        getBestFoodItemsAsync({
          location: _find.destination,
        })
      ).then((response) => {
        setIsRunner();
        // dispatch(leftTokensAsync());
      });
    } else if (items.key === "google_map_images" && _find) {
      window.open(
        `https://www.google.com/maps/search/${_find.destination}+${itineraryIn.location}`,
        "_blank"
      );
    }
  };

  return (
    <Box
      sx={{
        backgroundColor: "#2e2e33",
        px: "16px",
        py: "20px",
        mt: "20px",
        borderRadius: "10px",
      }}
    >
      <Typography
        variant="h6"
        sx={{
          color: "#dadadb",
          fontWeight: "600",
          fontSize: {
            xs: "20px",
            lg: "25px",
          },
          lineHeight: "35px",
          display: "flex",
          alignItems: "center",
        }}
      >
        🪧 {destination}{" "}
        <Typography
          sx={{
            ml: "10px",
            backgroundColor: "white",
            color: "black",
            fontSize: {
              xs: "12px",
              lg: "14px",
            },
            px: "10px",
            py: "2px",
            fontWeight: "900",
            borderRadius: "5px",
          }}
        >
          Reach By Taxi {taxi}
        </Typography>
      </Typography>
      <Typography
        variant="h6"
        sx={{
          color: "#9b9c9d",
          fontWeight: "400",
          fontSize: {
            xs: "14px",
            lg: "16px",
          },
          pt: "10px",
          lineHeight: {
            xs: "23px",
            lg: "26px",
          },
        }}
      >
        {description}
      </Typography>
      <Box
        sx={{
          mb: "15px",
          mt: "20px",
        }}
      >
        <TableCustom head={["Place"]} body={activities} />
      </Box>
      {/* <List>
        {_.map(activities, (item, index) => {
          return (
            <ListItem disablePadding key={index}>
              <ListItemText
                primary={
                  <Typography
                    variant="body2"
                    sx={{
                      color: "#9b9c9d",
                      fontWeight: "400",
                      fontSize: {
                        xs: "14px",
                        lg: "15px",
                      },
                      lineHeight: {
                        xs: "14px",
                        lg: "25px",
                      },
                      py: "0px",
                      m: "0px",
                    }}
                  >{`${index + 1}. ${_.chain(item)
                    .split(" ")
                    .map(_.capitalize)
                    .join(" ")
                    .value()}`}</Typography>
                }
              />
            </ListItem>
          );
        })}
      </List> */}

      {bestHotels?.length > 0 && (
        <Box
          sx={{
            mb: "15px",
          }}
        >
          <Typography
            variant="h6"
            sx={{
              color: "#9b9c9d",
              fontWeight: "500",
              fontSize: "16px",
              pt: "10px",
              lineHeight: "26px",
              mb: "10px",
            }}
          >
            Best Hotels
          </Typography>
          <TableCustom
            head={["Hotel Name", "Distance", "Address", "Rating"]}
            body={bestHotels}
          />
        </Box>
      )}

      {bestFoodItems?.length > 0 && (
        <Box
          sx={{
            mb: "15px",
          }}
        >
          <Typography
            variant="h6"
            sx={{
              color: "#9b9c9d",
              fontWeight: "500",
              fontSize: "16px",
              pt: "10px",
              lineHeight: "26px",
              mb: "10px",
            }}
          >
            Best Food Items
          </Typography>
          <TableCustom
            head={["Food Item", "Restaurant", "Location", "Price"]}
            body={bestFoodItems}
          />
        </Box>
      )}

      <Box
        sx={{
          mt: "6px",
          borderTop:
            !bestHotelLoader || !bestFoodItemsLoader
              ? !Boolean(isRunner === valueIn) && "3px solid #595a5b"
              : "",
        }}
      >
        {bestHotelLoader || bestFoodItemsLoader
          ? Boolean(isRunner === valueIn) && <BarProgress />
          : null}
        <Typography
          variant="h6"
          sx={{
            color: "#9b9c9d",
            fontWeight: "400",
            fontSize: "15px",
            py: "10px",
            lineHeight: "26px",
          }}
        >
          Want to know {destination} Something else?
        </Typography>
        {_.map(_somethingButton, (items, index) => {
          return (
            <Button
              key={index}
              sx={{
                backgroundColor: "#ffc500",
                color: "black",
                fontSize: "10px",
                px: "10px",
                py: "2px",
                fontWeight: "900",
                borderRadius: "5px",
                mr: "10px",
                mt: "10px",
                "&:hover": {
                  backgroundColor: "white",
                  color: "black",
                },
              }}
              disabled={
                (items.key === "best_hotels" && bestHotelLoader) ||
                (items.key === "best_food_items" && bestFoodItemsLoader)
              }
              onClick={() => {
                setIsRunner(valueIn);
                handleRequestMore(items, valueIn);
              }}
            >
              {items.label}
            </Button>
          );
        })}
      </Box>
    </Box>
  );
};

export default Itinerary;
