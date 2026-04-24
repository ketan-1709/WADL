const http = require('http');
const url = require('url');
const fs = require('fs');
const path = require('path');

const PORT = 1800;

const mimeType = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.json': 'application/json'
};

http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url);

  if (parsedUrl.pathname === "/") {
    res.setHeader('Content-type', 'text/html');

    let files = fs.readdirSync("./");
    let fileLinks = "<ul>";

    files.forEach(file => {
      if (fs.statSync("./" + file).isFile()) {
        fileLinks += `<li><a href="./${file}">${file}</a></li>`;
      }
    });

    fileLinks += "</ul>";
    res.end("<h1>List of files:</h1>" + fileLinks);
  } else {
    const sanitizePath = path.normalize(parsedUrl.pathname)
      .replace(/^(\.\.[\/\\])+/, '');

    let pathname = path.join(__dirname, sanitizePath);

    if (!fs.existsSync(pathname)) {
      res.statusCode = 404;
      res.end("File not found!");
    } else {
      fs.readFile(pathname, (err, data) => {
        if (err) {
          res.statusCode = 500;
          res.end("Error reading file");
        } else {
          const ext = path.parse(pathname).ext;
          res.setHeader('Content-type', mimeType[ext] || 'text/plain');
          res.end(data);
        }
      });
    }
  }

}).listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});