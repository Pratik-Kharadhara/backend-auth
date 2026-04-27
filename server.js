const app = require('./src/app');
const connectDB = require('./src/db/db');


connectDB();

app.listen(3456 , ()=>{
    console.log('server is walking on 3456');
})