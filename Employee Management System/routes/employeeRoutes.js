const express=require('express');
const router=express.Router();
const{addEmployee,getEmployeeData,getEmployeeDatabyId,updateEmployeeData,deleteEmployeeData}=require('../controller/employeeController');
router.post('/add',addEmployee);
router.get('/all',getEmployeeData);
router.get('/getEmployee/:id',getEmployeeDatabyId);
router.put('/update/:id',updateEmployeeData);
router.delete('/delete/:id',deleteEmployeeData);

module.exports=router;