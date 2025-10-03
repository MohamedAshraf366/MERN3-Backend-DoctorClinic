let mogoose = require('mongoose')
let express = require('express')
const auth = require('../auth/middleWare')
let router = express.Router()
let multer = require('multer')
let path = require('path')
let Department = require('../models/departmentSchema')

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, '../public/department'))
  },
  filename: function (req, file, cb) {
    // const ext = path.extname(file.originalname) // امتداد الملف
        const ext = path.extname(file.originalname)  // نجيب الامتداد الأصلي
        const filename = Date.now() + '-' + file.fieldname + ext
        cb(null, filename)
  }
})

const upload = multer({ storage: storage })
//1- to create the new department, and auth to make sure that admin is loged in
router.post('/addDepartment', auth('admin'),upload.single('image'), async(req, resp)=>{
    try{
        // if(req.user.role !== 'admin' || req.user.role!=='Admin' || req.user.role!=='ADMIN'){
        //     return resp.status(403).json({status:'fail', data:"Not authorized"})
        // }
        let{name, description} = req.body
        if(!name || !description){
            return resp.status(404).json({status:'fail', data:"Department:Thanks to fill required Data"})
        }
        let department = new Department({
        name,
        description,
        image: req.file ? req.file.filename : undefined
        });
        await department.save()
        resp.status(200).json({status:'success', data:department})
    }
    catch(error){
        resp.status(500).json({status:'error', data:error.message})
    }


})
//to get and show all departments
router.get('/allDepartments', async(req, resp)=>{
    try{
        let department = await Department.find()
    if(!department){
        return resp.status(404).json({status:'fail', data:"Department:No Departments Yet"})
    }
    resp.status(200).json({status:'success', data:department})
    }
    catch(error){
        resp.status(500).json({status:'error', data:error.message})
    }

})
//route to count number of departments
router.get('/count', async(req, resp)=>{
    try{
        let count = await Department.countDocuments()
     resp.status(200).json({status:'success', data:count})
    }
    catch(error){
        resp.status(500).json({status:'error', data:error.message})
    }
})
module.exports = router