import React, { useEffect, useState } from "react";
import { styled } from "@mui/system";
import { Button, Box, Grid, Typography, useTheme } from "@mui/material";
import { map } from "lodash";
import StreamingText from "components/StreamingText";

const CarouselContainer = styled("div")({
  margin: "auto",
  position: "relative",
  overflow: "hidden",
  // borderTopLeftRadius: "18px",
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

const SlideImage = styled("img")({
  width: "100%",
  display: "block",
  height: "80vh",
  objectFit: "cover",
});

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
  width: "100%",
  height: "100%",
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

interface SliderTrainPromoteGrowProps {
  slides: {
    image: string;
    title: string;
    description: string;
    rounded: string[];
  }[];
}

const SliderTrainPromoteGrow: React.FC<SliderTrainPromoteGrowProps> = ({
  slides,
}) => {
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
      {slides?.map((slide, index) => {
        return (
          <SlideContainer key={index} sx={{}}>
            <SlideImage
              src={slide.image}
              alt={`slide-${index}`}
              style={{
                display: index === activeIndex ? "block" : "none",
                zIndex: 1,
              }}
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
                zIndex: 1,
                width: "100%",
                height: "100%",
              }}
            />
            <SlideText
              style={{ display: index === activeIndex ? "block" : "none" }}
            >
              <Grid
                container
                sx={{
                  display: "flex",
                  alignItems: "center",
                  height: "100%",
                }}
              >
                <Grid
                  item
                  lg={4}
                  xs={12}
                  sx={{
                    borderRight: {
                      md: "1px solid #fff",
                    },
                    borderWidth: "100%",
                    alignItems: "end",
                    paddingBottom: "40px",
                    height: "100%",
                    display: {
                      xs: activeIndex === 0 ? "flex" : "none",
                      md: "flex",
                    },
                  }}
                >
                  <Box>
                    <Typography
                      variant="h4"
                      sx={{
                        color: "#FFFFFF",
                        fontSize: {
                          xs: "30px",
                          md: "40px",
                        },
                        fontWeight: 700,
                        textAlign: "left",
                        margin: "7px 30px",
                      }}
                    >
                      Train
                    </Typography>
                    {slide.title === "Train" && (
                      <Typography
                        variant="body1"
                        sx={{
                          color: "#FFFFFF",
                          fontSize: "14px",
                          fontWeight: 300,
                          marginTop: "10px",
                          margin: "7px 30px",
                          textAlign: "left",
                        }}
                      >
                        We create and develop customized trade training and
                        marketing portals for both local and global markets.
                        Destinations, hotel, airlines, attractions, and tour
                        operators depend on us to educate and engage with the
                        travel industry, anywhere and anytime.
                      </Typography>
                    )}
                  </Box>
                </Grid>
                <Grid
                  item
                  lg={4}
                  xs={12}
                  sx={{
                    borderRight: {
                      md: "1px solid #fff",
                    },
                    borderWidth: "100%",
                    alignItems: "end",
                    paddingBottom: "40px",
                    height: "100%",
                    display: {
                      xs: activeIndex === 1 ? "flex" : "none",
                      md: "flex",
                    },
                  }}
                >
                  <Box>
                    <Typography
                      variant="h4"
                      sx={{
                        color: "#FFFFFF",
                        fontSize: {
                          xs: "30px",
                          md: "40px",
                        },
                        fontWeight: 700,
                        textAlign: "left",
                        margin: "7px 30px",
                      }}
                    >
                      Market
                    </Typography>
                    {slide.title === "Market" && (
                      <Typography
                        variant="body1"
                        sx={{
                          color: "#FFFFFF",
                          fontSize: "14px",
                          fontWeight: 300,
                          marginTop: "10px",
                          margin: "7px 30px",
                          textAlign: "left",
                        }}
                      >
                        Rapidly boost your brand's trade awareness, engagement,
                        and loyalty with our advanced multi-channel marketing
                        tools. Our unique solutions ensure effective reach
                        across platforms, driving sustained growth and long-term
                        success.
                      </Typography>
                    )}
                  </Box>
                </Grid>
                <Grid
                  item
                  lg={4}
                  xs={12}
                  sx={{
                    borderRight: {
                      md: "1px solid #fff",
                    },
                    borderWidth: "100%",
                    alignItems: "end",
                    paddingBottom: "40px",
                    height: "100%",
                    display: {
                      xs: activeIndex === 2 ? "flex" : "none",
                      md: "flex",
                    },
                  }}
                >
                  <Box>
                    <Typography
                      variant="h4"
                      sx={{
                        color: "#FFFFFF",
                        fontSize: {
                          xs: "30px",
                          md: "40px",
                        },
                        fontWeight: 700,
                        textAlign: "left",
                        margin: "7px 30px",
                      }}
                    >
                      Sell
                    </Typography>
                    {slide.title === "Sell" && (
                      <Typography
                        variant="body1"
                        sx={{
                          color: "#FFFFFF",
                          fontSize: "14px",
                          fontWeight: 300,
                          marginTop: "10px",
                          margin: "7px 30px",
                          textAlign: "left",
                        }}
                      >
                        Promote your brand to a vast network of over 330,000
                        active front-line sales and booking staff across more
                        than 70 countries. With our platform supporting 25+
                        languages, you can effectively reach and engage a
                        diverse and global audience, enhancing your brand's
                        visibility and impact on a truly international scale.
                      </Typography>
                    )}
                  </Box>
                </Grid>
              </Grid>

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
        );
      })}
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

export default SliderTrainPromoteGrow;
