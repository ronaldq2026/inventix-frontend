import { promises as fs } from 'fs';
import { join } from 'path';
import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

interface LoginRequest {
  username: string;
  password: string;
}

interface User {
  id: string;
  username: string;
  password: string;
  name: string;
  role: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: LoginRequest = await request.json();
    const { username, password } = body;

    const usersPath = join(process.cwd(), 'data', 'users.json');
    const usersData = await fs.readFile(usersPath, 'utf-8');
    const parsed = JSON.parse(usersData);
    const users: User[] = parsed.users || [];

    const user = users.find(
      (u) => u.username === username && u.password === password
    );

    if (!user) {
      return NextResponse.json(
        { error: 'Usuario o contraseña inválidos' },
        { status: 401 }
      );
    }

    const userData = {
      id: user.id,
      username: user.username,
      name: user.name,
      role: user.role,
    };

    const response = NextResponse.json({
      success: true,
      user: userData,
    });

    response.cookies.set('auth', JSON.stringify(userData), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24,
    });

    return response;
  } catch (error) {
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    );
  }
}
