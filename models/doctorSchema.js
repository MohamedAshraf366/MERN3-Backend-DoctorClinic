let mongoose = require('mongoose')
let DoctorSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    specality:{
        type:String,
        required:true,
    },
    image:{
        type:String,
        default:'default.png'
    },
    description:{
        type:String,
        required:true,
    },
    experienceYears:{
        type:Number,
        required:true,
    },
    
})

let Doctor = mongoose.model('Doctor', DoctorSchema)
module.exports = Doctor
