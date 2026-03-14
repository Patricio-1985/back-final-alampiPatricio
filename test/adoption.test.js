import supertest from 'supertest';
import { expect } from 'chai';
import mongoose from 'mongoose';
import 'dotenv/config';
import app from '../src/app.js';

const request = supertest(app);


// --------------------------------helpers  -----------------------------
const createUser = () =>
  request.post('/api/users').send({
    first_name: 'Test',
    last_name: 'User',
    email: `test${Date.now()}@test.com`,
    password: '1234',
  });

const createPet = async () => {
  const Pet = (await import('../src/models/pet.model.js')).default;
  return Pet.create({ name: 'Firulais', specie: 'dog' });
};

//   ---------------suite---------------------------------------
describe('Adoptions Router', () => {
  before(async () => {
    await mongoose.connect(process.env.MONGODB_URI);
  });

  after(async () => {
    await mongoose.connection.dropDatabase();
    await mongoose.disconnect();
  });

  // GET /api/adoptions
  describe('GET /api/adoptions', () => {
    it('should return 200 and an array', async () => {
      const res = await request.get('/api/adoptions');
      expect(res.status).to.equal(200);
      expect(res.body.status).to.equal('success');
      expect(res.body.payload).to.be.an('array');
    });
  });

  // GET /api/adoptions/:aid
  describe('GET /api/adoptions/:aid', () => {
    it('should return 404 for a non-existent adoption', async () => {
      const fakeId = new mongoose.Types.ObjectId();
      const res = await request.get(`/api/adoptions/${fakeId}`);
      expect(res.status).to.equal(404);
      expect(res.body.status).to.equal('error');
    });

    it('should return 200 for an existing adoption', async () => {
      const userRes = await createUser();
      const pet = await createPet();
      const uid = userRes.body.payload._id;
      const pid = pet._id.toString();

      const adoptRes = await request.post(`/api/adoptions/${uid}/${pid}`);
      const aid = adoptRes.body.payload._id;

      const res = await request.get(`/api/adoptions/${aid}`);
      expect(res.status).to.equal(200);
      expect(res.body.payload._id).to.equal(aid);
    });
  });

  // POST /api/adoptions/:uid/:pid
  describe('POST /api/adoptions/:uid/:pid', () => {
    it('should return 404 if user does not exist', async () => {
      const fakeUid = new mongoose.Types.ObjectId();
      const pet = await createPet();
      const res = await request.post(`/api/adoptions/${fakeUid}/${pet._id}`);
      expect(res.status).to.equal(404);
      expect(res.body.message).to.equal('User not found');
    });

    it('should return 404 if pet does not exist', async () => {
      const userRes = await createUser();
      const fakePid = new mongoose.Types.ObjectId();
      const res = await request.post(`/api/adoptions/${userRes.body.payload._id}/${fakePid}`);
      expect(res.status).to.equal(404);
      expect(res.body.message).to.equal('Pet not found');
    });

    it('should return 201 and create the adoption', async () => {
      const userRes = await createUser();
      const pet = await createPet();
      const uid = userRes.body.payload._id;
      const pid = pet._id.toString();

      const res = await request.post(`/api/adoptions/${uid}/${pid}`);
      expect(res.status).to.equal(201);
      expect(res.body.status).to.equal('success');
      expect(res.body.payload).to.have.property('_id');
    });

    it('should return 400 if pet is already adopted', async () => {
      const userRes = await createUser();
      const pet = await createPet();
      const uid = userRes.body.payload._id;
      const pid = pet._id.toString();

      await request.post(`/api/adoptions/${uid}/${pid}`);
      const res = await request.post(`/api/adoptions/${uid}/${pid}`);
      expect(res.status).to.equal(400);
      expect(res.body.message).to.equal('Pet already adopted');
    });
  });
});