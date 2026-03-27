const router = require("express").Router();
const { issueBook, returnBook } = require("../controllers/transactionController");

router.post("/issue", issueBook);
router.put("/return/:id", returnBook);

module.exports = router;