# Modern JavaScript - Express Server

A simple Modern JavaScript project using Node.js and Express.js.

## Project Structure

```text
my-server/
│
├── package.json
├── server.js
├── routes.js
└── README.md
```

## Installation

Install dependencies:

```bash
npm install
```

## Run the Server

Start the server:

```bash
node server.js
```

Expected terminal output:

```text
Listening on 3000

--------------------------------
Available Links:
--------------------------------
Hello: http://localhost:3000/hello
Names: http://localhost:3000/api/names
--------------------------------
```

## API Routes

### 1. Hello Route

**GET**

http://localhost:3000/hello

Response:

```text
Hello World!
```

### 2. Names API

**GET**

http://localhost:3000/api/names

Response:

```text
id: 1, name: Olivia Smith
id: 2, name: Liam Johnson
id: 3, name: Noah Williams
id: 4, name: Emma Brown
id: 5, name: Oliver Jones
id: 6, name: Charlotte Garcia
id: 7, name: Elijah Miller
id: 8, name: Amelia Davis
id: 9, name: James Rodriguez
id: 10, name: Ava Martinez
```

## Technologies Used

- Modern JavaScript (ES6+)
- Node.js
- Express.js
- ES Modules (Import / Export)
- Async / Await
- Arrow Functions
- Array Map
- Template Literals

## Server Port

```text
3000
```

**Note:** Keep the server running while accessing the API links.