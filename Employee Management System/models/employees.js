const mongoose=require('mongoose');
const employeeschema=new mongoose.Schema({
    name:{
       type:String,
       required:[true,'Name is required'],
       trim:true,
       minLength:[3,'Name must be at least 3 characters long'],
       maxLength:[50,'Name cannot be more than 50 characters long'],
    },
    email:{
        type:String,
        require:[true,'email is required!'],
        lowercase:true,
        trim:true,
        trim:true,
    },
    rank:{
        type:String,
        required:[true,'Your rank is required!'],
        enum:{
            values:['HR','Manager','IT Engineer','Web Developer','AI Engineer','Mobile App Developer'],
            message:'Your ranking positions are: HR,Manager,IT Engineer,Web Developer,AI Engineer,Mobile App Developer'
        }
    },
    city:{
         type:String,
         required:[true,'Your City is required'],
         trim:true,
    },
    isActive:{
        type:Boolean,
        default:true,
    }
})
module.exports=mongoose.model('employees',employeeschema);