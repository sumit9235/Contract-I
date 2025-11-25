const deepMerge = (target, source) => {

    for (const key in source) {
        if (Array.isArray(source[key])) {
            target[key] = (target[key] || []).concat(source[key]);
        } else if (typeof source[key] === "object" && source[key] !== null) {
            target[key] = deepMerge(target[key] || {}, source[key]);
        } else if (source[key]) {
            target[key] = source[key];
        }
    }
    return target;

}


const chunkText = (text, maxSize = 3000) => {
    const chunks = [];
    while (text.length > 0) {
        chunks.push(text.slice(0, maxSize));
        text = text.slice(maxSize);
    }

    return chunks;
}

module.exports = {
    deepMerge, chunkText
}