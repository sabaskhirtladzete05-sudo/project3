const express = require('express');
const Game = require('../models/Game');

const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const { userId } = req.query;
        const filter = userId ? { userId } : {};
        const games = await Game.find(filter).sort({ createdAt: -1 });
        res.status(200).json(games);
    } catch (error) {
        res.status(500).json({ message: 'თამაშების წამოღება ვერ მოხერხდა', error: error.message });
    }
});

router.post('/', async (req, res) => {
    try {
        const { title, platform, status, rating, notes, userId } = req.body;

        if (!title || !userId) {
            return res.status(400).json({ message: 'თამაშის სახელი და userId აუცილებელია' });
        }

        const newGame = await Game.create({
            title,
            platform,
            status,
            rating,
            notes,
            userId,
        });

        res.status(201).json(newGame);
    } catch (error) {
        res.status(400).json({ message: 'თამაშის დამატება ვერ მოხერხდა', error: error.message });
    }
});

router.put('/:id', async (req, res) => {
    try {
        const updatedGame = await Game.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });

        if (!updatedGame) {
            return res.status(404).json({ message: 'თამაში ვერ მოიძებნა' });
        }

        res.status(200).json(updatedGame);
    } catch (error) {
        res.status(400).json({ message: 'განახლება ვერ მოხერხდა', error: error.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const deletedGame = await Game.findByIdAndDelete(req.params.id);

        if (!deletedGame) {
            return res.status(404).json({ message: 'თამაში ვერ მოიძებნა' });
        }

        res.status(200).json({ message: 'თამაში წაიშალა', id: deletedGame._id });
    } catch (error) {
        res.status(500).json({ message: 'წაშლა ვერ მოხერხდა', error: error.message });
    }
});

module.exports = router;