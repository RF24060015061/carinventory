const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");
const carRoutes = require("./routes/carRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

// Use routes
app.use("/api/cars", carRoutes);

// Connect to MongoDB
mongoose
  .connect(
    "mongodb+srv://Rolivhuwa:Funyufunyu75.@clusterrolie.keziaw7.mongodb.net/carInventory",
    {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    }
  )
  .then(() => console.log("✅ Connected to MongoDB Atlas"))
  .catch((err) => console.error("❌ Could not connect to MongoDB Atlas:", err));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
