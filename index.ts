import express from "express";
import cors from "cors";
import axios from "axios";

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

type Book = {
  _id: string;
  title: string;
  author: string;
  pages: number;
  createdAt: string;
  updatedAt: string;
};

let books: Book[] = [
  {
    _id: "60f5c2d3e1b8a12b4c9d6e7f",
    title: "string",
    author: "string",
    pages: 123,
    createdAt: "2024-10-30T14:23:01.123Z",
    updatedAt: "2024-10-30T14:23:01.123Z",
  },
  {
    _id: "60f5c2d3e1b8a12b4c9d6e80",
    title: "Otro libro",
    author: "Autor X",
    pages: 250,
    createdAt: "2024-10-30T14:24:15.456Z",
    updatedAt: "2024-10-30T14:24:15.456Z",
  },
];

app.get("/", (_req, res) => {
  res.json({ message: "Ey, estás conectado" });
});

app.get("/api/books", (_req, res) => {
  res.status(200).json([
    {
      _id: "60f5c2d3e1b8a12b4c9d6e7f",
      title: "string",
      author: "string",
      pages: 123,
      createdAt: "2024-10-30T14:23:01.123Z",
      updatedAt: "2024-10-30T14:23:01.123Z",
    },
    {
      _id: "60f5c2d3e1b8a12b4c9d6e80",
      title: "Otro libro",
      author: "Autor X",
      pages: 250,
      createdAt: "2024-10-30T14:24:15.456Z",
      updatedAt: "2024-10-30T14:24:15.456Z",
    },
  ]);
});

app.get("/api/books/:id", (req, res) => {
  try {
    const id = req.params.id;
    const book = books.find((b) => b._id === id);

    if (book) {
      res.json(book);
    } else {
      res.status(404).json({ message: "Not found" });
    }
  } catch {
    res.status(500).json({ message: "Internal server error" });
  }
});

app.post("/api/books", (req, res) => {
  try {
    const { title, author, pages } = req.body;

    if (
      typeof title !== "string" ||
      typeof author !== "string" ||
      typeof pages !== "number"
    ) {
      return res.status(400).json({ message: "Bad Request" });
    }

    const newBook: Book = {
      _id: "60f5c2d3e1b8a12b4c9d6e7f",
      title: "string",
      author: "string",
      pages,
      createdAt: "2024-10-30T14:23:01.123Z",
      updatedAt: "2024-10-30T14:23:01.123Z",
    };

    books.push(newBook);
    res.status(201).json(newBook);
  } catch {
    res.status(500).json({ message: "Internal server error" });
  }
});

app.put("/api/books/:id", (req, res) => {
  try {
    const id = req.params.id;
    const index = books.findIndex((b) => b._id === id);

    if (index === -1) {
      return res.status(404).json({ message: "Not found" });
    }

    const updatedBook: Book = {
      _id: "60f5c2d3e1b8a12b4c9d6e7f",
      title: "string actualizado",
      author: "autor actualizado",
      pages: 300,
      createdAt: "2024-10-30T14:23:01.123Z",
      updatedAt: "2024-10-30T15:00:45.789Z",
    };

    books[index] = updatedBook;
    res.status(200).json(updatedBook);
  } catch {
    res.status(500).json({ message: "Internal server error" });
  }
});

app.delete("/api/books/:id", (req, res) => {
  try {
    const id = req.params.id;
    const exists = books.some((b) => b._id === id);

    if (!exists) {
      return res.status(404).json({ message: "Not found" });
    }

    books = books.filter((b) => b._id !== id);
    res.status(200).json({ message: "Deleted successfully" });
  } catch {
    res.status(500).json({ message: "Internal server error" });
  }
});

async function testApi() {
  const baseURL = "http://localhost:3000";

  try {
    const get1 = await axios.get(`${baseURL}/api/books`);
    console.log("Libros iniciales:", get1.data);

    const post = await axios.post(`${baseURL}/api/books`, {
      title: "string",
      author: "string",
      pages: 123,
    });
    console.log("Libro creado:", post.data);

    const put = await axios.put(`${baseURL}/api/books/60f5c2d3e1b8a12b4c9d6e7f`, {
      title: "string actualizado",
      author: "autor actualizado",
      pages: 300,
    });
    console.log("Libro actualizado:", put.data);

    const del = await axios.delete(`${baseURL}/api/books/60f5c2d3e1b8a12b4c9d6e7f`);
    console.log(del.data);
  } catch (error) {
    console.log("Error en testApi:", error);
  }
}

app.listen(port, () => {
  console.log(`Servidor en http://localhost:${port}`);
  setTimeout(() => {
    testApi();
  }, 1000);
});