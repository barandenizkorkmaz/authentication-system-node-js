export default class BaseModel {
	constructor(model) {
		this.model = model;
	}

	async create(data = {}) {
		return this.model.create(data);
	}

	async findOne(params = {}) {
		const {
			filter = {},
			select = '',
			populate = [],
			lean = false,
		} = params;

		let query = this.model.findOne(filter).select(select).populate(populate);

		if (lean) {
			query = query.lean();
		}

		return query.exec();
	}

	async find(params = {}) {
		const {
			filter = {},
			sort = {},
			skip = 0,
			limit = 100,
			select = '',
			populate = [],
			lean = false,
		} = params;

		let query = this.model.find(filter).sort(sort).skip(skip).limit(limit).select(select).populate(populate);

		if (lean) {
			query = query.lean();
		}

		return query.exec();
	}

	async updateOne(params = {}) {
		const {
			filter = {},
			update = {},
			options = {new: true, upsert: false},
			select = '',
			populate = [],
			lean = false,
		} = params;

		let query = this.model.findOneAndUpdate(filter, update, options).select(select).populate(populate);

		if (lean) {
			query = query.lean();
		}

		return query.exec();
	}

	async updateMany(params = {}) {
		const {
			filter = {},
			update = {},
			options = {upsert: false},
		} = params;

		return this.model.updateMany(filter, update, options).exec();
	}

	async deleteOne(params = {}) {
		const {
			filter = {},
			options = {},
		} = params;

		return this.model.deleteOne(filter, options).exec();
	}

	async deleteMany(params = {}) {
		const {
			filter = {},
			options = {},
		} = params;

		return this.model.deleteMany(filter, options).exec();
	}

	async aggregate(params = {}) {
		const {
			aggregateArray = [],
			options = {allowDiskUse: true},
		} = params;

		return this.model.aggregate(aggregateArray, options);
	}

	// * BatchSize will be used later.
	async bulkWrite(params = {}) {
		const {
			bulkOperations = [],
			options = {},
			batchSize = 100,
		} = params;

		return this.model.bulkWrite(bulkOperations, options);
	}

	async exists(filter) {
		return this.model.exists(filter);
	}
}
