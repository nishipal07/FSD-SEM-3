# FSD Sem-3 – Full Stack Development

# About
This repository contains my Full Stack Development practical experiments, assignments, classwork and JavaScript practice completed during Semester 3.

The repository covers Node.js, Express.js, MongoDB, GraphQL, REST APIs, event handling and file handling.

# Experiments

# Experiment 1: Events and Event Loop in Node.js
- Create a custom EventEmitter that triggers `greet` or `exit` events.
- Simulate DOM-like event handling in Node.js using the events module.
- Visualize the event loop using `setTimeout()`, `setImmediate()` and `process.nextTick()`.

# Experiment 2: File Handling Using FS Module
- Perform CRUD operations on files using the Node.js `fs` module.
- Create, read, update and delete files.

# Experiment 3: Basic HTTP Server
- Create a basic HTTP server using `http.createServer()`.
- Respond with "Hello World".
- Return response headers and status code.

# Experiment 4: Basic GraphQL API
- Set up a basic GraphQL API using GraphQL or express-graphql.
- Understand GraphQL queries, schemas and API responses.

# Experiment 5: CRUD Routes in Node.js
- Create routes to handle HTTP methods:
  - GET
  - POST
  - PUT
  - DELETE

# Experiment 6: Express.js Server with HTML Pages
- Create a simple Express.js server.
- Serve HTML files using the `fs` module.
- Create separate routes:
  - `/` – Home page
  - `/about` – About page
  - `/contact` – Contact page

# Experiment 7: MongoDB Database Setup
- Install MongoDB locally or use MongoDB Atlas.
- Create a database named `studentDB`.
- Create a collection named `students`.

# Experiment 8: MongoDB CRUD Operations
Perform the following operations on the `studentDB.students` collection:
- Insert 5 student records.
- Find all students older than 20.
- Update a student's age using the `$set` operator.
- Delete one student.

# Experiment 9: Student REST API Using Express and MongoDB
Create a REST API using Express.js and MongoDB with the following endpoints:

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | `/students` | Add a new student |
| GET | `/students` | Retrieve all students |
| PUT | `/students/:id` | Update a student by ID |
| DELETE | `/students/:id` | Delete a student |

#Database Details:
- Database: `studentDB`
- Collection: `students`

#Student Data Format:

json
{
  "name": "Nishi",
  "age": 19,
  "course": "CSE Data Science"
}

# Experiment 10: Push Project to GitHub
- Push the MongoDB and Express.js project to GitHub.
- Include a proper README.md file.
- Include a `.gitignore` file.
- Maintain a clean project folder structure.

## Repository Structure
FSD Sem-3/
│
├── Assignments/
├── classwork/
├── Experiment-1/
├── Experiment-2/
├── Experiment-3/
├── Experiment-4/
├── Experiment-5/
├── Experiment-6/
├── Experiment-7/
├── Experiment-8/
├── Experiment-9/
├── Javascript/
│
├── README.md
├── .gitignore
├── package.json
└── package-lock.json

# Technologies Used
- HTML
- CSS
- JavaScript
- Node.js
- Express.js
- MongoDB
- GraphQL

# Tools Used
- Visual Studio Code
- MongoDB Compass
- Postman
- Git
- GitHub

# How to Run
1. Clone or download the repository.
2. Open the required experiment folder in VS Code.
3. Install the required dependencies using `npm install`.
4. Run the JavaScript file using `node filename.js`.
5. For Experiment-9, use `npm run dev` to start the Express server.
6. Test API endpoints using Postman or a web browser.

# Author
Nishi Pal
B.Tech – Computer Science and Engineering (Data Science)
Semester 3 – Full Stack Development
