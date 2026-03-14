import User from '../models/user.model.js';

const getAll  = () => User.find();
const getById = (id) => User.findById(id);
const getBy   = (filter) => User.findOne(filter);
const create  = (data) => User.create(data);
const update = (id, data) => User.findByIdAndUpdate(id, data, { returnDocument: 'after' });
const remove  = (id) => User.findByIdAndDelete(id);

export default { getAll, getById, getBy, create, update, remove };

