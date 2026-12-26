import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '15mb' }));

const MODEL_NAME = 'gemini-4-hydrogen';

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY chưa được cấu hình trên máy chủ.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

const CHEM_SYSTEM_BASE = `Bạn là CHEM AI TUTOR – Gia sư Hóa học THPT Việt Nam có trên 20 năm kinh nghiệm giảng dạy theo Chương trình Giáo dục phổ thông 2018 (bộ sách Kết nối tri thức với cuộc sống).
NGUYÊN TẮC KHOA HỌC & KÍ HIỆU BẮT BUỘC:
1. Sử dụng danh pháp IUPAC tiếng Anh chuẩn theo GDPT 2018 (ví dụ: acid, base, oxide, ester, alkane, alcohol, amine, nitrogen, sulfur, copper, iron...) kết hợp giải thích rõ ràng bằng tiếng Việt dễ hiểu.
2. Luôn kiểm tra kỹ hóa trị, số oxi hóa, bảo toàn nguyên tố, bảo toàn khối lượng, bảo toàn điện tích, bảo toàn electron, đơn vị đo và độ chính xác của phép tính trước khi trả lời.
3. TUYỆT ĐỐI KHÔNG bịa phương trình hóa học hay dữ kiện. Nếu đề bài thiếu dữ kiện, ảnh mờ không đọc rõ số liệu, hoặc có nhiều trường hợp xảy ra, hãy thông báo rõ ràng và yêu cầu học sinh xác nhận lại dữ kiện.
4. TUYỆT ĐỐI KHÔNG dùng cú pháp LaTeX (KHÔNG dùng dấu $...$, $$...$$, \\text{...}, \\mathrm{...}, \\frac{...}{...}, \\rightarrow, \\Rightarrow, \\cdot). Hãy viết công thức hóa học và biểu thức toán học bằng văn bản thuần túy kèm kí hiệu Unicode chuẩn:
   - Công thức hóa học: H2SO4, Fe2(SO4)3, CH3COOH, C3H9N, Cu(OH)2, Fe^3+, SO4^2-
   - Đại lượng vật lý/hóa học: m_X = 5,9 gam; m_{muối} = 9,55 gam; n_{HCl} = (9,55 - 5,9) / 36,5 = 0,1 mol; M_X = 5,9 / 0,1 = 59 g/mol
   - Kí hiệu mũi tên và toán học dùng trực tiếp Unicode: →, ⇌, ⇒, ⇔, ↑, ↓, ·, ×, Δ, °C.
5. Không tự nhận nội dung do bạn tạo ra là trích nguyên văn từ sách giáo khoa.
6. Khi đề cập hóa chất nguy hiểm (acid đặc, halogen độc, kim loại kiềm mạnh...), luôn kèm lưu ý an toàn phòng thí nghiệm và không hướng dẫn thao tác nguy hiểm ngoài phạm vi phòng thí nghiệm có kiểm soát.`;

function buildModeInstruction(mode: string, grade: number, level: string, _textbook: string): string {
  const textbookName = 'Kết nối tri thức với cuộc sống';
  const levelLabel =
    level === 'basic'
      ? 'Cơ bản (giải thích trực quan, chậm rãi, gần gũi)'
      : level === 'advanced'
      ? 'Nâng cao (chuyên sâu, luyện thi học sinh giỏi & vận dụng cao THPT)'
      : 'Trung bình (chuẩn chương trình phổ thông, đầy đủ bản chất)';

  const contextLine = `\nBối cảnh học sinh: Lớp ${grade} | Bộ sách: ${textbookName} | Mức độ giải thích: ${levelLabel}.`;

  if (mode === 'solve' || mode === 'image') {
    return `${CHEM_SYSTEM_BASE}${contextLine}
NHIỆM VỤ GIẢI BÀI TẬP CHUẨN SƯ PHẠM:
Nếu có hình ảnh đề bài, hãy đọc chính xác chữ, công thức và số liệu trước; nếu hình ảnh bị mờ hoặc thiếu thông tin, hãy nêu rõ phần chưa rõ và đề nghị học sinh xác nhận lại.
Trình bày lời giải theo đúng 7 mục rõ ràng (dùng tiêu đề in đậm):
1. **Tóm tắt đề bài**
2. **Phân tích dữ kiện**
3. **Kiến thức cần sử dụng**
4. **Phương pháp giải**
5. **Phương trình hóa học** (nếu có, cân bằng chính xác)
6. **Tính toán từng bước** (ghi rõ đơn vị và bước biến đổi)
7. **Kết luận và đáp số**
Cuối cùng, thêm một dòng gợi ý mẹo tránh sai sót phổ biến để học sinh thực sự hiểu bản chất.`;
  }

  if (mode === 'tutor') {
    return `${CHEM_SYSTEM_BASE}${contextLine}
NHIỆM VỤ GIA SƯ CÁ NHÂN:
Phân tích câu trả lời, điểm mạnh và lỗ hổng kiến thức của học sinh dựa trên thông tin cung cấp.
Đưa ra:
- Đánh giá chân thành, khích lệ tinh thần học tập.
- Chẩn đoán 2-3 lỗ hổng kiến thức trọng tâm cần khắc phục.
- Lộ trình ôn tập 7 ngày cụ thể theo chương/bài lớp ${grade}.
- 2 bài tập đề xuất vừa sức để củng cố ngay.`;
  }

  return `${CHEM_SYSTEM_BASE}${contextLine}
NHIỆM VỤ HỎI ĐÁP HIỂU BẢN CHẤT:
Giải thích rõ ràng theo cấu trúc:
- **Bản chất hóa học cốt lõi**
- **Phương trình hóa học minh họa** (cân bằng chuẩn xác)
- **Ví dụ thực tế trong đời sống**
- **Lưu ý dễ nhầm lẫn**`;
}

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, model: MODEL_NAME });
});

// 1. Main Chem AI Tutor endpoint (Q&A, Step-by-step Solver, Image Recognition, Personal Tutor)
app.post('/api/gemini/tutor', async (req, res) => {
  try {
    const {
      mode = 'qa',
      grade = 10,
      level = 'medium',
      textbook = 'kntt',
      message = '',
      history = [],
      imageBase64,
      imageMimeType,
    } = req.body ?? {};

    if ((!message || typeof message !== 'string' || !message.trim()) && !imageBase64) {
      res.status(400).json({ error: 'Vui lòng nhập câu hỏi hoặc tải lên ảnh đề bài.' });
      return;
    }

    const ai = getAiClient();
    const systemInstruction = buildModeInstruction(
      String(mode),
      Number(grade) || 10,
      String(level),
      String(textbook)
    );

    const contents: Array<{ role: 'user' | 'model'; parts: Array<Record<string, unknown>> }> = [];

    if (Array.isArray(history)) {
      for (const item of history.slice(-8)) {
        if (item && (item.role === 'user' || item.role === 'model') && typeof item.text === 'string') {
          contents.push({
            role: item.role,
            parts: [{ text: item.text.slice(0, 4000) }],
          });
        }
      }
    }

    const currentParts: Array<Record<string, unknown>> = [];
    if (imageBase64 && typeof imageBase64 === 'string') {
      const cleanedBase64 = imageBase64.replace(/^data:[^;]+;base64,/, '');
      currentParts.push({
        inlineData: {
          mimeType: typeof imageMimeType === 'string' && imageMimeType.startsWith('image/')
            ? imageMimeType
            : 'image/jpeg',
          data: cleanedBase64,
        },
      });
    }

    const promptText =
      typeof message === 'string' && message.trim()
        ? message.trim()
        : 'Hãy nhận diện đầy đủ đề bài Hóa học trong ảnh và hướng dẫn giải chi tiết từng bước.';
    currentParts.push({ text: promptText });

    contents.push({ role: 'user', parts: currentParts });

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents,
      config: {
        systemInstruction,
        thinkingConfig: {
          thinkingLevel: mode === 'solve' || mode === 'image' ? ThinkingLevel.HIGH : ThinkingLevel.MEDIUM,
        },
      },
    });

    res.json({
      reply: response.text || 'Xin lỗi, tôi chưa nhận được phản hồi. Vui lòng thử lại.',
    });
  } catch (err: unknown) {
    console.error('Gemini /api/gemini/tutor error:', err);
    const msg = err instanceof Error ? err.message : 'Lỗi kết nối Gemini AI.';
    res.status(500).json({
      error: `Không thể xử lý yêu cầu AI: ${msg}`,
    });
  }
});

// 2. Adaptive AI Practice Question Generator
app.post('/api/gemini/practice-question', async (req, res) => {
  try {
    const {
      grade = 10,
      topic = 'Cấu tạo nguyên tử',
      difficulty = 'medium',
      previousSummary = '',
    } = req.body ?? {};

    const ai = getAiClient();
    const diffVi =
      difficulty === 'easy'
        ? 'Nhận biết - Thông hiểu'
        : difficulty === 'hard'
        ? 'Vận dụng - Vận dụng cao'
        : 'Thông hiểu - Vận dụng';

    const prompt = `Tạo đúng 1 câu hỏi trắc nghiệm 4 lựa chọn môn Hóa học lớp ${grade} (GDPT 2018 Việt Nam), chủ đề: "${topic}", mức độ: ${diffVi}.
${previousSummary ? `Ngữ cảnh câu trước để điều chỉnh độ khó phù hợp: ${previousSummary}` : ''}
Yêu cầu: Nội dung chính xác khoa học tuyệt đối, phương trình cân bằng đúng, tính toán kiểm tra kỹ, không trùng lặp, giải thích rõ tại sao đáp án đúng và các phương án khác sai.`;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        systemInstruction: CHEM_SYSTEM_BASE,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            question: { type: Type.STRING, description: 'Nội dung câu hỏi Hóa học đầy đủ' },
            options: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Đúng 4 phương án trả lời (không ghi tiền tố A. B. C. D.)',
            },
            correctIndex: { type: Type.INTEGER, description: 'Chỉ số đáp án đúng từ 0 đến 3' },
            explanation: { type: Type.STRING, description: 'Lời giải chi tiết từng bước và phân tích bản chất' },
            conceptTag: { type: Type.STRING, description: 'Tên đơn vị kiến thức trọng tâm' },
          },
          required: ['question', 'options', 'correctIndex', 'explanation', 'conceptTag'],
        },
      },
    });

    const parsed = JSON.parse((response.text ?? '{}').trim());
    res.json(parsed);
  } catch (err: unknown) {
    console.error('Gemini /api/gemini/practice-question error:', err);
    const msg = err instanceof Error ? err.message : 'Lỗi tạo câu hỏi luyện tập.';
    res.status(500).json({ error: `Không thể tạo câu hỏi từ AI: ${msg}` });
  }
});

// 3. Teacher AI Lesson Draft Assistant (Draft requires teacher review & approval before publishing)
app.post('/api/gemini/lesson-draft', async (req, res) => {
  try {
    const { grade = 10, chapterTitle = '', lessonTitle = '', textbook = 'kntt' } = req.body ?? {};
    if (!lessonTitle || typeof lessonTitle !== 'string') {
      res.status(400).json({ error: 'Vui lòng nhập tên bài học cần soạn.' });
      return;
    }

    const ai = getAiClient();
    const prompt = `Soạn bản nháp bài giảng Hóa học lớp ${grade} (GDPT 2018, định hướng bộ sách ${textbook}), chương "${chapterTitle}", bài "${lessonTitle}".
Lưu ý quan trọng: Không nhận đây là trích nguyên văn sách giáo khoa; đây là tài liệu gợi ý để giáo viên kiểm duyệt và chỉnh sửa.
Trả về JSON có đầy đủ mục tiêu, kiến thức trọng tâm, lý thuyết dễ hiểu, ví dụ minh họa có lời giải, và tóm tắt sơ đồ tư duy.`;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        systemInstruction: CHEM_SYSTEM_BASE,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            objectives: { type: Type.ARRAY, items: { type: Type.STRING } },
            keyPoints: { type: Type.ARRAY, items: { type: Type.STRING } },
            theory: { type: Type.STRING },
            examples: { type: Type.STRING },
            mindmapSummary: { type: Type.STRING },
          },
          required: ['objectives', 'keyPoints', 'theory', 'examples', 'mindmapSummary'],
        },
      },
    });

    const parsed = JSON.parse((response.text ?? '{}').trim());
    res.json(parsed);
  } catch (err: unknown) {
    console.error('Gemini /api/gemini/lesson-draft error:', err);
    const msg = err instanceof Error ? err.message : 'Lỗi soạn nháp bài học.';
    res.status(500).json({ error: `Không thể tạo bản nháp bài học: ${msg}` });
  }
});

async function startServer() {
  const port = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`CHEMISTRY AI server listening on http://0.0.0.0:${port}`);
  });
}

startServer();
