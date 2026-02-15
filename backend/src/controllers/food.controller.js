const foodModel = require('../models/food.model');
const fs = require('fs');
const path = require('path');
const { v4: uuid } = require('uuid');

async function createFood(req, res) {
    try {
        const videoFilename = `video-${uuid()}-${req.file.originalname}`;
        const videoPath = path.join(__dirname, '../../uploads/videos', videoFilename);
        
        const dir = path.dirname(videoPath);
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }

        fs.writeFileSync(videoPath, req.file.buffer);

        const newFood = await foodModel.create({
            name: req.body.name,
            video: `/videos/${videoFilename}`,
            description: req.body.description || '',
            foodPartner: req.foodPartner._id
        });

        res.status(201).json({
            success: true,
            message: "Food created successfully",
            data: {
                id: newFood._id,
                name: newFood.name,
                videoUrl: `http://localhost:3000${newFood.video}`
            }
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

async function getAllFoodItems(req, res) {
    try {
        const foods = await foodModel.find().populate('foodPartner', 'name');
        
        res.status(200).json({
            success: true,
            count: foods.length,
            data: foods.map(food => ({
                id: food._id,
                name: food.name,
                description: food.description,
                videoUrl: `http://localhost:3000${food.video}`,
                foodPartner: food.foodPartner?.name || 'Unknown'
            }))
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

module.exports = { createFood, getAllFoodItems };
