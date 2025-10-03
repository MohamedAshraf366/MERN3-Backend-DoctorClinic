let mongoose = require('mongoose')
let express = require('express')
let router = express.Router()
let Doctor = require('../models/doctorSchema')
let multer = require('multer')
let path = require('path')

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, '../public/doctor'))
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname)  // نجيب الامتداد الأصلي
    const filename = Date.now() + '-' + file.fieldname + ext
    cb(null, filename)
  }
})

const upload = multer({ storage: storage })

//1- Add Doctors
router.post('/addDoctor', upload.single('image'),async(req, resp)=>{
    try{
        let{name, specality, description, experienceYears} = req.body
        if(!name || !specality || !description || !experienceYears){
            return resp.status(404).json({status:'fail', data:"can't create the doctor"})
        }
        let newDoctor = new Doctor({name, specality, description, experienceYears,
            image:req.file ? req.file.filename:undefined
            //image: req.file ? `/doctor/${req.file.filename}` : undefined
        })
        await newDoctor.save()
        resp.status(200).json({status:'success', data:newDoctor})
    }
    catch(error){
        resp.status(500).json({status:'error', data:error.message})
    }
})

//2- show all dooctor
router.get('/allDoctors', async(req, resp)=>{
    try{
        let doctor = await Doctor.find()
        if(!doctor){
            return resp.status(404).json({status:'fail', data:"No doctor in the list"})
        }
        resp.status(200).json({status:'success', data:doctor})
    }
    catch(error){
        resp.status(500).json({status:'error', data:error.message})
    }
})


//route to count number of doctors
router.get('/count', async(req, resp)=>{
    try{
        let count = await Doctor.countDocuments()
     resp.status(200).json({status:'success', data:count})
    }
    catch(error){
        resp.status(500).json({status:'error', data:error.message})
    }
})
//To show doctor by specality
router.get('/bySpecality/:specality', async(req, resp)=>{
    try{
        let {specality} = req.params
        specality = specality.toLowerCase()
        let doctor = await Doctor.find({
            specality:{$regex: new RegExp(specality, 'i')}})
    resp.status(200).json({status:'success', data:doctor})
    }
    catch(error){
        resp.status(500).json({status:'error', data:error.message})
    }
})
// 4- show the data of specific doctor, all id router put last to avoid error
router.get('/:id', async(req, resp)=>{
    try{
    let{id} = req.params
    let doctor = await Doctor.findById(id,{'__v':0})
    if(!doctor){
            return resp.status(404).json({status:'fail', data:"No doctor in the list"})
        }
        resp.status(200).json({status:'success', data:doctor})
    }
    catch(error){
        resp.status(500).json({status:'error', data:error.message})
    }
})

module.exports = router