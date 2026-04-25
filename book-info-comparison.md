# Book Info Service Comparison

This project shows the same book data using three API paradigms: REST, RPC, and GraphQL.

## 1. REST

REST uses resources and standard HTTP methods.

- `GET /books` returns all books
- `GET /books/1` returns one book by id

REST is simple and easy to understand because URLs represent resources.

## 2. RPC

RPC uses action-based endpoints.

- `POST /getBook` gets a book by id
- `POST /createBook` creates a new book

RPC feels more like calling functions on a server.

## 3. GraphQL

GraphQL uses one endpoint and the client chooses the fields it wants.

- `POST /graphql`

Example query:

```graphql
query {
  book(id: 1) {
    title
    author
  }
}
```

GraphQL is flexible because the client can request only needed fields.

## Main Difference

- REST is resource-based
- RPC is action-based
- GraphQL is query-based and flexible

## Same Data

All three styles return book information from the same in-memory data source, so the domain and values stay the same.
