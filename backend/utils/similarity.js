function getWords(text) {
    if (typeof text !== "string") {
        return [];
    }

    return text
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, " ")
        .split(/\s+/)
        .filter(word => word.length > 2);
}

function calculateSimilarity(text1, text2) {
    const words1 = new Set(getWords(text1));
    const words2 = new Set(getWords(text2));

    let commonWords = 0;

    for (const word of words1) {
        if (words2.has(word)) {
            commonWords++;
        }
    }

    const totalWords = new Set([...words1, ...words2]).size;

    if (totalWords === 0) {
        return 0;
    }

    return Math.round((commonWords / totalWords) * 100);
}

module.exports = calculateSimilarity;