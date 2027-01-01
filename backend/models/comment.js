const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        require:true
    },
    recipe:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"Recipe",
        required:true
    },
    comment:{
        type:String,
        require:true,
        trim:true,
        minlength:2,
        maxlength:1000
    }
},{timestamps:true
});
module.exports = mongoose.model("Comment",commentSchema);