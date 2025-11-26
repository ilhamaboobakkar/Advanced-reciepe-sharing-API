const reciepe = require("./routerReciepe");
const express = require("express");
const ap = express();
app.use(express.json());

app.use("/api",reciepe);

module.exports = app;

sterReciepe = require("../controller/reciepeController");
const express = require("express");
const router = express.Router();

router.post("/reciepe",registerReciepe);
module.exports = router;
const reciepe = require("./routerReciepe");
const express = require("express");
const app = express();
app.use(express.json());

app.use("/api", reciepe);

module.exports = app;
const registerReciepe = require("../controller/reciepeController");
const express = require("express");
const Router = express.Router();

router.post("/reciepe", registerReciepe);
module.exports = router;




