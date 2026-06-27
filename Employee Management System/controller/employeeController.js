const Employees=require('../models/employees');
const addEmployee=async(req,res)=>{
try{
const{name,email,rank,city}=req.body;
if(!name ||!email ||!rank ||!city){
    return res.status(400).json({
        status:false,
        message:'Please fill all required fields',
    })
}
const employee=await Employees.create({name,email,rank,city});
res.status(200).json({
    status:true,
    message:'Employees data added successfully',
    data:employee
})
}catch(error){
    console.log('Error while connecting to server:',error)
res.status(500).json({
    status:false,
    message:'Error connecting to server while adding employee data'
})
}
}
const getEmployeeData=async(req,res)=>{
try{
    const employee=await Employees.find();
return res.status(200).json({
status:true,
message:'Data fetched successfully',
count:employee.length,
data:employee
})
}catch(error){
    res.status(400).json({
        status:false,
        message:'Error occur while fetching data',
        error:error.message
    })
}
}
const getEmployeeDatabyId=async(req,res)=>{
    try{
        const employee=await Employees.findById(req.params.id);
 if(!employee){
    return res.status(404).json({
        status:false,
        message:'Data not found'
    })
}
    res.status(200).json({
        status:true,
        message:'Here is employee data',
        data:employee
    })

}catch(error){
if(error.name=='castError'){
    res.status(400).json({
        status:false,
        message:'Invalid ID format',
    })
}
res.status(500).json({
    status:false,
    message:'server error',
})
}
}
const updateEmployeeData=async(req,res)=>{
    try{
    const{name,email,rank,city}=req.body;
    if(!name || !email || !rank || !city ){
        return res.status(400).json({
            status:false,
            message:'All fields must be required'
        })
    }
    const updateData={};
    updateData.name=name,
    updateData.email=email,
    updateData.rank=rank,
    updateData.city=city
    const employee=await Employees.findByIdAndUpdate(req.params.id,updateData, { new: true })
    if(!employee){
        return res.status(404).json({
            status:false,
            message:'Data Not Found!'
        })
    }
    res.status(200).json({
        status:true,
        message:'Data updated successfully',
        data:employee
    })
}catch(error){
if(error.name==='CastError'){
    return res.status(400).json({
    status:false,
    message:'Invalid ID format'
    })
}
res.status(500).json({
    status:false,
    message:'Server'
})
}
}
const deleteEmployeeData=async(req,res)=>{
try{
    const employee=await Employees.findByIdAndDelete(req.params.id);
    return res.status(200).json({
        status:true,
        message:'Data deleted successfully'
    })
}catch(error){
    if(error.name==='CastError'){
    return res.status(400).json({
    status:false,
    message:'Invalid ID format'
    })
}
res.status(500).json({
    status:false,
    message:'Server'
})
}
}
module.exports={addEmployee,getEmployeeData,getEmployeeDatabyId,updateEmployeeData,deleteEmployeeData};