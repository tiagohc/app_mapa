import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const webhookUrl = process.env.N8N_WEBHOOK_URL || process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL;

    if (!webhookUrl) {
      return NextResponse.json(
        {
          ok: false,
          error: "N8N_WEBHOOK_URL não está configurada.",
        },
        { status: 500 }
      );
    }

    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(payload),
      cache: "no-store",
    });

    const responseText = await response.text();

    if (!response.ok) {
      return NextResponse.json(
        {
          ok: false,
          error: `O webhook do n8n respondeu com ${response.status}.`,
          details: responseText,
        },
        { status: response.status }
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Relatório enviado para o n8n com sucesso.",
      details: responseText || null,
    });
  } catch (error) {
    console.error("Erro ao processar envio para o n8n:", error);

    return NextResponse.json(
      {
        ok: false,
        error: "Não foi possível processar o pedido.",
      },
      { status: 500 }
    );
  }
}
