# Node2Know — Express Status Codes

A minimal Express app demonstrating **HTTP status codes** and redirects.

Status codes communicate *meaning*.
The body is optional — the status is the signal.

---

## ✅ What’s covered

- **200 OK** — default success
- **301 Moved Permanently** — redirect to a new URL
- **404 Not Found** — manual and catch-all
- Order matters: routes are matched top-to-bottom

---

## ✅ Prereqs

- **Node.js**
- **npm**

Check:

```bash
node -v
npm -v
```

---

## 📦 Install

```bash
npm install
```

---

## ▶️ Run

```bash
npm start
```

---

## 🧪 Try it

### 200 OK
- `http://localhost:3000/`

### 301 Redirect
- `http://localhost:3000/old-things`
  - You’ll be redirected to `/things`

### 404 (manual)
- `http://localhost:3000/hidden-bunker`

### 404 (catch-all)
- `http://localhost:3000/definitely-not-here`

---

## 👀 Watch mode

```bash
npm run watch
```

Stop with:
- `Ctrl + C`

---

## 🧠 Key ideas

### Redirects
```js
res.redirect(301, "/things");
```

- 301 = permanent
- browsers + search engines cache this aggressively

### 404 handling
- You can return 404 explicitly
- Or use a final `app.all("*")` as a safety net

---

## 📁 Project Structure

```txt
.
├── app.js
├── package.json
└── README.md
```

---

## Repo

- https://github.com/ProfessorSolo/Node2Know-ExpressStatusCodes.git

---

## License

**Node2Know-LEARN-1.0**
