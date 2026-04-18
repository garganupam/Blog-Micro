-- npx tsc -init in user as well and overall as well , create a tsconfig.json file in both the folders
 
 first npm i express dotenv mongoose then install their type dependencies ,npm i -d typescript @types/express @types/mongoose @types/dotenv
 npm i concurrently to run more than 1 command simultaneously

   "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1",
    "build": "tsc",
    "start": "node dist/server.js",
    "dev": "concurrently \"tsc -w\" \"nodemon dist/server.js\""
  }

 In package.json we  use "build" to compile typescript file

 start is used to create at the production level that to run code at production level 

 dev is used at development level

 whatever we write we build npm run start then npm run dev ,, so that production code also get engaged , to run both at the same time , we use concurrently

 npm i jsonwebtoken @types/jsonwebtoken

 You need to extend the Express Request interface by creating a type declaration file. This tells TypeScript that Request objects in your project have an additional user property... so created src/types/express.d.ts folder in which we extend the request interface globally

 Frontend sends the file as multipart/form-data, backend (using Multer) extracts it into a buffer.
The backend then uploads this file (via Data URI or stream) to Cloudinary, which returns a URL.
That URL is stored in the database and sent back to the client.
