import { NextResponse } from "next/server";
import { getUsers, hashPassword, signJwt } from "@/lib/authUtils";

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json({ message: "Missing required fields" }, { status: 400 });
    }

    const users = getUsers();
    const userRecord = users.find((u) => u.email.toLowerCase() === email.toLowerCase());

    if (!userRecord || !userRecord.passwordHash || !userRecord.salt) {
      return NextResponse.json({ message: "Invalid credentials" }, { status: 401 });
    }

    const calculatedHash = hashPassword(password, userRecord.salt);
    if (calculatedHash !== userRecord.passwordHash) {
      return NextResponse.json({ message: "Invalid credentials" }, { status: 401 });
    }

    const user = { name: userRecord.name, email: userRecord.email, avatarUrl: userRecord.picture };
    const token = signJwt({ 
      id: userRecord.id, 
      name: userRecord.name, 
      email: userRecord.email, 
      avatarUrl: userRecord.picture 
    });

    return NextResponse.json({ token, user }, { status: 200 });
  } catch (err) {
    console.error("Login API error:", err);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
