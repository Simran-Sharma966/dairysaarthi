//imports
const express = require("express");
const app = express();
const swaggerUi = require("swagger-ui-express");
const swaggerJsdoc = require("swagger-jsdoc");
const options = require('./config');
const cors = require("cors");


//middleware
app.use(express.json());
const specs = swaggerJsdoc(options);
app.use(cors());
app.use("/swagger/api/index.html", swaggerUi.serve, swaggerUi.setup(specs));


//api's path
app.get("/", (req, res) => {
  res.send("Hello World");
});



//starting server
app.listen(3000, () => {
  console.log("Server is running on port 3000");
    // exec(`start http://localhost:3000/swagger/api/index.html`);

});
