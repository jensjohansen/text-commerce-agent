// Seed the product catalog with 20 realistic products
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const products = [
  { name: 'Wireless Noise-Cancelling Headphones', price: 249.99, category: 'Electronics', description: 'Premium over-ear headphones with active noise cancellation and 30-hour battery life.', rating: 4.7 },
  { name: 'Mechanical Keyboard RGB', price: 149.99, category: 'Electronics', description: 'Compact 75% layout mechanical keyboard with hot-swappable switches and per-key RGB.', rating: 4.5 },
  { name: '4K Ultra HD Monitor 27"', price: 399.99, category: 'Electronics', description: 'IPS panel 4K monitor with HDR400, USB-C connectivity, and adjustable stand.', rating: 4.6 },
  { name: 'Ergonomic Office Chair', price: 599.99, category: 'Furniture', description: 'Fully adjustable ergonomic chair with lumbar support and breathable mesh back.', rating: 4.4 },
  { name: 'Standing Desk Converter', price: 299.99, category: 'Furniture', description: 'Height-adjustable standing desk converter with smooth gas spring mechanism.', rating: 4.3 },
  { name: 'USB-C Docking Station', price: 129.99, category: 'Electronics', description: '12-in-1 USB-C hub with dual HDMI, Ethernet, SD card reader, and 100W PD charging.', rating: 4.2 },
  { name: 'Webcam 1080p with Microphone', price: 79.99, category: 'Electronics', description: 'HD webcam with built-in dual microphones and auto-focus for video calls.', rating: 4.1 },
  { name: 'Wireless Mouse Ergonomic', price: 59.99, category: 'Electronics', description: 'Ergonomic wireless mouse with adjustable DPI and silent click technology.', rating: 4.3 },
  { name: 'Monitor Arm Dual Mount', price: 89.99, category: 'Furniture', description: 'Adjustable dual monitor arm mount supporting screens up to 32 inches.', rating: 4.5 },
  { name: 'Smart LED Desk Lamp', price: 49.99, category: 'Lighting', description: 'Adjustable LED desk lamp with multiple color temperatures and brightness levels.', rating: 4.4 },
  { name: 'Cable Management Kit', price: 24.99, category: 'Accessories', description: 'Complete cable management solution with clips, sleeves, and under-desk tray.', rating: 4.0 },
  { name: 'Blue Light Blocking Glasses', price: 34.99, category: 'Accessories', description: 'Anti-blue light glasses for reduced eye strain during extended screen time.', rating: 4.2 },
  { name: 'Laptop Stand Adjustable', price: 39.99, category: 'Accessories', description: 'Aluminum laptop stand with ergonomic tilt and non-slip silicone pads.', rating: 4.3 },
  { name: 'Wireless Charging Pad', price: 29.99, category: 'Electronics', description: '15W fast wireless charging pad compatible with Qi-enabled devices.', rating: 4.1 },
  { name: 'Desk Organizer Mesh', price: 19.99, category: 'Accessories', description: 'Mesh desk organizer with multiple compartments for pens, clips, and sticky notes.', rating: 4.0 },
  { name: 'Acoustic Foam Panels', price: 44.99, category: 'Audio', description: 'Soundproofing foam panels for home studio or home office environment.', rating: 4.2 },
  { name: 'Portable SSD 1TB', price: 109.99, category: 'Storage', description: 'USB 3.2 portable SSD with read speeds up to 1050MB/s.', rating: 4.6 },
  { name: 'Noise Machine White Noise', price: 39.99, category: 'Audio', description: 'Portable white noise machine with 20 soothing sounds and adjustable volume.', rating: 4.3 },
  { name: 'Smart Power Strip', price: 44.99, category: 'Electronics', description: 'Wi-Fi enabled power strip with 6 independently controlled outlets and USB ports.', rating: 4.1 },
  { name: 'Ergonomic Wrist Rest', price: 24.99, category: 'Accessories', description: 'Memory foam wrist rest for keyboard and mouse to reduce strain during long sessions.', rating: 4.4 },
];

async function main() {
  console.log('Seeding products...');
  
  for (const product of products) {
    await prisma.product.create({
      data: product,
    });
  }
  
  console.log(`Seeded ${products.length} products.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
