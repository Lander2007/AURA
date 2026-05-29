import { NextResponse } from "next/server";
import { getUsers, saveUsers, hashPassword, generateSalt, signJwt } from "@/lib/authUtils";
import crypto from "crypto";

export async function POST(request: Request) {
  try {
    const { name, email, password } = await request.json();

    if (!name || !email || !password) {
      return NextResponse.json({ message: "Missing required fields" }, { status: 400 });
    }

    const users = getUsers();
    const existing = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      return NextResponse.json({ message: "Email already exists" }, { status: 400 });
    }

    const salt = generateSalt();
    const passwordHash = hashPassword(password, salt);
    const id = crypto.randomUUID();

    const newUser = {
      id,
      name,
      email: email.toLowerCase(),
      passwordHash,
      salt,
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    saveUsers(users);

    const user = { name: newUser.name, email: newUser.email };
    const token = signJwt({ id, name: newUser.name, email: newUser.email });

    return NextResponse.json({ token, user }, { status: 201 });
  } catch (err) {
    console.error("Register API error:", err);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
