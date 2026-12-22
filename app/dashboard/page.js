
"use client";

import { useState, useEffect } from "react";

export default function Dashboard() {

    const [dashboardData, setDashboardData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        async function getDashboardData() {
            try {
                const response = await fetch("/api/dashboard");
                const data = await response.json();

                if (!response.ok || !data.success) {
                    throw new Error(data.message || "Failed to load dashboard");
                }

                setDashboardData(data);

            } catch (error) {
                console.error("Dashboard Error:", error);
                setError(error.message);

            } finally {
                setLoading(false);
            }
        }

        getDashboardData();

    }, []);

    // Loading
    if (loading) {
        return (
            <div className="container mt-5">
                <h4>Loading Dashboard...</h4>
            </div>
        );
    }

    // Error
    if (error || !dashboardData) {
        return (
            <div className="container mt-5">
                <div className="alert alert-danger">
                    {error || "Unable to load dashboard data"}
                </div>
            </div>
        );
    }

    return (
        <div className="container-fluid mt-4 px-4">

           <div className="d-flex justify-content-between">
             <div>
                <h2 className="fw-bold">Admin Dashboard</h2>

                <p className="text-muted">
                    Welcome to Provider Lead System
                </p>
             </div>
             <div>
                <button className="btn btn-primary"><a className="text-decoration-none text-white"
                 href="/request-service">Add Service</a></button>
             </div>
           </div>

            {/* Dashboard Cards */}
            <div className="row mt-4">

                <div className="col-md-4 mb-3">
                    <div className="card shadow-sm border-0 p-4 h-100">
                        <h6 className="text-muted">Total Providers</h6>
                        <h2 className="fw-bold text-primary">
                            {dashboardData.totalProviders}
                        </h2>
                    </div>
                </div>

                <div className="col-md-4 mb-3">
                    <div className="card shadow-sm border-0 p-4 h-100">
                        <h6 className="text-muted">Total Services</h6>
                        <h2 className="fw-bold text-success">
                            {dashboardData.totalServices}
                        </h2>
                    </div>
                </div>

                <div className="col-md-4 mb-3">
                    <div className="card shadow-sm border-0 p-4 h-100">
                        <h6 className="text-muted">Total Requests</h6>
                        <h2 className="fw-bold text-warning">
                            {dashboardData.totalRequests}
                        </h2>
                    </div>
                </div>

            </div>

            {/* Recent Requests */}
            <div className="card shadow-sm border-0 mt-4">

                <div className="card-header bg-white py-3">
                    <h5 className="mb-0 fw-bold">
                        Recent Service Requests
                    </h5>
                </div>

                <div className="table-responsive">

                    <table className="table table-hover mb-0">

                        <thead className="table-light">
                            <tr>
                                <th>Customer</th>
                                <th>Mobile</th>
                                <th>City</th>
                                <th>Service</th>
                                <th>Description</th>
                            </tr>
                        </thead>

                        <tbody>

                            {dashboardData.recentRequests.map((item) => (
                                <tr key={item._id}>
                                    <td>{item.customerName}</td>
                                    <td>{item.mobile}</td>
                                    <td>{item.city}</td>
                                    <td>{item.serviceId}</td>
                                    <td>{item.description}</td>
                                </tr>
                            ))}

                            {dashboardData.recentRequests.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="text-center py-4">
                                        No requests found
                                    </td>
                                </tr>
                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>
    );
}
