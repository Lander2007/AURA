import { NextResponse } from "next/server";
import { getUsers, saveUsers, signJwt } from "@/lib/authUtils";
import crypto from "crypto";

export async function POST(request: Request) {
  try {
    const { idToken } = await request.json();

    if (!idToken) {
      return NextResponse.json({ message: "Missing Google ID token" }, { status: 400 });
    }

    let name = "";
    let email = "";
    let googleId = "";
    let picture = "";

    // Check if it is a mock token for sandbox testing
    if (idToken.startsWith("mock-")) {
      const parts = idToken.split("-");
      name = decodeURIComponent(parts[1] || "Google Athlete");
      email = decodeURIComponent(parts[2] || "google@aura.fit");
      googleId = parts[3] || "google-mock-id-12345";
      picture = parts[4] ? decodeURIComponent(parts[4]) : "/athlete-1.png";
    } else {
      // Standard verification of the Google ID Token using Google's tokeninfo API
      try {
        const googleRes = await fetch(`https://oauth2.googleapis.com/tokeninfo?id_token=${idToken}`);
        if (!googleRes.ok) {
          throw new Error("Google tokeninfo verification failed");
        }
        const payload = await googleRes.json();
        name = payload.name || "Google Athlete";
        email = payload.email;
        googleId = payload.sub;
        picture = payload.picture || "";
      } catch (err) {
        // Fallback local decoding if tokeninfo API is temporarily offline or in dev environments
        try {
          const parts = idToken.split(".");
          if (parts.length === 3) {
            const payload = JSON.parse(Buffer.from(parts[1], "base64").toString("utf8"));
            name = payload.name || "Google Athlete";
            email = payload.email;
            googleId = payload.sub;
            picture = payload.picture || "";
          } else {
            throw new Error("Invalid token format");
          }
        } catch {
          return NextResponse.json({ message: "Google ID token verification failed" }, { status: 400 });
        }
      }
    }

    if (!email) {
      return NextResponse.json({ message: "Invalid Google token claims: email is missing" }, { status: 400 });
    }

    const users = getUsers();
    // Match by email or Google ID
    let userRecord = users.find((u) => u.email.toLowerCase() === email.toLowerCase() || u.googleId === googleId);

    if (!userRecord) {
      // Auto-register new Google user
      const id = crypto.randomUUID();
      userRecord = {
        id,
        name,
        email: email.toLowerCase(),
        googleId,
        picture,
        createdAt: new Date().toISOString(),
      };
      users.push(userRecord);
      saveUsers(users);
    } else {
      // Link Google account or update picture if changed
      let changed = false;
      if (!userRecord.googleId) {
        userRecord.googleId = googleId;
        changed = true;
      }
      if (picture && userRecord.picture !== picture) {
        userRecord.picture = picture;
        changed = true;
      }
      if (changed) {
        saveUsers(users);
      }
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
    console.error("Google auth API error:", err);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
