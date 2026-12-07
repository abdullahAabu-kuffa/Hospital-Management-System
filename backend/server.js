const app = require('./app');

// 127.0.0.1 = only this computer. Add authentication before exposing the API.
const port = process.env.PORT || 3000;
app.listen(port, '127.0.0.1', (err) => {
  // Express 5 calls this on failure too, for example when the port is in use.
  if (err) {
    console.error(`Cannot start on port ${port}: ${err.message}`);
    process.exit(1);
  }
  console.log(`http://localhost:${port}`);
});
