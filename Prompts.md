# AI Prompts Log

This file contains the prompts I used while working with AI tools during this project.

---

### 1. Understanding TDD

**Prompt:**
"the assignment says 'We expect to see a clear "Red-Green-Refactor" pattern in your commit history, especially for the backend logic.' — honestly i dont get what red green refactor means"

---

### 2. Jest & Supertest

**Prompt:**
"how should i test this"

**Prompt (follow-up):**
"tell me what it do, use small sentence"

---

### 3. Where TDD actually applies

**Prompt:**
"do i need to write tests like this for literally everything, even simple stuff like user login form validation on frontend or is that overkill"

**Prompt (follow-up):**
"so basically core business logic wale endpoints — like register, login, purchase, restock — need proper red green tests, but stuff like basic ui rendering or simple getters doesnt need this level right"

---

### 4. Backend boilerplate

**Prompt:**
"help me set up express backend structure, like controllers services routes pattern, im using node with express"

---

### 5. ESLint & Prettier — worth it for a 2 day project?

**Prompt:**
"should i even bother setting up eslint and prettier for this, its like a 2 day project only"

---

### 6. Model boilerplate — User & Vehicle

**Prompt:**
"give me mongoose schema boilerplate for user model, need name email password role admin/user, and vehicle model — make model category price quantity, keep it simple"

*(used this same pattern for the rest of the models/controllers/routes across the backend, didn't ask separately for every single file)*

---

### 7. Writing tests with Jest & Supertest

**Prompt:**
"ok now show me how to actually write a test file for the register route using jest and supertest"

**Prompt (follow-up):**
"whats beforeEach and afterAll for, do i need both in my test file"

**Prompt (follow-up):**
"how do i test something like purchase should fail when quantity is 0, like whats the actual structure for that"

---

### 8. Debugging a failing test

**Prompt:**
"my test is failing, pasting the error below, can you help me figure out whats wrong

FAIL src/tests/vehicle.test.js
  ✕ should not purchase when quantity is zero (45 ms)

  expect(received).toBe(expected)
  Expected: 400
  Received: 200"

---

### 9. All 16 tests failing at once

**Prompt:**
"weird issue, all 16 tests are failing now even though they were passing before, error says something like 'jwt malformed' on every single route, even register. did i break something in setup.js"

---

### 10. Frontend

**Prompt:**
"how to make glassmorphism cards in css, backdrop blur and all that"

**Prompt:**
"purchase button should be disabled when quantity is 0, whats the cleanest way to do that in react"

**Prompt:**
"toast notification instead of alert(), how do i set that up quickly"

**Prompt:**
"grid and table view toggle for the inventory page, just need the basic logic"

---

*Note: this file doesn't cover every single small question I asked — just the main ones that shaped the project structure and logic.*