# Book Info Service

This project demonstrates three API paradigms for the same domain:

- REST
- RPC
- GraphQL

It also includes a Kong API Gateway setup for:

- rate limiting
- request size limiting

## App endpoints

- REST: `GET /books`
- REST: `GET /books/:id`
- RPC: `POST /getBook`
- RPC: `POST /createBook`
- GraphQL: `POST /graphql`

## Install and run

```bash
npm install
npm start
```

The app runs on:

```bash
http://localhost:8080
```

## Example requests

### REST

```bash
GET /books
GET /books/1
```

### RPC

```json
POST /getBook
{
  "id": 1
}
```

Response from both `GET /books/1` and `POST /getBook`:

```json
{
  "id": 1,
  "title": "Atomic Habits",
  "author": "James Clear",
  "genre": "Self-help",
  "year": 2018
}
```

```json
POST /createBook
{
  "title": "Clean Code",
  "author": "Robert C. Martin",
  "genre": "Programming",
  "year": 2008
}
```

### GraphQL

```graphql
query {
  book(id: 1) {
    title
    author
  }
}
```

## Kong gateway

Make sure the service is running on `http://localhost:8080`.

Then start Kong:

```bash
docker compose up -d
```

Use Kong on:

```bash
http://localhost:8000
```

Kong now proxies the book service endpoints directly:

- `GET http://localhost:8000/books`
- `GET http://localhost:8000/books/1`
- `POST http://localhost:8000/getBook`
- `POST http://localhost:8000/createBook`
- `POST http://localhost:8000/graphql`

## Gateway limits

- Rate limit: 20 requests per minute
- Request body limit: 1 MB

If the limit is exceeded:

- Kong returns `429 Too Many Requests`
- Kong returns `413 Payload Too Large`

## Comparison

See `book-info-comparison.md` for the short comparison of REST, RPC, and GraphQL.
