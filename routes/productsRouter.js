const express = require("express");
const router = express.Router();
const upload = require("../config/multer-config");
const productModel = require("../models/productmodel");
const isLoggedIn = require("../middlewares/isLoggedIn");

router.post("/create", isLoggedIn, upload.single("image"), async function (req, res) {
  try {
    let { name, price, discount, bgcolor, date, stock } = req.body;
    if (!req.file) {
      req.flash("error", "Please upload a product image");
      return res.redirect("/owners/admin");
    }
    await productModel.create({
      image: req.file.buffer,
      name,
      price,
      discount,
      bgcolor,
      date,
      stock,
    });
    req.flash("success", "Product created successfully");
    res.redirect("/owners/admin");
  } catch (err) {
    console.log(err);
    req.flash("error", "Upload failed: " + err.message);
    return res.redirect("/owners/admin");
  }
});

module.exports = router;
