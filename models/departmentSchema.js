let mongoose = require('mongoose')
let departmentSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    description:{
        type:String,
        required:true,
    },
    image:{
        type:String,
        default:'default.png'
    },
})
let Department = mongoose.model('Department', departmentSchema)
module.exports = Department