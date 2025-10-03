let mongoose = require('mongoose')
let express = require('express')
let router = express.Router()
let Appoinment = require('../models/appoinmentSchema')
const auth = require('../auth/middleWare')
router.post('/addAppoinment', auth(),async(req, resp)=>{
    try{
        let{doctor, reason, date} = req.body
        if(!doctor || !reason || !date){
            return resp.status(404).json({status:'fail', data:"Appoinment: All field are required"})
        }
        if (!mongoose.Types.ObjectId.isValid(doctor)) {
            return resp.status(400).json({ status: "fail", data: "Invalid doctor ID" });
            }
        let appoinment = new Appoinment({
            user:req.user.id
            , doctor, reason, date})
        await appoinment.save()
        resp.status(200).json({status:'success', data:appoinment})
        }
        catch(error){
        resp.status(500).json({status:'error', data:error.message})
    }
})

router.get('/myappoinment',auth(), async(req, resp)=>{
    try{
        let appoinment = await Appoinment.find({user:req.user.id}).populate('doctor')
        //populate('doctor') to see deoctor nfo not just the doctor id
        if(!appoinment){
            return resp.status(404).json({status:'fail', data:"can't find this appoinment"})
        }
        resp.status(200).json({status:'success', data:appoinment})
        }
        catch(error){
        resp.status(500).json({status:'error', data:error.message})
    }
})

router.delete('/deleteAppoinment/:id', async(req, resp)=>{
    try{
        let {id} = req.params
        let appoinment = await Appoinment.findByIdAndDelete(id)
        if(!appoinment){
            return resp.status(404).json({status:'fail', data:"can't find this appoinment"})
        }
        resp.status(200).json({status:'success', data:appoinment})
    }
    catch(error){
        resp.status(500).json({status:'error', data:error.message})
    }
})

module.exports = router
