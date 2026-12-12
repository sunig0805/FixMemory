const mongoose = require("mongoose");

const attemptSchema = new mongoose.Schema({
    description: {
        type: String,
        required: true,
        trim: true
    },
    result: {
        type: String,
        enum: ["Failed", "Successful"],
        required: true
    },
    timeSpent: {
        type: Number,
        default: 0,
        min: 0
    }
});

const errorSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
        maxlength: 150
    },
    errorMessage: {
        type: String,
        required: true,
        trim: true
    },
    technology: {
        type: String,
        required: true,
        trim: true
    },
    category: {
        type: String,
        enum: [
            "Database",
            "Frontend",
            "Backend",
            "Dependencies",
            "Git",
            "Configuration",
            "Other"
        ],
        default: "Other"
    },
    rootCause: {
        type: String,
        trim: true,
        default: ""
    },
    solution: {
        type: String,
        trim: true,
        default: ""
    },
    prevention: {
        type: String,
        trim: true,
        default: ""
    },
    status: {
        type: String,
        enum: ["Unresolved", "Resolved"],
        default: "Unresolved"
    },
    attempts: {
        type: [attemptSchema],
        default: []
    },
    timeSpent: {
        type: Number,
        default: 0,
        min: 0
    },
    recurrenceCount: {
        type: Number,
        default: 0,
        min: 0
    },
    timeSaved: {
        type: Number,
        default: 0,
        min: 0
    }
}, {
    timestamps: true
});

module.exports = mongoose.model("ErrorRecord", errorSchema);