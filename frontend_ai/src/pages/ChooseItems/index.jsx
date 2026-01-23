import React, { useState } from "react";
import {
  Container,
  Typography,
  Box,
  TextField,
  Grid,
  useMediaQuery,
  CircularProgress,
  InputAdornment,
  IconButton,
  Avatar
} from "@mui/material";
import { config } from "config/config";
import _ from "lodash";
import { inputstyle } from "assets/makestyles/input";
import { LazyLoadImage } from "react-lazy-load-image-component";
import BannerImage from "assets/banner.jpg";
import { useTheme } from "@mui/material/styles";
import { useDispatch, useSelector } from "react-redux";
import {
  addPushAssistent,
  assisstentAsync,
  downloadPDFAsync,
  getItineraryAsync,
} from "redux/chatgpt/chatgpt";
import BarProgress from "components/BarProgress/index";
import ItineraryItem from "components/ItineraryItem/index";
import { saveAs } from "file-saver";
import { _path } from "config/path";
import { EnterOutlined } from "@ant-design/icons";

const ChooseItems = () => {
  const theme = useTheme();
  const downsm = useMediaQuery(theme.breakpoints.down("sm"));
  const dispatch = useDispatch();

  const [steps, setsteps] = useState(1);
  const [trip, setTrip] = useState("");
  const [filter, setFilter] = useState("");

  const [_downloadLoader, set_downloadLoader] = useState(false);

  const { itineraryLoader, itinerary } = useSelector(
    (state) => state.Itinerary
  );

  const [itineraryIn, setItineraryIn] = useState({
    location: config.LOCATION,
    days: "2",
  });

  const handleGo = (step) => {
    setsteps(step);
  };

  const handleGenerate = () => {
    dispatch(
      getItineraryAsync({
        location: itineraryIn.location,
        days: Number(itineraryIn.days),
        ...(trip && { trip: trip }),
        ...(filter && { filter: filter }),
      })
    );
  };

  const _steps = {
    1: <Introduction handleGo={handleGo} />,
    2: <TripSelect {...{ trip, setTrip, handleGo }} />,
    3: <FilterSelect {...{ filter, setFilter, handleGo }} />,
    4: (
      <InputArea
        {...{ itineraryIn, setItineraryIn, handleGenerate }}
        loader={itineraryLoader}
      />
    ),
    5: <Assistent />,
  };

  const handleDownloadPDF = async () => {
    try {
      set_downloadLoader(true);
      const response = await fetch(`${_path}/generate-pdf`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ data: itinerary }),
      }); // Replace with your backend URL
      const blob = await response.blob();

      // Create a temporary URL for the blob
      const url = URL.createObjectURL(blob);

      // Create a temporary link element and click it to trigger the download
      const link = document.createElement("a");
      link.href = url;
      link.download = `${_.toLower(
        _.replace(
          itineraryIn?._extract?.title ?? itineraryIn?.location,
          /\s/g,
          "_"
        )
      )}.pdf`;

      link.click();

      // Clean up the temporary URL
      URL.revokeObjectURL(url);
      set_downloadLoader(false);
    } catch (error) {
      set_downloadLoader(false);
      console.error(error);
    }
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
      <Container
        maxWidth={Boolean(itinerary?._extract) ? "lg" : "md"}
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          my: "50px",
        }}
      >
        <Box>
          {!Boolean(itinerary?._extract && !itineraryLoader) && (
            <Box>{_steps[steps]}</Box>
          )}
          {Boolean(itinerary?._extract) && <ItineraryItem {...{ itinerary }} />}
          {Boolean(itinerary?._extract) && (
            <ButtonItem
              label="Download Itinerary as PDF"
              handleGo={() => handleDownloadPDF()}
              loader={_downloadLoader}
              loaderLabel="Generating PDF"
            />
          )}
        </Box>
      </Container>
    </>
  );
};

export default ChooseItems;

const TextAreaItem = ({ heading, paragraph }) => {
  return (
    <Box>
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
          textAlign: "center",
        }}
      >
        {heading}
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
          textAlign: "center",
        }}
      >
        {paragraph}
      </Typography>
    </Box>
  );
};

const ButtonItem = ({ label, handleGo, loader, loaderLabel }) => {
  return (
    <Box sx={{ display: "flex", justifyContent: "center", mt: "20px" }}>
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
          p: loader ? "15px 20px" : "15px 20px",
          mr: "18px",
          borderRadius: "10px",
          cursor: "pointer",
          border: "1px solid #2196f3",
          width: "fit-content",
        }}
        onClick={() => {
          if (!loader) handleGo();
        }}
      >
        {loader && (
          <Box sx={{ display: "flex", justifyContent: "center" }}>
            <CircularProgress color="inherit" size={20} sx={{ mr: "10px" }} />
            {loaderLabel}
          </Box>
        )}
        {!loader && (
          <>
            {label}
            <span style={{ marginLeft: "10px" }}>✈</span>
          </>
        )}
      </Typography>
    </Box>
  );
};

const Introduction = ({ handleGo }) => {
  return (
    <Box>
      <TextAreaItem
        heading={`👋 Welcome to ${config.SITE_NAME}`}
        paragraph={`${config.SITE_NAME} is an tool that helps travelers plan their itinerary
        by providing comprehensive information about tourist destinations,
        activities, and We also help users find the best hotels and restaurants`}
      />

      <Box sx={{ display: "flex", justifyContent: "center" }}>
        <ButtonItem label="Generate Itinerary" handleGo={() => handleGo(2)} />
        <ButtonItem label="Talk to Assistant" handleGo={() => handleGo(5)} />
      </Box>
    </Box>
  );
};

const TripSelect = ({ trip, setTrip, handleGo }) => {
  return (
    <>
      <TextAreaItem
        heading={`👋 Welcome to ${config.SITE_NAME}`}
        paragraph={`${config.SITE_NAME} is an tool that helps travelers plan their itinerary
        by providing comprehensive information about tourist destinations,
        activities, and We also help users find the best hotels and restaurants`}
      />
      <Box sx={{ display: "flex", justifyContent: "center", mt: "15px" }}>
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
      {trip && (
        <ButtonItem label="Go To Next Step" handleGo={() => handleGo(3)} />
      )}
    </>
  );
};

const FilterSelect = ({ filter, setFilter, handleGo }) => {
  return (
    <>
      <TextAreaItem
        heading={`👋 Welcome to ${config.SITE_NAME}`}
        paragraph={`${config.SITE_NAME} is an tool that helps travelers plan their itinerary
        by providing comprehensive information about tourist destinations,
        activities, and We also help users find the best hotels and restaurants`}
      />
      <Box sx={{ display: "flex", justifyContent: "center", mt: "15px" }}>
        {_.map(
          [
            { label: "Adventure", icon: "👩‍❤‍👩", value: "adventure" },
            { label: "Leisure", icon: "👨‍👨‍👧‍👦", value: "leisure" },
            { label: "Business Travel", icon: "🧑🏻‍🎤", value: "business" },
          ],
          (item, index) => {
            const _match = Boolean(item.value === filter);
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
                    setFilter("");
                  } else {
                    setFilter(item.value);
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
      {filter && (
        <ButtonItem label="Go To Next Step" handleGo={() => handleGo(4)} />
      )}
    </>
  );
};

const InputArea = ({ itineraryIn, setItineraryIn, handleGenerate, loader }) => {
  const inputstyleIn = inputstyle();
  return (
    <>
      <TextAreaItem
        heading={`👋 Welcome to ${config.SITE_NAME}`}
        paragraph={`${config.SITE_NAME} is an tool that helps travelers plan their itinerary
        by providing comprehensive information about tourist destinations,
        activities, and We also help users find the best hotels and restaurants`}
      />
      <Grid container spacing={2} sx={{ mt: "15px" }}>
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
              "& .MuiInputBase-input.Mui-disabled": {
                WebkitTextFillColor: "#fff",
                color: "#fff",
              },
            }}
            className={inputstyleIn.root}
            disabled={loader}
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
              "& .MuiInputBase-input.Mui-disabled": {
                WebkitTextFillColor: "#fff",
                color: "#fff",
              },
            }}
            className={inputstyleIn.root}
            disabled={loader}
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
          />
        </Grid>
      </Grid>
      <Box sx={{ display: "flex", justifyContent: "center" }}>
        {_.every(itineraryIn, (value) => !_.isEmpty(value)) && (
          <ButtonItem
            label="Generate Itinerary"
            handleGo={handleGenerate}
            loader={loader}
            loaderLabel="Generating Itinerary"
          />
        )}
      </Box>
    </>
  );
};

const Assistent = ({}) => {
  const inputstyleIn = inputstyle();
  const dispatch = useDispatch();

  const [prompt, setPrompt] = useState("");

  const { assisstentLoader, assisstentIn } = useSelector(
    (state) => state.Itinerary
  );

  const handleAssistent = (e) => {
    e.preventDefault();
    if (Boolean(prompt)) {
      const _userPrompt = {
        role: "user",
        content: _.startCase(prompt),
      };
      let _value = _.map(assisstentIn, (item) => item);
      _value = _.reverse(_value);
      dispatch(
        assisstentAsync({
          _old: _value,
          prompt,
        })
      );
      dispatch(addPushAssistent(_userPrompt));
      setPrompt("");
    }
  };
  return (
    <>
      <form onSubmit={handleAssistent}>
        <TextField
          placeholder="Ask anything about the country"
          fullWidth
          sx={{
            border: "1px solid white",
            backgroundColor: "#2e2e33",
            borderRadius: "6px",
            mt: "30px",
          }}
          value={prompt}
          className={inputstyleIn.root}
          onChange={(e) => setPrompt(e.target.value)}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                {Boolean(prompt) && (
                  <IconButton onClick={handleAssistent}>
                    <EnterOutlined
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
      </form>
      {assisstentLoader && (
        <Box sx={{ mt: 2 }}>
          <BarProgress />
        </Box>
      )}
      {_.map(
        [
          ...assisstentIn,
          {
            role: "assistant",
            content: `Hello! How may I assist you today? As an assistant, I have extensive knowledge about ${config.LOCATION}. Just ask me anything about ${config.LOCATION}.`,
          },
        ],
        (item, index) => {
          const _iswho = Boolean(item.role === "assistant");
          const _length = Boolean(item?.content?.length <= 94);
          return (
            <>
              <Box
                sx={{
                  display: "flex",
                  backgroundColor: "#2e2e33",
                  px: "16px",
                  py: "20px",
                  mt: "20px",
                  borderRadius: "10px",
                  // flexDirection: _iswho && "row-reverse",
                  alignItems: _length && "center",
                }}
              >
                <Avatar sx={{ bgcolor: "#1d1e20", width: 60, height: 60 }}>
                  {_iswho ? "AI" : "YOU"}
                </Avatar>
                <Typography
                  variant="h6"
                  sx={{
                    // textAlign: _iswho && "justify",
                    color: "#dadadb",
                    fontWeight: "500",
                    fontSize: {
                      xs: "14px",
                      lg: "16px",
                    },
                    lineHeight: {
                      xs: "23px",
                      lg: "26px",
                    },
                    px: "20px",
                  }}
                >
                  {item?.content}
                </Typography>
              </Box>
            </>
          );
        }
      )}
    </>
  );
};
