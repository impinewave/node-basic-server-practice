const http = require('http');

const server = http.createServer((req, res) => {

  const url = req.url;

  // 🔥 이 줄이 핵심
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');

  if (url === '/') {
    res.end('여기는 홈입니다');
  } else if (url === '/hello') {
    res.end('안녕하세요');
  } else if (url === '/bye') {
    res.end('안녕히 가세요');
  } else {
    res.end('404 - 없는 주소입니다');
  }

});

server.listen(3000);
