const path = require("path")
const express = require("express")
const { title } = require("process")
const router = express.Router()


const data = {
    title: "derslikler",
    contents: ["web development", "mobile development", "data", "programming"],
    products: [
        {
            ProductId: "1",
            img: "/public/image/1.avif",
            productName: "javaDersleri",
            descripton: "asbsbsbsbsbsbsbssbsbbsbsbsb"

        },
        {
            ProductId: "2",
            img: "/public/image/2.jpg",
            productName: "javaDersleri2",
            Desc: "asbsbsbsbsbsbsbssbsbbsbsbsb"

        },
        {
            ProductId: "3",
            img: "/public/image/3.jpeg",
            productName: "javaDersleri3",
            Desc: "asbsbsbsbsbsbsbssbsbbsbsbsb"

        }
    ]
}




router.use("/blog/:blogId", (req, res) => {
    res.render("users/blog-views")
})
router.use("/blog", (req, res) => {
    res.render("users/blog",data)
})
router.use("/", (req, res) => {
    res.render("users/index", data)
})


module.exports = router
