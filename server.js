require("http").createServer(require("./lib/handler")).listen(process.env.PORT || 3000, () => console.log("OK http://localhost:" + (process.env.PORT || 3000)));
