import fs from 'fs';
import TextToSVG from 'text-to-svg';

const res = await fetch('https://raw.githubusercontent.com/google/fonts/main/ofl/roboto/Roboto-Regular.ttf');
if (!res.ok) throw new Error("fetch failed");
const buffer = await res.arrayBuffer();
fs.writeFileSync('Roboto-Regular.ttf', Buffer.from(buffer));

const textToSVG = TextToSVG.loadSync('Roboto-Regular.ttf');
const path = textToSVG.getPath('Một công cụ thuộc sở hữu của giaoviendoimoi.com', {x: 0, y: 0, fontSize: 13, anchor: 'top', attributes: {fill: 'currentColor'}});
fs.writeFileSync('svg-out.txt', path);
