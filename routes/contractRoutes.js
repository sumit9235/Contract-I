const express = require("express");
const multer = require("multer");
const upload = multer({ dest: "uploads/" });
const router = express.Router();


const { uploadContract, getMyContracts } = require("../controllers/contractController");
const { verifyToken } = require("../utils/jwt");


router.post("/upload", verifyToken, upload.single("file"), uploadContract);
router.get("/list", verifyToken, getMyContracts);


module.exports = router;