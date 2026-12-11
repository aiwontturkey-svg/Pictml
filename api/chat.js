
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Метод не поддерживается"
    });
  }

  const { message, model } = req.body || {};

  const allowedModels = [
    "nemotron-3.5-super",
    "glm-5.3-flash",
    "gpt-oss-120b",
    "wave",
    "deepseek-4.1-flash"
  ];

  if (
    typeof message !== "string" ||
    !message.trim() ||
    !allowedModels.includes(model)
  ) {
    return res.status(400).json({
      error: "Неверное сообщение или модель"
    });
  }

  const apiKey = process.env.VYCE_API_KEY;

  const baseUrl = (
    process.env.VYCE_BASE_URL ||
    "https://vyceai.com/v1"
  ).replace(/\/+$/, "");

  if (!apiKey) {
    return res.status(500).json({
      error: "API-ключ не настроен"
    });
  }

  try {
    const response = await fetch(
      `${baseUrl}/chat/completions`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: model,
          messages: [
            {
              role: "user",
              content: message.trim()
            }
          ]
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error:
          data.error?.message ||
          "Vyce AI вернул ошибку"
      });
    }

    const reply = data.choices?.[0]?.message?.content;

    return res.status(200).json({
      reply: typeof reply === "string"
        ? reply
        : "Модель не вернула текстовый ответ."
    });

  } catch (error) {
    return res.status(500).json({
      error: "Не удалось подключиться к Vyce AI"
    });
  }
}
