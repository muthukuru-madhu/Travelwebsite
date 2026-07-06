import fs from 'fs';
import path from 'path';
import https from 'https';

const IMAGES_DIR = path.resolve('./images');

if (!fs.existsSync(IMAGES_DIR)) {
  fs.mkdirSync(IMAGES_DIR, { recursive: true });
}

// Map unique unsplash IDs to target file names and their optimized URL query params
const imageMapping = [
  { id: 'photo-1507525428034-b723cf961d3e', name: 'hero-beach.jpg', query: 'w=1200&q=75&fit=crop' },
  { id: 'photo-1469854523086-cc02fe5d8800', name: 'about-story.jpg', query: 'w=800&q=75&fit=crop' },
  { id: 'photo-1510414842594-fc614ea9a16a', name: 'hero-coast.jpg', query: 'w=1200&q=75&fit=crop' },
  { id: 'photo-1488646953014-85cb44e25828', name: 'about-banner.jpg', query: 'w=1200&q=75&fit=crop' },
  { id: 'photo-1537996194471-e657df975ab4', name: 'bali.jpg', query: 'w=600&q=75&fit=crop' },
  { id: 'photo-1502602898657-3e91760cbb34', name: 'paris.jpg', query: 'w=600&q=75&fit=crop' },
  { id: 'photo-1514282401047-d79a71a590e8', name: 'maldives.jpg', query: 'w=600&q=75&fit=crop' },
  { id: 'photo-1464822759023-fed622ff2c3b', name: 'mountains.jpg', query: 'w=600&q=75&fit=crop' },
  { id: 'photo-1493976040374-85c8e12f0c0e', name: 'temple-kyoto.jpg', query: 'w=600&q=75&fit=crop' },
  { id: 'photo-1506973035872-a4ec16b8e8d9', name: 'sydney.jpg', query: 'w=600&q=75&fit=crop' },
  { id: 'photo-1552832230-c0197dd311b5', name: 'rome.jpg', query: 'w=600&q=75&fit=crop' },
  { id: 'photo-1520250497591-112f2f40a3f4', name: 'luxury-resort.jpg', query: 'w=600&q=75&fit=crop' },
  { id: 'photo-1530789253388-582c481c54b0', name: 'group-travel.jpg', query: 'w=600&q=75&fit=crop' },
  { id: 'photo-1465778893808-9b3d1b443be4', name: 'adventure-balloons.jpg', query: 'w=600&q=75&fit=crop' },
  { id: 'photo-1476514525535-07fb3b4ae5f1', name: 'boat-ride.jpg', query: 'w=600&q=75&fit=crop' },
  { id: 'photo-1498307833015-e7b400441eb8', name: 'beach-bridge.jpg', query: 'w=600&q=75&fit=crop' },
  { id: 'photo-1501785888041-af3ef285b470', name: 'scenic-lake.jpg', query: 'w=600&q=75&fit=crop' },
  { id: 'photo-1527631746610-bca00a040d60', name: 'positano-italy.jpg', query: 'w=1200&q=75&fit=crop' },
  { id: 'photo-1519085360753-af0119f7cbe7', name: 'team-john.jpg', query: 'w=300&q=75&fit=crop' },
  { id: 'photo-1573496359142-b8d87734a5a2', name: 'team-sarah.jpg', query: 'w=300&q=75&fit=crop' },
  { id: 'photo-1560250097-0b93528c311a', name: 'team-michael.jpg', query: 'w=300&q=75&fit=crop' },
  { id: 'photo-1494790108377-be9c29b29330', name: 'user-emily.jpg', query: 'w=150&q=75&fit=crop' },
  { id: 'photo-1507003211169-0a1dd7228f2d', name: 'user-david.jpg', query: 'w=150&q=75&fit=crop' },
  { id: 'photo-1534528741775-53994a69daeb', name: 'user-sophia.jpg', query: 'w=150&q=75&fit=crop' }
];

async function download(url, dest) {
  return new Promise((resolve, reject) => {
    https.get(url, (response) => {
      if (response.statusCode === 301 || response.statusCode === 302) {
        // Handle redirect
        download(response.headers.location, dest).then(resolve).catch(reject);
        return;
      }
      if (response.statusCode !== 200) {
        reject(new Error(`Failed to get '${url}' (Status: ${response.statusCode})`));
        return;
      }
      const file = fs.createWriteStream(dest);
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve();
      });
    }).on('error', (err) => {
      fs.unlink(dest, () => {});
      reject(err);
    });
  });
}

async function run() {
  console.log('Downloading images starting...');
  for (const img of imageMapping) {
    const url = `https://images.unsplash.com/${img.id}?auto=format&${img.query}`;
    const destPath = path.join(IMAGES_DIR, img.name);
    console.log(`Downloading ${img.name}...`);
    try {
      await download(url, destPath);
      console.log(`Saved ${img.name} to images/`);
    } catch (err) {
      console.error(`Error downloading ${img.name}:`, err.message);
    }
  }
  console.log('All image downloads completed!');
}

run();
