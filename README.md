# 📚 Book Management REST API

## 📖 Project Overview
This project is a **simple REST API** built using **Node.js** and **Express.js** to manage a list of books.  
It demonstrates **CRUD operations** (Create, Read, Update, Delete) with data stored **in memory**, without using any database.  
The API handles requests and responses in **JSON format**, making it easy to integrate with front-end applications.

---

## 🛠️ Technologies Used
- **Node.js**
- **Express.js**
- **Postman** (for testing API endpoints)
- **VS Code** (editor)

---

## 🎯 Features
- ✅ Retrieve all books (`GET /books`)  
- ✅ Add a new book (`POST /books`)  
- ✅ Update a book by ID (`PUT /books/:id`)  
- ✅ Delete a book by ID (`DELETE /books/:id`)  
- ✅ Handles errors with proper HTTP status codes  
- ✅ Parses and responds with JSON  

---

## 🚀 How to Run
1. Clone this repository:

```bash
git clone <your-repo-link>

2. Navigate to the project folder:

```bash
cd book-management-api

3. Initialize npm and install dependencies:

```bash
npm init -y
npm install express

4. Start the server
```bash
node index.js

5. The server will run at:
http://localhost:3000


6. Use **Postman** or any API testing tool to test the API endpoints:

- `GET /books` – Retrieve all books  
- `POST /books` – Add a new book  
- `PUT /books/:id` – Update a book by ID  
- `DELETE /books/:id` – Delete a book by ID
---

## 🔗 API Endpoints

### Get all books
- Returns a list of all books.
- **Response Example:**
```json
[
  { "id": 1, "title": "The Great Gatsby", "author": "F. Scott Fitzgerald" },
  { "id": 2, "title": "To Kill a Mockingbird", "author": "Harper Lee" }
]

### Add a new book
- Body JSON:
```json
{
  "title": "Book Title",
  "author": "Author Name"
}

### Update a book
- Body JSON:
```json
{
  "title": "Updated Title",
  "author": "Updated Author"
}

### Delete a book
DELETE /books/:id
