const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'სახელი აუცილებელია'],
            trim: true,
        },
        email: {
            type: String,
            required: [true, 'ელ. ფოსტა აუცილებელია'],
            unique: true,
            lowercase: true,
            trim: true,
        },
        password: {
            type: String,
            required: [true, 'პაროლი აუცილებელია'],
            minlength: 6,
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);