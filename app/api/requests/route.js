
import { NextResponse } from "next/server";
import Request from "@/models/Request";
import connectDB from "@/lib/mongodb";

export async function POST(request) {
    try {
        await connectDB();

        const data = await request.json();

        const newRequest = await Request.create({
            customerName: data.customerName,
            mobile: data.mobile,
            city: data.city,
            serviceId: data.serviceId,
            description: data.description
        });

        return NextResponse.json({
            success: true,
            message: "Service request submitted successfully!",
            request: newRequest
        }, { status: 201 });

    } catch (error) {
        console.error("Request API Error:", error);

        return NextResponse.json({
            success: false,
            message: "Failed to submit request",
            error: error.message
        }, { status: 500 });
    }
}
