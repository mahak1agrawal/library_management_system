const router = require("express").Router();
const { addMembership } = require("../controllers/membershipController");

router.post("/", addMembership);

module.exports = router;