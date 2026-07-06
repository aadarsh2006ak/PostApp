# 📝 MERN Create Post App

A full-stack **MERN (MongoDB, Express.js, React.js, Node.js)** application that allows users to create posts with captions and view them in a feed. The frontend is built with **React + Vite** and styled using **Tailwind CSS**, while the backend provides REST APIs using **Express** and stores data in **MongoDB**.

---

## 🚀 Features

- ✍️ Create posts with captions
- 📰 View all created posts in a feed
- ⚡ REST API using Express.js
- 💾 MongoDB database integration
- 🎨 Responsive UI with Tailwind CSS
- ⚛️ React + Vite frontend
- 📡 Axios for API communication

---

## 📚 Tech Stack

### Frontend

- React.js
- Vite
- React Router DOM
- Tailwind CSS
- Axios

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- Multer (Storage Service)

---

## 📁 Project Structure

```plaintext
BACKEND MERN/
├── BACKEND/
│   ├── src/
│   │   ├── db/
│   │   │   └── db.js
│   │   ├── models/
│   │   │   └── post.model.js
│   │   ├── services/
│   │   │   └── storage.service.js
│   │   └── app.js
│   │
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── FRONTEND/
│   ├── public/
│   ├── src/
│   │   ├── pages/
│   │   │   └── Feed.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   ├── vite.config.js
│   ├── package.json
│   └── README.md
│
└── README.md
```

---

## ⚙️ Installation

### 1. Clone the Repository

git clone <https://github.com/your-username/your-repository.git>

```bash
cd your-repository
```

---

## 🔧 Backend Setup

Navigate to the backend folder:

```bash
cd BACKEND
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend server:

```bash
npm run dev
```

Backend runs on:

```text
http://localhost:5000
```

---

## 💻 Frontend Setup

Open another terminal.

```bash
cd FRONTEND
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

---

## 📡 API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/posts` | Fetch all posts |
| POST | `/posts` | Create a new post |

> Replace the endpoint names if they are different in your project.

---

## 📷 Screenshots

You can add screenshots here after uploading them to GitHub.

```plaintext
screenshots/
├── home.png
└── create-post.png
```

Example:

```markdown
## Feed Page

![Feed](screenshots/home.png)

## Create Post

![Create Post](screenshots/create-post.png)
```

---

## 📦 Available Scripts

### Backend (scripts)

```bash
npm run dev
npm start
```

### Frontend (scripts)

```bash
npm run dev
npm run build
npm run preview
npm run lint
```

---

## 🌟 Future Improvements

- User Authentication
- Edit Posts
- Delete Posts
- Image Upload Preview
- Search Posts
- Pagination
- Dark Mode

---

## 👨‍💻 Author

Aadarsh

GitHub: <https://github.com/aadarsh2006ak>

LinkedIn: <https://linkedin.com/in/aadarsh-kumar-646361335>

---

## 📄 License

This project is licensed under the **MIT License**.
