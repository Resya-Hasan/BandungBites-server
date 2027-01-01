const express = require("express")
const router = express.Router()
const CategoryController = require("./category.controller")
const authenticationMiddleware = require("../../middlewares/authentication")
const authorizationMiddleware = require("../../middlewares/authorization")

router.get("/", CategoryController.getAllCategories)

router.use(authenticationMiddleware)
router.use(authorizationMiddleware("admin"))

router.post('/', CategoryController.createCategory)
router.patch('/:id', CategoryController.updateCategory)
router.delete('/:id', CategoryController.deleteCategory)

module.exports = router