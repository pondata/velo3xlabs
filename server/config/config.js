module.exports = {
  secretKey: process.env.SECRET_KEY || 'changeme-use-env-variable',
  localDB: process.env.MONGO_URI || 'mongodb://localhost/realestatedb',
}