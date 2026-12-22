

import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

const { default: connectDB } = await import("../../lib/mongodb.js");
const { default: Provider } = await import("../../models/Provider.js");
const { default: Service } = await import("../../models/Service.js");


async function seedData(){


    try{
        await connectDB();

        const services = [
    {
        serviceId: "service1",
        name: "Service 1",
        description: "Description for Service 1"
    },
    {
        serviceId: "service2",
        name: "Service 2",
        description: "Description for Service 2"
    },
    {
        serviceId: "service3",
        name: "Service 3",
        description: "Description for Service 3"
    }
];

// provider array
const provider = [
    {
        
        providerCode: "provider1",
        name: "Provider 1",
        email: "provider1@example.com",
        phone: "9000000001",
        services: ["service1", "service3"],
        monthlyQuota: 10,
        usedQuota: 0

    },
     {
        providerCode: "provider2",
        name: "Provider 2",
        email: "provider2@example.com",
        phone: "9000000002",
        services: ["service1", "service3"],
        monthlyQuota: 10,
        usedQuota: 0
    },
    {
        providerCode: "provider3",
        name: "Provider 3",
        email: "provider3@example.com",
        phone: "9000000003",
        services: ["service1", "service3"],
        monthlyQuota: 10,
        usedQuota: 0
    },
    {
        providerCode: "provider4",
        name: "Provider 4",
        email: "provider4@example.com",
        phone: "9000000004",
        services: ["service1", "service3"],
        monthlyQuota: 10,
        usedQuota: 0
    },
    {
        providerCode: "provider5",
        name: "Provider 5",
        email: "provider5@example.com",
        phone: "9000000005",
        services: ["service2", "service3"],
        monthlyQuota: 10,
        usedQuota: 0
    },
    {
        providerCode: "provider6",
        name: "Provider 6",
        email: "provider6@example.com",
        phone: "9000000006",
        services: ["service2", "service3"],
        monthlyQuota: 10,
        usedQuota: 0
    },
    {
        providerCode: "provider7",
        name: "Provider 7",
        email: "provider7@example.com",
        phone: "9000000007",
        services: ["service2", "service3"],
        monthlyQuota: 10,
        usedQuota: 0
    },
    {
        providerCode: "provider8",
        name: "Provider 8",
        email: "provider8@example.com",
        phone: "9000000008",
        services: ["service2", "service3"],
        monthlyQuota: 10,
        usedQuota: 0
    }
]

// service insertion loop
for(const service of services){
    await Service.findOneAndUpdate(
        {serviceId:service.serviceId},
        { $set: service },
        { upsert: true, new: true}
    );
}
console.log("Services inserted successfully!");

// Provider Insertion Loop
for (const item of provider) {
    await Provider.findOneAndUpdate(
        { providerCode: item.providerCode },
        { $set: item },
        { upsert: true, new: true }
    );
}

console.log("Providers inserted successfully!");


        console.log("DataBase Connected");
    }
    catch(error){
        console.log(error);
    }
}

seedData();