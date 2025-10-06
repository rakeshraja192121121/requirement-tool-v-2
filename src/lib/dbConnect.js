import connectMongoDB from './mongoDB';

const dbConnect = async () => {
  await connectMongoDB();
};

export default dbConnect;