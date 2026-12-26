const mongoose = require('mongoose');

const gameSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'თამაშის სახელი აუცილებელია'],
            trim: true,
        },
        platform: {
            type: String,
            required: [true, 'პლატფორმა აუცილებელია'],
            enum: ['PC', 'Xbox', 'PlayStation', 'Nintendo', 'Mobile'],
            default: 'PC',
        },
        status: {
            type: String,
            enum: ['დასახური', 'ვთამაშობ', 'დახურული', 'ონლაინ'],
            default: 'დასახური',
        },
        rating: {
            type: Number,
            min: 1,
            max: 10,
            default: 5,
        },
        notes: {
            type: String,
            default: '',
            trim: true,
        },
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model('Game', gameSchema);