import mongoose from "mongoose";

const providerSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    phone:{
        type:String,
        required:true
    },
    services:{
        type:[String],
        default:[]
    },
    monthlyQuota:{
        type:Number,
        default:10
    },
    usedQuota:{
        type:Number,
        default:0
    },
    isActive:{
        type:Boolean,
        default:true
    },
    lastAssignedAt:{
        type:Date,
        default:null
    },
    
    providerCode: {
    type: String,
    required: true,
    unique: true
},
});

const Provider = mongoose.models.Provider ||
mongoose.model("Provider",providerSchema);

export default Provider;