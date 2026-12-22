# Provider Lead System

A web-based Provider Lead System built using **Next.js, MongoDB, Mongoose, and Bootstrap**. The application allows customers to submit service requests and provides an admin dashboard to monitor providers, services, and submitted requests.

## Live Demo

https://provider-lead-system-22-artwr5ofj-ritulkarkii.vercel.app/

## GitHub Repository

https://github.com/RitulKarkii/provider-lead-system-22

## Technologies Used

- Next.js 16
- React
- MongoDB Atlas
- Mongoose
- JavaScript
- Bootstrap
- Vercel

## Features Implemented

### 1. Provider Management
- Stores provider information in MongoDB.
- Currently contains 8 providers.

### 2. Service Management
- Stores available services in MongoDB.
- Currently contains 3 services.

### 3. Customer Service Request
- Customer can enter their name, mobile number, city, service and description.
- Submits requests through an API.
- Saves submitted requests in MongoDB.

### 4. Admin Dashboard
- Displays total providers.
- Displays total services.
- Displays total customer requests.
- Shows the latest five service requests.

### 5. Database Integration
- MongoDB Atlas integration using Mongoose.
- Reusable database connection.
- API-based data retrieval and storage.

## Project Structure

```text
provider-lead-system/
│
├── app/
│   ├── api/
│   │   ├── dashboard/
│   │   │   └── route.js
│   │   ├── requests/
│   │   │   └── route.js
│   │   └── test-db/
│   │       └── route.js
│   │
│   ├── dashboard/
│   │   └── page.js
│   │
│   ├── request-service/
│   │   └── page.js
│   │
│   ├── page.js
│   └── layout.js
│
├── lib/
│   └── mongodb.js
│
├── models/
│   ├── Provider.js
│   ├── Service.js
│   └── Request.js
│
├── public/
├── .env.local
├── package.json
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/RitulKarkii/provider-lead-system-22.git
```

### 2. Open the project

```bash
cd provider-lead-system-22
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file in the project root:

```env
MONGODB_URI=your_mongodb_connection_string
```

Replace the value with your MongoDB Atlas connection string.

### 5. Run the development server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Available Pages

| Page | URL |
|---|---|
| Admin Dashboard | `/dashboard` |
| Request Service | `/request-service` |

The homepage redirects to the dashboard.

## Deployment

The application is deployed using Vercel.

MongoDB connection credentials are configured through Vercel Environment Variables.

## Author

**Ritul Karki**

GitHub: https://github.com/RitulKarkii

LinkedIn: https://linkedin.com/in/ritul-karki
