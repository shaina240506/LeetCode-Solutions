/**
 * @param {Object|Array} obj
 * @return {Object|Array}
 */
var compactObject = function(obj) {
    if (Array.isArray(obj)) {
        return obj
            .filter(Boolean)
            .map(compactObject);
    }

    if (obj !== null && typeof obj === "object") {
        const result = {};

        for (const key in obj) {
            const value = compactObject(obj[key]);

            if (value) {
                result[key] = value;
            }
        }

        return result;
    }

    return obj;
};