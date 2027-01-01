const mongoose = require("mongoose");

const shoppingListSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    items: [{
        name: {
            type: String,
            required: true,
            trim: true
        },
        quantity: {
            type: String,
            default: ""
        },
        purchased: {
            type: Boolean,
            default: false
        }
    }]
}, {
    timestamps: true
});

module.exports = mongoose.model("ShoppingList", shoppingListSchema);