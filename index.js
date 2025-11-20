require('dotenv').config()/*  configuring dotenv package to server for loading env variables to process.env */


const express=require('express')/* importing express */
const cors=require('cors')
require('./Connect/dbConnect.js')
const router=require('./routes/router.js')







const server=express()
server.use(cors())
server.use(express.json())/* configuring json middleware to convert json data format to native */
server.use(router)
// server.use(jwtmiddle)  /* configure jwt here before router */



const PORT=3000||process.env.PORT/* setting default port number and alternate portnumber from env */

server.listen(PORT,()=>{/* for making server run and wait for requests */
    console.log('server Running at:',PORT);
    
})
