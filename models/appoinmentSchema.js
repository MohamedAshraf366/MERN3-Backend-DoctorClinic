let mongoose = require('mongoose')
let AppoinmentSchema = new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        // required:true,
    },
    doctor:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Doctor',
        required:true,
    },
    reason:{
        type:String,
        required:true,
    },
    date:{
        type:Date
    }
    
},{timestamps:true})

let Appoinment = mongoose.model('Appoinment', AppoinmentSchema)
module.exports = Appoinment
