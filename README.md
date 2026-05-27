# Backend Demo

A simple backend demonstration project built with Express.js featuring User and Product APIs.

## Description

Backend_Demo is a REST API server that provides endpoints for managing users and products. It's built using Node.js with Express framework and demonstrates basic backend architecture with modular API structure.

## Features

- Express.js HTTP server
- User API endpoints
- Product API endpoints
- JSON request/response handling
- Modular API structure

## Prerequisites

- Node.js (v14 or higher)
- npm (Node Package Manager)

## Installation

1. Clone or navigate to the project directory:
```bash
cd Backend_Demo
```

2. Install dependencies:
```bash
npm install
```

## Project Structure

```
Backend_Demo/
├── server.js           # Main server file
├── package.json        # Project configuration and dependencies
├── req.http           # HTTP request examples
├── APIs/
│   ├── UserAPI.js     # User API endpoints
│   └── ProductAPI.js  # Product API endpoints
└── README.md          # Project documentation
```

## Usage

### Starting the Server

Run the server with:
```bash
node server.js
```

The server will start and listen on **port 3000**.

You should see: `HTTP server is listening on port 3000`

### API Endpoints

#### User API
- Base path: `/user-api`
- Endpoints defined in `APIs/UserAPI.js`

#### Product API
- Base path: `/product-api`
- Endpoints defined in `APIs/ProductAPI.js`

### Making Requests

You can test the API endpoints using:
- **curl** command line tool
- **Postman** application
- **REST Client** VS Code extension (using `req.http`)

## Dependencies

- **express** (^5.2.1) - Web application framework for Node.js

## Configuration

The server is configured to:
- Listen on port 3000
- Parse incoming JSON requests automatically
- Route requests to appropriate API modules based on path

## Scripts

- `npm test` - Run tests (not yet configured)
