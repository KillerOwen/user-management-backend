require("dotenv").config();
const app = require('./app')
const connectToDb = require('./src/config/db')
const PORT = process.env.PORT || 5000;

connectToDb((err) => {
    if(!err){
        app.listen(PORT, () => {
            console.log(`Server is listening at port ${PORT}....`);
        })
    }
    else{
        process.exit(1);
    }
})