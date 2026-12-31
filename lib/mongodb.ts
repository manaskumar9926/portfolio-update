
import mongoose from 'mongoose'

interface MongooseCache {
  conn: typeof mongoose | null
  promise: Promise<typeof mongoose> | null
}

declare global {
  var __portfolioMongooseCache: MongooseCache | undefined
}

const cache: MongooseCache = globalThis.__portfolioMongooseCache ?? {
  conn: null,
  promise: null,
}

globalThis.__portfolioMongooseCache = cache

export function isMongoConfigured(): boolean {
  const uri = process.env.MONGODB_URI?.trim()
  return Boolean(uri && /^mongodb(\+srv)?:\/\//i.test(uri))
}

export async function connectMongo(): Promise<typeof mongoose | null> {
  const uri = process.env.MONGODB_URI?.trim()

  if (!uri || !/^mongodb(\+srv)?:\/\//i.test(uri)) {
    return null
  }

  // Reuse only an active connection
  if (mongoose.connection.readyState === 1) {
    cache.conn = mongoose
    return mongoose
  }

  // Reuse an in-progress connection attempt
  if (mongoose.connection.readyState === 2 && cache.promise) {
    return await cache.promise
  }

  // Discard stale cached connection/promise
  cache.conn = null
  cache.promise = null

  cache.promise = mongoose
    .connect(uri, {
      bufferCommands: false,
      maxPoolSize: 5,
      serverSelectionTimeoutMS: 10000,
    })
    .then((instance) => {
      cache.conn = instance
      return instance
    })
    .catch((error) => {
      cache.conn = null
      cache.promise = null
      throw error
    })

  return await cache.promise
}
