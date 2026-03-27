const Membership = require("../models/membership");

exports.addMembership = async (req, res) => {
  const { userId, duration } = req.body;

  if (!userId || !duration)
    return res.status(400).json({ msg: "All fields required" });

  const m = await Membership.create({ userId, duration });
  res.json(m);
};