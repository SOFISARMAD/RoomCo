const express = require("express");
const router = express.Router();

const { createRoom } = require("../controller/room.controller");
const authMiddleware = require("../middleware/auth.middleware");

router.post("/", authMiddleware, createRoom);

module.exports = router;
