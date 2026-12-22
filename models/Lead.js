import mongoose from "mongoose";

const leadSchema = new mongoose.Schema({
    customerName:{
        type:String,
        required:true
    },

    mobile:{
        type:String,
        required:true
    },
    city:{
        type:String,
        required:true
    },
    serviceId:{
        type:String,
        required:true
    },
    description:{
        type:String
    },
    assignedProviders:{
        type:[{
            type:mongoose.Schema.Types.ObjectId,
            ref:"Provider"
        }],
        default:[]
    },
    status:{
        type:String,
        enum:['pending','allocated'],
        default:"pending"
    },
    pendingReason:{
        type:String,
        default:null
    }
});

leadSchema.index(
    { mobile: 1, serviceId: 1},
    { unique: true}
);

const Lead = mongoose.models.Lead||
        mongoose.model("Lead",leadSchema);

export default Lead;
