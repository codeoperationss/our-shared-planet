const express = require("express");
const server = express();
const port = 3000;

server.use(express.static('public'));
server.use(express.json());
server.use(express.urlencoded({ extended: true }));

 server.post('/formRequest', (req,res) => {
    console.log(req.body);
    res.status(200).json(req.body);
 })

server.listen(port, () => {
console.log(`server is listening on port ${port}!`);
});
