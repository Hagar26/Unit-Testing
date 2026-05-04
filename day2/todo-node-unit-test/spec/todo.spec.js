const request = require("supertest");
const app = require("..");
const { clearDatabase } = require("../db.connection");

describe("todo routess:", () => {
  const testAgent = request(app);
  let token;

  beforeEach(async () => {
    let newUser = { name: "ali", email: "ali@test.com", password: "123456" };
    await testAgent.post("/api/user/signup").send(newUser);
    let resLogin = await testAgent.post("/api/user/login").send(newUser);
    token = resLogin.body.data;
  });

  afterEach(async () => {
    await clearDatabase();
  });

  it("(GET /api/todo) should respond with todos=[]", async () => {
    let res = await testAgent.get("/api/todo");
    expect(res.status).toBe(200);
    expect(res.body.data).toHaveSize(0);
  });

  it("(POST /api/todo) with no auth should respond with 'login first'", async () => {
    let res = await testAgent.post("/api/todo").send({ title: "eat breakfast" });
    expect(res.status).toBe(401);
    expect(res.body.message).toMatch(/login first/i);
  });

  it("(POST /api/todo) should respond with the new todo", async () => {
    let res = await testAgent.post("/api/todo")
      .send({ title: "eat breakfast" })
      .set({ authorization: token });

    expect(res.status).toBe(201);
    expect(res.body.data.title).toBe("eat breakfast");
  });

  ///////////////////////// lab tests ////////////////////////////

  it("(PATCH /todo) with id and title: should respond with status 200 and the new todo", async () => {
    let createRes = await testAgent.post("/api/todo")
      .send({ title: "old task" })
      .set({ authorization: token });

    let todoId = createRes.body.data._id;

    let res = await testAgent.patch(`/api/todo/${todoId}`)
      .send({ title: "updated task" })
      .set({ authorization: token });

    expect(res.status).toBe(200);
    expect(res.body.data.title).toBe("updated task");
  });

  it("(GET /api/todo/user): should respond with the user's all todos", async () => {
    await testAgent.post("/api/todo")
      .send({ title: "user specific task" })
      .set({ authorization: token });

    let res = await testAgent.get("/api/todo/user")
      .set({ authorization: token });

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.data)).toBe(true);
    expect(res.body.data.length).toBeGreaterThan(0);
  });

  it("(GET /api/todo/user): for a user hasn't any todo, should respond with status 200 and a message", async () => {
    let res = await testAgent.get("/api/todo/user")
      .set({ authorization: token });

    expect(res.status).toBe(200);
    expect(res.body.message).toBeDefined();
  });
}); 