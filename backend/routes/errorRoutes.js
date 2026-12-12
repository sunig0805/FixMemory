const express = require("express");

const {
    getErrors,
    addError,
    updateError,
    deleteError,
    searchErrors,
    addAttempt,
    recordRecurrence,
    getStats
} = require("../controllers/errorController");

const router = express.Router();

router.get("/", getErrors);
router.get("/search", searchErrors);
router.get("/stats", getStats);

router.post("/", addError);
router.put("/:id", updateError);
router.delete("/:id", deleteError);

router.post("/:id/attempts", addAttempt);
router.post("/:id/recurrence", recordRecurrence);

module.exports = router;