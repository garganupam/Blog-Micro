import express from 'express'
import { getProfile, getUserProfile, loginUser, updateProfilePic, updateUser } from '../controllers/user.controller.js';
import { isAuth } from '../middlewares/isAuth.middleware.js';
import uploadFile from '../middlewares/multer.middleware.js';

const router = express.Router();

router.post('/login', loginUser)
router.get('/getprofile', isAuth, getProfile)
router.get('/getprofile/:id', getUserProfile)
router.put('/updateProfile', isAuth, updateUser)
router.post('/updateProfilePic', isAuth, uploadFile, updateProfilePic)

export default router