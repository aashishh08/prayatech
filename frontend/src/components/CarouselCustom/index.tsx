import React, { useEffect, useState } from "react";
import { styled } from "@mui/system";
import { Button, Box, Grid, Typography, useTheme } from "@mui/material";
import { map } from "lodash";
import StreamingText from "components/StreamingText";

const CarouselContainer = styled("div")({
  margin: "auto",
  position: "relative",
  overflow: "hidden",
  borderTopLeftRadius: "18px",
  // borderBottomLeftRadius: "18px",
  // borderBottomRightRadius: "18px",
  width: "100%",
});

const SlideContainer = styled("div")({
  position: "relative",
  width: "100%",
  display: "flex",
  transition: "transform 0.5s ease-in-out",
});

const SlideImage = styled("img")(({ theme }) => ({
  width: "100%",
  display: "block",
  height: "60vh",
  objectFit: "cover",
  [theme.breakpoints.up("md")]: {
    height: "60vh",
  },
  [theme.breakpoints.down("sm")]: {
    height: "100%",
  },
}));

const RoundedImageContainer = styled("div")({
  position: "absolute",
  top: "70%",
  transform: "translateY(-50%)",
  width: "80%",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  zIndex: 2,
});

const SlideRoundedImage = styled("img")({
  width: "100px",
  height: "100px",
  objectFit: "cover",
  borderRadius: "50%",
  border: "5px solid #fff",
  boxShadow: "0px 11px 23px 2px rgba(199,199,199,1)",
});

const SlideText = styled("div")({
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  textAlign: "center",
  color: "#fff",
  zIndex: 1,
  width: "70%",
});

const ControlsContainer = styled("div")({
  position: "absolute",
  top: "50%",
  transform: "translateY(-50%)",
  width: "100%",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  zIndex: 2,
});

const DotContainer = styled("div")({
  position: "absolute",
  bottom: "20px",
  width: "100%",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 100,
});

const Dot = styled("div")({
  width: "10px",
  height: "10px",
  backgroundColor: "#ccc",
  margin: "0 3px",
  cursor: "pointer",
  borderRadius: "10px",
});

interface CarouselCustomProps {
  slides: {
    image: string;
    title: string;
    // description: string;
    rounded: string[];
  }[];
}

const CarouselCustom: React.FC<CarouselCustomProps> = ({ slides }) => {
  const theme = useTheme();
  const [activeIndex, setActiveIndex] = useState(0);

  const goToPreviousSlide = () => {
    const newIndex = (activeIndex - 1 + slides.length) % slides.length;
    setActiveIndex(newIndex);
  };

  const goToNextSlide = () => {
    const newIndex = (activeIndex + 1) % slides.length;
    setActiveIndex(newIndex);
  };

  const goToSlide = (index: number) => {
    setActiveIndex(index);
  };

  useEffect(() => {
    const interval = setInterval(goToNextSlide, 3000);
    return () => clearInterval(interval);
  }, [activeIndex, slides.length]);

  return (
    <CarouselContainer>
      {slides?.map((slide, index) => (
        <SlideContainer key={index} sx={{}}>
          <SlideImage
            src={slide.image}
            alt={`slide-${index}`}
            style={{ display: index === activeIndex ? "block" : "none" }}
          />
          <Box
            sx={{
              backgroundColor: "rgba(0,0,0,0.3)",
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              textAlign: "center",
              color: "#fff",
              width: "100%",
              height: "100%",
            }}
          />
          <SlideText
            style={{ display: index === activeIndex ? "block" : "none" }}
          >
            <Box
              sx={{
                border: "1px solid #ffffff",
                padding: {
                  xs: "10px 20px",
                  md: "15px 25px",
                },
                borderRadius: {
                  xs: "15px",
                  md: "30px",
                },
                backgroundColor: "rgba(217,217,217,.68)",
              }}
            >
              <StreamingText
                wordsToStream={[`${slide.title} travel itinerary`]}
                colors={["rgb(55, 55, 55)"]}
                intervalDuration={70}
              />
            </Box>
            {/* <Typography
              variant="h4"
              sx={{
                color: "#454545",
                fontSize: "40px",
                fontWeight: 700,
              }}
            >
              {slide.title}
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "#878787",
                fontSize: "14px",
                fontWeight: 700,
                marginTop: "10px",
                margin: "7px 20px",
              }}
            >
              {slide.description}
            </Typography> */}
          </SlideText>
          {/* <Box
            sx={{
              justifyContent: "center",
              display: index === activeIndex ? "flex" : "none",
            }}
          >
            <RoundedImageContainer>
              {map(slide.rounded, (_, index) => {
                const eo = index % 2 === 0;
                return (
                  <SlideRoundedImage
                    key={index}
                    src={_}
                    alt={`slide-rounded-${index}`}
                    sx={{
                      marginTop: eo ? "120px" : "0",
                    }}
                  />
                );
              })}
            </RoundedImageContainer>
          </Box> */}
        </SlideContainer>
      ))}
      {/* <ControlsContainer>
        <Button onClick={goToPreviousSlide}>&#8249; prev</Button>
        <Button onClick={goToNextSlide}>next &#8250;</Button>
      </ControlsContainer> */}
      {/* <DotContainer>
        {map(slides, (_, index) => (
          <Dot
            key={index}
            onClick={() => goToSlide(index)}
            sx={{
              backgroundColor:
                index === activeIndex ? theme.palette.primary.main : "#B6B4B4",
              ...(index === activeIndex && {
                width: 30,
              }),
            }}
          />
        ))}
      </DotContainer> */}
    </CarouselContainer>
  );
};

export default CarouselCustom;
