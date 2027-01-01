const express = require("express")
const router = express.Router()

const MenuController = require("./menu.controller")
const authenticationMiddleware = require("../../middlewares/authentication")
const AuthorizationMiddleware = require("../../middlewares/authorization")
const upload = require("../../middlewares/upload")

router.get("/", MenuController.getAllMenuItems)
router.get("/:id", MenuController.getMenuItemById)

router.use(authenticationMiddleware)
router.use(AuthorizationMiddleware("admin"))

router.post(
    "/",
    upload.single("image"),
    MenuController.createMenuItem
)

router.patch(
    "/:id",
    upload.single("image"),
    MenuController.updateMenuItem
)

router.delete("/:id", MenuController.deleteMenuItem)

module.exports = router