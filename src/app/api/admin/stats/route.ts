// ============================================================
// Admin Stats API — GET analytics data
// ============================================================

import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import User from "@/models/User";
import Todo from "@/models/Todo";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { subDays, format } from "date-fns";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "admin") {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 403 }
      );
    }

    await dbConnect();

    // Basic counts
    const [totalUsers, totalTodos, activeUsers] = await Promise.all([
      User.countDocuments(),
      Todo.countDocuments(),
      User.countDocuments({ status: "active" }),
    ]);

    // Todos by status
    const [pendingTodos, completedTodos] = await Promise.all([
      Todo.countDocuments({ status: "pending" }),
      Todo.countDocuments({ status: "completed" }),
    ]);

    // Todos by priority
    const [lowPriority, mediumPriority, highPriority] = await Promise.all([
      Todo.countDocuments({ priority: "low" }),
      Todo.countDocuments({ priority: "medium" }),
      Todo.countDocuments({ priority: "high" }),
    ]);

    // Recent signups (last 10)
    const recentSignups = await User.find()
      .select("-password")
      .sort({ createdAt: -1 })
      .limit(10)
      .lean();

    // User growth (last 30 days)
    const thirtyDaysAgo = subDays(new Date(), 30);
    const userGrowthRaw = await User.aggregate([
      { $match: { createdAt: { $gte: thirtyDaysAgo } } },
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    // Todo growth (last 30 days)
    const todoGrowthRaw = await Todo.aggregate([
      { $match: { createdAt: { $gte: thirtyDaysAgo } } },
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    // Fill in missing days with 0 for smooth chart
    const userGrowth: { date: string; count: number }[] = [];
    const todoGrowth: { date: string; count: number }[] = [];
    for (let i = 29; i >= 0; i--) {
      const date = format(subDays(new Date(), i), "yyyy-MM-dd");
      const userDay = userGrowthRaw.find((d: { _id: string }) => d._id === date);
      const todoDay = todoGrowthRaw.find((d: { _id: string }) => d._id === date);
      userGrowth.push({ date, count: userDay?.count || 0 });
      todoGrowth.push({ date, count: todoDay?.count || 0 });
    }

    return NextResponse.json({
      success: true,
      data: {
        totalUsers,
        totalTodos,
        activeUsers,
        recentSignups,
        todosByStatus: { pending: pendingTodos, completed: completedTodos },
        todosByPriority: {
          low: lowPriority,
          medium: mediumPriority,
          high: highPriority,
        },
        userGrowth,
        todoGrowth,
      },
    });
  } catch (error: unknown) {
    console.error("Admin stats error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch admin stats" },
      { status: 500 }
    );
  }
}
