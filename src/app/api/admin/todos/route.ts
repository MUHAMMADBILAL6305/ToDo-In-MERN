// ============================================================
// Admin Todos API — GET all tasks across all users with owner details
// ============================================================

import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Todo from "@/models/Todo";
import User from "@/models/User";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "admin") {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 403 }
      );
    }

    await dbConnect();

    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search") || "";
    const status = searchParams.get("status") || "";
    const priority = searchParams.get("priority") || "";
    const userId = searchParams.get("userId") || "";

    const query: Record<string, unknown> = {};

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
        { category: { $regex: search, $options: "i" } },
      ];
    }

    if (status && ["pending", "completed"].includes(status)) {
      query.status = status;
    }

    if (priority && ["low", "medium", "high"].includes(priority)) {
      query.priority = priority;
    }

    if (userId) {
      query.userId = userId;
    }

    // Fetch todos and populate user name & email
    const todos = await Todo.find(query)
      .populate({
        path: "userId",
        select: "name email role",
        model: User,
      })
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json({ success: true, data: todos });
  } catch (error: unknown) {
    console.error("Admin fetch todos error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch admin todos" },
      { status: 500 }
    );
  }
}
