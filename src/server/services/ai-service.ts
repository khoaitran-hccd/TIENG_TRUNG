import prisma from "@/lib/db/prisma";

export interface AiChatMessage {
  role: "user" | "assistant";
  content: string;
}

export class AiService {
  /**
   * Kiểm tra trạng thái cấu hình AI Provider
   */
  static isAiConfigured(): boolean {
    const key = process.env.AI_API_KEY?.trim();
    return Boolean(key && key.length > 5);
  }

  /**
   * Lấy danh sách tin nhắn của một phiên hội thoại
   */
  static async getSessionMessages(sessionId: string) {
    return prisma.conversationMessage.findMany({
      where: { conversationSessionId: sessionId },
      orderBy: { createdAt: "asc" },
    });
  }

  /**
   * Lấy hoặc tạo phiên hội thoại theo kịch bản
   */
  static async getOrCreateSession(
    learnerProfileId: string,
    scenarioCode: string,
    title: string,
    targetHskLevel: string = "A0"
  ) {
    let session = await prisma.conversationSession.findFirst({
      where: {
        learnerProfileId,
        scenarioCode,
      },
      include: {
        messages: {
          orderBy: { createdAt: "asc" },
        },
      },
    });

    if (!session) {
      session = await prisma.conversationSession.create({
        data: {
          learnerProfileId,
          scenarioCode,
          title,
          targetHskLevel,
        },
        include: {
          messages: {
            orderBy: { createdAt: "asc" },
          },
        },
      });
    }

    return session;
  }

  /**
   * Xử lý gửi tin nhắn và nhận phản hồi từ AI
   */
  static async sendMessage(params: {
    sessionId: string;
    learnerProfileId: string;
    userChineseText: string;
    scenarioCode: string;
    targetHskLevel: string;
  }) {
    const { sessionId, userChineseText, scenarioCode, targetHskLevel } = params;

    // 1. Lưu tin nhắn người dùng vào cơ sở dữ liệu
    await prisma.conversationMessage.create({
      data: {
        conversationSessionId: sessionId,
        senderRole: "user",
        chineseContent: userChineseText,
      },
    });

    // 2. Kiểm tra nếu chưa cấu hình API Key
    if (!this.isAiConfigured()) {
      const fallbackReply = {
        chineseContent: "你好！我收到了你的消息。请在设置中配置 AI API Key 以开启深度对话功能。",
        pinyinContent: "Nǐ hǎo! Wǒ shōudào le nǐ de xiāoxi. Qǐng zài shèzhì zhōng pèizhì AI API Key yǐ kāiqǐ shēndù duìhuà gōngnéng.",
        meaningVi: "Chào bạn! Tôi đã nhận được tin nhắn. Vui lòng cấu hình AI API Key trong mục Cài đặt để kích hoạt tính năng hội thoại AI thông minh.",
        feedbackVi: "Hệ thống đang hoạt động ở chế độ Local Offline. Bạn vẫn có thể luyện phát âm và nghe bình thường!",
      };

      const assistantMsg = await prisma.conversationMessage.create({
        data: {
          conversationSessionId: sessionId,
          senderRole: "assistant",
          chineseContent: fallbackReply.chineseContent,
          pinyinContent: fallbackReply.pinyinContent,
          meaningVi: fallbackReply.meaningVi,
          feedbackVi: fallbackReply.feedbackVi,
        },
      });

      return {
        configured: false,
        message: assistantMsg,
      };
    }

    // 3. Nếu đã cấu hình API Key (Google Gemini)
    try {
      const apiKey = process.env.AI_API_KEY!;
      const model = process.env.AI_MODEL?.trim() || "gemini-2.0-flash";
      const prompt = `Bạn là giáo viên tiếng Trung kiên nhẫn dạy người Việt Nam học trình độ ${targetHskLevel}.
Ngữ cảnh: ${scenarioCode}.
Người học vừa nói: "${userChineseText}".
Yêu cầu:
1. Trả lời bằng tiếng Trung ngắn gọn, tự nhiên, chỉ dùng từ vựng trong phạm vi ${targetHskLevel}.
2. Cung cấp Pinyin chuẩn có dấu thanh.
3. Dịch câu trả lời sang tiếng Việt.
4. Góp ý sửa lỗi (nếu câu của người học có lỗi ngữ pháp hoặc dùng từ chưa tự nhiên) bằng tiếng Việt.
Trả về kết quả định dạng JSON:
{
  "chineseContent": "...",
  "pinyinContent": "...",
  "meaningVi": "...",
  "feedbackVi": "..."
}`;

      // Gọi API Gemini
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              responseMimeType: "application/json",
              maxOutputTokens: 400,
            },
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`AI Provider API responded with status ${response.status}`);
      }

      const resData = await response.json();
      const rawText = resData.candidates?.[0]?.content?.parts?.[0]?.text;
      const parsed = JSON.parse(rawText);

      const assistantMsg = await prisma.conversationMessage.create({
        data: {
          conversationSessionId: sessionId,
          senderRole: "assistant",
          chineseContent: parsed.chineseContent || "你好！",
          pinyinContent: parsed.pinyinContent,
          meaningVi: parsed.meaningVi,
          feedbackVi: parsed.feedbackVi,
        },
      });

      return {
        configured: true,
        message: assistantMsg,
      };
    } catch (error) {
      console.error("AI Service Error:", error);
      const errorMsg = await prisma.conversationMessage.create({
        data: {
          conversationSessionId: sessionId,
          senderRole: "assistant",
          chineseContent: "抱歉，AI 响应出错，请稍后再试。",
          pinyinContent: "Bàoqiàn, AI xiǎngyìng chūcuò, qǐng shāo hòu zài shì.",
          meaningVi: "Xin lỗi, kết nối AI gặp lỗi. Vui lòng kiểm tra lại đường truyền hoặc API Key.",
          feedbackVi: "Lỗi kết nối API provider.",
        },
      });

      return {
        configured: true,
        error: true,
        message: errorMsg,
      };
    }
  }

  /**
   * Xóa lịch sử hội thoại của một phiên
   */
  static async clearSessionHistory(sessionId: string) {
    return prisma.conversationMessage.deleteMany({
      where: { conversationSessionId: sessionId },
    });
  }
}
