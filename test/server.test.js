
const request = require("supertest");
const app = require("../src/server");

describe("DevSecOps Task Manager API", () => {

  test("Health check should return healthy status", async () => {
    const response = await request(app).get("/health");

    expect(response.statusCode).toBe(200);
    expect(response.body.status).toBe("healthy");
  });

  test("Should return all tasks", async () => {
    const response = await request(app).get("/api/tasks");

    expect(response.statusCode).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  test("Should create a new task", async () => {
    const response = await request(app)
      .post("/api/tasks")
      .send({ title: "Learn Trivy" });

    expect(response.statusCode).toBe(201);
    expect(response.body.title).toBe("Learn Trivy");
  });

  test("Should reject an empty task", async () => {
    const response = await request(app)
      .post("/api/tasks")
      .send({ title: "" });

    expect(response.statusCode).toBe(400);
  });

});
