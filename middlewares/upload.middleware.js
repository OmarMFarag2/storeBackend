const multer = require('multer');
const path = require('path');

const filter = (req,file,cb)=>{
    const ext = path.extname(file.originalname).toLowerCase();
    const allowedExt = ['.jpg','.png','.jpeg'];
    if(!allowedExt.includes(ext)){
       return cb(new Error('invalid extension: Only .jpg , .png and .jpeg are allowed'))
    }
    cb(null,true);
}


const storage = multer.diskStorage({
    destination: (req,file,cb)=>{
        cb(null, 'uploads');
    },
    filename: (req,file,cb)=>{
        cb(null, Date.now() + '_' + file.originalname);
    }
})

const MB = 1024 * 1024;

module.exports = multer({
    storage,
    filter
,
    limits:{fileSize: 2 * MB}
})