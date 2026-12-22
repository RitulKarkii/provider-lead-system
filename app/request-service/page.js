"use client";

import { useState } from "react";



export default function RequestService() {

    const [formData, setFormData] = useState({
    customerName: "",
    mobile: "",
    city: "",
    serviceId: "",
    description: ""
});


async function handleSubmit(e) {
    e.preventDefault();

    try {
        const response = await fetch("/api/requests", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(formData)
        });

        const data = await response.json();

        if (response.ok) {
            alert(data.message);

            setFormData({
                customerName: "",
                mobile: "",
                city: "",
                serviceId: "",
                description: ""
            });
        } else {
            alert(data.message);
        }

    } catch (error) {
        console.error(error);
        alert("Something went wrong!");
    }
}


    return (
        <div>
            <h1>Request a Service</h1>
            <div className="container w-25">
                <form onSubmit={handleSubmit}>
        <input type="text" className="form-control mt-2" placeholder="Customer Name"
        value={formData.customerName} onChange={(e)=>setFormData({
            ...formData,
            customerName:e.target.value})}
         />

        <input type="tel" className="form-control mt-2" placeholder="Mobile Number" 
        value={formData.mobile} onChange={(e)=>setFormData({
            ...formData,
            mobile:e.target.value}
            )}/>

        <input type="text" className="form-control mt-2" placeholder="City" 
        value={formData.city} onChange={(e)=>setFormData({
            ...formData,
            city:e.target.value }
        )}/>

        <select className="form-control mt-2"
        value={formData.serviceId} onChange={(e)=>setFormData({
            ...formData,
            serviceId:e.target.value})}>
            <option value="">Select Service</option>
            <option value="service1">Service 1</option>
            <option value="service2">Service 2</option>
            <option value="service3">Service 3</option>
        </select>

        <textarea className="form-control mt-2" placeholder="Describe your requirement"
        value={formData.description} onChange={(e)=>setFormData({
            ...formData,
            description:e.target.value})}
        ></textarea>

        <button className="btn btn-primary mt-2" type="submit">Submit Request</button>
    </form>
            </div>
        </div>
    );
}