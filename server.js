const express = require("express");
const { graphql, buildSchema } = require("graphql");

const app = express();
const PORT = 8080;

app.use(express.json({ limit: "1mb" }));

const books = [
  {
    id: 1,
    title: "Title1",
    author: "Author1",
    genre: "Horror",
    year: 2018
  },
  {
    id: 2,
    title: "Title2",
    author: "Author2",
    genre: "Fiction",
    year: 2024
  }
];

function findBookById(id) {
  return books.find((book) => book.id === Number(id)) || null;
}

function createBook(data) {
  const { title, author, genre, year } = data;

  if (!title || !author) {
    return {
      error: "title and author are required"
    };
  }

  const newBook = {
    id: books.length + 1,
    title,
    author,
    genre: genre || "Unknown",
    year: Number(year) || null
  };

  books.push(newBook);
  return { book: newBook };
}

app.get("/", (req, res) => {
  res.json({
    message: "Book Info Service is running",
    endpoints: {
      rest: ["/books", "/books/:id"],
      rpc: ["/getBook", "/createBook"],
      graphql: ["/graphql"]
    }
  });
});

app.get("/books", (req, res) => {
  res.json(books);
});

app.get("/books/:id", (req, res) => {
  const book = findBookById(req.params.id);

  if (!book) {
    return res.status(404).json({
      message: "Book not found"
    });
  }

  return res.json(book);
});

app.post("/getBook", (req, res) => {
  const book = findBookById(req.body.id);

  if (!book) {
    return res.status(404).json({
      message: "Book not found"
    });
  }

  return res.json(book);
});

app.post("/createBook", (req, res) => {
  const result = createBook(req.body);

  if (result.error) {
    return res.status(400).json({
      message: result.error
    });
  }

  return res.status(201).json(result.book);
});

const schema = buildSchema(`
  type Book {
    id: Int
    title: String
    author: String
    genre: String
    year: Int
  }

  input BookInput {
    title: String!
    author: String!
    genre: String
    year: Int
  }

  type Query {
    books: [Book]
    book(id: Int!): Book
  }

  type Mutation {
    createBook(input: BookInput!): Book
  }
`);

const root = {
  books: () => books,
  book: ({ id }) => findBookById(id),
  createBook: ({ input }) => {
    const result = createBook(input);

    if (result.error) {
      throw new Error(result.error);
    }

    return result.book;
  }
};

app.post("/graphql", async (req, res) => {
  if (!req.body.query) {
    return res.status(400).json({
      errors: [
        {
          message: "query is required"
        }
      ]
    });
  }

  const result = await graphql({
    schema,
    source: req.body.query,
    rootValue: root,
    variableValues: req.body.variables
  });

  res.json(result);
});

app.listen(PORT, () => {
  console.log(`Book Info Service running on http://localhost:${PORT}`);
});
