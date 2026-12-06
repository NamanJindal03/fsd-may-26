import http from 'http'
import fs from 'fs'
import path from 'path'

const __dirname__ = import.meta.dirname;

//is a method provided by htttp module //port run 
//node base functionality

//end points -> api places -> hit 

//objects -> 

//browser -> domain:4200/api/products 
//browser -> request object
http.createServer((req, res)=>{
    // console.log(req) //this is a very big object with a lot of information
    // console.log('naman')
    // console.log(req.url)
    const url = new URL(req.url, 'http://localhost:4200')
    const query = Object.fromEntries(url.searchParams);
    // console.log('Query', query)
    // console.log(req.url.search)
    // who sent this request? ip??
    // kitni bdi
    //route? 
    // res -> our node -> already added 

    
    const obj = {
        name: 'naman',
        age: 10
    }
    const repsonseObject = {
        status: 'success',
        data:obj
    }
    //req -> wrong -> success -. 4000 wronggg
    res.writeHead(200, 'ffffffff', {
        "content-type": 'application/json'
    })
    res.end(JSON.stringify(repsonseObject))

    //serving a static file -> 
    // if(url.pathname === '/'){
    //     fs.readFile(path.join(__dirname__, 'public/index.html'), (err, file) => {
    //         console.log('here1')
    //         if(err){
    //             res.statusCode = 404;
    //             console.log('here2')
    //             return res.end('File not found')
    //         }
    //         console.log(file)
    //         res.write('ancd') //this does not terminate
    //         res.end(file)
    //     })
    // }


    // console.log(req.url);  //url associated
    // console.log(req.method) //method hit

    //data 
    // res.end('Route found')
    
    //routes create -> 
    // console.log('server created')
}).listen(4200)