import {Router} from 'express';
import {createUserSchema} from '../validators/index.js';
import {create, get, update, signIn} from '../controllers/user.js';
import {validate, requireAuthentication} from '../middlewares/index.js';
import {updateUserSchema} from "../validators/user.js";

const router = Router();

router
	.route('/signup')
	.post(validate(createUserSchema), create);
router
	.route('/signin')
	.post(signIn);
router
	.route('')
	.get(requireAuthentication, get)
	.patch(requireAuthentication, validate(updateUserSchema), update);

export default router;
