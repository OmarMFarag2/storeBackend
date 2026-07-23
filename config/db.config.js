const mongoose = require('mongoose');

exports.connectDb = async () => {
    try {
        const conn = await mongoose.connect(process.env.DB_URI);
        console.log(`connected`);
    }
    catch (err) {
        console.log(`Connection Error :${err.message}`);
        process.exit(1);

    }
}
