const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

let mongodInstance = null;

const connectDB = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/projecthub';
  
  try {
    // First, try standard MongoDB connection with a short timeout
    console.log(`[Database] Attempting connection to MongoDB at: ${uri}`);
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 2500,
    });
    console.log('[Database] Connected to external MongoDB successfully.');
  } catch (err) {
    console.warn(`[Database] External MongoDB not detected (${err.message}).`);
    console.log('[Database] Initializing seamless in-memory MongoDB server (MongoMemoryServer)...');
    
    try {
      mongodInstance = await MongoMemoryServer.create({
        instance: {
          dbName: 'projecthub',
        },
      });
      const memoryUri = mongodInstance.getUri();
      await mongoose.connect(memoryUri);
      console.log(`[Database] Connected to MongoMemoryServer at: ${memoryUri}`);
    } catch (memErr) {
      console.error('[Database] Failed to initialize MongoMemoryServer:', memErr);
      process.exit(1);
    }
  }

  // Graceful shutdown
  process.on('SIGINT', async () => {
    await mongoose.disconnect();
    if (mongodInstance) {
      await mongodInstance.stop();
    }
    process.exit(0);
  });
};

module.exports = connectDB;
