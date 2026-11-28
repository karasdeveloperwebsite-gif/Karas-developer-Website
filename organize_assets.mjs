import fs from 'fs';
import path from 'path';

const uploadsDir = path.resolve('public', 'uploads');
const assetsDir = path.resolve('public', 'assets', 'images');

const categories = {
  profile: [
    { src: '17_WhatsApp_Image_2026-11-27_at_8.03.39_PM_2.jpg', target: 'karas-portrait-outdoor.jpg' },
    { src: '21_WhatsApp_Image_2026-11-27_at_8.17.04_PM_1.jpg', target: 'karas-formal-id-badge.jpg' },
    { src: '19_WhatsApp_Image_2026-11-27_at_8.17.01_PM.jpg', target: 'karas-workstation-coding.jpg' },
    { src: '06_WhatsApp_Image_2026-11-27_at_8.01.52_PM_1.jpg', target: 'karas-casual-portrait.jpg' }
  ],
  events: [
    { src: '29_WhatsApp_Image_2026-11-23_at_8.29.53_AM_4.jpg', target: 'gdg-devfest-2024-speaking-keynote.jpg' },
    { src: '05_WhatsApp_Image_2026-11-22_at_9.47.26_AM.jpg', target: 'gdg-devfest-speaking-session.jpg' },
    { src: '10_WhatsApp_Image_2026-11-23_at_3.55.36_PM.jpg', target: 'gdg-devfest-attendee-badges.jpg' },
    { src: '01_WhatsApp_Image_2026-11-22_at_9.42.24_AM.jpg', target: 'creativa-innovation-center-full.jpg' },
    { src: '15_WhatsApp_Image_2026-11-22_at_9.42.46_AM.jpg', target: 'creativa-innovation-center-lobby.jpg' },
    { src: '02_WhatsApp_Image_2026-11-23_at_8.29.53_AM_3.jpg', target: 'tech-event-networking-panel.jpg' },
    { src: '04_WhatsApp_Image_2026-11-23_at_8.37.13_AM.jpg', target: 'tech-event-speaker-discussion.jpg' }
  ],
  team: [
    { src: '22_WhatsApp_Image_2026-11-27_at_8.17.05_PM_1.jpg', target: 'team-office-celebration-1.jpg' },
    { src: '23_WhatsApp_Image_2026-11-27_at_8.17.05_PM_3.jpg', target: 'team-office-celebration-2.jpg' },
    { src: '20_WhatsApp_Image_2026-11-27_at_8.17.03_PM.jpg', target: 'team-office-colleagues.jpg' },
    { src: '26_WhatsApp_Image_2026-11-27_at_8.17.06_PM_2.jpg', target: 'team-group-dinner.jpg' }
  ],
  academic: [
    { src: '28_WhatsApp_Image_2026-11-27_at_8.17.07_PM_1.jpg', target: 'graduation-degree-colleagues.jpg' },
    { src: '07_WhatsApp_Image_2026-11-27_at_8.03.39_PM_5.jpg', target: 'graduation-ceremony-backdrop.jpg' },
    { src: '25_WhatsApp_Image_2026-11-27_at_8.17.06_PM_3.jpg', target: 'higher-institute-campus.jpg' }
  ],
  projects: [] // Ready for projects
};

for (const [cat, files] of Object.entries(categories)) {
  const catDir = path.join(assetsDir, cat);
  if (!fs.existsSync(catDir)) {
    fs.mkdirSync(catDir, { recursive: true });
  }
  for (const item of files) {
    const srcFile = path.join(uploadsDir, item.src);
    const destFile = path.join(catDir, item.target);
    if (fs.existsSync(srcFile)) {
      fs.copyFileSync(srcFile, destFile);
      console.log(`Copied [${cat}] ${item.src} -> ${item.target}`);
    }
  }
}
console.log('Finished organizing categorized assets!');
