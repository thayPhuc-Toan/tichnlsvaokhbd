import fs from 'fs';
import TextToSVG from 'text-to-svg';

const textToSVG = TextToSVG.loadSync('font.ttf');
const metrics = textToSVG.getMetrics('Một công cụ thuộc sở hữu của giaoviendoimoi.com', {x: 0, y: 0, fontSize: 13, anchor: 'top'});
const path = textToSVG.getPath('Một công cụ thuộc sở hữu của giaoviendoimoi.com', {x: 0, y: 0, fontSize: 13, anchor: 'top', attributes: {fill: 'currentColor'}});

fs.writeFileSync('metrics.json', JSON.stringify(metrics));
fs.writeFileSync('svg-out.txt', path);

