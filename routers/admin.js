const path = require("path")
const express = require("express")
const router = express.Router()

router.use("/blog-list", (req, res) => {
    res.render("admins/blog-list")
})

router.use("/blog-create", (req, res) => {
    res.render("admins/blog-create")
})

router.use("/blog-edit/:blogId", (req, res) => {
    res.render("admins/blog-edit")
})



module.exports = router
