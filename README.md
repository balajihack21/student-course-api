# Student Course Enrollment API – Debugging Challenge

## Overview

This project is a **backend API system built using Node.js and Express.js** that allows students to register, courses to be created, and students to enroll in courses.

The application stores data in **JSON files instead of a database**. The architecture follows a **layered backend design** with routes, controllers, services, and utilities.

This project is intentionally designed with **multiple bugs** to simulate real-world backend debugging scenarios.

Participants must **identify, debug, and fix these issues within the hackathon time**.

---

# Architecture

The application follows a **layered architecture pattern** commonly used in backend systems.

```
Client
  │
  ▼
Routes
  │
  ▼
Controllers
  │
  ▼
Services
  │
  ▼
Utilities (File Handling)
  │
  ▼
JSON File Storage
```

### Layer Responsibilities

**Routes**

* Define API endpoints
* Forward requests to controllers

**Controllers**

* Handle request and response
* Call business logic from services

**Services**

* Implement application logic
* Perform data operations

**Utilities**

* Handle file read/write operations

**Data Layer**

* JSON files storing application data

---

# Project Structure

```
student-course-api/

server.js
app.js

routes/
   students.js
   courses.js
   enrollments.js

controllers/
   studentController.js
   courseController.js
   enrollmentController.js

services/
   studentService.js
   courseService.js
   enrollmentService.js

middleware/
   logger.js
   validator.js

utils/
   fileHandler.js
   idGenerator.js

data/
   students.json
   courses.json
   enrollments.json
```

---

# System Flow

## 1. Student Registration

Flow:

```
POST /students/register
       │
       ▼
studentRoutes
       │
       ▼
studentController
       │
       ▼
studentService
       │
       ▼
fileHandler → students.json
```

Result:

* A new student record is added to the student list.

---

## 2. Course Creation

Flow:

```
POST /courses/create
       │
       ▼
courseRoutes
       │
       ▼
courseController
       │
       ▼
courseService
       │
       ▼
courses.json
```

Result:

* A new course is created with a maximum capacity.

---

## 3. Student Enrollment

Flow:

```
POST /enroll
       │
       ▼
enrollmentRoutes
       │
       ▼
enrollmentController
       │
       ▼
enrollmentService
       │
       ▼
courses.json
```

Result:

* Student ID is added to the course's student list.

---

## 4. Drop Course

Flow:

```
POST /enroll/drop
       │
       ▼
enrollmentController
       │
       ▼
enrollmentService
       │
       ▼
courses.json
```

Result:

* Student removed from course enrollment.

---

# API Endpoints

## Students

### Register Student

```
POST /students/register
```

Example Request

```
{
  "name": "Alice",
  "email": "alice@example.com"
}
```

---

### Get All Students

```
GET /students
```

---

### Delete Student

```
DELETE /students/:id
```

---

# Courses

### Create Course

```
POST /courses/create
```

Example

```
{
  "title": "NodeJS",
  "maxStudents": 30
}
```

---

### Get All Courses

```
GET /courses
```

---

# Enrollment

### Enroll Student

```
POST /enroll
```

Example

```
{
  "studentId": 1,
  "courseId": 2
}
```

---

### Drop Student

```
POST /enroll/drop
```

---

### Get Course Students

```
GET /enroll/:courseId
```

---

# Hackathon Challenge

Participants must identify and fix **bugs intentionally placed in the system**.

The bugs simulate **real backend engineering issues**.

---

# Bug Categories

The project includes multiple categories of bugs.

## Syntax Bugs

Errors that prevent the application from running.

Examples:

* Missing brackets
* Incorrect module exports
* Invalid JSON

---

## Logical Bugs

Incorrect program behavior due to flawed logic.

Examples:

* Duplicate student enrollment
* Incorrect course capacity validation
* Wrong array operations

---

## Security Bugs

Common backend vulnerabilities.

Examples:

* Missing input validation
* ID manipulation
* Data injection vulnerabilities

---

## Async Bugs

Issues caused by improper asynchronous handling.

Examples:

* Race conditions
* File write conflicts
* Unhandled async operations

---

# Bug Distribution

| Bug Type      | Approx Count |
| ------------- | ------------ |
| Syntax Bugs   | 3            |
| Logical Bugs  | 10           |
| Security Bugs | 6            |
| Async Bugs    | 4            |

Total Bugs ≈ **23**

---

# Hackathon Goals

Participants should:

* Fix server startup issues
* Identify broken logic
* Improve data validation
* Prevent duplicate enrollments
* Secure API endpoints
* Fix async file operations

---


# Expected Improvements

Participants are encouraged to:

* Add input validation
* Prevent duplicate enrollments
* Fix logical errors
* Improve error handling
* Secure API inputs
* Improve file handling

---

# Running the Project

Install dependencies

```
npm install
```

Start the server

```
node server.js
```

Server runs on:

```
http://localhost:3000
```

---

# Notes

This project is intentionally **not production ready**.
The goal is to **analyze, debug, and improve the system during the hackathon**.

Good luck and happy debugging 🚀
