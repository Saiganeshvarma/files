var express = require("express")
const uploadImage = require("../controllers/image-controller")
const upload = require("../middleware/image-middleware")

var router = express.Router()

router.post("/uploads",upload.single("image"),uploadImage)

module.exports = router