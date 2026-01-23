const express = require("express");
const morgan = require("morgan");
const bodyParser = require("body-parser");
const helmet = require("helmet");
const app = express();
const { config } = require("./config/config");
const cors = require("cors");
const router = require("./app/routers");

app.use(cors());
app.use(morgan("dev"));
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.use(helmet());
app.use("/", router);

app.get("/", async (request, response) => {
  return response.status(200).send({
    status: 200,
    message: "Working",
    data: [],
  });
});

app.get("*", (request, response) => {
  return response.status(200).send({
    status: 400,
    message: "Route 404 Not Found",
    data: [],
  });
});

app.listen(config.BACKEND_PORT, () => {
  console.log(`Server Running on ${config.BACKEND_PORT}`);
});
