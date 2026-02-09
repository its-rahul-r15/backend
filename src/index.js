import dotenv from 'dotenv';
import mongoose, { connect } from 'mongoose'
import {DB_NAME} from './constants.js'
import connectDB from './db/index.js'
import {app} from './app.js'

dotenv.config({
    path: './.env'
});

connectDB()
.then(()=>{
    app.listen(process.env.PORT || 8000, ()=>{
        console.log('server is running');
        
    })
})
.catch((err)=>{
    console.log('mongodb connection faield', err);
    
})