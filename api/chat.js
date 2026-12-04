
export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({
      error: "POST 요청만 지원합니다."
    });
  }

  try {
    const { messages } = req.body || {};

    if (!Array.isArray(messages)) {
      return res.status(400).json({
        error: "대화 내용이 올바르지 않습니다."
      });
    }

    if (messages.length > 30) {
      return res.status(400).json({
        error: "대화가 너무 깁니다."
      });
    }

    return res.status(200).json({
      status: "ready",
      name: "67 AI",
      version: "1.0",
      reply: "안녕하세요! 67 AI입니다. 현재 기본 대화 시스템이 준비되었습니다. 실제 AI 모델은 아직 연결되지 않았습니다."
    });

  } catch (error) {
    return res.status(500).json({
      error: "서버에서 문제가 발생했습니다."
    });
  }
}
