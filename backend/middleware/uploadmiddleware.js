const multer = require("multer");
const storage=require("../config/cloudinary");

const upload=multer({
    storage,
    limits:{
        fileSize:5*1024*1024
    },
    fileFilter:(req,file,cb) =>{
        const allowedTypes=["image/jpeg","image/png","image/webp","image/jpg"];
        if(allowedTypes.includes(file.mimetype)){
            cb(null,true);
        }else{
            cb(new Error("Only JPG,PNG,JPG and WEBP images are allowed"));
        }
    }
});
module.exports = upload;