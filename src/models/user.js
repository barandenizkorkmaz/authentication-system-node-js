import mongoose from 'mongoose';
import BaseModel from './base-model.js';

const userSchema = new mongoose.Schema(
	{
		// * Auth & Account
		username: {
			type: String,
			trim: true,
			unique: true,
			required: true,
		},

		password: {
			type: String,
			required: true,
		},

	},
	{
		timestamps: true,
	},
);

const user = mongoose.model('User', userSchema);

class UserModel extends BaseModel {
}

export default new UserModel(user);
