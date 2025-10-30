var express = require("express")
const upload = require("../middleware/image-middleware")
const uploadImage = require("../controllers/image-controller")
var router = express.Router()

router.post("/upload",upload.single("image"),uploadImage)

module.exports = router