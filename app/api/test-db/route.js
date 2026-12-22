import dns from "node:dns";
import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";

// export const runtime = "nodejs";

dns.setServers(["8.8.8.8", "8.8.4.4"]);

export async function GET() {
    try {
        const servers = dns.getServers();

        const records = await dns.promises.resolveSrv(
            "_mongodb._tcp.cluster0.gjtukct.mongodb.net"
        );

        await connectDB();

        return NextResponse.json({
            success: true,
            message: "MongoDB connected successfully!",
            dnsServers: servers,
            srvRecords: records
        });

    } catch (error) {
        return NextResponse.json({
            success: false,
            error: error.message,
            code: error.code,
            dnsServers: dns.getServers()
        }, { status: 500 });
    }
}