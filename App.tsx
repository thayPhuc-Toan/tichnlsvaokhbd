import React, { useState } from 'react';
import Header from './components/Header';
import LessonForm from './components/LessonForm';
import ContentInput from './components/ContentInput';
import ManualNLSInput from './components/ManualNLSInput';
import ResultDisplay from './components/ResultDisplay';
import { ManualNLSEntry } from './types';
import { generateNLSLessonPlan } from './services/geminiService';
import AutoGenerateInput from './components/AutoGenerateInput';
import ContactCard from './components/ContactCard';
import { Sparkles, Sliders, ShieldCheck, Zap, Info, Check, FileEdit, FileSearch } from 'lucide-react';

const App: React.FC = () => {
  // State for Form
  const [subject, setSubject] = useState<string>('Tin học');
  const [grade, setGrade] = useState<number>(6);
  
  // Content States
  const [lessonContent, setLessonContent] = useState<string>('');
  const [distributionContent, setDistributionContent] = useState<string>('');
  
  // New State for Manual NLS Input
  const [manualNLSEntries, setManualNLSEntries] = useState<ManualNLSEntry[]>([]);
  const [resetKey, setResetKey] = useState<number>(0);
  
  // State for Options
  const [isEnglish, setIsEnglish] = useState(false);
  
  // State for Auto Generate Input
  const [isAutoGenerate, setIsAutoGenerate] = useState(false);
  const [sgkImagesBase64, setSgkImagesBase64] = useState<string[]>([]);
  const [lessonTitle, setLessonTitle] = useState<string>('');
  const [duration, setDuration] = useState<string>('');
  const [educationLevel, setEducationLevel] = useState<string>('THCS');
  const [template, setTemplate] = useState<string>('Công văn 5512');
  const [customActivities, setCustomActivities] = useState<string[]>([]);

  // App State
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleProcess = async () => {
    if (!isAutoGenerate) {
       if (!lessonContent || lessonContent.trim().length === 0) {
         setError("Vui lòng tải lên file giáo án gốc (chưa được tải).");
         return;
       }
    }

    console.log("[App.tsx] handleProcess called.");
    console.log("[App.tsx] parameters:", {
        subject, grade, lessonContentLength: lessonContent?.length, 
        distributionContentLength: distributionContent?.length,
        manualNLSEntries: manualNLSEntries?.length, isEnglish,
        isAutoGenerate, sgkImagesBase64: sgkImagesBase64?.length,
        lessonTitle, duration, educationLevel, template,
        customActivities: customActivities?.length
    });

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      console.log("[App.tsx] Calling generateNLSLessonPlan...");
      const startTime = performance.now();
      // Pass contents and manual entries to service
      const generatedText = await generateNLSLessonPlan(
        { 
            subject, 
            grade, 
            content: lessonContent,
            distributionContent,
            manualNLS: manualNLSEntries,
            isEnglish,
            isAutoGenerate,
            sgkImagesBase64,
            lessonTitle,
            duration,
            educationLevel,
            template,
            customActivities
        },
        {},
        (progressText) => {
            setResult(progressText);
        }
      );

      console.log(`[App.tsx] generateNLSLessonPlan completed in ${((performance.now() - startTime) / 1000).toFixed(2)}s`);
      console.log(`[App.tsx] generatedText length: ${generatedText?.length}`);

      if (!generatedText || generatedText.trim().length === 0) {
          throw new Error("AI trả về kết quả rỗng. Vui lòng thử lại với file giáo án rõ ràng hơn.");
      }

      setResult(generatedText);
    } catch (err: any) {
      console.error("[App.tsx] Process Error:", err);
      setError(err.message || "Đã xảy ra lỗi không xác định khi kết nối với AI.");
    } finally {
      setLoading(false);
      console.log("[App.tsx] handleProcess finally block, loading = false");
    }
  };

  const handleReset = () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setLessonContent('');
      setDistributionContent('');
      setLessonTitle('');
      setDuration('');
      setEducationLevel('THCS');
      setTemplate('Công văn 5512');
      setCustomActivities([]);
      setResult(null);
      setResetKey(prev => prev + 1);
  };

  return (
    <div className="min-h-screen font-sans pb-20 bg-slate-50 selection:bg-blue-100 selection:text-blue-900 relative overflow-x-hidden">
      {/* Background Decor */}
      <div className="fixed inset-0 z-0 pointer-events-none">
         <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-200/20 rounded-full blur-[120px] mix-blend-multiply filter opacity-70"></div>
         <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-200/20 rounded-full blur-[120px] mix-blend-multiply filter opacity-70"></div>
         <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-indigo-200/20 rounded-full blur-[100px] mix-blend-multiply filter opacity-70"></div>
      </div>

      <Header />
      
      <main className="max-w-[1440px] mx-auto px-6 mt-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Contact Card */}
          <div className="lg:col-span-3 lg:sticky lg:top-24">
            <ContactCard />
          </div>

          {/* Right Column: Inputs */}
          <div className="lg:col-span-9 space-y-8">
            <LessonForm 
              subject={subject} setSubject={setSubject}
              grade={grade} setGrade={setGrade}
            />
            
            {/* Mode Selection Tabs */}
            <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-sm border border-white/50 p-2 flex space-x-2 relative">
                <button
                    onClick={() => setIsAutoGenerate(false)}
                    className={`flex-1 flex items-center justify-center py-3 rounded-xl font-bold text-sm transition-all duration-300 ${!isAutoGenerate ? 'bg-blue-600 text-white shadow-md' : 'text-slate-500 hover:bg-blue-50'}`}
                >
                    <FileEdit className="mr-2" size={18} />
                    CHỈNH SỬA GIÁO ÁN GỐC
                </button>
                <button
                    onClick={() => setIsAutoGenerate(true)}
                    className={`flex-1 flex items-center justify-center py-3 rounded-xl font-bold text-sm transition-all duration-300 ${isAutoGenerate ? 'bg-blue-600 text-white shadow-md' : 'text-slate-500 hover:bg-blue-50'}`}
                >
                    <FileSearch className="mr-2" size={18} />
                    TỰ ĐỘNG SOẠN TỪ SGK
                </button>
            </div>

            <div key={`inputs-${resetKey}`}>
              {isAutoGenerate ? (
                  <>
                      <AutoGenerateInput 
                          subject={subject}
                          grade={grade}
                          sgkImagesBase64={sgkImagesBase64}
                          setSgkImagesBase64={setSgkImagesBase64}
                          lessonTitle={lessonTitle}
                          setLessonTitle={setLessonTitle}
                          duration={duration}
                          setDuration={setDuration}
                          educationLevel={educationLevel}
                          setEducationLevel={setEducationLevel}
                          template={template}
                          setTemplate={setTemplate}
                          customActivities={customActivities}
                          setCustomActivities={setCustomActivities}
                      />
                      <ContentInput 
                          lessonContent={lessonContent} 
                          setLessonContent={setLessonContent}
                          distributionContent={distributionContent}
                          setDistributionContent={setDistributionContent}
                          mode="extrasOnly"
                      />
                  </>
              ) : (
                  <ContentInput 
                      lessonContent={lessonContent} 
                      setLessonContent={setLessonContent}
                      distributionContent={distributionContent}
                      setDistributionContent={setDistributionContent}
                  />
              )}
            </div>

            <ManualNLSInput 
                entries={manualNLSEntries}
                setEntries={setManualNLSEntries}
            />
            
            {/* Tùy chọn Ngôn ngữ */}
            <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-sm border border-white/50 p-6 flex flex-col items-start gap-4">
              <label className="flex items-center space-x-3 cursor-pointer group">
                <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${isEnglish ? 'bg-blue-600 border-blue-600' : 'bg-white border-slate-300 group-hover:border-blue-400'}`}>
                  {isEnglish && <Check className="text-white w-3 h-3" />}
                </div>
                <input 
                  type="checkbox" 
                  checked={isEnglish}
                  onChange={(e) => setIsEnglish(e.target.checked)}
                  className="hidden" 
                />
                <span className="text-sm font-medium text-slate-700 group-hover:text-blue-600 transition-colors">Giáo án viết bằng ngôn ngữ Tiếng Anh</span>
              </label>
            </div>

            {error && (
              <div className="bg-rose-50 border border-rose-200 text-rose-700 px-6 py-4 rounded-2xl flex items-center shadow-sm animate-shake">
                <Info className="mr-3 shrink-0" />
                <span className="font-medium">{error}</span>
              </div>
            )}
            
            <button
              onClick={handleProcess}
              disabled={loading}
              className={`w-full py-5 rounded-2xl shadow-xl flex items-center justify-center space-x-3 text-white font-bold text-lg tracking-wide transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-500/40 ${
                loading 
                  ? 'bg-slate-400 cursor-not-allowed shadow-none translate-y-0' 
                  : 'bg-gradient-to-r from-blue-600 via-indigo-500 to-blue-600 bg-[length:200%_auto] hover:bg-right'
              }`}
            >
              {loading ? (
                <span>Hệ thống đang xử lý...</span>
              ) : (
                <>
                  <Zap size={24} className="fill-current" />
                  <span>KÍCH HOẠT XỬ LÝ NLS</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Result Section */}
        <div className="mt-12 mb-20">
           <ResultDisplay result={result} loading={loading} onReset={handleReset} />
        </div>
      </main>
      
      <footer className="mt-12 text-center text-slate-400 text-sm py-8 border-t border-slate-200/50 bg-slate-50">
        <p className="font-medium">© 2026 Tích hợp Năng lực số vào giáo án</p>
      </footer>
    </div>
  );
};

export default App;