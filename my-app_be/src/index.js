// Require Paccked
const express = require("express");
const mongoose = require("mongoose");
const routes = require('./routes');
const cors = require('cors')
const bodyParser = require("body-parser");
const cookieParser = require("cookie-parser");
require("dotenv").config();

// MiddleWare
const app = express();
app.use(cors())
app.use(bodyParser.json())  
app.use(cookieParser())  
routes(app);


// Test API
app.get("/", (req, res) => {
  res.send("Backend chạy thành công...");
});


// Kết nối MongoDB
mongoose
  .connect(process.env.MONGO_DB)
  .then(() => {
    console.log("Đã kết nối thành công MongoDB");
  })
  .catch((err) => {
    console.log("Kết nối không thành công: " + err);
  });

// Chạy Backend
const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`Sever chạy tại  http://localhost:${PORT}`));
