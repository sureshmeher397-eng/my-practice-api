const http = require("http");

const intern =[
{
    id:"1",
    name:"shivam",
    age:20,
    education:"BSC IST",
    city:"Sambalpur"
},
{
    id:"2",
    name:"sambit",
    age:19,
    education:"BSC IST",
    city:"Sambalpur"
},
{
    id:"3",
    name:"shibam",
    age:21,
    education:"BSC IST",
    city:"Sambalpur"
},
{
    id:"4",
    name:"Deepak",
    age:21,
    education:"BSC IST",
    city:"Sambalpur"
},
{
    id:"5",
    name:"Preeti",
    age:21,
    education:"BSC IST",
    city:"Sambalpur"
},
{
    id:"6",
    name:"sidhartha",
    age:20,
    education:"BSC IST",
    city:"Sambalpur"
},
{
    id:"7",
    name:"Mehroz",
    age:20,
    education:"BSC IST",
    city:"Sambalpur"
},
,
{
    id:"8",
    name:"Bishanu",
    age:20,
    education:"BSC IST",
    city:"Sambalpur"
},
{
    id:"9",
    name:"swayam",
    age:20,
    education:"BSC IST",
    city:"Sambalpur"
},
{
    id:"10",
    name:"Yashraj",
    age:20,
    education:"BSC IST",
    city:"Sambalpur"
},
{
    id:"11",
    name:"Anubhab",
    age:20,
    education:"BSC IST",
    city:"Sambalpur"
},
{
    id:"12",
    name:"Suhangini",
    age:20,
    education:"BSC IST",
    city:"Sambalpur"
},
{
    id:"13",
    name:"Tanmay",
    age:20,
    education:"BSC IST",
    city:"Sambalpur"
},
{
    id:"14",
    name:"Mousmit",
    age:20,
    education:"BSC IST",
    city:"Sambalpur"
}


]

const server = http.createServer((req,res)=>{

res.writeHead(404, {
"Content-Type": "application/json"
})

    if(req.url === "/"){
        const data = {
            message:"your server is Connected",
            id:"7353377AEDIA"
        }
        
        res.end(JSON.stringify(data,null,2 ));
    }

    else if(req.url==="/api/interns"){
        res.end(JSON.stringify(intern,null,2 ));

    }
     else if (req.url === "/api/intern/1") {
    res.end(JSON.stringify(intern[0], null, 2));
}
else if (req.url === "/api/intern/2") {
    res.end(JSON.stringify(intern[1], null, 2));
}
else if (req.url === "/api/intern/3") {
    res.end(JSON.stringify(intern[2], null, 2));
}
else if (req.url === "/api/intern/4") {
    res.end(JSON.stringify(intern[3], null, 2));
}
else if (req.url === "/api/intern/5") {
    res.end(JSON.stringify(intern[4], null, 2));
}
else if (req.url === "/api/intern/6") {
    res.end(JSON.stringify(intern[5], null, 2));
}
else if (req.url === "/api/intern/7") {
    res.end(JSON.stringify(intern[6], null, 2));
}
else if (req.url === "/api/intern/8") {
    res.end(JSON.stringify(intern[7], null, 2));
}
else if (req.url === "/api/intern/9") {
    res.end(JSON.stringify(intern[8], null, 2));
}
else if (req.url === "/api/intern/10") {
    res.end(JSON.stringify(intern[9], null, 2));
}
else if (req.url === "/api/intern/11") {
    res.end(JSON.stringify(intern[10], null, 2));
}
else if (req.url === "/api/intern/12") {
    res.end(JSON.stringify(intern[11], null, 2));
}
else if (req.url === "/api/intern/13") {
    res.end(JSON.stringify(intern[12], null, 2));
}
else if (req.url === "/api/intern/14") {
    res.end(JSON.stringify(intern[13], null, 2));
}
    



   

    else{
        const data = {
            message:"page not found"
        }
        res.end(JSON.stringify(data));
    }


})

server.listen(3000,()=>{
    console.log("your server is running at http://localhost:3000");
});