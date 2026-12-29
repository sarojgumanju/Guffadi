## ---------------------------- Database --------------------------------

# a Schema defines the structure, data types, validation rules, and default values of documents in a collection. (blueprint of the document)

# a model is the interface for interacting with MongoDB (used to create, read, update and delete documents). A model is created from a Schema

- Schema = Blueprint.
- Model = Database interaction interface.
- Document = Actual record stored in MongoDB.
- Collection = Group of documents.

- Mongoose is an Object Data Modeling (ODM) library for MongoDB and Node.js. It makes it easier to      interact with MongoDB using JavaScript objects and provides features such as schemas, models, validation, middleware, and relationships.

- In simple terms, Mongoose acts as a bridge between your Node.js backend and MongoDB database.


## ----------------------------- Rate limiting with Arcjet --------------------------------------
- Rate limiting is a way to control how often someone can do something on a website or webapp like how many times they can refresh a page, make a request to an API, or try to login.
- Only 100 requests per user every two minutes
- Rate limiting helps with
  - Preventing abuse (eg. preventing someone from making 1000 login attempts in a minute)
  - Preventing servers from getting overwhelmed
- status code (429) -> too many requests