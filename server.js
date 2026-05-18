const http = require('http');
const {v4:uuidv4} = require('uuid');
const todos = [];
const errHandle = require('./errHandle')

const server = http.createServer(function(req,res) {
    const headers = {
        'Access-Control-Allow-Headers': 'Content-Type, Authorization, Content-Length, X-Requested-With',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'PATCH, POST, GET,OPTIONS,DELETE',
       'Content-Type': 'application/json'
     }
     let body = '';
     req.on('data',chunk => {
        body += chunk;
     })
    if(req.method == 'GET' && req.url == '/todos') {
        res.writeHead(200,headers);
        res.write(JSON.stringify({
            'status' : 'success',
            'data' : todos,
        }));
        res.end();
    }else if(req.method == 'DELETE' && req.url == '/todos'){
        todos.length = 0;
        res.writeHead(200,headers);
        res.write(JSON.stringify({
            'status' : 'success',
            'data' : todos,
        }));
        res.end();
    }else if(req.method == 'DELETE' && req.url.startsWith('/todos/')){
        const id = req.url.split('/').pop();
        const index = todos.findIndex(element => element.id === id);
        if(index !== -1){
            todos.splice(index,1);
            res.writeHead(200,headers);
            res.write(JSON.stringify({
                'status' : 'success',
                'data' : todos,
            }));
            res.end();
        }else {
            errHandle(res);
        }
    }else if (req.method == 'PATCH' && req.url.startsWith('/todos')) {
        req.on('end',()=>{
            try{
                const todo = JSON.parse(body).title;
                console.log(todo);
                const id = req.url.split('/').pop();
                const index = todos.findIndex(element => element.id === id);
                if(todo !== undefined && index !== -1) {
                    todos[index].title = todo;
                    res.writeHead(200,headers);
                    res.write(JSON.stringify({
                        'status' : 'success',
                        'data' : todos,
                    }));
                    res.end();
                }else {
                    errHandle();
                }
            }catch{
                errHandle(res);
            }
            
        })
        

    }else if (req.method == 'POST' && req.url == '/todos') {
        req.on('end',() => {
        try{
            const title = JSON.parse(body).title;
            if (title !== undefined) {
                const todo = {
                    title : title,
                    id : uuidv4()
                };
                todos.push(todo);
                res.writeHead(200,headers);
                res.write(JSON.stringify({
                    'status' : 'success',
                    'data' : todos,
                }));
                res.end();
            }else {
                errHandle(res);
            }
        }catch(e){
            errHandle(res);
        }
        }) 
    }else if (req.method == 'OPTIONS') {
    res.writeHead(200,headers);
    // res.write('hello');
    // res.write(JSON.stringify({
    //     'status' : 'success',
    //     'data' : [],
    // }));
    res.end();
    }else {
    res.writeHead(200,headers);
    res.write(JSON.stringify({
        'status' : 'false',
        'message' : '無此網站',
    }));
    res.end();
    }
    //設定Port 若設定檔沒有則用1111
}).listen(process.env.PORT || 1111);