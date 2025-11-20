const mongoose=require('mongoose')

mongoose.connect(process.env.DATABASE).then((res)=>{
    console.log("server connected with mongodb atlas");
    
}).catch(err=>{
    console.log(err);
    

})
 