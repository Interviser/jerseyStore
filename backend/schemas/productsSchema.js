const mongoose = require('mongoose');

const schema = new mongoose.Schema({
    name: {
        type : String,
        required: true,
        trim: true,
        maxlength:100
    },
    team: {
        type: String,
        required: true,
        index: true
    },
    price: {
        type: Number,
        required: true,
        min: 0
    },
    image:{
        type:String,
        required: true,
        trim: true
    },
    sizes:[String],
    isActive:{
        type: Boolean,
        default: true
    },
    createdAt: {
        type: Date,
        default : Date.now
    }
})

const productSchema = mongoose.model("Jersey", schema)

module.exports = {productSchema}