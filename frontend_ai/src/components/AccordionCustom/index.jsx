import * as React from "react";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Box,
  alpha,
} from "@mui/material";
import { ExpandMore, CalendarToday } from "@mui/icons-material";
import TableCustom from "components/TableCustom";
import { config } from "config/config";

const AccordionCustom = ({ data }) => {
  const [expandedIndex, setExpandedIndex] = React.useState(0);

  const handleChange = (index) => {
    setExpandedIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  return data?.map((item, index) => {
    const isExpanded = expandedIndex === index;
    return (
      <Accordion
        key={index}
        expanded={isExpanded}
        onChange={() => handleChange(index)}
        sx={{
          background: alpha("#fff", 0.05),
          backdropFilter: "blur(10px)",
          border: `1px solid ${alpha("#fff", 0.1)}`,
          borderRadius: "16px !important",
          mb: 2,
          "&:before": {
            display: "none",
          },
          "&.Mui-expanded": {
            margin: "0 0 16px 0",
            background: alpha("#667eea", 0.1),
            border: `1px solid ${alpha("#667eea", 0.3)}`,
          },
        }}
      >
        <AccordionSummary
          expandIcon={
            <ExpandMore
              sx={{
                color: isExpanded ? "#667eea" : alpha("#fff", 0.7),
                transition: "all 0.3s ease",
              }}
            />
          }
          sx={{
            minHeight: "64px",
            "&.Mui-expanded": {
              minHeight: "64px",
            },
            "& .MuiAccordionSummary-content": {
              margin: "16px 0",
              "&.Mui-expanded": {
                margin: "16px 0",
              },
            },
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: "10px",
                background: isExpanded
                  ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                  : alpha("#fff", 0.1),
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all 0.3s ease",
              }}
            >
              <CalendarToday
                sx={{
                  fontSize: 20,
                  color: isExpanded ? "#fff" : alpha("#fff", 0.7),
                }}
              />
            </Box>
            <Typography
              sx={{
                fontFamily: config.FONTFAMILY,
                color: isExpanded ? "#fff" : alpha("#fff", 0.9),
                fontWeight: isExpanded ? 700 : 600,
                fontSize: "1.1rem",
                transition: "all 0.3s ease",
              }}
            >
              {item?.day}
            </Typography>
          </Box>
        </AccordionSummary>
        <AccordionDetails
          sx={{
            pt: 0,
            pb: 3,
            px: 3,
          }}
        >
          <TableCustom
            head={["Activity", "Time", "Location", "Travel Time"]}
            body={item?.activities}
          />
        </AccordionDetails>
      </Accordion>
    );
  });
};

export default AccordionCustom;
