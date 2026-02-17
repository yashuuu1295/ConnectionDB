const express = require("express");
const connectionDb = require("./config/db");


connectionDb();

const app = express();
app.use(express.json());

app.use("/api/users", require("./routes/userRoutes"));

app.listen(5000, ()=>{
    console.log("Server Connected");
});