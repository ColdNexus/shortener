# Link Shortener

A REST API for creating and managing short links. Custom short codes redirect to original URLs.

Built with Node.js, Express, and PostgreSQL.

## Running locally

**Prerequisites:** Node.js, PostgreSQL

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a PostgreSQL database and user, then create a `.env` file in the project root:
   ```
   DATABASE_URL=postgresql://user:password@localhost:5432/dbname
   ```

3. Start the server:
   ```bash
   npm start
   ```

The server runs at `http://localhost:3000`. The database table is created automatically on startup.

## API

### Create a short link

```
POST /shorten
```

**Body:**
```json
{
  "url": "https://example.com",
  "short_code": "ex"
}
```

- `url` — the destination URL. `https://` is added automatically if omitted.
- `short_code` — letters, numbers, hyphens, and underscores only. Max 20 characters.

**Response `201`:**
```json
{
  "id": 1,
  "url": "https://example.com",
  "short_code": "ex"
}
```

**Errors:**
- `400` — missing fields, invalid URL, or invalid short code
- `409` — short code already exists

### Redirect

```
GET /:code
```

Redirects to the original URL. Returns `404` if the short code doesn't exist.

### Health check

```
GET /health
```
