// ============================================================
// Settings API — GET + PUT (admin only for PUT)
// ============================================================

import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Settings from "@/models/Settings";
import { settingsSchema } from "@/schemas/settings";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

// GET /api/settings — Public (for theming)
export async function GET() {
  try {
    await dbConnect();

    // Get or create default settings (singleton pattern)
    let settings = await Settings.findOne().lean();

    if (!settings) {
      settings = await Settings.create({});
      settings = settings.toObject();
    }

    return NextResponse.json({ success: true, data: settings });
  } catch (error: unknown) {
    console.error("Fetch settings error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch settings" },
      { status: 500 }
    );
  }
}

// PUT /api/settings — Update app settings (admin only)
export async function PUT(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "admin") {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 403 }
      );
    }

    await dbConnect();

    const body = await req.json();
    const parsed = settingsSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: parsed.error.errors[0].message },
        { status: 400 }
      );
    }

    // Upsert — update existing or create new
    const settings = await Settings.findOneAndUpdate({}, parsed.data, {
      new: true,
      upsert: true,
    }).lean();

    return NextResponse.json({
      success: true,
      data: settings,
      message: "Settings updated successfully",
    });
  } catch (error: unknown) {
    console.error("Update settings error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to update settings" },
      { status: 500 }
    );
  }
}
