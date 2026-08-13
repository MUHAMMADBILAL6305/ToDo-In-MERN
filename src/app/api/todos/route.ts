// ============================================================
// Todos API — GET (list with filters) + POST (create)
// ============================================================

import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Todo from "@/models/Todo";
import { todoSchema } from "@/schemas/todo";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

// GET /api/todos — List user's todos with filters
export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    await dbConnect();

    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search") || "";
    const status = searchParams.get("status") || "";
    const priority = searchParams.get("priority") || "";
    const category = searchParams.get("category") || "";
    const sortBy = searchParams.get("sortBy") || "createdAt";
    const sortOrder = searchParams.get("sortOrder") || "desc";

    // Build query — always filter by userId
    const query: Record<string, unknown> = { userId: session.user.id };

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }
    if (status && ["pending", "completed"].includes(status)) {
      query.status = status;
    }
    if (priority && ["low", "medium", "high"].includes(priority)) {
      query.priority = priority;
    }
    if (category) {
      query.category = category;
    }

    // Build sort
    const sortOptions: Record<string, 1 | -1> = {};
    const validSortFields = ["createdAt", "dueDate", "priority", "title"];
    if (validSortFields.includes(sortBy)) {
      sortOptions[sortBy] = sortOrder === "asc" ? 1 : -1;
    } else {
      sortOptions.createdAt = -1;
    }

    const todos = await Todo.find(query).sort(sortOptions).lean();

    return NextResponse.json({ success: true, data: todos });
  } catch (error: unknown) {
    console.error("Fetch todos error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch todos" },
      { status: 500 }
    );
  }
}

// POST /api/todos — Create a new todo
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    await dbConnect();

    const body = await req.json();
    const parsed = todoSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: parsed.error.errors[0].message },
        { status: 400 }
      );
    }

    const todoData: Record<string, unknown> = {
      ...parsed.data,
      userId: session.user.id,
    };

    if (parsed.data.dueDate) {
      todoData.dueDate = new Date(parsed.data.dueDate);
    } else {
      delete todoData.dueDate;
    }

    const todo = await Todo.create(todoData);

    return NextResponse.json(
      { success: true, data: todo.toObject(), message: "Todo created" },
      { status: 201 }
    );
  } catch (error: unknown) {
    console.error("Create todo error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to create todo" },
      { status: 500 }
    );
  }
}
