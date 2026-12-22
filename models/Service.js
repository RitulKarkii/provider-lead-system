import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    isActive:{
        type:Boolean,
        default:true
    },
    serviceId: {
    type: String,
    required: true,
    unique: true
}
});

const Service = mongoose.models.Service ||
        mongoose.model('Service',serviceSchema);

export default Service;