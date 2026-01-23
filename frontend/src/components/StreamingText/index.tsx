import { Typography } from "@mui/material";
import React, { useState, useEffect } from "react";

interface StreamingTextProps {
  wordsToStream: string[];
  colors: string[];
  intervalDuration: number;
}

const StreamingText: React.FC<StreamingTextProps> = ({
  wordsToStream,
  colors,
  intervalDuration,
}) => {
  const [streamedText, setStreamedText] = useState<string>("");
  const [currentWordIndex, setCurrentWordIndex] = useState<number>(0);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [currentColor, setCurrentColor] = useState<string>(colors[0]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (currentIndex < wordsToStream[currentWordIndex].length) {
        setStreamedText(
          (prevStreamedText) =>
            prevStreamedText +
            wordsToStream[currentWordIndex].charAt(currentIndex)
        );
        setCurrentIndex((prevIndex) => prevIndex + 1);
      } else if (streamedText.length > 0) {
        setStreamedText((prevStreamedText) => prevStreamedText.slice(0, -1));
      } else {
        setCurrentIndex(0);
        setCurrentWordIndex(
          (prevWordIndex) => (prevWordIndex + 1) % wordsToStream.length
        );
      }
    }, intervalDuration);

    return () => clearInterval(interval);
  }, [
    currentIndex,
    currentWordIndex,
    streamedText,
    intervalDuration,
    wordsToStream,
  ]);

  useEffect(() => {
    setCurrentColor(colors[currentWordIndex % colors.length]);
  }, [currentWordIndex, colors]);

  return (
    <Typography
      variant="h3"
      align="center"
      marginTop={0.5}
      sx={{
        color: currentColor,
        fontSize: {
          xs: "10px",
          md: "17px",
        },
        fontWeight: 400,
        textAlign: "left",
      }}
    >
      {streamedText}
    </Typography>
  );
};

export default StreamingText;
