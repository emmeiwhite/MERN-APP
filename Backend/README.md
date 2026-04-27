# BEFORE WRITING A SINGLE LINE OF CODE:

Before we even write a single line of code, we must have clarity about:

1. The Problem
2. The Product Scope (MVP)
3. Core Data Entities (Data First Thinking) `*`
4. Relationships
5. User Flows
6. Data Flows (very important)
7. Then we define Industry standard folder architecture (FE + BE )

`*`: Regarding Data Entities :— If you cannot draw your data model, you are not ready to code.

## Post Image with caption - MERN Application

Small Small applications with a perfect mental model and data design sets the foundations for more complex apps. To reach there, we got to practice these small applications to solidy our knowledge.

## Initialize project

`npm init -y`

## Install required packages

`npm i express mongoose`

- create express server
- connect to DB

`npm i dotenv` : To work with the secrets

# BE Final Structure

```
post-app-backend/
│
├── server.js // entry point
├── .env
├── package.json
│
└── src/
    ├── app.js // express app config
    ├── controllers/ // business logic
    ├── routes/ // route definitions
    ├── models/ // mongoose schemas
    ├── config/ // DB, ImageKit config
    ├── middleware/ // custom middleware
    └── utils/ // helpers
```

#### 🧠 Mental model (VERY IMPORTANT 🔐)

```
server.js → starts server
app.js → configures express
routes → define endpoints
controllers → logic
models → DB structure
config → external services (DB, ImageKit)
```

### Improvements

```
// 2. Model
export const Post = mongoose.model('Post', postSchema)
```

✅ Proper naming

'Post' → Mongoose auto creates posts collection

✅ Validation message

```
required: [true, 'Image URL is required']
```

👉 Better error responses

✅ timestamps

👉 Auto adds:

- createdAt
- updatedAt

✅ maxlength

👉 Prevents huge captions

## 🧠 Mental model (lock this 🔐)

Model = “interface to interact with DB collection”

## PHASE 2

⚙️ Step 1: Install Multer

`npm i multer`

User uploads file (multi-part form data - image in our case to the server) ---> multer handles it on the server and we are ready to upload the image to the Imagekit(CDN) and receive our url, which we'll save in the database.

`User → Server(multer) → ImageKit (CDN) → URL → DB`

### Here we proceed

`npm install @imagekit/nodejs`

# ADDING ONE MORE ENTITY : Todo

So current Entities are Todo & Post.

Later (With Auth), todos & posts will belong to users and we'll show these in the Dashboard.
(And master some Promise functions practically)

**Todo Data Modelling:**

```js
_id:'',
 title: '',
 completed: '',
 createdAt:''
```

## BEFORE CODING BACKEND DEFINE ENDPOINTS (VERY IMPORTANT)

REST APIs: Which follows REST architectural style for applications.

1. Client-Server Architecture
2. Statelessness
3. Http Protocal
4. Resource based APIs

Before coding backend, define endpoints:

1. GET /api/todos Get all RESOURCES
2. POST /api/todos Create RESROUCE (How data is created in the systems - one type of data comes from the users)
3. PATCH /api/todos/:id (Dynamic Route) Edit a resource (Obviously one scenario is from a User's allowed space — Dashboard)
4. DELETE /api/todos/:id (Dynamic Route) Delete a resource (Only the owner of the resource could delete it — For now we are keeping it pulic & we'll change this with Authentication)

## GLOBAL ERROR HANDLER:

🔥 Now Errors Flow Like This:

```

Controller throws error
        ↓
asyncHandler catches
        ↓
next(error)
        ↓
Global Error Middleware
        ↓
Response sent
```
