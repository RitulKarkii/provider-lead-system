
import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";

import Provider from "@/models/Provider";
import Service from "@/models/Service";
import Request from "@/models/Request";

export async function GET() {
    try {
        await connectDB();

        const totalProviders = await Provider.countDocuments();
        const totalServices = await Service.countDocuments();
        const totalRequests = await Request.countDocuments();

        const recentRequests = await Request.find()
            .sort({ _id: -1 })
            .limit(5)
            .lean();

        return NextResponse.json({
            success: true,
            totalProviders,
            totalServices,
            totalRequests,
            recentRequests
        });

    } catch (error) {
        console.error("Dashboard API Error:", error);

        return NextResponse.json({
            success: false,
            message: "Failed to load dashboard",
            error: error.message
        }, { status: 500 });
    }
}
