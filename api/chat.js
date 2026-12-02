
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

  const { messages } = req.body || {};

  if (!Array.isArray(messages)) {
    return res.status(400).json({
      error: "대화 내용이 필요합니다."
    });
  }

  return res.status(200).json({
    reply: "67 AI 서버가 준비되었습니다. 실제 AI 모델 연결을 기다리고 있습니다."
  });
}
