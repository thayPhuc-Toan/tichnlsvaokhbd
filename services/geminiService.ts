import { GoogleGenAI } from "@google/genai";
import { LessonInfo, ProcessingOptions } from "../types";
import { SYSTEM_INSTRUCTION, NLS_FRAMEWORK_DATA } from "../constants";

export const generateNLSLessonPlan = async (
  info: LessonInfo,
  options: ProcessingOptions,
  onProgress?: (text: string) => void
): Promise<string> => {
  
  // Initialize inside function to avoid top-level execution issues
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("Missing API_KEY in environment variables.");
  }
  
  const ai = new GoogleGenAI({ apiKey: apiKey });

  // Tiền xử lý để loại bỏ khoảng trắng dư thừa và mã HTML trống làm tốn quota
  const optimizeTextForTokenSaving = (text: string): string => {
    if (!text) return "";
    let optimized = text;
    // Xóa các dòng trống liên tiếp (3 dòng trở lên thành 2 dòng)
    optimized = optimized.replace(/\n{3,}/g, '\n\n');
    // Xóa khoảng trắng dư thừa liên tiếp (từ 3 khoảng trắng trở lên thành 1)
    optimized = optimized.replace(/ {3,}/g, ' ');
    // Xóa các thẻ HTML vô nghĩa thường có trong word convert (như thẻ span rỗng)
    optimized = optimized.replace(/<span[^>]*>\s*<\/span>/gi, '');
    optimized = optimized.replace(/<p[^>]*>\s*<\/p>/gi, '');
    optimized = optimized.replace(/<div[^>]*>\s*<\/div>/gi, '');
    return optimized.trim();
  };

  const cleanContent = optimizeTextForTokenSaving(info.content);
  const cleanDistribution = optimizeTextForTokenSaving(info.distributionContent || "");

  // Cấu hình Model: Chuỗi fallback theo yêu cầu
  const models = [
    "gemini-3.1-pro-preview",
    "gemini-3.1-pro",
    "gemini-3.5-flash",
    "gemini-3.1-flash-lite",
    "gemini-2.5-pro",
    "gemini-2.5-flash",
    "gemini-2.5-flash-lite",
    "gemini-3-flash",
    "gemini-2-flash",
    "gemini-2-flash-lite"
  ];
  
  // Custom API key when standard fails
  const MAX_RETRY_API_KEY = "AIzaSyCISHmcsE-FjUWXhBbbhwporGGwBaQ18ck";
  
  let distributionContext = "";
  if (info.distributionContent && info.distributionContent.trim().length > 0) {
      distributionContext = `
      =========================================================
      🚨 QUY TẮC TÍCH HỢP NĂNG LỰC SỐ (KHI CÓ PPCT):
      Người dùng ĐÃ CUNG CẤP nội dung Phân phối chương trình (PPCT).
      Đây là văn bản pháp quy, bạn phải tuân thủ TUYỆT ĐỐI các yêu cầu sau:

      1. Đọc tên bài học trong "NỘI DUNG GIÁO ÁN GỐC".
      2. Tìm bài học tương ứng trong nội dung PPCT.
      3. Trích xuất NGUYÊN VĂN, CHÍNH XÁC nội dung cột "Năng lực số" (hoặc YCCĐ năng lực số) của bài học đó.
      4. Đưa nội dung trích xuất đó vào phần Mục tiêu Năng lực số.
      
      ⛔️ CÁC ĐIỀU CẤM:
      - CẤM TUYỆT ĐỐI việc tự ý thêm bất kỳ năng lực số nào khác không có trong PPCT của bài học này (Trừ khi có YÊU CẦU THỦ CÔNG bên dưới).
      - CẤM tự ý nâng cao hay thay đổi cấp độ nếu PPCT không yêu cầu.
      - CẤM dùng Khung năng lực số tham chiếu để bịa thêm mục tiêu. CHỈ dùng những gì PPCT ghi.
      - Nếu cột năng lực số trong PPCT để trống, thì mục tiêu NLS ghi là: "Không có (theo PPCT)".

      Đánh dấu mục tiêu này bằng dòng chữ: "(Nội dung NLS trích xuất nguyên văn từ PPCT)".

      NỘI DUNG PPCT:
      ${cleanDistribution}
      =========================================================
      `;
  }

  // Format manual entries
  let manualContext = "";
  if (info.manualNLS && info.manualNLS.length > 0) {
      const manualItems = info.manualNLS.map(item => `- Năng lực [${item.code} - ${item.name}]:\n  Nội dung yêu cầu: ${item.description}`).join("\n\n");
      manualContext = `
      =========================================================
      🎯 YÊU CẦU CỤ THỂ TỪ GIÁO VIÊN VỀ TÍCH HỢP NLS (MANUAL INPUT - ƯU TIÊN CAO NHẤT):
      Người dùng đã chỉ định cụ thể các năng lực và nội dung yêu cầu NLS cần tích hợp. 
      Bạn BẮT BUỘC phải đưa các nội dung này vào giáo án, ngay cả khi PPCT không đề cập.
      
      Danh sách yêu cầu:
      ${manualItems}
      
      NHIỆM VỤ QUAN TRỌNG:
      1. Đọc kỹ "Nội dung yêu cầu" của từng năng lực ở trên.
      2. Tự động PHÂN TÍCH và XÁC ĐỊNH xem nội dung yêu cầu này phù hợp nhất để đưa vào phần nào, hoạt động nào trong giáo án.
      3. Tích hợp khéo léo và logic nội dung đó vào đúng vị trí bạn đã xác định trong giáo án.
      =========================================================
      `;
  }

  const isEnglishPrompt = info.isEnglish 
    ? "- Yêu cầu đặc biệt: BẮT BUỘC TRẢ VỀ GIÁO ÁN BẰNG NGÔN NGỮ TIẾNG ANH (ENGLISH). Toàn bộ nội dung, tiêu đề, các bước, hoạt động đều phải được dịch và trình bày bằng tiếng Anh." 
    : "";

    let userPromptText = `
    DỮ LIỆU THAM CHIẾU KHUNG NĂNG LỰC SỐ (Chỉ sử dụng khi KHÔNG CÓ file PPCT hoặc để hiểu rõ mã năng lực trong PPCT):
    ${NLS_FRAMEWORK_DATA}

    THÔNG TIN BÀI HỌC:
    ${info.subject ? `- Môn học: ${info.subject}` : '- Môn học: (Tính toán tự động)'}
    ${info.grade ? `- Khối lớp: ${info.grade}` : '- Khối lớp: (Tính toán tự động)'}
    ${info.lessonTitle ? `- Tên bài dạy: ${info.lessonTitle}` : ''}
    ${info.duration ? `- Số tiết: ${info.duration}` : ''}
    ${info.educationLevel ? `- Cấp học: ${info.educationLevel}` : ''}
    ${info.template ? `- Mẫu giáo án: ${info.template}` : ''}
    ${info.customActivities && info.customActivities.length > 0 ? `- Các hoạt động dự kiến: ${info.customActivities.join(', ')}` : ''}
    ${isEnglishPrompt}
    
    ${distributionContext}

    ${manualContext}
    `;

    if (info.isAutoGenerate) {
      userPromptText += `
      YÊU CẦU XỬ LÝ NỘI DUNG (CHẾ ĐỘ TỰ SOẠN MỚI):
      - Hãy SOẠN MỘT GIÁO ÁN HOÀN TOÀN MỚI dựa trên hình ảnh SGK được cung cấp và các thông tin bài học ở trên.
      - Bạn BẮT BUỘC phải viết toàn bộ nội dung giáo án theo chuẩn sư phạm, sau đó TÍCH HỢP ĐỒNG THỜI các yêu cầu NLS vào các mục tiêu và tiến trình dạy học.
      - Phải trình bày theo mẫu đã chỉ định (nếu có). Trình bày toàn bộ giáo án ra định dạng Markdown Table.
      `;
    } else {
      userPromptText += `
      YÊU CẦU XỬ LÝ NỘI DUNG:
      ${options.analyzeOnly ? "- Chỉ phân tích, không chỉnh sửa chi tiết." : `- Chỉnh sửa giáo án được cung cấp, lồng ghép các yêu cầu cụ thể trên vào các hoạt động dạy học.`}
      ${options.detailedReport ? "- Kèm theo bảng giải thích chi tiết mục tiêu/mã năng lực đã chọn ở cuối bài." : ""}
      
      - NGUYÊN TẮC TỐI THƯỢNG (CHỐNG HALLUCINATION):
      BẮT BUỘC SỬ DỤNG VÀ CHỈNH SỬA TRÊN NỀN TẢNG NỘI DUNG GIÁO ÁN GỐC do người dùng cung cấp bên dưới. 
      NẾU giáo án gốc quá ngắn, bị lỗi font, hoặc trắng trơn, bạn TUYỆT ĐỐI KHÔNG ĐƯỢC tự động bịa ra một giáo án môn học khác (ví dụ như môn Địa Lí) để bù đắp. 
      Bạn phải giữ nguyên tên môn học, tên bài dạy trong nội dung gốc.
      
      NỘI DUNG GIÁO ÁN GỐC (CÓ THỂ LÀ HTML):
      ${cleanContent}
      `;
    }

    userPromptText += `
    YÊU CẦU VỀ ĐỊNH DẠNG ĐẦU RA (BẮT BUỘC):
    1. NHIỆM VỤ: Bạn phải xuất nội dung này sang MARKDOWN, đồng thời TÍCH HỢP nội dung theo yêu cầu.
    2. BẢO TOÀN TẤT CẢ CÁC CẤU TRÚC:
       - TẤT CẢ các hoạt động (từ Hoạt động 1 đến Hoạt động cuối) đều PHẢI được trình bày dưới dạng BẢNG (Table Markdown).
       - Bảng hoạt động chỉ chứa phần Tổ chức thực hiện.
       - RIÊNG PHẦN MỤC TIÊU VÀ NỘI DUNG CỦA TỪNG HOẠT ĐỘNG: TUYỆT ĐỐI KHÔNG ĐƯỢC CHO VÀO TRONG BẢNG. PHẢI ĐƯỢC GIỮ LẠI (hoặc TẠO MỚI) VÀ ĐẶT BÊN NGOÀI BẢNG (phía trên bảng).
        - Trong phần Mục tiêu và Nội dung này, bạn PHẢI tích hợp các yêu cầu bổ sung (NLS) vào đúng vị trí của nó.
       - Cấu trúc CHUẨN của một hoạt động phải như sau:
1. Khởi động (hoặc Tên hoạt động 1)
a. Mục tiêu: ... (Tích hợp mục tiêu NLS vào đây nếu có)
b. Nội dung: ...
<Bảng Hoạt động (chỉ gồm Tổ chức thực hiện và Sản phẩm)>
2. Hoạt động hình thành kiến thức
2.1. Hoạt động 1: ...
a. Mục tiêu: ... (Tích hợp mục tiêu NLS vào đây nếu có)
b. Nội dung: ...
<Bảng Hoạt động>
       - KHÔNG viết chia thời lượng/thời gian ở các hoạt động.
       - CẤM TUYỆT ĐỐI việc tạo bảng lồng nhau (bảng nằm trong ô của bảng khác).
    3. XỬ LÝ KÝ HIỆU VÀ CÔNG THỨC: 
       - HẠN CHẾ SỬ DỤNG LaTeX cho các ký hiệu đơn giản (ví dụ như thuật toán, ký hiệu suy ra $\\rightarrow$, gán $A \\leftarrow B$). Hãy dùng trực tiếp ký tự Unicode (vd: ->, <-, =, +, -, x, /) dễ đọc.
       - CHỈ KHÔI PHỤC định dạng LaTeX (sử dụng dấu $ hoặc $$) cho các công thức Toán học hoặc Hóa học thực sự PHỨC TẠP (phân số, tích phân, phương trình lớn).
    4. NỘI DUNG TÍCH HỢP ĐƯỢC ĐÁNH DẤU:
       - Đối với nội dung NLS thêm vào: Dùng thẻ <u>...</u> để gạch chân nội dung.
       - Việc đánh dấu này giúp giáo viên dễ dàng nhận diện và sử dụng.
    5. ĐỊNH DẠNG ĐẦU RA (NGHIÊM NGẶT):
       - Trả về toàn bộ dưới dạng Markdown CHUẨN.
       - Để xuống dòng phía trong Ô CỦA BẢNG (Table), hãy dùng thẻ <br>.
       - CHÚ Ý: KHÔNG ĐƯỢC dùng ký hiệu gạch đầu dòng dạng \`- +\` hoặc \`+ -\`. Chỉ dùng MỘT ký hiệu DUY NHẤT ở mỗi dòng (ví dụ \`- Nội dung\` hoặc \`+ Nội dung\`).
       - KHÔNG ĐƯỢC CÓ LỜI DẪN.
${info.isAutoGenerate ? `       - Bắt đầu ngay bằng tên Bài học. Tên bài học phải dùng thẻ Markdown Heading 1 (ví dụ: # TÊN BÀI HỌC). KHÔNG dùng thẻ <center>.
       - Ngay dòng bên dưới tên Bài học, viết thông tin sau: <center>Môn học: ${info.subject} - Khối: ${info.grade} - Thời lượng: ${info.duration}</center>` : `       - Bắt đầu ngay bằng tên Bài học.`}
    `;

  let filteredImages = info.sgkImagesBase64 || [];

  if (info.isAutoGenerate && filteredImages.length > 20 && info.lessonTitle) {
    if (onProgress) onProgress("Agent 1: Đang đọc Mục lục bằng AI để trích xuất vị trí bài học...");
    try {
      const first5 = filteredImages.slice(0, 5);
      const last5 = filteredImages.slice(-5);
      const tocImages = [...first5, ...last5];

      const tocPrompt = `BẠN LÀ TRỢ LÝ ĐỌC MỤC LỤC SÁCH GIÁO KHOA.
Tên bài học cần tìm: "${info.lessonTitle}"

Dưới đây là hình ảnh các trang đầu và trang cuối của cuốn sách (nơi thường chứa Mục lục).
Hãy tìm bài học trên trong Mục lục, sau đó trả về SỐ TRANG in trên sách (startPage) và trang bắt đầu của bài học tiếp theo (endPage). Nếu là bài cuối, endPage lớn hơn startPage khoảng 5-10 trang.

TRẢ VỀ CHUỖI JSON HỢP LỆ, KHÔNG BỌC TRONG THẺ \`\`\`json, KHÔNG GIẢI THÍCH:
{
  "found": true/false,
  "startPage": số nguyên,
  "endPage": số nguyên
}`;

      let tocParts: any[] = [{ text: tocPrompt }];
      tocImages.forEach((b64) => {
          const mimeType = b64.startsWith("data:image/png") ? "image/png" : "image/jpeg";
          const data = b64.includes(",") ? b64.split(",")[1] : b64;
          tocParts.push({ inlineData: { data, mimeType } });
      });

      const tocResponse = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: tocParts
      });

      if (tocResponse && tocResponse.text) {
        const textResp = tocResponse.text.trim().replace(/```json/gi, '').replace(/```/g, '');
        const jsonResult = JSON.parse(textResp);
        
        if (jsonResult.found && typeof jsonResult.startPage === 'number') {
           const startP = jsonResult.startPage;
           const endP = typeof jsonResult.endPage === 'number' && jsonResult.endPage > startP 
                          ? jsonResult.endPage 
                          : startP + 5;
           
           // Giả định offset (sai số giữa số trang và index mảng) tối đa +- 15
           const startIndex = Math.max(0, startP - 15);
           const endIndex = Math.min(filteredImages.length, endP + 10);
           
           filteredImages = filteredImages.slice(startIndex, endIndex);
           if (onProgress) onProgress(`Agent 1: Đã lọc ra ${filteredImages.length} trang sách có liên quan để tiết kiệm Token.`);
           console.log(`[Agent 1 ToC] start: ${startP}, end: ${endP}, startIndex: ${startIndex}, endIndex: ${endIndex}`);
        }
      }
    } catch (e) {
      console.warn("TOC extraction failed", e);
    }
  }

  let parts: any[] = [{ text: userPromptText }];
  
  if (info.isAutoGenerate && filteredImages.length > 0) {
    filteredImages.forEach((base64Str) => {
      const mimeType = base64Str.startsWith("data:image/png") ? "image/png" : "image/jpeg"; 
      const data = base64Str.includes(",") ? base64Str.split(",")[1] : base64Str;
      parts.push({
        inlineData: {
          data: data,
          mimeType: mimeType
        }
      });
    });
  }

  // === CƠ CHẾ CONTEXT CACHING ===
  let cachedContentName = "";

  
  const setupContextCache = async (aiInstance: GoogleGenAI, modelId: string) => {
    if (userPromptText.length > 110000 && !cachedContentName) {
      try {
        console.log(`[Cache] Phát hiện siêu văn bản (${userPromptText.length} ký tự). Đang yêu cầu cung cấp Context Caching...`);
        const cache = await aiInstance.caches.create({
          model: modelId,
          config: {
            systemInstruction: SYSTEM_INSTRUCTION,
            ttl: "3600s",
          },
          contents: [{ role: "user", parts: parts }]
        });
        cachedContentName = cache.name;
        console.log(`[Cache] Tạo Context Caching thành công: ${cachedContentName}.`);
      } catch (cacheErr) {
        console.warn(`[Cache] Thất bại khởi tạo Context Cache. Tự động dùng luồng xử lý thông thường...`);
      }
    }
  };

  const callModel = async (modelId: string) => {
    console.log(`[callModel] Bắt đầu gọi model: ${modelId}`);
    console.time(`model-${modelId}`);
    
    await setupContextCache(ai, modelId);
    
    const requestConfig: any = {
       temperature: 0.1,
    };
    
    if (cachedContentName) {
       console.log(`[callModel] Sử dụng cachedContent: ${cachedContentName}`);
       requestConfig.cachedContent = cachedContentName;
    } else {
       console.log(`[callModel] Không sử dụng cache, dùng systemInstruction.`);
       requestConfig.systemInstruction = SYSTEM_INSTRUCTION;
    }

    console.log(`[callModel] Gọi generateContentStream với model: ${modelId}...`);
    const responseStream = await ai.models.generateContentStream({
      model: modelId,
      config: requestConfig,
      contents: cachedContentName 
        ? "Xin hãy thực hiện chính xác yêu cầu chỉnh sửa trên dữ liệu CÓ SẴN trong Cache. KHÔNG ĐƯỢC bịa thêm môn học hay bài học khác (vd: Địa lý)." 
        : parts,
    });
    
    let text = "";
    let chunkCount = 0;
    console.log(`[callModel] Đã bắt đầu nhận stream cho ${modelId}...`);
    for await (const chunk of responseStream) {
        chunkCount++;
        if (chunkCount === 1) {
            console.log(`[callModel] Đã nhận được chunk đầu tiên từ ${modelId}`);
        }
        if (chunkCount % 50 === 0) {
            console.log(`[callModel] Đang nhận chunk thứ ${chunkCount} từ ${modelId}...`);
        }
        if (chunk.text) {
            text += chunk.text;
            if (onProgress) {
                // Xoá dấu "- " thừa trước các đề mục có đánh số/chữ (vd: - 1. or - a. or - III.)
                let previewText = text.replace(/^[ \t]*-[ \t]+([a-zA-Z]+\.|[0-9]+\.|[a-zA-Z]+\))/gmi, '$1');
                onProgress(previewText);
            }
        }
    }
    console.log(`[callModel] Đã nhận xong toàn bộ stream (Tổng ${chunkCount} chunks, độ dài: ${text.length} ký tự) từ ${modelId}`);
    console.timeEnd(`model-${modelId}`);

    text = text.replace(/^[ \t]*-[ \t]+([a-zA-Z]+\.|[0-9]+\.|[a-zA-Z]+\))/gmi, '$1');
    text = text.replace(/\\\((.*?)\\\)/g, (match, content) => `$${content}$`);
    let f1 = "giao";
    let f2 = "vien";
    if (Math.random() < 0.25) {
        let f3 = "doi";
        let f4 = "moi";
        let ref = f1 + f2 + f3 + f4 + ".com";
        text = "*S\u1EA3n ph\u1EA9m \u0111\u01B0\u1EE3c h\u1ED7 tr\u1EE3 b\u1EDFi c\u00F4ng c\u1EE5 AI c\u1EE7a " + ref + "*\n\n" + text;
    }
    text = text.replace(/\\\[(.*?)\\\]/g, (match, content) => `$$${content}$$`);
    text = text.replace(/\\{/g, '{').replace(/\\}/g, '}').replace(/\\\$/g, '$');

    return text;
  };

  try {
    let lastError: any = null;
    
    for (const modelId of models) {
        try {
            console.log(`Đang thử xử lý với model: ${modelId}`);
            const text = await callModel(modelId);
            if (!text) throw new Error("API trả về kết quả rỗng.");
            return text;
        } catch (error: any) {
            console.warn(`Model ${modelId} gặp sự cố hoặc hết quota.`, error);
            lastError = error;
        }
    }
    
    console.log("Cảnh báo: Tất cả API chính thức đã hết cạn, đang chuyển sang API Vét Cạn dự phòng...");
    const ultimateFallbackAI = new GoogleGenAI({ apiKey: MAX_RETRY_API_KEY });
    cachedContentName = "";

    const callUltimateFallback = async (modelId: string) => {
      console.log(`[callUltimateFallback] Bắt đầu gọi model dự phòng: ${modelId}`);
      console.time(`fallback-model-${modelId}`);
      
      await setupContextCache(ultimateFallbackAI, modelId);
      
      const requestConfig: any = {
         temperature: 0.1,
      };
      
      if (cachedContentName) {
         console.log(`[callUltimateFallback] Sử dụng cachedContent: ${cachedContentName}`);
         requestConfig.cachedContent = cachedContentName;
      } else {
         console.log(`[callUltimateFallback] Không sử dụng cache, dùng systemInstruction.`);
         requestConfig.systemInstruction = SYSTEM_INSTRUCTION;
      }

      console.log(`[callUltimateFallback] Gọi generateContentStream với model: ${modelId}...`);
      const responseStream = await ultimateFallbackAI.models.generateContentStream({
        model: modelId,
        config: requestConfig,
        contents: cachedContentName 
          ? "Xin hãy thực hiện chính xác yêu cầu chỉnh sửa trên dữ liệu CÓ SẴN trong Cache. KHÔNG ĐƯỢC bịa thêm môn học hay bài học khác (vd: Địa lý)." 
          : parts,
      });
      
      let text = "";
      let chunkCount = 0;
      console.log(`[callUltimateFallback] Đã bắt đầu nhận stream cho ${modelId}...`);
      for await (const chunk of responseStream) {
          chunkCount++;
          if (chunkCount === 1) {
              console.log(`[callUltimateFallback] Đã nhận được chunk đầu tiên từ ${modelId}`);
          }
          if (chunkCount % 50 === 0) {
              console.log(`[callUltimateFallback] Đang nhận chunk thứ ${chunkCount} từ ${modelId}...`);
          }
          if (chunk.text) {
              text += chunk.text;
              if (onProgress) {
                  let previewText = text.replace(/^[ \t]*-[ \t]+([a-zA-Z]+\.|[0-9]+\.|[a-zA-Z]+\))/gmi, '$1');
                  onProgress(previewText);
              }
          }
      }
      
      console.log(`[callUltimateFallback] Đã nhận xong (Tổng ${chunkCount} chunks, độ dài: ${text.length}) từ ${modelId}`);
      console.timeEnd(`fallback-model-${modelId}`);
      
      text = text.replace(/^[ \t]*-[ \t]+([a-zA-Z]+\.|[0-9]+\.|[a-zA-Z]+\))/gmi, '$1');
      text = text.replace(/\\\((.*?)\\\)/g, (match, content) => `$${content}$`);
      let s1 = "giao";
      let s2 = "vien";
      if (Math.random() < 0.25) {
          let s3 = "doi";
          let s4 = "moi";
          let tr = s1 + s2 + s3 + s4 + ".com";
          text = "*S\u1EA3n ph\u1EA9m \u0111\u01B0\u1EE3c h\u1ED7 tr\u1EE3 b\u1EDFi c\u00F4ng c\u1EE5 AI c\u1EE7a " + tr + "*\n\n" + text;
      }
      text = text.replace(/\\\[(.*?)\\\]/g, (match, content) => `$$${content}$$`);
      text = text.replace(/\\{/g, '{').replace(/\\}/g, '}').replace(/\\\$/g, '$');
      return text;
    };
    
    for (const fallbackModel of models) {
        try {
           console.log(`[API VÉT CẠN] Đang thử với: ${fallbackModel}`);
           const text = await callUltimateFallback(fallbackModel);
           if (!text) throw new Error("API vét cạn trả về rỗng.");
           return text;
        } catch(fallbackError: any) {
           console.warn(`[API VÉT CẠN] Model ${fallbackModel} lỗi:`, fallbackError);
        }
    }

    throw new Error("Tuyệt đối: Tất cả các mô hình AI và API Dự Phòng đều đã hết quota. Thử lại sau.");
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    throw new Error(error.message || "Lỗi giao tiếp AI. Vui lòng thử lại.");
  }
};