import React, { useCallback, useState, useEffect } from 'react';
import { Upload, X, FileImage, FileText, CheckCircle2, Info } from 'lucide-react';
import { useDropzone } from 'react-dropzone';
import { saveSgkImages, loadSgkImages } from '../utils/indexedDBCache';

// Khai báo cho PDFJS
declare const pdfjsLib: any;

interface AutoGenerateInputProps {
  subject: string;
  grade: number;
  sgkImagesBase64: string[];
  setSgkImagesBase64: (images: string[]) => void;
  lessonTitle: string;
  setLessonTitle: (title: string) => void;
  duration: string;
  setDuration: (duration: string) => void;
  educationLevel: string;
  setEducationLevel: (level: string) => void;
  template: string;
  setTemplate: (template: string) => void;
  customActivities: string[];
  setCustomActivities: React.Dispatch<React.SetStateAction<string[]>>;
}

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = error => reject(error);
  });
};

const pdfToBase64Images = async (file: File): Promise<string[]> => {
  if (typeof pdfjsLib === 'undefined') {
    alert("Thư viện xử lý PDF chưa được tải.");
    return [];
  }
  
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  const images: string[] = [];

  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const scale = 1.5;
    const viewport = page.getViewport({ scale });
    
    // Tạo canvas
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    if (context) {
        canvas.height = viewport.height;
        canvas.width = viewport.width;

        const renderContext = {
          canvasContext: context,
          viewport: viewport
        };
        
        await page.render(renderContext).promise;
        images.push(canvas.toDataURL('image/jpeg', 0.8));
    }
  }
  return images;
};

const AutoGenerateInput: React.FC<AutoGenerateInputProps> = ({
  subject,
  grade,
  sgkImagesBase64,
  setSgkImagesBase64,
  lessonTitle,
  setLessonTitle,
  duration,
  setDuration,
  educationLevel,
  setEducationLevel,
  template,
  setTemplate,
  customActivities,
  setCustomActivities
}) => {
  const [currentActivityTitle, setCurrentActivityTitle] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [hasCachedImages, setHasCachedImages] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const checkCache = async () => {
      try {
        const cachedImages = await loadSgkImages(subject, grade);
        if (isMounted) {
            if (cachedImages && cachedImages.length > 0) {
                setSgkImagesBase64(cachedImages);
                setHasCachedImages(true);
            } else {
                setSgkImagesBase64([]);
                setHasCachedImages(false);
            }
        }
      } catch (e) {
          console.error("Lỗi khi tải cache SGK:", e);
      }
    };
    checkCache();
    return () => { isMounted = false; };
  }, [subject, grade, setSgkImagesBase64]);

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    setIsLoading(true);
    try {
        let newImages: string[] = [...sgkImagesBase64];
        
        for (const file of acceptedFiles) {
            if (file.type === "application/pdf") {
                const pdfImages = await pdfToBase64Images(file);
                newImages = [...newImages, ...pdfImages];
            } else if (file.type.startsWith("image/")) {
                const base64 = await fileToBase64(file);
                newImages.push(base64);
            }
        }
        
        setSgkImagesBase64(newImages);
        if (newImages.length > 0) {
            await saveSgkImages(subject, grade, newImages);
            setHasCachedImages(true);
        }
    } catch (e) {
        console.error("Error processing files", e);
        alert("Có lỗi xảy ra khi xử lý file");
    } finally {
        setIsLoading(false);
    }
  }, [sgkImagesBase64, setSgkImagesBase64, subject, grade]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/png': ['.png'],
      'image/jpeg': ['.jpg', '.jpeg'],
      'application/pdf': ['.pdf']
    },
    maxSize: 52428800, // 50MB
  });

  const handleAddActivity = () => {
    if (currentActivityTitle.trim()) {
      setCustomActivities(prev => [...prev, currentActivityTitle.trim()]);
      setCurrentActivityTitle(''); 
    }
  };

  const handleRemoveActivity = (indexToRemove: number) => {
    setCustomActivities(prev => prev.filter((_, index) => index !== indexToRemove));
  };
  
  const removeImage = async (index: number) => {
      const updated = [...sgkImagesBase64];
      updated.splice(index, 1);
      setSgkImagesBase64(updated);
      await saveSgkImages(subject, grade, updated);
      if (updated.length === 0) setHasCachedImages(false);
  };

  const handleClearCache = async () => {
      setSgkImagesBase64([]);
      await saveSgkImages(subject, grade, []);
      setHasCachedImages(false);
  };

  return (
    <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-xl shadow-blue-100/50 p-8 border border-white/50 space-y-6 mt-6">
      
      <div className="flex items-center mb-2">
        <div className="p-2 bg-blue-50 rounded-lg mr-3">
            <FileText size={20} className="text-blue-600"/>
        </div>
        <h2 className="text-xl font-bold text-slate-800">Thông tin giáo án soạn mới</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="block text-sm font-bold text-gray-800">Cấp học</label>
            <select 
              value={educationLevel}
              onChange={e => setEducationLevel(e.target.value)}
              className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-200 outline-none hover:border-blue-300 font-medium bg-white"
            >
              <option value="Tiểu học">Tiểu học</option>
              <option value="THCS">THCS</option>
              <option value="THPT">THPT</option>
            </select>
          </div>
          
          <div className="space-y-2">
            <label className="block text-sm font-bold text-gray-800">Mẫu giáo án</label>
            <select 
              value={template}
              onChange={e => setTemplate(e.target.value)}
              className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-200 outline-none hover:border-blue-300 font-medium bg-white"
            >
              <option value="Công văn 5512">Công văn 5512 (Chuẩn Bộ)</option>
              <option value="Công văn 2345">Công văn 2345</option>
              <option value="Công văn 1001">Công văn 1001</option>
            </select>
          </div>
          
          <div className="space-y-2">
            <label className="block text-sm font-bold text-gray-800">Tên bài dạy</label>
            <input 
              value={lessonTitle}
              onChange={e => setLessonTitle(e.target.value)}
              placeholder="VD: Định dạng văn bản"
              className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-200 outline-none hover:border-blue-300 font-medium bg-white"
            />
          </div>
          
          <div className="space-y-2">
            <label className="block text-sm font-bold text-gray-800">Thời lượng (Số tiết)</label>
            <input 
               value={duration}
               onChange={e => setDuration(e.target.value)}
               placeholder="VD: 2 tiết"
               className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-200 outline-none hover:border-blue-300 font-medium bg-white"
            />
          </div>
      </div>
      
      {/* Upload Box */}
      <div className="space-y-2 mt-4">
          <label className="block text-sm font-bold text-gray-800 flex items-center justify-between">
              <span>Hình ảnh / PDF SGK cơ sở <span className="text-slate-500 font-medium text-xs ml-2">(Khuyến nghị chụp thật nét)</span></span>
              {hasCachedImages && (
                  <button onClick={handleClearCache} className="text-xs text-rose-500 hover:underline">Xóa tất cả ảnh/PDF</button>
              )}
          </label>

          {hasCachedImages && (
              <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl flex items-start text-sm">
                 <Info className="w-5 h-5 mr-2 shrink-0 mt-0.5" />
                 <div>
                     <span className="font-semibold block mb-1">Hệ thống ghi nhận có {sgkImagesBase64.length} trang sách sẵn sàng biên soạn!</span>
                     Bạn không cần tải lên PDF môn {subject} - Lớp {grade} nếu đã tải trước đó. Bạn có thể sử dụng tính năng tải thêm / xóa và thay thế ở trên.
                 </div>
              </div>
          )}

          <div 
            {...getRootProps()} 
            className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all duration-300 ${isDragActive ? 'border-blue-500 bg-blue-50' : 'border-slate-300 hover:border-blue-400 hover:bg-slate-50'}`}
          >
            <input {...getInputProps()} />
            {isLoading ? (
               <div className="flex flex-col items-center">
                 <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-3"></div>
                 <p className="text-sm font-medium text-blue-600">Đang trích xuất ảnh...</p>
               </div>
            ) : (
                 <div className="flex flex-col items-center">
                   <FileImage className="text-slate-400 w-12 h-12 mb-3" />
                   <p className="text-sm font-bold text-slate-700">Kéo thả hoặc Nhấn để tải lên Sách Giáo Khoa</p>
                   <p className="text-xs text-slate-500 mt-1">Hỗ trợ định dạng PDF, JPG, PNG (Tối đa 50MB)</p>
                 </div>
            )}
          </div>
          

      </div>

      <div className="space-y-2 mt-4">
          <label className="block text-sm font-bold text-gray-800">Kế hoạch Hoạt động (Tùy chọn)</label>
          <p className="text-xs text-slate-500 mb-2">Nhập các hoạt động cần thiết, AI sẽ tự động phân rã nếu để trống.</p>
          <div className="flex gap-3">
             <input
              type="text"
              value={currentActivityTitle}
              onChange={(e) => setCurrentActivityTitle(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAddActivity(); } }}
              className="flex-1 w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-200 outline-none hover:border-blue-300 font-medium bg-white"
              placeholder="VD: Tìm hiểu cấu trúc máy tính..."
            />
            <button
              type="button"
              onClick={handleAddActivity}
              className="px-5 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition"
            >
              Thêm
            </button>
          </div>
          <div className="mt-2 space-y-2">
            {customActivities.map((activity, index) => (
              <div
                key={index}
                className="flex items-center justify-between px-4 py-2 bg-blue-50 rounded-xl border border-blue-200"
              >
                <span className="text-sm font-medium text-blue-800">{index + 1}. {activity}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveActivity(index)}
                  className="text-slate-400 hover:text-rose-500 transition-colors flex-shrink-0"
                >
                  <X size={18} />
                </button>
              </div>
            ))}
          </div>
      </div>

    </div>
  );
};

export default AutoGenerateInput;
