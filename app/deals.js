// DealCheck deal data, checked Sat 28 Nov 2026 from the named sources.
export const CHECKED_LABEL = 'Checked Sat 28 Nov 2026';
const W = 'https://www.walmart.com/search?q=';
const T = 'https://www.target.com/s?searchTerm=';
const B = 'https://www.bestbuy.com/site/searchpage.jsp?st=';
const A = 'https://www.amazon.com/s?k=';
const N = 'https://www.newegg.com/p/pl?d=';
const H = 'https://www.bhphotovideo.com/c/search?q=';
const S = 'https://www.samsclub.com/s/';
const enc = (n) => encodeURIComponent(n).replaceAll('%20', '+');
const d = (name, store, category, price, was, base, source, note = '', key = '') => ({ name, store, category, price, was, url: base + enc(name), source, note, key });
export const DEALS = [
  d('Apple AirPods Pro 3', 'Walmart', 'Audio', 149.00, 249.00, W, 'Walmart Black Friday Top 100 page', 'Matched at Target for $149.99; Best Buy charges $179.99.', 'airpods-pro-3'),
  d('Hisense 65" Class H5R1 4K Roku TV (2026)', 'Walmart', 'TVs & Home Theater', 228, 398, W, 'Walmart Black Friday Top 100 page'),
  d('Beats Studio Pro Wireless Headphones', 'Walmart', 'Audio', 99, 299, W, 'DealNews Walmart roundup', 'Cheapest of the stores tracked; Target lists the same headphones at $140.', 'beats-studio-pro'),
  d('Ninja SLUSHi 96-Oz Frozen Drink Machine', 'Walmart', 'Home & Kitchen', 169, 319, W, 'Walmart Black Friday Top 100 page'),
  d('VIZIO 75" Class 4K QLED Smart TV', 'Walmart', 'TVs & Home Theater', 348, 428, W, 'DealNews Walmart roundup'),
  d('Shark Detect Lift-Away Upright Vacuum', 'Walmart', 'Home & Kitchen', 144, 380, W, 'DealNews Walmart roundup'),
  d('Apple Watch Series 12 GPS 42mm', 'Walmart', 'Phones & Wearables', 299, 399, W, 'DealNews Walmart roundup'),
  d('Apple AirTag (2nd Gen), 1-pack', 'Walmart', 'Phones & Wearables', 18, 28, W, 'DealNews Walmart roundup'),
  d('Nintendo Switch 2 + Mario Kart World Bundle', 'Walmart', 'Gaming', 499, 549.99, W, '9to5Toys Walmart roundup', 'Consoles almost never discount; the $50 bundle saving is the whole deal.'),
  d('Crocs Adult Baya Clogs', 'Walmart', 'Apparel & Shoes', 24.99, 49.99, W, 'Walmart Black Friday Top 100 page'),
  d('Astercook 15-Piece Knife Set with Sharpener Block', 'Walmart', 'Home & Kitchen', 31.99, 79.98, W, 'Walmart Black Friday Top 100 page'),
  d('Xbox Wireless Controller, Carbon Black', 'Walmart', 'Gaming', 49, 64, W, 'Walmart Black Friday Top 100 page'),
  d('HyperX OMEN 15.3" Gaming Laptop (Ryzen 9, RTX 5070, 16GB, 1TB)', 'Walmart', 'Computers & Laptops', 1299, 2389, W, 'Walmart Black Friday Top 100 page'),
  d('LEGO Creator Red Panda Set', 'Walmart', 'Toys & Games', 15, 30, W, 'DealNews Walmart roundup'),
  d('Apple AirPods Pro 3', 'Target', 'Audio', 149.99, 249.99, T, 'Benzinga Black Friday wire', 'Walmart lists the same earbuds at $149.00.', 'airpods-pro-3'),
  d('Beats Solo 4 Headphones', 'Target', 'Audio', 79.99, 199.99, T, 'Benzinga Black Friday wire'),
  d('Bose QuietComfort Headphones', 'Target', 'Audio', 169.99, 359.99, T, 'Benzinga Black Friday wire'),
  d('Beats Studio Pro Wireless Headphones', 'Target', 'Audio', 140, 350, T, 'DealNews Target roundup', 'Same headphones are $99 at Walmart today.', 'beats-studio-pro'),
  d('Kindle Paperwhite (16GB)', 'Target', 'Tablets & E-Readers', 129.99, 199.99, T, 'Benzinga Black Friday wire', 'Same $129.99 at Amazon.', 'kindle-paperwhite'),
  d('NBA 2K27 for PlayStation 5', 'Target', 'Gaming', 29.99, 67.99, T, 'Benzinga Black Friday wire'),
  d('Dyson V9 Motorbar Cordless Vacuum', 'Target', 'Home & Kitchen', 269.99, 599.99, T, 'Target deals roundup (Drivepedia)'),
  d('EUHOMY Espresso Machine with Grinder', 'Target', 'Home & Kitchen', 240, 499.99, T, 'Target deals roundup (Drivepedia)'),
  d('Pokemon Battle Multipack Holiday Calendar, 24-pack', 'Target', 'Toys & Games', 23.99, 39.99, T, 'Target deals roundup (Drivepedia)'),
  d('Bluey Ultimate Lights & Sounds Playhouse', 'Target', 'Toys & Games', 41.99, 69.99, T, 'Target deals roundup (Drivepedia)'),
  d('HP OmniBook 5 14" 2K OLED Touch Laptop', 'Best Buy', 'Computers & Laptops', 449.99, 799.99, B, '9to5Toys Best Buy roundup'),
  d('TCL 65" Class S4CF 4K Fire TV', 'Best Buy', 'TVs & Home Theater', 229.99, 469.99, B, '9to5Toys Best Buy roundup'),
  d('Sony WH-1000XM5 Wireless Headphones', 'Best Buy', 'Audio', 169, 398, B, 'Benzinga Black Friday wire'),
  d('Apple MacBook Air 13" M5 (16GB, 512GB)', 'Best Buy', 'Computers & Laptops', 1049, 1299, B, '9to5Toys Best Buy roundup', 'Apple rarely discounts current models; real, but modest.'),
  d('Samsung Galaxy S26 FE 128GB', 'Best Buy', 'Phones & Wearables', 499.99, 699.99, B, '9to5Toys Best Buy roundup'),
  d('Samsung Galaxy S26 Ultra 256GB', 'Best Buy', 'Phones & Wearables', 950, 1400, B, '9to5Toys Best Buy roundup'),
  d('Apple AirPods Pro 3', 'Best Buy', 'Audio', 179.99, 249.99, B, 'Best Buy Black Friday ad preview', 'Priciest of the three stores tracked; Walmart has them at $149.00.', 'airpods-pro-3'),
  d('Fire TV Stick 4K (2026)', 'Amazon', 'Smart Home & Streaming', 19.99, 59.99, A, 'GeekyGoo Amazon roundup', 'New 2026 model at its tracked low.'),
  d('Ring Battery Doorbell 2K', 'Amazon', 'Smart Home & Streaming', 39.99, 99.99, A, 'GeekyGoo Amazon roundup'),
  d('Kindle Colorsoft (2024), 16GB', 'Amazon', 'Tablets & E-Readers', 169.99, 289.99, A, 'GeekyGoo Amazon roundup'),
  d('Kindle Paperwhite 16GB (2024)', 'Amazon', 'Tablets & E-Readers', 129.99, 199.99, A, "Dan's Deals Amazon device sale", 'Same $129.99 at Target.', 'kindle-paperwhite'),
  d('Echo Show 8 (newest model)', 'Amazon', 'Smart Home & Streaming', 99.99, 199.99, A, "Dan's Deals Amazon device sale"),
  d('Echo Spot Smart Alarm Clock', 'Amazon', 'Smart Home & Streaming', 44.99, 109.99, A, 'Passionate Penny Pincher Amazon deals'),
  d('Fire TV Stick HD', 'Amazon', 'Smart Home & Streaming', 15.99, 34.99, A, "Dan's Deals Amazon device sale"),
  d('Ring Indoor Cam 2K', 'Amazon', 'Smart Home & Streaming', 24.99, 49.99, A, "Dan's Deals Amazon device sale"),
  d('Samsung 9100 Pro 2TB NVMe SSD', 'Amazon', 'PC Components', 349.99, 679.97, A, 'Benzinga Black Friday wire'),
  d('Apple MacBook Neo 256GB', 'Amazon', 'Computers & Laptops', 599.99, 699.99, A, 'Benzinga Black Friday wire'),
  d('Gigabyte Z890 Aorus Master Motherboard', 'Newegg', 'PC Components', 289.99, 499.99, N, 'Benzinga Black Friday wire'),
  d('Lenovo Legion Pro 7i Gaming Laptop', 'B&H', 'Computers & Laptops', 3999.99, 5299.99, H, 'Benzinga Black Friday wire'),
  d('Beats Studio Buds+ Earbuds', "Sam's Club", 'Audio', 89.95, 149.95, S, "Sam's Club Black Friday guide"),
  d('LG 58" Class NU7000 4K UHD Smart TV', "Sam's Club", 'TVs & Home Theater', 249.99, 329.99, S, "Sam's Club Black Friday guide"),
];
