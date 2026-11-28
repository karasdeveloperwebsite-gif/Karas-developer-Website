import fs from 'fs';
import path from 'path';
import https from 'https';

const urls = [
  "https://res.cloudinary.com/uyy2g9kj/image/upload/v1795804453/WhatsApp_Image_2026-11-22_at_9.42.24_AM.jpg",
  "https://res.cloudinary.com/uyy2g9kj/image/upload/v1795804452/WhatsApp_Image_2026-11-23_at_8.29.53_AM_3.jpg",
  "https://res.cloudinary.com/uyy2g9kj/image/upload/v1795804452/WhatsApp_Image_2026-11-23_at_8.29.53_AM_1.jpg",
  "https://res.cloudinary.com/uyy2g9kj/image/upload/v1795804453/WhatsApp_Image_2026-11-23_at_8.37.13_AM.jpg",
  "https://res.cloudinary.com/uyy2g9kj/image/upload/v1795804453/WhatsApp_Image_2026-11-22_at_9.47.26_AM.jpg",
  "https://res.cloudinary.com/uyy2g9kj/image/upload/v1795804454/WhatsApp_Image_2026-11-27_at_8.01.52_PM_1.jpg",
  "https://res.cloudinary.com/uyy2g9kj/image/upload/v1795804454/WhatsApp_Image_2026-11-27_at_8.03.39_PM_5.jpg",
  "https://res.cloudinary.com/uyy2g9kj/image/upload/v1795804454/WhatsApp_Image_2026-11-27_at_8.03.39_PM_4.jpg",
  "https://res.cloudinary.com/uyy2g9kj/video/upload/v1795804466/WhatsApp_Video_2026-11-25_at_3.49.57_PM.mp4",
  "https://res.cloudinary.com/uyy2g9kj/image/upload/v1795804454/WhatsApp_Image_2026-11-23_at_3.55.36_PM.jpg",
  "https://res.cloudinary.com/uyy2g9kj/image/upload/v1795804454/WhatsApp_Image_2026-11-27_at_8.03.39_PM_3.jpg",
  "https://res.cloudinary.com/uyy2g9kj/image/upload/v1795804454/WhatsApp_Image_2026-11-23_at_3.55.36_PM_1.jpg",
  "https://res.cloudinary.com/uyy2g9kj/video/upload/v1795804518/WhatsApp_Video_2026-11-27_at_8.02.52_PM.mp4",
  "https://res.cloudinary.com/uyy2g9kj/video/upload/v1795804549/WhatsApp_Video_2026-11-27_at_8.31.09_PM.mp4",
  "https://res.cloudinary.com/uyy2g9kj/image/upload/v1795804452/WhatsApp_Image_2026-11-22_at_9.42.46_AM.jpg",
  "https://res.cloudinary.com/uyy2g9kj/video/upload/v1795804452/WhatsApp_Video_2026-11-27_at_8.18.16_PM.mp4",
  "https://res.cloudinary.com/uyy2g9kj/image/upload/v1795804441/WhatsApp_Image_2026-11-27_at_8.03.39_PM_2.jpg",
  "https://res.cloudinary.com/uyy2g9kj/image/upload/v1795804441/WhatsApp_Image_2026-11-27_at_8.03.39_PM_1.jpg",
  "https://res.cloudinary.com/uyy2g9kj/image/upload/v1795804441/WhatsApp_Image_2026-11-27_at_8.17.01_PM.jpg",
  "https://res.cloudinary.com/uyy2g9kj/image/upload/v1795804442/WhatsApp_Image_2026-11-27_at_8.17.03_PM.jpg",
  "https://res.cloudinary.com/uyy2g9kj/image/upload/v1795804442/WhatsApp_Image_2026-11-27_at_8.17.04_PM_1.jpg",
  "https://res.cloudinary.com/uyy2g9kj/image/upload/v1795804445/WhatsApp_Image_2026-11-27_at_8.17.05_PM_1.jpg",
  "https://res.cloudinary.com/uyy2g9kj/image/upload/v1795804444/WhatsApp_Image_2026-11-27_at_8.17.05_PM_3.jpg",
  "https://res.cloudinary.com/uyy2g9kj/image/upload/v1795804448/WhatsApp_Image_2026-11-27_at_8.17.06_PM.jpg",
  "https://res.cloudinary.com/uyy2g9kj/image/upload/v1795804447/WhatsApp_Image_2026-11-27_at_8.17.06_PM_3.jpg",
  "https://res.cloudinary.com/uyy2g9kj/image/upload/v1795804446/WhatsApp_Image_2026-11-27_at_8.17.06_PM_2.jpg",
  "https://res.cloudinary.com/uyy2g9kj/image/upload/v1795804449/WhatsApp_Image_2026-11-27_at_8.02.52_PM.jpg",
  "https://res.cloudinary.com/uyy2g9kj/image/upload/v1795804448/WhatsApp_Image_2026-11-27_at_8.17.07_PM_1.jpg",
  "https://res.cloudinary.com/uyy2g9kj/image/upload/v1795804449/WhatsApp_Image_2026-11-23_at_8.29.53_AM_4.jpg",
  "https://res.cloudinary.com/uyy2g9kj/image/upload/v1795804449/WhatsApp_Image_2026-11-27_at_8.01.52_PM.jpg"
];

// Unique urls
const uniqueUrls = [...new Set(urls)];
const targetDir = path.resolve('public', 'uploads');
if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https.get(url, (response) => {
      if (response.statusCode >= 300 && response.statusCode < 400 && response.headers.location) {
        https.get(response.headers.location, (res) => {
          res.pipe(file);
          file.on('finish', () => { file.close(resolve); });
        }).on('error', (err) => { fs.unlink(dest, () => reject(err)); });
      } else {
        response.pipe(file);
        file.on('finish', () => { file.close(resolve); });
      }
    }).on('error', (err) => {
      fs.unlink(dest, () => reject(err));
    });
  });
}

async function run() {
  console.log(`Starting download of ${uniqueUrls.length} unique files...`);
  const manifest = [];
  let idx = 1;
  for (const u of uniqueUrls) {
    const filename = path.basename(u);
    const dest = path.join(targetDir, `${String(idx).padStart(2, '0')}_${filename}`);
    try {
      console.log(`[${idx}/${uniqueUrls.length}] Downloading ${filename}...`);
      await downloadFile(u, dest);
      const stat = fs.statSync(dest);
      manifest.push({
        index: idx,
        filename: `${String(idx).padStart(2, '0')}_${filename}`,
        originalUrl: u,
        size: stat.size,
        type: u.includes('/video/') ? 'video' : 'image'
      });
    } catch (e) {
      console.error(`Failed ${u}: ${e.message}`);
    }
    idx++;
  }
  fs.writeFileSync(path.join(targetDir, 'manifest.json'), JSON.stringify(manifest, null, 2));
  console.log('Finished downloading all assets!');
}

run();
