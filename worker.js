
const ALLOWED_ORIGIN = "https://266321-max.github.io";
const MODEL = "@cf/google/gemma-4-26b-a4b-it";

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin");

    const headers = {
      "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Content-Type": "application/json; charset=utf-8"
    };

    if (origin !== ALLOWED_ORIGIN) {
      return new Response("Forbidden", { status: 403 });
    }

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers });
    }

    const url = new URL(request.url);

    if (url.pathname !== "/api/chat" || request.method !== "POST") {
      return Response.json(
        { error: "Not found" },
        { status: 404, headers }
      );
    }

    try {
      const body = await request.json();
      const message = String(body.message || "").trim();

      if (!message || message.length > 800) {
        return Response.json(
          { error: "메시지를 확인해 주세요." },
          { status: 400, headers }
        );
      }

      const result = await env.AI.run(MODEL, {
        messages: [
          {
            role: "system",
            content:
              "너는 67이라는 이름의 친절한 한국어 AI 도우미다. " +
              "정확하고 이해하기 쉽게 답하고 청소년에게 적절한 답변을 제공한다."
          },
          {
            role: "user",
            content: message
          }
        ]
      });

      const reply =
        result?.response ||
        result?.choices?.[0]?.message?.content ||
        "";

      return Response.json(
        { reply },
        { headers }
      );

    } catch (error) {
      return Response.json(
        { error: "67 서버에서 오류가 발생했어." },
        { status: 500, headers }
      );
    }
  }
};
