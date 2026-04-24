# API for CRUD Operations

## 1. Objective
Use Node.js, Express, MongoDB, and Mongoose libraries to implement full CRUD operations for user administration.

## 2. Theory Explanation of CRUD Operations
CRUD stands for Create, Read, Update, and Delete. These are the four basic functions of persistent storage and are essential for any data-driven application.
- **Create (POST):** Used to insert new records or documents into the database. In REST APIs, this is typically handled by HTTP POST requests.
- **Read (GET):** Used to retrieve data from the database. It can fetch all records or a specific record by ID. This corresponds to HTTP GET requests.
- **Update (PUT/PATCH):** Used to modify existing data. PUT is often used for full updates, while PATCH is used for partial updates.
- **Delete (DELETE):** Used to remove records from the database. This is represented by HTTP DELETE requests.

These operations provide a complete set of features to manage data lifecycle within a system reliably.

## 3. Step-by-Step Procedure to Run the Project

1. **Install Node.js and MongoDB:** Ensure that Node.js and MongoDB are installed on your system.
2. **Start MongoDB Server:** Open a terminal and start your local MongoDB server (usually `mongod` command). Create a database named `user_crud_assignment` or let Mongoose handle creation on connection.
3. **Initialize Project:**
   ```bash
   mkdir Assi_3b
   cd Assi_3b
   npm init -y
   ```
4. **Install Dependencies:**
   ```bash
   npm install express mongoose body-parser
   ```
5. **Start the Application:**
   ```bash
   node server.js
   ```
   *You should see the message: "Successfully connected to the database" and "Server is listening on port 3000".*

## 4. Postman Testing Steps and Sample Requests/Responses

### A. Create/Register a New User (POST)
- **Method:** POST
- **URL:** `http://localhost:3000/user`
- **Headers:** `Content-Type: application/json`
- **Body (raw JSON):**
  ```json
  {
      "email": "test@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "phone": "1234567890"
  }
  ```
- **Sample Response (201 Created):**
  ```json
  {
      "email": "test@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "phone": "1234567890",
      "_id": "64c9d5e4b7b2a1a0f8e1b2b3",
      "createdAt": "2023-08-01T12:00:00.000Z",
      "updatedAt": "2023-08-01T12:00:00.000Z",
      "__v": 0
  }
  ```

### B. Retrieve All Users (GET)
- **Method:** GET
- **URL:** `http://localhost:3000/user`
- **Sample Response (200 OK):**
  ```json
  [
      {
          "_id": "64c9d5e4b7b2a1a0f8e1b2b3",
          "email": "test@example.com",
          "firstName": "John",
          "lastName": "Doe",
          "phone": "1234567890",
          "createdAt": "2023-08-01T12:00:00.000Z",
          "updatedAt": "2023-08-01T12:00:00.000Z",
          "__v": 0
      }
  ]
  ```

### C. Retrieve a Single User by ID (GET)
- **Method:** GET
- **URL:** `http://localhost:3000/user/64c9d5e4b7b2a1a0f8e1b2b3` *(Replace with actual _id)*
- **Sample Response (200 OK):** Returns the JSON object of that specific user.

### D. Update User details (PATCH)
- **Method:** PATCH
- **URL:** `http://localhost:3000/user/64c9d5e4b7b2a1a0f8e1b2b3` *(Replace with actual _id)*
- **Headers:** `Content-Type: application/json`
- **Body (raw JSON):**
  ```json
  {
      "firstName": "Jane"
  }
  ```
- **Sample Response (200 OK):**
  ```json
  {
      "_id": "64c9d5e4b7b2a1a0f8e1b2b3",
      "email": "test@example.com",
      "firstName": "Jane",
      "lastName": "Doe",
      "phone": "1234567890",
      "createdAt": "2023-08-01T12:00:00.000Z",
      "updatedAt": "2023-08-01T12:05:00.000Z",
      "__v": 0
  }
  ```

### E. Delete a User (DELETE)
- **Method:** DELETE
- **URL:** `http://localhost:3000/user/64c9d5e4b7b2a1a0f8e1b2b3` *(Replace with actual _id)*
- **Sample Response (200 OK):**
  ```json
  {
      "message": "User deleted successfully!"
  }
  ```

## 5. Conclusion
In this lab assignment, we successfully designed and implemented a RESTful API performing all fundamental CRUD operations. Using Node.js and Express.js, we created the web server and routed network actions effectively. By incorporating the mongoose library, we enforced a structured Schema for our dataset and established a smooth, persistent connection to a MongoDB database. This assignment demonstrates the complete backend workflow of processing logic, configuring databases, and handling varied URL endpoints for proper API integration, handling user creation, reading, modifying, and secure deletion in a robust environment.
