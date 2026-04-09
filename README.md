# Post Image with caption - MERN Application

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
