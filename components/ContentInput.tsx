import React, { useRef, useState } from 'react';
import { Loader2, CheckCircle2, FileText, Upload, AlertTriangle, FileBarChart, ExternalLink } from 'lucide-react';
import JSZip from 'jszip';

interface ContentInputProps {
  lessonContent: string;
  setLessonContent: (val: string) => void;
  distributionContent: string;
  setDistributionContent: (val: string) => void;
  mode?: 'full' | 'extrasOnly';
}

import { imageCache, clearImageCache } from '../services/imageCache';

// Khai báo thư viện ngoại
declare const mammoth: any;
declare const pdfjsLib: any;

interface UploadBoxProps {
  title: React.ReactNode;
  subTitle: React.ReactNode;
  inputRef: React.RefObject<HTMLInputElement | null>;
  fileName: string | null;
  isProcessing: boolean;
  isLesson: boolean;
  hasContent: boolean;
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>, type: 'lesson' | 'dist' | 'ai') => void;
  onClick?: () => void;
  type: 'lesson' | 'dist' | 'ai';
}

const UploadBox: React.FC<UploadBoxProps> = ({ 
  title, 
  subTitle, 
  inputRef, 
  fileName, 
  isProcessing, 
  isLesson,
  hasContent,
  onFileChange,
  onClick,
  type
}) => (
  <div 
    onClick={() => {
      if (onClick) {
        onClick();
      } else {
        inputRef.current?.click();
      }
    }}
    className={`group relative overflow-hidden rounded-2xl border-2 border-dashed p-8 transition-all duration-300 cursor-pointer text-center h-full flex flex-col justify-center
      ${hasContent 
          ? 'border-blue-300 bg-blue-50/50 hover:bg-blue-50' 
          : 'border-slate-300 bg-slate-50 hover:border-blue-400 hover:bg-blue-50/30'
      }
    `}
  >
    <input 
      type="file" 
      ref={inputRef}
      onChange={(e) => onFileChange(e, type)}
      accept=".pdf,.docx,.xlsx,.xls,.txt,.csv" 
      className="hidden" 
    />
    
    <div className="flex flex-col items-center justify-center relative z-10 my-auto">
      {isProcessing ? (
         <div className="p-4 bg-white rounded-full shadow-lg mb-3">
              <Loader2 className="text-blue-600 animate-spin" size={32} />
         </div>
      ) : hasContent ? (
         <div className="p-4 bg-white rounded-full shadow-lg shadow-blue-200 mb-3">
            <CheckCircle2 className="text-blue-500" size={32} />
         </div>
      ) : (
        <div className={`p-4 rounded-full shadow-lg mb-4 transition-transform group-hover:-translate-y-1
            ${isLesson ? 'bg-blue-600 text-white shadow-blue-200' : 'bg-white text-slate-400 border border-slate-100'}`}
        >
           {isLesson || type === "ai" ? <FileText size={28} /> : <FileBarChart size={28} />}
        </div>
      )}

      {isProcessing ? (
           <p className="text-sm font-semibold text-slate-600 animate-pulse">Đang phân tích...</p>
      ) : hasContent ? (
          <>
              <p className="text-sm font-bold text-blue-800 break-all px-2 line-clamp-1">{fileName}</p>
              <p className="text-xs font-medium text-blue-600 mt-1 bg-blue-100 px-3 py-1 rounded-full">Đã sẵn sàng</p>
          </>
      ) : (
          <>
              <p className="text-base font-bold text-slate-700">{title}</p>
              <p className="text-xs text-slate-500 mt-2 max-w-md mx-auto leading-relaxed">{subTitle}</p>
              <div className="mt-4 flex items-center justify-center space-x-2 text-xs text-blue-500 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  <Upload size={12} />
                  <span>Bấm để chọn file</span>
              </div>
          </>
      )}
    </div>
  </div>
);

const ContentInput: React.FC<ContentInputProps> = ({ 
  lessonContent, 
  setLessonContent,
  distributionContent,
  setDistributionContent,
  mode = 'full'
}) => {
  const lessonInputRef = useRef<HTMLInputElement>(null);
  const distInputRef = useRef<HTMLInputElement>(null);
  
  const [processingLesson, setProcessingLesson] = useState(false);
  const [processingDist, setProcessingDist] = useState(false);
  
  const [lessonFileName, setLessonFileName] = useState<string | null>(null);
  const [distFileName, setDistFileName] = useState<string | null>(null);
  
  const [showPPCTConfirm, setShowPPCTConfirm] = useState(false);

  const extractTextFromXLSX = async (file: File): Promise<string> => {
      // Lazy load XLSX locally or simple error if not bundled, in old code it was mammoth
      try {
          const XLSX = await import('xlsx');
          const arrayBuffer = await file.arrayBuffer();
          const workbook = XLSX.read(arrayBuffer, { type: 'array' });
          let fullText = '';
          
          workbook.SheetNames.forEach(sheetName => {
            const sheet = workbook.Sheets[sheetName];
            const csv = XLSX.utils.sheet_to_csv(sheet);
            fullText += `--- Sheet: ${sheetName} ---\n${csv}\n\n`;
          });
          return fullText;
      } catch (e) {
          console.error("Error reading xlsx", e);
          return "";
      }
  }

  const processFile = async (file: File, type: 'lesson' | 'dist') => {
    let setProcessing = type === 'lesson' ? setProcessingLesson : setProcessingDist;
    let setContent = type === 'lesson' ? setLessonContent : setDistributionContent;
    let setFileName = type === 'lesson' ? setLessonFileName : setDistFileName;

    setProcessing(true);
    setFileName(file.name);
    
    try {
      const arrayBuffer = await file.arrayBuffer();
      let text = "";
      const ext = file.name.split('.').pop()?.toLowerCase();

      if (file.type === "application/pdf" || ext === "pdf") {
        text = await extractTextFromPDF(arrayBuffer);
      } else if (
        file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document" || 
        ext === "docx"
      ) {
        text = await extractTextFromDOCX(arrayBuffer, type === 'lesson');
      } else if (ext === "xlsx" || ext === "xls") {
        text = await extractTextFromXLSX(file);
      } else if (ext === "txt" || ext === "csv") {
        text = await file.text();
      } else {
        alert("Định dạng file không được hỗ trợ.");
        setFileName(null);
        setProcessing(false);
        return;
      }

      if (!text.trim() && type === 'lesson') {
        alert("Không thể đọc được nội dung văn bản từ file này. Có thể file chứa ảnh scan?");
        setFileName(null);
      } else {
        setContent(text);
      }

    } catch (error) {
      console.error("Error processing file:", error);
      alert("Có lỗi xảy ra khi đọc file.");
      setFileName(null);
    } finally {
      setProcessing(false);
    }
  };

  const preprocessDOCXMath = async (arrayBuffer: ArrayBuffer): Promise<ArrayBuffer> => {
    try {
      const zip = await JSZip.loadAsync(arrayBuffer);
      const docXmlFile = zip.file("word/document.xml");
      if (!docXmlFile) return arrayBuffer;

      let xml = await docXmlFile.async("string");

      // Replace OMML math blocks with plain text wrapped in [MATH: ...]
      xml = xml.replace(/<m:oMath[^>]*>([\s\S]*?)<\/m:oMath>/g, (match) => {
        // Strip all XML tags to get the raw text
        let text = match.replace(/<[^>]+>/g, '');
        // Decode common XML entities first
        text = text.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
        // Then re-encode < and > so mammoth doesn't treat them as HTML tags and strip them
        text = text.replace(/</g, '&lt;').replace(/>/g, '&gt;');
        return `<w:r><w:t xml:space="preserve">[MATH: ${text}]</w:t></w:r>`;
      });

      // Inject crop properties into alt text
      xml = xml.replace(/<(wp:inline|wp:anchor)[\s\S]*?<\/\1>/g, (match) => {
        const cropMatches = match.match(/<a:srcRect([^>]*)>/);
        if (cropMatches) {
           const attrs = ['l', 't', 'r', 'b'];
           const cropVals = attrs.map(attr => {
              const m = cropMatches[1].match(new RegExp(`${attr}="(\\d+)"`));
              return m ? parseInt(m[1]) / 100000 : 0;
           });
           if (cropVals.some(v => v > 0)) {
               const cropStr = `CROP:${cropVals.join(',')}`;
               match = match.replace(/<wp:docPr([^>]*)>/, (docPrMatch, docPrArgs) => {
                  const isSelfClosing = docPrArgs.endsWith('/');
                  const cleanArgs = isSelfClosing ? docPrArgs.slice(0, -1) : docPrArgs;
                  let ret;
                  if (cleanArgs.includes('descr="')) {
                     ret = `<wp:docPr${cleanArgs.replace(/descr="([^"]*)"/, `descr="$1 ${cropStr}"`)}${isSelfClosing ? '/' : ''}>`;
                  } else if (cleanArgs.includes('desc="')) {
                     ret = `<wp:docPr${cleanArgs.replace(/desc="([^"]*)"/, `desc="$1 ${cropStr}"`)} descr="${cropStr}"${isSelfClosing ? '/' : ''}>`;
                  } else {
                     ret = `<wp:docPr${cleanArgs} descr="${cropStr}"${isSelfClosing ? '/' : ''}>`;
                  }
                  console.log("[DOCX Parser] Injected docPr:", ret);
                  return ret;
               });
           }
        }
        return match;
      });

      zip.file("word/document.xml", xml);
      return await zip.generateAsync({ type: "arraybuffer" });
    } catch (e) {
      console.error("Error preprocessing DOCX math:", e);
      return arrayBuffer; // fallback to original if error
    }
  };

  const extractTextFromDOCX = async (arrayBuffer: ArrayBuffer, shouldClearCache: boolean): Promise<string> => {
    if (typeof mammoth === 'undefined') return "";
    try {
        const processedBuffer = await preprocessDOCXMath(arrayBuffer);
        // Use convertToHtml to preserve structure (tables, headers) instead of raw text
        const result = await mammoth.convertToHtml({ arrayBuffer: processedBuffer });
        let html = result.value;
        
        if (shouldClearCache) {
            clearImageCache();
        }
        
        const replacements: { match: string; replacement: string; dataUrl: string; crop?: string }[] = [];
        const imgRegex = /<img[^>]*src="(data:image\/[^;]+;base64,[^"]+)"[^>]*>/g;
        let counter = 0;
        let match;
        
        while ((match = imgRegex.exec(html)) !== null) {
            const fullMatch = match[0];
            const dataUrl = match[1];
            const altMatch = fullMatch.match(/alt="([^"]*)"/);
            const cropMatch = altMatch ? altMatch[1].match(/CROP:([\d.,]+)/) : null;
            console.log(`[DOCX Parser] Image match. Alt: ${altMatch ? altMatch[1] : 'none'}, Crop: ${cropMatch ? cropMatch[1] : 'none'}`);

            const id = `IMG${Date.now()}${++counter}`;
            
            replacements.push({
                match: fullMatch,
                replacement: `[${id}]`,
                dataUrl: dataUrl,
                crop: cropMatch ? cropMatch[1] : undefined
            });
        }
        
        console.log(`[DOCX Parser] Found ${replacements.length} image markers.`);
        
        for (const rep of replacements) {
            html = html.replace(rep.match, rep.replacement);
            try {
                const img = new Image();
                await new Promise((resolve, reject) => {
                    img.onload = resolve;
                    img.onerror = reject;
                    img.src = rep.dataUrl;
                });
                
                let originalWidth = img.naturalWidth;
                let originalHeight = img.naturalHeight;
                let finalDataUrl = rep.dataUrl;

                if (rep.crop) {
                    const [cl, ct, cr, cb] = rep.crop.split(',').map(Number);
                    const cropBox = {
                        x: cl * originalWidth,
                        y: ct * originalHeight,
                        w: originalWidth - (cl + cr) * originalWidth,
                        h: originalHeight - (ct + cb) * originalHeight
                    };
                    
                    const canvas = document.createElement('canvas');
                    canvas.width = cropBox.w;
                    canvas.height = cropBox.h;
                    const ctx = canvas.getContext('2d');
                    if (ctx && cropBox.w > 0 && cropBox.h > 0) {
                        ctx.drawImage(img, cropBox.x, cropBox.y, cropBox.w, cropBox.h, 0, 0, cropBox.w, cropBox.h);
                        finalDataUrl = canvas.toDataURL('image/png');
                        originalWidth = cropBox.w;
                        originalHeight = cropBox.h;
                    }
                }
                
                // Chuẩn hóa chiều rộng thành 250px (khoảng 2/5 trang word)
                const targetWidth = 250;
                let width = targetWidth;
                let height = originalHeight * (targetWidth / originalWidth);
                
                const cleanId = rep.replacement.substring(1, rep.replacement.length - 1);
                console.log(`[DOCX Parser] Caching image: ${cleanId}`);
                imageCache[cleanId] = {
                    id: cleanId,
                    dataUrl: finalDataUrl,
                    width,
                    height
                };
            } catch(e) {
                console.log("Error caching image", e);
            }
        }
        
        return html;
    } catch (e) {
        console.error("Mammoth error", e);
        return "";
    }
  };

  const extractTextFromPDF = async (arrayBuffer: ArrayBuffer): Promise<string> => {
    if (typeof pdfjsLib === 'undefined') return "";
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    let fullText = "";
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const textContent = await page.getTextContent();
      const pageText = textContent.items.map((item: any) => item.str).join(" ");
      fullText += pageText + "\n\n";
    }
    return fullText;
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'lesson'|'dist') => {
    const file = e.target.files?.[0];
    if (file) processFile(file, type);
    e.target.value = '';
  };

  return (
    <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-xl shadow-blue-100/50 p-8 border border-white/50 mt-6">
      <div className="flex items-center mb-6">
        <div className="p-2 bg-blue-50 rounded-lg mr-3">
            <Upload size={20} className="text-blue-600"/>
        </div>
        <h2 className="text-xl font-bold text-slate-800">
           {mode === 'full' ? 'Tài liệu đầu vào (Chỉ nên tải lên giáo án 1 tiết hoặc 1 bài)' : 'Tài liệu tích hợp bổ sung'}
        </h2>
      </div>

      <div className={`grid grid-cols-1 gap-6 ${mode === 'full' ? 'md:grid-cols-2' : ''}`}>
        {/* Ô Upload Giáo án */}
        {mode === 'full' && (
        <div className="flex flex-col h-full w-full">
            <UploadBox 
                title="Tải lên Giáo án gốc" 
                subTitle="Hỗ trợ file Word (.docx) hoặc PDF. Bản đẹp, không phải bản scan." 
                inputRef={lessonInputRef}
                fileName={lessonFileName}
                isProcessing={processingLesson}
                isLesson={true}
                hasContent={!!lessonContent}
                onFileChange={handleFileChange}
                type="lesson"
            />
             {!lessonContent && (
                <div className="flex items-center justify-center mt-3 text-red-500 text-xs font-medium">
                    <AlertTriangle size={12} className="mr-1.5"/>
                    <span>Yêu cầu bắt buộc</span>
                </div>
            )}
        </div>
        )}

        {/* Ô Upload PPCT */}
        <div className="flex flex-col h-full w-full">
            <UploadBox 
                title="Tải lên PPCT" 
                subTitle="Dùng để trích xuất chính xác năng lực số theo quy định nhà trường." 
                inputRef={distInputRef}
                fileName={distFileName}
                isProcessing={processingDist}
                isLesson={false}
                hasContent={!!distributionContent}
                onFileChange={handleFileChange}
                onClick={() => setShowPPCTConfirm(true)}
                type="dist"
            />
        </div>
      </div>

      {/* Modal Confirm PPCT */}
      {showPPCTConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4">
            <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
                <div className="flex items-center space-x-3 text-amber-500 mb-4">
                    <AlertTriangle size={24} />
                    <h3 className="text-lg font-bold text-slate-800">Lưu ý quan trọng</h3>
                </div>
                <p className="text-slate-600 mb-6 leading-relaxed">
                    Phân phối chương trình phải có cột <strong>Năng lực số</strong>, nếu không có thì <strong className="text-red-500">KHÔNG CẦN</strong> tải lên.
                </p>
                <div className="flex space-x-3">
                    <button 
                        onClick={() => setShowPPCTConfirm(false)}
                        className="flex-1 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-xl transition-colors"
                    >
                        Hủy
                    </button>
                    <button 
                        onClick={() => {
                            setShowPPCTConfirm(false);
                            distInputRef.current?.click();
                        }}
                        className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl transition-colors"
                    >
                        Tiếp tục tải
                    </button>
                </div>
            </div>
        </div>
      )}

      {/* Cảnh báo khối lượng Upload để tiết kiệm quota */}
      {mode === 'full' && (
      <div className="mt-6 bg-amber-50 border border-amber-200/60 rounded-xl p-4 flex flex-col sm:flex-row items-center gap-3">
          <div className="bg-amber-100 p-2 rounded-full text-amber-600 shrink-0">
             <AlertTriangle size={18} />
          </div>
          <div className="text-sm text-amber-800">
             <strong>Lời khuyên để tránh lỗi và tối ưu Quota: </strong>
             Xin đừng đưa cả 1 kỳ học hoặc hàng chục trang giáo án vào cùng 1 lúc! Hãy tải <strong>từng bài một (1 - 3 tiết)</strong>. Việc tải khối lượng khổng lồ sẽ khiến AI bị ngợp sập bộ nhớ, làm hỏng bảng biểu và trừ một lúc sạch Quota sử dụng của bạn.
          </div>
      </div>
      )}
    </div>
  );
};

export default ContentInput;