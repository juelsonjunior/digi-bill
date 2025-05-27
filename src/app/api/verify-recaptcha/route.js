import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { token } = await request.json();

    const response = await fetch("https://www.google.com/recaptcha/api/siteverify", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: `secret=${process.env.RECAPTCHA_SECRET_KEY}&response=${token}`,
    });

    const data = await response.json();
    
    if (!data.success) {
      return NextResponse.json(
        { error: "Falha na verificação do reCAPTCHA" },
        { status: 400 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Erro na verificação do reCAPTCHA:", error);
    return NextResponse.json(
      { error: "Erro na verificação do reCAPTCHA" },
      { status: 500 }
    );
  }
} 