// ============================================================
// Export API — Export users/todos as JSON or CSV
// ============================================================

import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import User from "@/models/User";
import Todo from "@/models/Todo";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { toCSV } from "@/lib/utils";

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
    const type = searchParams.get("type") || "todos"; // users | todos
    const format = searchParams.get("format") || "json"; // json | csv

    let data: Record<string, unknown>[];

    if (type === "users") {
      const users = await User.find().select("-password").lean();
      data = users.map((u) => ({
        id: u._id.toString(),
        name: u.name,
        email: u.email,
        role: u.role,
        status: u.status,
        createdAt: u.createdAt?.toISOString() || "",
      }));
    } else {
      const todos = await Todo.find().lean();
      data = todos.map((t) => ({
        id: t._id.toString(),
        userId: t.userId.toString(),
        title: t.title,
        description: t.description || "",
        status: t.status,
        priority: t.priority,
        category: t.category,
        tags: t.tags.join(", "),
        dueDate: t.dueDate?.toISOString() || "",
        createdAt: t.createdAt?.toISOString() || "",
      }));
    }

    if (format === "csv") {
      const csvString = toCSV(data);
      return new NextResponse(csvString, {
        headers: {
          "Content-Type": "text/csv",
          "Content-Disposition": `attachment; filename="${type}_export.csv"`,
        },
      });
    }

    return NextResponse.json({ success: true, data });
  } catch (error: unknown) {
    console.error("Export error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to export data" },
      { status: 500 }
    );
  }
}
