import multer from "multer";
const storage = multer.memoryStorage()

const uploadFile = multer({ storage }).single("file")// write file whenever you are sending that file in postman

export default uploadFile