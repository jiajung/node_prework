const headers = require('./headers')

function errHandle(res,message = '作業失敗，請檢查後再次嘗試') {
    res.writeHead(400,headers());
    res.write(JSON.stringify({
        'status' : 'fail',
        'message' : message,
    }));
    res.end();
}

module.exports = errHandle;