const mongoose = require("mongoose");

// 👉 PASTE YOUR MONGODB CONNECTION STRING INSIDE connect()
mongoose
  .connect(
    "mongodb+srv://sanjanamanoharancomp24_db_user:sanjana@cluster0.12itzru.mongodb.net/?appName=Cluster0"
  )
  .then(() => {
    console.log("Connected to DB");
  })
  .catch((error) => {
    console.log(error);
  });