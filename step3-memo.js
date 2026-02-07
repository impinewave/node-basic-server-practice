const http = require('http');
const { URL } = require('url');

// 서버 메모장: 서버가 기억을 저장해둘 곳 (메모리)
const memos = [];

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const pathname = url.pathname;

  console.log('요청:', req.method, pathname, url.searchParams.toString());

  res.setHeader('Content-Type', 'text/plain; charset=utf-8');

  if (pathname === '/add') {
    // 1) 메모 추가하기
    const text = url.searchParams.get('text');

    if (!text) {
      res.statusCode = 400;
      res.end('text 쿼리 파라미터가 필요합니다. 예: /add?text=공부하기');
      return;
    }

    memos.push(text); // 메모를 배열에 저장
    res.statusCode = 200;
    res.end(`메모 추가 완료: "${text}" (총 ${memos.length}개)`);
  } else if (pathname === '/list') {
    // 2) 메모 목록 보여주기
    res.statusCode = 200;

    if (memos.length === 0) {
      res.end('저장된 메모가 없습니다.');
    } else {
      const body = memos
        .map((m, idx) => `${idx + 1}. ${m}`)
        .join('\n');

      res.end(`현재 메모 목록:\n${body}`);
    }
  } else {
    // 3) 그 외 주소
    res.statusCode = 404;
    res.end('지원하지 않는 주소입니다. /add 또는 /list 를 사용하세요.');
  }
});

const PORT = 3002;

server.listen(PORT, () => {
  console.log(`✅ Step3 메모 서버 실행 중: http://localhost:${PORT}`);
  console.log('예시: /add?text=공부하기 , /list');
});
