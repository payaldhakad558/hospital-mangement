const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/hospital");

app.use("/api", require("./routes/auth"));
app.use("/api/appointment", require("./routes/appointment"));

app.listen(5000, () => console.log("Backend running on 5000"));
