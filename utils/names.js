// Helpers for formatting user names consistently across the app.

function capitalizeWord(word) {
    return word.charAt(0).toUpperCase() + word.slice(1);
}

// Trim a name and capitalize the first letter of each word.
function capitalizeName(name) {
    if (typeof name !== 'string') return '';
    return name.trim().split(/\s+/).filter(Boolean).map(capitalizeWord).join(' ');
}

// Return the first word of a name, capitalized.
function firstName(name) {
    const full = capitalizeName(name);
    return full ? full.split(' ')[0] : '';
}

module.exports = { capitalizeName, firstName };
