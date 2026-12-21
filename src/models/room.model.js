
const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    rent: {
        type: Number,
        required: true
    },

    location: {
        type: String,
        required: true
    },

    roommatesNeeded: {
        type: Number,
        required: true
    },

    image: {
        type: String
    },

    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }
}, { timestamps: true });

module.exports = mongoose.model("Room", roomSchema);
