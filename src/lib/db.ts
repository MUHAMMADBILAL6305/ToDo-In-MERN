// ============================================================
// MongoDB connection with fallback & auto-seeding
// ============================================================

import mongoose from "mongoose";
import bcrypt from "bcryptjs";

let mongoMemoryServerInstance: any = null;

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/neon-todo";

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

const globalWithMongoose = global as typeof globalThis & {
  mongoose: MongooseCache;
};

let cached: MongooseCache = globalWithMongoose.mongoose || {
  conn: null,
  promise: null,
};

if (!globalWithMongoose.mongoose) {
  globalWithMongoose.mongoose = cached;
}

/**
 * Seed initial database records if empty (Admin, Test User, Settings)
 */
async function autoSeedIfEmpty() {
  try {
    const User = (await import("@/models/User")).default;
    const Settings = (await import("@/models/Settings")).default;
    const Todo = (await import("@/models/Todo")).default;

    const userCount = await User.countDocuments();
    if (userCount === 0) {
      console.log("🌱 Database is empty. Auto-seeding initial admin and test user...");

      const adminPassword = await bcrypt.hash("Admin123!", 12);
      const userPassword = await bcrypt.hash("User123!", 12);

      const admin = await User.create({
        name: "Admin User",
        email: "admin@neon.todo",
        password: adminPassword,
        role: "admin",
        status: "active",
      });

      const user = await User.create({
        name: "John Doe",
        email: "user@neon.todo",
        password: userPassword,
        role: "user",
        status: "active",
      });

      await Settings.create({
        appName: "NeonTodo",
        tagline: "Premium Task Hub",
        primaryColor: "#00d4ff",
        glowIntensity: "medium",
        glassmorphismEnabled: true,
        theme: "dark-neon",
        guestModeEnabled: true,
        defaultCategories: [
          "General",
          "Work",
          "Personal",
          "Shopping",
          "Health",
          "Learning",
        ],
        maintenanceMode: false,
      });

      await Todo.create([
        {
          userId: user._id,
          title: "🚀 Welcome to NeonTodo!",
          description: "This is your first sample task. Try editing or creating new tasks.",
          priority: "high",
          status: "pending",
          category: "General",
          tags: ["welcome", "neon"],
          dueDate: new Date(Date.now() + 86400000 * 2),
        },
        {
          userId: user._id,
          title: "⚡ Check Out Admin Portal",
          description: "Log in with admin@neon.todo / Admin123! to customize colors and manage users.",
          priority: "medium",
          status: "pending",
          category: "Work",
          tags: ["admin"],
          dueDate: new Date(Date.now() + 86400000 * 5),
        },
      ]);

      console.log("✅ Auto-seeding complete!");
      console.log("  Admin: admin@neon.todo / Admin123!");
      console.log("  User:  user@neon.todo / User123!");
    }
  } catch (err) {
    console.error("Auto-seeding error:", err);
  }
}

async function dbConnect(): Promise<typeof mongoose> {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
      serverSelectionTimeoutMS: 3000,
    };

    cached.promise = (async () => {
      try {
        console.log(`Connecting to MongoDB at: ${MONGODB_URI}...`);
        const instance = await mongoose.connect(MONGODB_URI, opts);
        console.log("✅ MongoDB Connected successfully!");
        await autoSeedIfEmpty();
        return instance;
      } catch (primaryError) {
        console.warn(
          "⚠️ Could not connect to external MongoDB server. Starting embedded MongoDB server on port 27017..."
        );

        try {
          const { MongoMemoryServer } = await import("mongodb-memory-server");
          if (!mongoMemoryServerInstance) {
            try {
              // Try starting on default port 27017 so Compass can connect to mongodb://localhost:27017
              mongoMemoryServerInstance = await MongoMemoryServer.create({
                instance: { port: 27017, dbName: "neon-todo" },
              });
            } catch {
              // Fallback to random available port if 27017 is busy
              mongoMemoryServerInstance = await MongoMemoryServer.create({
                instance: { dbName: "neon-todo" },
              });
            }
          }
          const memoryUri = mongoMemoryServerInstance.getUri();
          console.log(`🚀 Embedded MongoDB Server running at: ${memoryUri}`);

          const instance = await mongoose.connect(memoryUri, { bufferCommands: false });
          console.log("✅ Connected to Embedded In-Memory MongoDB!");
          await autoSeedIfEmpty();
          return instance;
        } catch (fallbackError) {
          console.error("❌ Failed to launch embedded MongoDB server:", fallbackError);
          throw primaryError;
        }
      }
    })();
  }

  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    throw e;
  }

  return cached.conn;
}

export default dbConnect;
