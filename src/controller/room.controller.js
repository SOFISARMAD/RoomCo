
const Room = require("../models/room.model");

const createRoom = async (req, res) => {
    try {
        const {
            title,
            description,
            rent,
            location,
            roommatesNeeded
        } = req.body;

        if (!title || !description || !rent || !location || !roommatesNeeded) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const room = await Room.create({
            title,
            description,
            rent,
            location,
            roommatesNeeded,
            owner: req.user.id
        });

        res.status(201).json({
            message: "Room posted successfully",
            room: room
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Failed to post room"
        });
    }
};

module.exports = { createRoom };
