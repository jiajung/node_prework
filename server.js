const http = require('http');
const {v4:uuidv4} = require('uuid');
const todos = [];
const errHandle = require('./errHandle')
const successHandle = require('./successHandle')
const headers = require('./headers')

const server = http.createServer(function(req,res) {
     let body = '';
     req.on('data',chunk => {
        body += chunk;
     })
    if(req.method == 'GET' && req.url == '/todos') {
        successHandle(res,todos);
    }else if(req.method == 'DELETE' && req.url == '/todos'){
        todos.length = 0;
        successHandle(res,todos);
        //確認路徑正確
    }else if(req.method == 'DELETE' && req.url.startsWith('/todos/')){
        //取出刪除資料id
        const id = req.url.split('/').pop();
        const index = todos.findIndex(element => element.id === id);
        if(index !== -1){
            todos.splice(index,1);
            successHandle(res,todos);
        }else {
            errHandle(res,'未找到該id，請確認id後再嘗試');
        }
    }else if (req.method == 'PATCH' && req.url.startsWith('/todos/')) {
        req.on('end',()=>{
            try{
                const todo = JSON.parse(body).title;
                const id = req.url.split('/').pop();
                const index = todos.findIndex(element => element.id === id);
                if(todo !== undefined && todo.trim() !== '' && index !== -1) {
                    todos[index].title = todo;
                    successHandle(res,todos);
                }else {
                    errHandle(res,'未找到該id，請確認id後再嘗試');
                }
            }catch{
                errHandle(res,e);
            }
            
        })
    }else if (req.method == 'POST' && req.url == '/todos') {
        req.on('end',() => {
            try{
                const title = JSON.parse(body).title;
                if (title !== undefined && todo.trim() !== '') {
                    const todo = {
                        title : title,
                        id : uuidv4()
                    };
                    todos.push(todo);
                    successHandle(res,todos);
                }else {
                    errHandle(res,'JSON格式錯誤，請檢查後再次嘗試');
                }
            }catch(e){
                errHandle(res,e);
            }
        }) 
    }else {
        res.writeHead(404,headers());
        res.write(JSON.stringify({
            'status' : 'false',
            'message' : '無此網站',
        }));
        res.end();
    }
    //設定Port 若設定檔沒有則用3306
}).listen(process.env.PORT || 3306);