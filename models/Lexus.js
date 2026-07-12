const { collection } = require("../../../../Lectures/Unit-2/fruits-code-along/models/Fruit")

const mongoose = require('mongoose')

const lexusSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true,
        minLenght: 3,
        maxLenght: 20 
    },
    color:{
        type: String,
        required: true,
        minLenght: 3,
        maxLenght: 10 
    },
    carType:{
        type: String,
        required: true,
        enum: ['Sports', 'SUV', 'Sedan']
    },
    year:{
        type: Number,
        required: true,
        min: 1989,
        max: 2026
    },
    isLuxury:{
        type: Boolean,
        default: true
    },
    price:{
        type: Number,
        required: true,
        min: 10000,
        max: 300000
    }
})

const Lexus = mongoose.model('Lexus', lexusSchema)
module.exports = Lexus