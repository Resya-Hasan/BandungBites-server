
const crypto = require('crypto');

const generateOrderNumber = () => {
    const date = new Date();
    const dateString = date.toISOString().slice(0, 10).replace(/-/g, '');

    const randomString = crypto
        .randomBytes(3)
        .toString('hex')
        .toUpperCase();

    return `BB-${dateString}-${randomString}`;
};

module.exports = generateOrderNumber;
