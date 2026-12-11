const { error } = require("console");
const express = require("express");
const server = express();
const fs = require("fs");
const port = 3000;


server.use(express.static('public'));
server.use(express.json());
server.use(express.urlencoded({ extended: true }));

 server.post('/formRequest', (req,res) => {
    const newSub = req.body;
    console.log("New Submission received:", newSub);

   const Path = "enquiries/Applicants.json"

    let applicantSub = [];
      if (fs.existsSync(Path)) {
      const fileContent = fs.readFileSync(Path, "utf-8");
      if (fileContent.trim()) {
         applicantSub = JSON.parse(fileContent);
      }
   }

   applicantSub.push(req.body);

   fs.writeFileSync(Path, JSON.stringify(applicantSub));

   res.status(200).json(newSub);

 })

server.listen(port, () => {
console.log(`server is listening on port ${port}!`);
});
