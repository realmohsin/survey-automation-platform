const express = require('express');
const server = express();

server.get('/', (request, response) => {
  response.send({ message: 'hello' });
});

server.listen(5000);
