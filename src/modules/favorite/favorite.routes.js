const express = require("express")
const router = express.Router()
const FavoriteController = require("./favorite.controller")
const authenticationMiddleware = require("../../middlewares/authentication")

router.use(authenticationMiddleware)

router.get("/", FavoriteController.getFavorites)
router.post("/", FavoriteController.addFavorite)

module.exports = router