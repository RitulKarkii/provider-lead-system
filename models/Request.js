import mongoose from "mongoose";

const requestSchema = new mongoose.Schema({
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
    serviceId: {
        type: String,
        required: true,
    },
    description:{
        type:String,
        required:true
    }  
});

const Request = mongoose.models.Request ||
        mongoose.model('Request',requestSchema);

export default Request;