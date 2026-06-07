const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const env = require('dotenv').config();
const dbconnect = require('../server/config/dbconnect.js');
dbconnect();
const topic_router = require("../server/routes/topicRoutes.js")
const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json())

app.use("/rev", topic_router);
const PORT = process.env.PORT || 3000;

app.listen(PORT, console.log(`Backend started running on ${PORT}`));
