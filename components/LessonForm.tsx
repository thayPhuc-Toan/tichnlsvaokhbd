import React, { useEffect } from 'react';
import { LayoutDashboard, Layers } from 'lucide-react';

interface LessonFormProps {
  subject: string;
  setSubject: (val: string) => void;
  grade: number;
  setGrade: (val: number) => void;
}

const SUBJECTS_BY_LEVEL = {
  primary: [
    'Tiếng Việt', 'Toán', 'Ngoại ngữ 1', 'Giáo dục lối sống', 'Đạo đức',
    'Tự nhiên và Xã hội', 'Lịch sử và Địa lý', 'Khoa học', 'Tin học và Công nghệ',
    'Giáo dục thể chất', 'Nghệ thuật', 'Tiếng dân tộc thiểu số', 'Hoạt động trải nghiệm/hướng nghiệp', 'Khác'
  ],
  secondary: [
    'Ngữ văn', 'Toán', 'Ngoại ngữ 1', 'Giáo dục công dân', 'Khoa học tự nhiên',
    'Lịch sử và Địa lý', 'Công nghệ', 'Giáo dục thể chất', 'Nghệ thuật', 'Tin học',
    'Tiếng dân tộc thiểu số', 'Ngoại ngữ 2', 'Hoạt động trải nghiệm/hướng nghiệp', 'Khác'
  ],
  highschool: [
    'Ngữ văn', 'Toán', 'Ngoại ngữ 1', 'Giáo dục thể chất', 'Giáo dục quốc phòng và an ninh',
    'Giáo dục kinh tế và pháp luật', 'Lịch sử', 'Địa lý', 'Vật lý', 'Hóa học', 'Sinh học',
    'Công nghệ', 'Tin học', 'Nghệ thuật', 'Tiếng dân tộc thiểu số', 'Ngoại ngữ 2', 'Hoạt động trải nghiệm/hướng nghiệp', 'Khác'
  ]
};

const LessonForm: React.FC<LessonFormProps> = ({
  subject,
  setSubject,
  grade,
  setGrade,
}) => {
  // Helper for select arrow styling
  const selectClass = "appearance-none block w-full rounded-xl border-0 bg-slate-50 py-3.5 px-4 text-slate-700 ring-1 ring-inset ring-slate-200 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 transition-shadow cursor-pointer font-medium hover:bg-slate-100";

  // Order grades starting from 6, then primary
  const gradeOptions = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

  const isPrimary = grade >= 1 && grade <= 5;
  const isSecondary = grade >= 6 && grade <= 9;
  
  const currentSubjects = isPrimary 
    ? SUBJECTS_BY_LEVEL.primary 
    : isSecondary 
      ? SUBJECTS_BY_LEVEL.secondary 
      : SUBJECTS_BY_LEVEL.highschool;

  useEffect(() => {
    if (!currentSubjects.includes(subject)) {
      setSubject(currentSubjects[0]);
    }
  }, [grade, subject, currentSubjects, setSubject]);

  return (
    <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-xl shadow-blue-100/50 p-8 border border-white/50 relative overflow-hidden">
       {/* Decorative accent */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-blue-500 to-indigo-500"></div>

      <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center">
        <LayoutDashboard className="mr-2 text-blue-500" size={24} />
        Thông tin bài dạy
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Grade */}
        <div className="space-y-2">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">Khối lớp</label>
          <div className="relative">
            <select
              value={grade}
              onChange={(e) => setGrade(Number(e.target.value))}
              className={selectClass}
            >
              {gradeOptions.map((g) => (
                <option key={g} value={g}>Lớp {g}</option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-blue-600">
              <Layers size={16} />
            </div>
          </div>
        </div>

        {/* Subject */}
        <div className="space-y-2">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">Môn học</label>
          <div className="relative">
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className={selectClass}
            >
              {currentSubjects.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-blue-600">
               {/* Just a decorative dot or icon */}
               <div className="w-2 h-2 rounded-full bg-current"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LessonForm;
