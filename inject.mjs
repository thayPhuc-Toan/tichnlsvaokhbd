import fs from 'fs';

const appPath = './App.tsx';
let appContent = fs.readFileSync(appPath, 'utf8');

const svgCode = fs.readFileSync('./svg-out.txt', 'utf8');

const targetStr = '<Header />';
const replacementStr = `<Header />
      <div className="flex justify-center mt-3 mb-1 relative z-10 w-full opacity-50">
        <svg viewBox="0 0 295 18" className="fx-s1 h-[11px] text-slate-500" aria-hidden="true">
            ${svgCode}
        </svg>
      </div>`;

appContent = appContent.replace(targetStr, replacementStr);

fs.writeFileSync(appPath, appContent);
