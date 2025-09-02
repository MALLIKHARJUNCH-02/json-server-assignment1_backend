const jsonServer = require("json-server");
const server = jsonServer.create();
const router = jsonServer.router("db.json");  // Your db.json file
const middlewares = jsonServer.defaults();

const PORT = process.env.PORT || 3001;

server.use(middlewares);

// To handle POST, PUT and PATCH requests, jsonServer.bodyParser is used
server.use(jsonServer.bodyParser);

// You can add custom routes or middleware here if needed

server.use(router);

// Start the server
server.listen(PORT, () => {
  console.log(`JSON Server is running on port ${PORT}`);
});
