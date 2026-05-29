import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(request: Request) {
  try {
    const { clientId } = await request.json();

    if (!clientId) {
      return NextResponse.json({ message: "Missing Google Client ID" }, { status: 400 });
    }

    const envPath = path.join(process.cwd(), ".env.local");
    let content = "";
    
    if (fs.existsSync(envPath)) {
      content = fs.readFileSync(envPath, "utf8");
    }

    // Replace or append NEXT_PUBLIC_GOOGLE_CLIENT_ID
    const regex = /^NEXT_PUBLIC_GOOGLE_CLIENT_ID=.*$/m;
    const newLine = `NEXT_PUBLIC_GOOGLE_CLIENT_ID=${clientId}`;

    if (regex.test(content)) {
      content = content.replace(regex, newLine);
    } else {
      content += (content ? "\n" : "") + newLine;
    }

    fs.writeFileSync(envPath, content, "utf8");

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Config save API error:", err);
    return NextResponse.json({ message: "Failed to write env file" }, { status: 500 });
  }
}
