


const indexUrl = new URL('localhost:8080');

const http = require('node:http');
const fs = require('node:fs');



const server = http.createServer((req,res)=> {

    let currPath = '';

    
    if(req.method === 'GET' && req.url === '/'){
         currPath = __dirname+'/index.html';
    }
    else if(req.method === 'GET' && req.url === '/contact-me'){
        currPath = __dirname+'/contact-me.html';
    }
    else if(req.method === 'GET' && req.url === '/about'){
        currPath = __dirname+'/about.html';
    }
    else {
        currPath = __dirname+'/404.html';
    }

    fs.readFile(currPath, (err,data) => {
        if(err) {
            console.log(err);
            return;
        }
       res.writeHead(200, { 'content-type' : 'text/html'});
       res.end(data) 
    });

    
})

server.listen(8080, ()=> console.log('Sever running'));

