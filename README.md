# Books API — Express + MongoDB CRUD

A standalone RESTful backend built with **Node.js, Express, and MongoDB (Mongoose)** that performs full CRUD operations on a **Books** resource. All routes are testable using Postman or Thunder Client — no frontend required.

---

## Tech Stack

- **Node.js** — JavaScript runtime
- **Express** — Web framework
- **MongoDB** — NoSQL database
- **Mongoose** — ODM for MongoDB
- **dotenv** — Environment variable management

---

## Project Structure

```
books-api/
├── config/
│   └── db.js              # MongoDB connection logic
├── models/
│   └── Book.js            # Mongoose schema for Book
├── routes/
│   └── bookRoutes.js      # All 5 CRUD routes
├── .env.example           # Example environment variables
├── .gitignore
├── package.json
├── server.js              # Application entry point
└── README.md
```

---

## Getting Started

### 1. Prerequisites

Make sure you have these installed:

- [Node.js](https://nodejs.org/) (v14 or higher)
- [MongoDB](https://www.mongodb.com/try/download/community) installed locally **OR** a [MongoDB Atlas](https://www.mongodb.com/atlas) connection string
- [Postman](https://www.postman.com/downloads/) or Thunder Client (VS Code extension) for testing

### 2. Clone the Repository

```bash
git clone https://github.com/your-username/books-api.git
cd books-api
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Set Up Environment Variables

Create a `.env` file in the project root (copy from `.env.example`):

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/booksdb
```

If you're using **MongoDB Atlas**, your `MONGO_URI` will look like:

```env
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/booksdb?retryWrites=true&w=majority
```

### 5. Start the Server

```bash
npm start
```

For development with auto-reload:

```bash
npm run dev
```

You should see:

```
Server running on port 5000
MongoDB connected: localhost
```

---

## API Endpoints

Base URL: `http://localhost:5000`

| Method | Endpoint      | Description           | Status Codes        |
| ------ | ------------- | --------------------- | ------------------- |
| GET    | `/items`      | Fetch all books       | 200, 500            |
| GET    | `/items/:id`  | Fetch one book by ID  | 200, 404, 500       |
| POST   | `/items`      | Create a new book     | 201, 400, 500       |
| PUT    | `/items/:id`  | Update a book         | 200, 404, 500       |
| DELETE | `/items/:id`  | Delete a book         | 200, 404, 500       |

---

## Testing Each Route in Postman

### 1. POST /items — Create a Book

- **Method:** `POST`
- **URL:** `http://localhost:5000/items`
- **Body (raw → JSON):**

```json
{
  "title": "The Pragmatic Programmer",
  "author": "Andrew Hunt",
  "genre": "Programming",
  "publishedYear": 1999,
  "price": 29.99,
  "inStock": true
}
```

- **Expected:** `201 Created` with the new book object (including `_id`).

### 2. GET /items — Fetch All Books

- **Method:** `GET`
- **URL:** `http://localhost:5000/items`
- **Expected:** `200 OK` with `{ count, data: [...] }`.

### 3. GET /items/:id — Fetch One Book

- **Method:** `GET`
- **URL:** `http://localhost:5000/items/<paste-the-_id-here>`
- **Expected:** `200 OK` with the matching book object.

### 4. PUT /items/:id — Update a Book

- **Method:** `PUT`
- **URL:** `http://localhost:5000/items/<paste-the-_id-here>`
- **Body (raw → JSON):**

```json
{
  "price": 34.99,
  "inStock": false
}
```

- **Expected:** `200 OK` with the updated book object.

### 5. DELETE /items/:id — Delete a Book

- **Method:** `DELETE`
- **URL:** `http://localhost:5000/items/<paste-the-_id-here>`
- **Expected:** `200 OK` with the deleted book object.

---

## HTTP Status Codes Used

- **200 OK** — Successful GET, PUT, DELETE
- **201 Created** — Successful POST (resource created)
- **400 Bad Request** — Missing required fields on POST
- **404 Not Found** — Invalid ID or resource doesn't exist
- **500 Internal Server Error** — Unexpected server-side failure

---

## Postman Screenshots

Screenshots of successful responses for all 5 routes are in the file `screenshots.docx` in this repository.

---

## License

ISC
