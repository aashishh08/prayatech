import * as React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  alpha,
} from "@mui/material";
import _ from "lodash";

export default function TableCustom({ head, body }) {
  return (
    <TableContainer
      component={Paper}
      sx={{
        background: alpha("#fff", 0.03),
        borderRadius: "12px",
        border: `1px solid ${alpha("#fff", 0.1)}`,
        boxShadow: "none",
      }}
    >
      <Table sx={{ minWidth: 650 }} aria-label="itinerary table">
        <TableHead>
          <TableRow
            sx={{
              background: alpha("#667eea", 0.1),
            }}
          >
            {_.map(head, (item, index) => {
              return (
                <TableCell
                  key={index}
                  sx={{
                    fontWeight: 700,
                    color: "#fff",
                    borderBottom: `1px solid ${alpha("#fff", 0.1)}`,
                    fontSize: "0.95rem",
                  }}
                >
                  {item}
                </TableCell>
              );
            })}
          </TableRow>
        </TableHead>
        <TableBody>
          {_.map(body, (item, index) => {
            return (
              <TableRow
                key={index}
                sx={{
                  "&:last-child td, &:last-child th": { border: 0 },
                  "&:hover": {
                    background: alpha("#fff", 0.05),
                  },
                  transition: "all 0.2s ease",
                }}
              >
                {_.map(head, (itemIn, indexIn) => {
                  return (
                    <TableCell
                      component="th"
                      scope="row"
                      key={indexIn}
                      sx={{
                        color: alpha("#fff", 0.9),
                        borderBottom: `1px solid ${alpha("#fff", 0.05)}`,
                        fontSize: "0.9rem",
                      }}
                    >
                      {
                        item[
                        _.chain(itemIn)
                          .trim()
                          .replace(/\s+/g, "")
                          .toLower()
                          .value()
                        ]
                      }
                    </TableCell>
                  );
                })}
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
