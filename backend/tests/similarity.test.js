const test = require("node:test");
const assert = require("node:assert/strict");
const calculateSimilarity = require("../utils/similarity");

test("Identical error messages", () => {
    assert.equal(
        calculateSimilarity("Timeout error", "Timeout error"),
        100
    );
});

test("Partially matching error messages", () => {
    assert.equal(
        calculateSimilarity(
            "Database connection timeout",
            "Database connection error"
        ),
        50
    );
});

test("Different error messages", () => {
    assert.equal(
        calculateSimilarity("Database timeout", "React rendering"),
        0
    );
});

test("Empty input", () => {
    assert.equal(
        calculateSimilarity("", "Some error"),
        0
    );
});

test("Both inputs are empty", () => {
    assert.equal(calculateSimilarity("", ""), 0);
});

test("Case insensitive matching", () => {
    assert.equal(
        calculateSimilarity("DATABASE ERROR", "database error"),
        100
    );
});

test("Punctuation handling", () => {
    assert.equal(
        calculateSimilarity("Database-error!", "Database error"),
        100
    );
});

test("Different word order", () => {
    assert.equal(
        calculateSimilarity(
            "Debugging timeout issue",
            "Timeout debugging issue"
        ),
        100
    );
});

test("Invalid input handling", () => {
    assert.equal(calculateSimilarity(123, "Database"), 0);
    assert.equal(calculateSimilarity(null, "Database"), 0);
    assert.equal(calculateSimilarity(undefined, ""), 0);
});

test("Repeated words do not affect similarity", () => {
    assert.equal(
        calculateSimilarity(
            "Database database error",
            "Database error"
        ),
        100
    );
});

test("Similarity is symmetric", () => {
    const first = "Database connection timeout";
    const second = "Database timeout";

    assert.equal(
        calculateSimilarity(first, second),
        calculateSimilarity(second, first)
    );
});

test("Single common word", () => {
    assert.equal(
        calculateSimilarity("Database timeout", "Network timeout"),
        33
    );
});