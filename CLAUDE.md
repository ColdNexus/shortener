# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A URL shortener REST API built with Express and PostgreSQL. Users create custom short codes that redirect to original URLs. This is a learning project — the user has C++/Python background and is learning Node.js and SQL.

## Working Style

**Guide, review, and explain — do not write code unless explicitly asked.** The user wants to write the code themselves to learn. Provide:
- Explanations of concepts when asked
- Code reviews with constructive feedback
- Hints and direction rather than solutions
- Comparisons to C++/Python when helpful for understanding

## Commands

```bash
npm install          # Install dependencies
node index.js        # Run the application
```

## Tech Stack

- **Express 5.x**: Web framework (async error handling built-in)
- **PostgreSQL**: Database, accessed via the `pg` (node-postgres) driver
- **dotenv**: Loads environment variables from `.env` — `DATABASE_URL` must be set
- **CommonJS modules**: Uses `require()` not `import`
