const express = require("express");
const router = express.Router();
const chatgpt = require("./chatgpt");
const cruise = require("./cruise");
const pdf = require("html-pdf");
const { Response } = require("../../helpers/response");

router.use("/gpt", chatgpt);
router.use("/cruise", cruise);

router.post("/generate-pdf", (request, response) => {
  try {
    const { data } = request.body;

    // Generate HTML content for the PDF
    let htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
      @import url("https://fonts.googleapis.com/css2?family=Archivo:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap");
      * {
        font-family: "Archivo", sans-serif !important;
      }
      h1 {
        font-size: 18px;
      }
      p {
        font-size: 12px;
        line-height: 20px;
      }
      table {
        width: 100%;
        border-collapse: collapse;
      }
      th {
        font-size: 12px;
        line-height: 18px;
        text-align: left;
        border: 1px solid black;
        padding: 5px 5px;
      }
      td {
        font-size: 10px;
        line-height: 16px;
        padding: 5px 5px;
        border: 1px solid black;
      }
      </style>
    </head>
    <body>
      <h1>${data?._extract?.title ?? ""}</h1>
      <p>${data?._extract?.about ?? ""}</p>
    `;

    data._extractIn.forEach((dayData) => {
      htmlContent += `
      <h2>${dayData.day}</h2>
      <table>
        <tr>
          <th>Time</th>
          <th>Activity</th>
          <th>Location</th>
          <th>Travel Time</th>
        </tr>
      `;

      dayData.activities.forEach((activity) => {
        htmlContent += `
        <tr>
          <td>${activity.time}</td>
          <td>${activity.do}</td>
          <td>${activity.location}</td>
          <td>${activity.traveltime}</td>
        </tr>
        `;
      });

      htmlContent += `
      </table>
      `;
    });

    htmlContent += `
    </body>
    </html>
    `;

    // Define options for PDF generation
    const options = {
      format: "A4",
      border: {
        top: "1cm",
        right: "1cm",
        bottom: "1cm",
        left: "1cm",
      },
    };

    // Generate PDF from HTML content
    pdf.create(htmlContent, options).toBuffer((err, buffer) => {
      if (err) {
        console.log(err);
        response.status(500).json({ error: "Failed to generate PDF" });
      } else {
        // Set response headers for file download
        response.setHeader("Content-Type", "application/pdf");
        response.setHeader(
          "Content-Disposition",
          'attachment; filename="itinerary.pdf"'
        );
        response.send(buffer);
      }
    });
  } catch (error) {
    console.log(error)
    return Response(response, 500, "something went wrong!");
  }
});

module.exports = router;

