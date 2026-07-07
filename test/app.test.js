const { describe, it, before, after } = require("node:test");
const assert = require("node:assert");
const http = require("node:http");

describe("App Server", () => {
  let server;

  before(() => {
    server = require("../src/index");
  });

  after(() => {
    server.close();
  });

  it("should respond to /health with status ok", async () => {
    const res = await fetch("http://localhost:3000/health");
    const data = await res.json();
    assert.strictEqual(res.status, 200);
    assert.strictEqual(data.status, "ok");
    assert.ok(data.timestamp);
  });

  it("should return HTML on root path", async () => {
    const res = await fetch("http://localhost:3000/");
    const text = await res.text();
    assert.strictEqual(res.status, 200);
    assert.ok(text.includes("CI/CD Demo App"));
  });
});
