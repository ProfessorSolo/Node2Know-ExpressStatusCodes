"use strict";

/**
 * Node2Know — Express Status Codes
 *
 * HTTP status codes communicate intent.
 * The response body is optional — the STATUS is the real signal.
 *
 * This demo shows:
 * - 200 OK (default)
 * - 301 Redirect (permanent)
 * - 404 Not Found (manual)
 * - catch-all 404 handler
 */

const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;

// 200 OK (default)
app.get("/", (req, res) => {
  res.send("All clear. Systems nominal.");
});

// Target route for redirect
app.get("/things", (req, res) => {
  res.send("Welcome to the Things lane.");
});

// 301 Redirect (Moved permanently to the /things lane)
// Useful for SEO when you change URL structures
app.get("/old-things", (req, res) => {
  res.redirect(301, "/things");
});

// 404 Not Found (Manual)
app.get("/hidden-bunker", (req, res) => {
  res.status(404).send("File Not Found. Checked behind the couch. Nothing.");
});

// Catch-all: anything not matched above
app.all("*", (req, res) => {
  res.status(404).send("No droids anywhere to be found.");
});

app.listen(PORT, () => {
  console.log(`Created process at PID: ${process.pid}`);
  console.log(`Listening on port: ${PORT}`);
  console.log(`Try: http://localhost:${PORT}/`);
  console.log(`Try: http://localhost:${PORT}/old-things (301 redirect)`);
  console.log(`Try: http://localhost:${PORT}/hidden-bunker (404)`);
  console.log(`Try: http://localhost:${PORT}/definitely-not-here (404 catch-all)`);
});
