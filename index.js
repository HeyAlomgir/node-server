const http = require("http");
const { type } = require("os");
const server = http.createServer((req,res)=>{
    if(req.url === "/"){
        res.writeHead(200,{"Context-type":"text-plain"})
        res.end("Hell from node server");
    }
    else if(req.url === "/about"){
        res.writeHead(200,{"Context-type":"text-explain"});
        res.end("about us is here");

    }
})

server.listen(5000,()=>{
    console.log("server is running on port 5000");
})