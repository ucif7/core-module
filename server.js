import { createServer } from "node:http";
import { readFile, writeFile } from "node:fs/promises";

const PORT = 3000;
const DATA_FILE = new URL("./users.json", import.meta.url);

async function readUsers() {
  try {
    return JSON.parse(await readFile(DATA_FILE, "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") return {};
    throw error;
  }
}

async function saveUsers(users) {
  await writeFile(DATA_FILE, JSON.stringify(users, null, 2), "utf8");
}

function sendJson(response, statusCode, data) {
  response.writeHead(statusCode, { "Content-Type": "application/json" });
  response.end(JSON.stringify(data));
}

function readBody(request) {
  return new Promise((resolve, reject) => {
    let body = "";

    request.on("data", chunk => {
      body += chunk;
    });

    request.on("end", () => {
      try {
        resolve(JSON.parse(body || "{}"));
      } catch {
        reject(new Error("Invalid JSON"));
      }
    });

    request.on("error", reject);
  });
}

const server = createServer(async (request, response) => {
  try {
    const url = new URL(request.url, `http://${request.headers.host}`);
    const parts = url.pathname.split("/").filter(Boolean);
    const method = request.method;

    // GET /user — جلب كل المستخدمين
    if (method === "GET" && parts.length === 1 && parts[0] === "user") {
      const users = await readUsers();
      return sendJson(response, 200, Object.values(users));
    }

    // POST /user — إضافة مستخدم
    if (method === "POST" && parts.length === 1 && parts[0] === "user") {
      const body = await readBody(request);

      if (!body.name || !body.email || body.age === undefined) {
        return sendJson(response, 400, { message: "Name, age, and email are required." });
      }

      const users = await readUsers();
      const emailExists = Object.values(users).some(user => user.email === body.email);

      if (emailExists) {
        return sendJson(response, 409, { message: "Email already exists." });
      }

      const ids = Object.keys(users).map(Number);
      const id = ids.length ? Math.max(...ids) + 1 : 1;

      users[id] = { id, name: body.name, age: body.age, email: body.email };
      await saveUsers(users);

      return sendJson(response, 201, { message: "User added successfully." });
    }

    // /user/:id — جلب أو تعديل أو حذف مستخدم حسب method
    if (parts.length === 2 && parts[0] === "user") {
      const id = parts[1];
      const users = await readUsers();
      const user = users[id];

      if (method === "GET") {
        if (!user) return sendJson(response, 404, { message: "User not found." });
        return sendJson(response, 200, user);
      }

      if (method === "PATCH") {
        if (!user) return sendJson(response, 404, { message: "User ID not found." });

        const body = await readBody(request);
        const updated = { ...user };

        for (const field of ["name", "age", "email"]) {
          if (body[field] !== undefined) updated[field] = body[field];
        }

        const duplicateEmail = Object.values(users).some(
          other => other.id !== user.id && other.email === updated.email
        );

        if (duplicateEmail) {
          return sendJson(response, 409, { message: "Email already exists." });
        }

        users[id] = updated;
        await saveUsers(users);

        return sendJson(response, 200, { message: "User updated successfully." });
      }

      if (method === "DELETE") {
        if (!user) return sendJson(response, 404, { message: "User ID not found." });

        delete users[id];
        await saveUsers(users);

        return sendJson(response, 200, { message: "User deleted successfully." });
      }
    }

    return sendJson(response, 404, { message: "Route not found." });
  } catch (error) {
    const status = error.message === "Invalid JSON" ? 400 : 500;
    return sendJson(response, status, { message: error.message });
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});