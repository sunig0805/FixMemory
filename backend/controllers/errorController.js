const ErrorRecord = require("../models/ErrorRecord");
const calculateSimilarity = require("../utils/similarity");

// Handle errors
function handleError(res, error) {
    if (error.name === "ValidationError" || error.name === "CastError") {
        return res.status(400).json({ message: error.message });
    }

    console.error(error.message);

    res.status(500).json({
        message: "Something went wrong"
    });
}

// Get all error records
const getErrors = async (req, res) => {
    try {
        const errors = await ErrorRecord.find().sort({ createdAt: -1 });

        res.json(errors);
    } catch (error) {
        handleError(res, error);
    }
};

// Add a new error
const addError = async (req, res) => {
    try {
        const {
            title, errorMessage, technology, category,
            rootCause, solution, prevention, status, timeSpent
        } = req.body || {};

        if (typeof title !== "string" || !title.trim()) {
            return res.status(400).json({
                message: "Error title is required"
            });
        }

        if (typeof errorMessage !== "string" || !errorMessage.trim()) {
            return res.status(400).json({
                message: "Error message is required"
            });
        }

        if (typeof technology !== "string" || !technology.trim()) {
            return res.status(400).json({
                message: "Technology is required"
            });
        }

        if (status === "Resolved" &&
            (typeof solution !== "string" || !solution.trim())) {
            return res.status(400).json({
                message: "Enter a solution before marking an error as resolved"
            });
        }

        const record = await ErrorRecord.create({
            title,
            errorMessage,
            technology,
            category,
            rootCause,
            solution,
            prevention,
            status,
            timeSpent
        });

        res.status(201).json(record);

    } catch (error) {
        handleError(res, error);
    }
};

// Update an existing error
const updateError = async (req, res) => {
    try {
        const record = await ErrorRecord.findById(req.params.id);

        if (!record) {
            return res.status(404).json({
                message: "Error record not found"
            });
        }

        const updates = req.body || {};

        const newStatus = updates.status !== undefined
            ? updates.status
            : record.status;

        const newSolution = updates.solution !== undefined
            ? updates.solution
            : record.solution;

        if (newStatus === "Resolved" &&
            (typeof newSolution !== "string" || !newSolution.trim())) {
            return res.status(400).json({
                message: "A resolved error must have a solution"
            });
        }

        const fields = [
            "title",
            "errorMessage",
            "technology",
            "category",
            "rootCause",
            "solution",
            "prevention",
            "status",
            "timeSpent"
        ];

        fields.forEach(field => {
            if (updates[field] !== undefined) {
                record[field] = updates[field];
            }
        });

        await record.save();

        res.json(record);

    } catch (error) {
        handleError(res, error);
    }
};

// Delete an error
const deleteError = async (req, res) => {
    try {
        const record = await ErrorRecord.findByIdAndDelete(req.params.id);

        if (!record) {
            return res.status(404).json({
                message: "Error record not found"
            });
        }

        res.json({
            message: "Error deleted successfully"
        });

    } catch (error) {
        handleError(res, error);
    }
};

// Find similar resolved errors
const searchErrors = async (req, res) => {
    try {
        const query = req.query.q;

        if (typeof query !== "string" || !query.trim()) {
            return res.status(400).json({
                message: "Enter an error message to search"
            });
        }

        const errors = await ErrorRecord.find({
            status: "Resolved"
        });

        const matches = errors.map(record => {
            const score = Math.max(
                calculateSimilarity(query, record.title),
                calculateSimilarity(query, record.errorMessage)
            );

            return {
                ...record.toObject(),
                similarity: score
            };
        });

        const results = matches
            .filter(record => record.similarity > 0)
            .sort((a, b) => b.similarity - a.similarity)
            .slice(0, 10);

        res.json(results);

    } catch (error) {
        handleError(res, error);
    }
};

// Add a debugging attempt
const addAttempt = async (req, res) => {
    try {
        const { description, result, timeSpent } = req.body || {};

        if (typeof description !== "string" || !description.trim()) {
            return res.status(400).json({
                message: "Attempt description is required"
            });
        }

        if (!["Failed", "Successful"].includes(result)) {
            return res.status(400).json({
                message: "Result must be Failed or Successful"
            });
        }

        if (typeof timeSpent !== "number" ||
            !Number.isFinite(timeSpent) || timeSpent < 0) {
            return res.status(400).json({
                message: "Enter a valid time spent"
            });
        }

        const record = await ErrorRecord.findById(req.params.id);

        if (!record) {
            return res.status(404).json({
                message: "Error record not found"
            });
        }

        record.attempts.push({
            description,
            result,
            timeSpent
        });

        await record.save();

        res.json(record);

    } catch (error) {
        handleError(res, error);
    }
};

// Record a successful reuse of a solution
const recordRecurrence = async (req, res) => {
    try {
        const reuseTime = req.body?.reuseTime;

        if (typeof reuseTime !== "number" ||
            !Number.isFinite(reuseTime) || reuseTime <= 0) {
            return res.status(400).json({
                message: "Debugging time must be greater than zero"
            });
        }

        const record = await ErrorRecord.findById(req.params.id);

        if (!record) {
            return res.status(404).json({
                message: "Error record not found"
            });
        }

        if (record.status !== "Resolved") {
            return res.status(400).json({
                message: "Only resolved errors can be reused"
            });
        }

        // Calculate estimated time saved
        const savedTime = Math.max(
            0,
            record.timeSpent - reuseTime
        );

        record.recurrenceCount += 1;
        record.timeSaved += savedTime;

        await record.save();

        res.json(record);

    } catch (error) {
        handleError(res, error);
    }
};

// Dashboard statistics
const getStats = async (req, res) => {
    try {
        const errors = await ErrorRecord.find();

        const resolved = errors.filter(
            record => record.status === "Resolved"
        ).length;

        let totalTimeSaved = 0;
        let totalRecurrences = 0;
        let failedAttempts = 0;

        const categories = {};

        errors.forEach(record => {
            totalTimeSaved += record.timeSaved;
            totalRecurrences += record.recurrenceCount;

            failedAttempts += record.attempts.filter(
                attempt => attempt.result === "Failed"
            ).length;

            categories[record.category] =
                (categories[record.category] || 0)
                + 1 + record.recurrenceCount;
        });

        const categoryStats = Object.entries(categories)
            .map(([category, count]) => ({
                category,
                count
            }))
            .sort((a, b) => b.count - a.count);

        res.json({
            totalErrors: errors.length,
            resolved,
            unresolved: errors.length - resolved,
            totalTimeSaved,
            totalRecurrences,
            failedAttempts,
            categoryStats
        });

    } catch (error) {
        handleError(res, error);
    }
};

module.exports = {
    getErrors,
    addError,
    updateError,
    deleteError,
    searchErrors,
    addAttempt,
    recordRecurrence,
    getStats
};