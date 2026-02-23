import fs from "fs";

const port = process.env.PORT || 3000;
console.log("File contents from the message.txt mounted on the volume is : ", fs.readFileSync("/data/message.txt", "utf-8"));


console.log("App running ...");
console.log("App is running at PORT : ", port);

while(true){}
