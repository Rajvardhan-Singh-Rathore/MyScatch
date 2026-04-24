const express = require("express");
const router = express.Router();
const addressModel = require("../models/addressmodel");
const isLoggedIn = require("../middlewares/isLoggedIn");

router.post("/create", isLoggedIn, async function (req, res) {
  try {
    let { fullname, address1, address2, housename, housenumber, landmark, country, state, pincode, mobile, size, notes } = req.body;
    await addressModel.create({
      fullname, address1, address2, housename, housenumber, landmark, country, state, pincode, mobile, size, notes,
    });
    res.status(200).json({ success: true });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
