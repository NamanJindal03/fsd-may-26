import http from 'http'

//is a method provided by htttp module //port run 
//node base functionality

//end points -> api places -> hit 

//objects -> 

//browser -> domain:4200/api/products 
//browser -> request object
http.createServer((req, res)=>{
    console.log(req) //this is a very big object with a lot of information
    console.log('naman')
    // who sent this request? ip??
    // kitni bdi
    //route? 
    // res -> our node -> already added 


    console.log(req.url);  //url associated
    console.log(req.method) //method hit

    //data 
    res.end('Route found')
    
    //routes create -> 
    // console.log('server created')
}).listen(4200)