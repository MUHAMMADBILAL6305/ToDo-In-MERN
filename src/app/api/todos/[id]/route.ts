// ============================================================
// Single Todo API — GET, PUT, DELETE
// ============================================================

import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Todo from "@/models/Todo";
import { todoUpdateSchema } from "@/schemas/todo";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

interface RouteParams {
  params: Promise<{ id: string }>;
}

// GET /api/todos/[id]
export async function GET(req: NextRequest, { params }: RouteParams) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    await dbConnect();
    const { id } = await params;
    const todo = await Todo.findOne({
      _id: id,
      userId: session.user.id,
    }).lean();

    if (!todo) {
      return NextResponse.json(
        { success: false, error: "Todo not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: todo });
  } catch (error: unknown) {
    console.error("Fetch todo error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch todo" },
      { status: 500 }
    );
  }
}

// PUT /api/todos/[id]
export async function PUT(req: NextRequest, { params }: RouteParams) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    await dbConnect();
    const { id } = await params;
    const body = await req.json();
    const parsed = todoUpdateSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: parsed.error.errors[0].message },
        { status: 400 }
      );
    }

    const updateData = { ...parsed.data };
    if (updateData.dueDate === "") {
      (updateData as Record<string, unknown>).dueDate = null;
    }

    const todo = await Todo.findOneAndUpdate(
      { _id: id, userId: session.user.id },
      updateData,
      { new: true }
    ).lean();

    if (!todo) {
      return NextResponse.json(
        { success: false, error: "Todo not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: todo,
      message: "Todo updated",
    });
  } catch (error: unknown) {
    console.error("Update todo error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to update todo" },
      { status: 500 }
    );
  }
}

// DELETE /api/todos/[id]
export async function DELETE(req: NextRequest, { params }: RouteParams) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    await dbConnect();
    const { id } = await params;
    const todo = await Todo.findOneAndDelete({
      _id: id,
      userId: session.user.id,
    });

    if (!todo) {
      return NextResponse.json(
        { success: false, error: "Todo not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Todo deleted",
    });
  } catch (error: unknown) {
    console.error("Delete todo error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to delete todo" },
      { status: 500 }
    );
  }
}
