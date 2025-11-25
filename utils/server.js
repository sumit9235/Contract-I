require("dotenv").config();
const app = require("./app.js");
const {connection} = require('../config/db.js');

app.listen(process.env.PORT, async () => {
    try {
        await connection();
        console.log('connected to database');
    } catch (error) {
        console.log(error.message)
    }
});