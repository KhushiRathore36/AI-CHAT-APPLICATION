import {Router} from 'express';
import * as userController from '../controllers/user.controller.js';
import {body} from 'express-validator';
import * as authMiddleware from '../middleware/auth.middleware.js';
const router=Router();

router.post('/register',
    body('email').isEmail().withMessage('Email must be a valid email address'),
    body('password').isLength({min:6}).withMessage('password must be at least length of 6'),
    userController.createUserController);

router.post('/login',body('email').isEmail().withMessage('Email must be a valid email address'),
    body('password').isLength({min:6}).withMessage('password must be at least length of 6'),
    userController.loginController);

router.get('/profile',authMiddleware.authUser,userController.profileController);
router.get('/logout',authMiddleware,)
export default router;