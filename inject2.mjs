import fs from 'fs';

const headerPath = './components/Header.tsx';
let content = fs.readFileSync(headerPath, 'utf8');

const svgCode = fs.readFileSync('./svg-out.txt', 'utf8');

const pTagRegex = /<p className="text-slate-500 text-xs font-medium tracking-wide border border-pink-200 bg-pink-50 text-pink-700 rounded-full px-2 py-0\.5 mt-1 inline-block">[\s\S]*?PHIÊN BẢN CHUYÊN BIỆT NLS[\s\S]*?<\/p>/;

const replacement = `<div className="fx-wrapper mt-1.5 opacity-80 flex items-center">
              <svg viewBox="0 0 296 18" className="fx-s2 h-[15px] text-slate-500" aria-hidden="true">
                  \${svgCode}
              </svg>
            </div>`;

content = content.replace(pTagRegex, replacement);

fs.writeFileSync(headerPath, content);
