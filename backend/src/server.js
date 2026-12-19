const app = require('./app');

const port = process.env.PORT || 3000;
// Docker forwards host traffic to this container listener.
app.listen(port, '0.0.0.0', (err) => {
  // Express 5 calls this on failure too, for example when the port is in use.
  if (err) {
    console.error(`Cannot start on port ${port}: ${err.message}`);
    process.exit(1);
  }
  console.log(`http://localhost:${port}`);
});
