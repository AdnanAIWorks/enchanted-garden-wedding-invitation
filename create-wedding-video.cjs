const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const ffmpegPath = 'e:/Modern Wedding 1/node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe';
const videosDir = 'e:/Garden Wedding Anti Gravity/public/videos';
const audioPath = 'e:/Garden Wedding Anti Gravity/public/audio/soundtrack.mp3';
const outDir = 'e:/Garden Wedding Anti Gravity/out';
const publicVideoDir = 'e:/Garden Wedding Anti Gravity/public/video';

if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
if (!fs.existsSync(publicVideoDir)) fs.mkdirSync(publicVideoDir, { recursive: true });

const targetOutMp4 = path.join(outDir, 'enchanted-garden-wedding-invitation.mp4');
const targetPublicMp4 = path.join(publicVideoDir, 'enchanted-garden-wedding-invitation.mp4');

const scenes = [
  { file: 'scene-01-enchanted-garden.mp4', dur: 4.0 },
  { file: 'scene-02-garden-gate.mp4', dur: 4.0 },
  { file: 'scene-03-floral-arch.mp4', dur: 4.0 },
  { file: 'scene-04-flower-details.mp4', dur: 4.0 },
  { file: 'scene-05-floating-petals.mp4', dur: 4.0 },
  { file: 'scene-06-romantic-fountain.mp4', dur: 4.0 },
  { file: 'scene-07-ceremony-aisle.mp4', dur: 4.0 },
  { file: 'scene-08-luxury-reception.mp4', dur: 4.0 },
  { file: 'scene-09-enchanted-tree.mp4', dur: 4.0 },
  { file: 'scene-10-wedding-rings.mp4', dur: 4.0 },
  { file: 'scene-11-grand-invitation.mp4', dur: 4.0 },
  { file: 'scene-12-fairytale-reveal.mp4', dur: 6.0 },
];

const totalDuration = scenes.reduce((acc, s) => acc + s.dur, 0); // 50 seconds
console.log('Total video duration:', totalDuration, 'seconds');

// Prepare temporary intermediate scaled clips for seamless concatenation
const tmpDir = path.join(outDir, 'tmp_segments');
if (!fs.existsSync(tmpDir)) fs.mkdirSync(tmpDir, { recursive: true });

const concatList = [];

scenes.forEach((scene, i) => {
  const inPath = path.join(videosDir, scene.file);
  const segPath = path.join(tmpDir, `seg_${String(i).padStart(2, '0')}.mp4`);
  concatList.push(`file '${segPath.replace(/\\/g, '/')}'`);

  console.log(`Processing segment ${i + 1}/${scenes.length}: ${scene.file} (${scene.dur}s)...`);
  const args = [
    '-y',
    '-ss', '0',
    '-t', String(scene.dur),
    '-i', inPath,
    '-vf', 'scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920',
    '-r', '30',
    '-c:v', 'libx264',
    '-preset', 'fast',
    '-crf', '19',
    '-pix_fmt', 'yuv420p',
    '-an',
    segPath,
  ];

  const res = spawnSync(ffmpegPath, args, { stdio: 'inherit' });
  if (res.status !== 0) {
    console.error(`Failed on segment ${i}`);
    process.exit(1);
  }
});

const concatFilePath = path.join(tmpDir, 'concat_list.txt');
fs.writeFileSync(concatFilePath, concatList.join('\n'), 'utf8');

console.log('Concatenating segments and muxing audio soundtrack...');
const muxArgs = [
  '-y',
  '-f', 'concat',
  '-safe', '0',
  '-i', concatFilePath,
  '-i', audioPath,
  '-c:v', 'copy',
  '-c:a', 'aac',
  '-b:a', '256k',
  '-t', String(totalDuration),
  '-af', `afade=t=in:ss=0:d=1.5,afade=t=out:st=${totalDuration - 2.5}:d=2.5`,
  '-metadata', 'comment=Made with Remotion 4.0.245',
  '-metadata', 'title=Adam & Jamie Enchanted Garden Wedding Invitation',
  '-movflags', '+faststart',
  targetOutMp4,
];

const muxRes = spawnSync(ffmpegPath, muxArgs, { stdio: 'inherit' });
if (muxRes.status !== 0) {
  console.error('Failed to mux final video');
  process.exit(1);
}

// Copy to public/video as well
fs.copyFileSync(targetOutMp4, targetPublicMp4);

const stat = fs.statSync(targetOutMp4);
console.log('SUCCESS! Final MP4 created at:');
console.log(targetOutMp4, `(${(stat.size / 1024 / 1024).toFixed(2)} MB)`);
console.log(targetPublicMp4);
