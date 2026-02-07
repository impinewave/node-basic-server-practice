const http = require('http');

// 1. 서버(상담실) 만들기
const server = http.createServer((req, res) => {
  console.log('요청 들어옴:', req.method, req.url);

  // 응답 상태 코드 (200 = 성공)
  res.statusCode = 200;

  // 응답 헤더 (내용이 글자고, 한글이다)
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');

  // 진짜로 사용자에게 보내는 내용
  res.end('안녕, 나는 서버야! 여기는 first-server 📡');
});

// 2. 서버가 대기할 포트 번호
const PORT = 3000;

// 3. 서버를 켜서, 3000번 문 앞에서 기다리게 하기
server.listen(PORT, () => {
  console.log(`서버가 http://localhost:${PORT} 에서 대기 중입니다`);
});
