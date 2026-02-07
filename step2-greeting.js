const http = require('http');
const { URL } = require('url');

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const pathname = url.pathname;
  const name = url.searchParams.get('name');

  console.log('요청:', req.method, pathname, 'name=', name);

  res.setHeader('Content-Type', 'text/plain; charset=utf-8');

  if (pathname === '/hello') {
    // /hello 로 들어온 경우만 처리
    if (name) {
      res.statusCode = 200;
      res.end(`안녕하세요 ${name}님 😊`);
    } else {
      res.statusCode = 200;
      res.end('안녕하세요! 이름을 쿼리스트링으로 넘겨주세요. 예: /hello?name=cherry');
    }
  } else {
    // 그 외 주소는 404 비슷하게 처리
    res.statusCode = 404;
    res.end('이 서버는 /hello 만 지원합니다.');
  }
});

server.listen(3001, () => {
  console.log('step2 서버가 http://localhost:3001 에서 대기 중입니다');
});


