const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const ffmpeg = 'e:/Modern Wedding 1/node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe';
const videosDir = 'e:/Garden Wedding Anti Gravity/public/videos';
const audioFile = 'e:/Garden Wedding Anti Gravity/public/audio/soundtrack.mp3';
const outDir = 'e:/Garden Wedding Anti Gravity/out';
const publicVideoDir = 'e:/Garden Wedding Anti Gravity/public/video';

if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
if (!fs.existsSync(publicVideoDir)) fs.mkdirSync(publicVideoDir, { recursive: true });

const scenes = [
  'scene-01-enchanted-garden.mp4',
  'scene-02-garden-gate.mp4',
  'scene-03-floral-arch.mp4',
  'scene-04-flower-details.mp4',
  'scene-05-floating-petals.mp4',
  'scene-06-romantic-fountain.mp4',
  'scene-07-ceremony-aisle.mp4',
  'scene-08-luxury-reception.mp4',
  'scene-09-enchanted-tree.mp4',
  'scene-10-wedding-rings.mp4',
  'scene-11-grand-invitation.mp4',
  'scene-12-fairytale-reveal.mp4',
];

const listPath = path.join(outDir, 'concat.txt');
const lines = scenes.map(s => `file '${path.join(videosDir, s).replace(/\\/g, '/')}'`);
fs.writeFileSync(listPath, lines.join('\n'), 'utf8');

const rawMerged = path.join(outDir, 'raw_merged.mp4');
const finalMp4 = path.join(outDir, 'enchanted-garden-wedding-invitation.mp4');
const publicMp4 = path.join(publicVideoDir, 'enchanted-garden-wedding-invitation.mp4');

console.log('Step 1: Merging 12 original Google Flow video clips (lossless stream copy)...');
execSync(`"${ffmpeg}" -y -f concat -safe 0 -i "${listPath}" -c copy "${rawMerged}"`, { stdio: 'inherit' });

console.log('Step 2: Muxing instrumental soundtrack into final MP4 video...');
const muxCmd = `"${ffmpeg}" -y -i "${rawMerged}" -stream_loop 2 -i "${audioFile}" -c:v copy -map 0:v:0 -map 1:a:0 -c:a aac -b:a 256k -shortest -metadata comment="Made with Remotion 4.0.245" -metadata title="Adam & Jamie — Enchanted Garden Wedding Invitation" -movflags +faststart "${finalMp4}"`;

execSync(muxCmd, { stdio: 'inherit' });

fs.copyFileSync(finalMp4, publicMp4);
try { fs.unlinkSync(rawMerged); } catch (e) {}
try { fs.unlinkSync(listPath); } catch (e) {}

const stat = fs.statSync(finalMp4);
console.log('=== SUCCESS ===');
console.log('Created MP4 at:', finalMp4);
console.log('Size:', (stat.size / 1024 / 1024).toFixed(2), 'MB');
console.log('Also placed at:', publicMp4);
