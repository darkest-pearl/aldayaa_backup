import { NextResponse } from 'next/server';
import { authenticateAdmin, setSessionCookie } from '../../../../lib/auth';
import jwt from "jsonwebtoken";

export async function POST(request) {
  try {
    const { email, password } = await request.json();
    if (!email || !password) {
      return NextResponse.json({ success: false, error: 'Email and password are required' }, { status: 400 });
    }

    const admin = await authenticateAdmin(email, password);

    if (!admin) {
      return NextResponse.json(
        { success: false, error: 'Invalid credentials' },
        { status: 401 }
      );
    }

    const token = jwt.sign(
  { id: admin.id, email: admin.email, role: admin.role },
  process.env.ADMIN_JWT_SECRET || "aldayaa-secret",
  { expiresIn: "7d" }
);

const response = NextResponse.json({ success: true });

response.cookies.set("aldayaa_admin", token, {
  httpOnly: false,   // TEMPORARY FOR DEBUGGING ONLY
  secure: false,     // TEMPORARY
  sameSite: "lax",
  path: "/",
  maxAge: 60 * 60 * 24 * 7,
});

return response;

  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Server error' },
      { status: 500 }
    );
  }
}
