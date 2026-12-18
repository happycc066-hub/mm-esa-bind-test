const http = require('http');
const PORT = Number(process.env.PORT || 8080);
http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('mm-esa-bind-test branch=release label=' + (process.env.RUNTIME_LABEL || 'unset'));
}).listen(PORT, () => console.log('listening on ' + PORT));
