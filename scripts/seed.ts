// ============================================================
// Seed Script — Initialize Admin User, Settings, and Sample Data
// ============================================================

import bcrypt from "bcryptjs";
import dbConnect from "../src/lib/db";
import User from "../src/models/User";
import Todo from "../src/models/Todo";
import Settings from "../src/models/Settings";

async function seed() {
  try {
    console.log("Connecting to MongoDB database...");
    await dbConnect();

    // Clear existing data
    console.log("Cleaning database...");
    await User.deleteMany({});
    await Todo.deleteMany({});
    await Settings.deleteMany({});

    // Hash password
    const adminPassword = await bcrypt.hash("Admin123!", 12);
    const userPassword = await bcrypt.hash("User123!", 12);

    // Create Admin User
    const admin = await User.create({
      name: "Admin User",
      email: "admin@neon.todo",
      password: adminPassword,
      role: "admin",
      status: "active",
    });
    console.log("Created Admin User:", admin.email);

    // Create Sample Normal User
    const user = await User.create({
      name: "John Doe",
      email: "user@neon.todo",
      password: userPassword,
      role: "user",
      status: "active",
    });
    console.log("Created Normal User:", user.email);

    // Create Default Settings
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
    console.log("Created Default App Settings");

    // Create Sample Todos for Normal User
    await Todo.create([
      {
        userId: user._id,
        title: "🚀 Explore NeonTodo Application",
        description: "Test out creating, editing, and filtering neon-themed task cards.",
        priority: "high",
        status: "pending",
        category: "Learning",
        tags: ["neon", "welcome"],
        dueDate: new Date(Date.now() + 86400000 * 2), // +2 days
      },
      {
        userId: user._id,
        title: "⚡ Customize Theme in Admin Panel",
        description: "Log in as admin@neon.todo to test accent color changes and glow effects.",
        priority: "medium",
        status: "pending",
        category: "Work",
        tags: ["admin", "settings"],
        dueDate: new Date(Date.now() + 86400000 * 5),
      },
      {
        userId: user._id,
        title: "✅ Completed Onboarding Step",
        description: "Sample completed task with green glow indicators.",
        priority: "low",
        status: "completed",
        category: "General",
        tags: ["completed"],
      },
    ]);
    console.log("Created Sample Todos");

    console.log("\n=========================================");
    console.log("🎉 SEEDING COMPLETE!");
    console.log("=========================================");
    console.log("Admin Credentials:");
    console.log("  Email:    admin@neon.todo");
    console.log("  Password: Admin123!");
    console.log("-----------------------------------------");
    console.log("User Credentials:");
    console.log("  Email:    user@neon.todo");
    console.log("  Password: User123!");
    console.log("=========================================\n");

    process.exit(0);
  } catch (error) {
    console.error("Seeding error:", error);
    process.exit(1);
  }
}

seed();
