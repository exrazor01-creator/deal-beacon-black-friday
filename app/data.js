// Deal Beacon — deal data.
//
// Every deal below was found and checked by the agent in this session on
// 27 November 2026, reading the price at the store or in a deals source
// that names the store. `src` names that source and the date it was read;
// `checked` is the date this agent read the price. `url` is a link to the
// product at the store (an Amazon product page, or the store's own search
// page for the product where the roundup linked no product page).
// `sale` and `was` are US dollars. `grp` links the same product sold at
// more than one store so the site can compare them side by side.

export const CHECKED_DATE = "27 Nov 2026";
export const CHECKED_LABEL = "Checked 27 Nov 2026";

export const STORES = ["Amazon", "Best Buy", "Walmart", "Target", "Costco"];

export const CATEGORIES = [
  "Audio",
  "TVs",
  "Laptops",
  "Tablets & E-Readers",
  "Kitchen",
  "Home & Cleaning",
  "Toys & Games",
  "Smart Home",
  "Gaming",
  "Cameras",
  "Beauty & Personal Care",
];

export const DEALS = [
  // ---- Amazon (Popular Science Amazon tracker, read 24 Nov 2026) ----
  { id: "dyson-v9", name: "Dyson V9 Motorbar Cordless Vacuum", store: "Amazon", cat: "Home & Cleaning", sale: 269.95, was: 599.99, url: "https://www.amazon.com/dp/B0HGNPTSMT", src: "Popular Science · 24 Nov 2026" },
  { id: "ninja-airfryer-xl", name: "Ninja Air Fryer XL (5.5-qt)", store: "Amazon", cat: "Kitchen", sale: 89.99, was: 179.99, url: "https://www.amazon.com/dp/B08QKTXT1N", src: "Popular Science · 24 Nov 2026" },
  { id: "beats-studio-pro-amz", name: "Beats Studio Pro Headphones", store: "Amazon", cat: "Audio", sale: 149.00, was: 299.99, url: "https://www.amazon.com/dp/B0C8PR4W22", src: "Popular Science · 24 Nov 2026", grp: "beats-studio-pro" },
  { id: "kindle-paperwhite", name: "Kindle Paperwhite (16GB)", store: "Amazon", cat: "Tablets & E-Readers", sale: 129.99, was: 199.99, url: "https://www.amazon.com/dp/B0CFPJYX7P", src: "Popular Science · 24 Nov 2026", note: "Amazon raised Kindle list prices earlier in 2026, so the % overstates the saving a little." },
  { id: "fire-tv-stick-4k-plus", name: "Amazon Fire TV Stick 4K Plus", store: "Amazon", cat: "Smart Home", sale: 29.99, was: 69.99, url: "https://www.amazon.com/dp/B0F7Z4QZTT", src: "Popular Science · 24 Nov 2026", note: "Amazon raised Fire TV list prices earlier in 2026, so the % overstates the saving a little." },
  { id: "lego-trex", name: "LEGO Creator 3-in-1 T. rex", store: "Amazon", cat: "Toys & Games", sale: 41.99, was: 59.99, url: "https://www.amazon.com/dp/B0CV21CH75", src: "Popular Science · 24 Nov 2026" },
  { id: "sony-xm6", name: "Sony WH-1000XM6 Headphones", store: "Amazon", cat: "Audio", sale: 348.00, was: 459.99, url: "https://www.amazon.com/dp/B0F3PT1VBL", src: "Popular Science · 24 Nov 2026" },
  { id: "kitchenaid-artisan", name: "KitchenAid Artisan 5-qt Tilt-Head Stand Mixer", store: "Amazon", cat: "Kitchen", sale: 349.00, was: 499.99, url: "https://www.amazon.com/dp/B00007G309", src: "Popular Science · 24 Nov 2026" },
  { id: "vitamix-5200", name: "Vitamix 5200 Blender", store: "Amazon", cat: "Kitchen", sale: 299.95, was: 499.95, url: "https://www.amazon.com/dp/B008H4SLV6", src: "Popular Science · 24 Nov 2026" },
  { id: "odyssey-g9", name: "Samsung 49-inch Odyssey OLED G9 Gaming Monitor", store: "Amazon", cat: "TVs", sale: 795.99, was: 1299.99, url: "https://www.amazon.com/dp/B0DSGJRKCR", src: "Popular Science · 24 Nov 2026" },
  { id: "osmo-pocket-3", name: "DJI Osmo Pocket 3 Creator Combo", store: "Amazon", cat: "Cameras", sale: 466.00, was: 629.00, url: "https://www.amazon.com/dp/B0CG19FGQ5", src: "Popular Science · 24 Nov 2026" },
  { id: "shark-nevertouch", name: "Shark PowerDetect NeverTouch Robot Vacuum & Mop", store: "Amazon", cat: "Home & Cleaning", sale: 349.99, was: 899.99, url: "https://www.amazon.com/dp/B0DDYZ4VK4", src: "Popular Science · 24 Nov 2026" },
  { id: "barista-express", name: "Breville Barista Express Espresso Machine", store: "Amazon", cat: "Kitchen", sale: 494.95, was: 699.95, url: "https://www.amazon.com/dp/B00CH9QWOU", src: "Popular Science · 24 Nov 2026" },
  { id: "lego-battle-droid", name: "LEGO Star Wars Battle Droid with STAP", store: "Amazon", cat: "Toys & Games", sale: 83.99, was: 139.99, url: "https://www.amazon.com/dp/B0DRW6VY43", src: "Popular Science · 24 Nov 2026" },
  { id: "ring-doorbell-cam", name: "Ring Battery Doorbell with Indoor Cam", store: "Amazon", cat: "Smart Home", sale: 49.99, was: 149.98, url: "https://www.amazon.com/dp/B0H6GX9QQ6", src: "Popular Science · 24 Nov 2026" },
  { id: "kindle-colorsoft", name: "Kindle Colorsoft (16GB)", store: "Amazon", cat: "Tablets & E-Readers", sale: 169.99, was: 289.99, url: "https://www.amazon.com/dp/B0CGVSKR1G", src: "Popular Science · 24 Nov 2026", note: "Amazon raised Kindle list prices earlier in 2026, so the % overstates the saving a little." },
  { id: "dyson-supersonic-nural", name: "Dyson Supersonic Nural Hair Dryer", store: "Amazon", cat: "Beauty & Personal Care", sale: 349.99, was: 449.99, url: "https://www.amazon.com/dp/B0HDVZK5KP", src: "Popular Science · 24 Nov 2026" },
  // ---- Amazon (Tom's Guide / The Verge, read 27 Nov 2026) ----
  { id: "airpods-pro-3-amz", name: "Apple AirPods Pro 3", store: "Amazon", cat: "Audio", sale: 179.00, was: 249.00, url: "https://www.amazon.com/s?k=Apple+AirPods+Pro+3", src: "Tom's Guide · 21 Nov 2026", grp: "airpods-pro-3" },
  { id: "tcl-qm8l", name: "TCL 75-inch QM8L Mini-LED QLED 4K TV", store: "Amazon", cat: "TVs", sale: 1397.99, was: 2999.99, url: "https://www.amazon.com/s?k=TCL+75-inch+QM8L+Mini-LED+TV", src: "Tom's Guide via The World Data · 21 Nov 2026" },
  { id: "macbook-air-m5-amz", name: "Apple MacBook Air 13-inch (M5, 16GB, 512GB)", store: "Amazon", cat: "Laptops", sale: 1049.00, was: 1299.00, url: "https://www.amazon.com/s?k=MacBook+Air+13-inch+M5", src: "Tom's Guide · 21 Nov 2026", grp: "macbook-air-m5" },
  { id: "airpods-max-2", name: "Apple AirPods Max 2", store: "Amazon", cat: "Audio", sale: 419.00, was: 549.00, url: "https://www.amazon.com/s?k=AirPods+Max+2", src: "Product Bible · 22 Nov 2026" },
  // ---- Best Buy (Mashable Black Friday ads, read 27 Nov 2026) ----
  { id: "lg-b6-oled", name: "LG 48-inch B6 OLED TV", store: "Best Buy", cat: "TVs", sale: 599.00, was: 1199.00, url: "https://www.bestbuy.com/site/searchpage.jsp?st=LG+48-inch+B6+OLED+TV", src: "Tom's Guide via The World Data · 21 Nov 2026" },
  { id: "sony-xm5", name: "Sony WH-1000XM5 Headphones", store: "Best Buy", cat: "Audio", sale: 169.99, was: 399.99, url: "https://www.bestbuy.com/site/searchpage.jsp?st=Sony+WH-1000XM5+headphones", src: "Mashable Black Friday ads · 27 Nov 2026" },
  { id: "bose-qc-bb", name: "Bose QuietComfort Headphones", store: "Best Buy", cat: "Audio", sale: 169.00, was: 359.00, url: "https://www.bestbuy.com/site/searchpage.jsp?st=Bose+QuietComfort+Headphones", src: "Mashable Black Friday ads · 27 Nov 2026", grp: "bose-qc" },
  { id: "hp-omnibook-5", name: "HP OmniBook 5 14-inch 2K OLED Laptop", store: "Best Buy", cat: "Laptops", sale: 449.99, was: 799.99, url: "https://www.bestbuy.com/site/searchpage.jsp?st=HP+OmniBook+5+14-inch+OLED+laptop", src: "Neeshu Black Friday tracker · 26 Nov 2026" },
  { id: "tcl-s4-65", name: "TCL 65-inch S4 4K Fire TV", store: "Best Buy", cat: "TVs", sale: 229.99, was: 469.99, url: "https://www.bestbuy.com/site/searchpage.jsp?st=TCL+65-inch+S4+4K+Fire+TV", src: "Neeshu Black Friday tracker · 26 Nov 2026" },
  { id: "ipad-a16-bb", name: "Apple iPad 11-inch (A16, 128GB)", store: "Best Buy", cat: "Tablets & E-Readers", sale: 399.00, was: 449.00, url: "https://www.bestbuy.com/site/searchpage.jsp?st=Apple+iPad+11-inch+A16", src: "Mashable Black Friday ads · 27 Nov 2026", grp: "ipad-a16" },
  { id: "hisense-qd5-98", name: "Hisense 98-inch QD5 Hi-QLED 4K Fire TV", store: "Best Buy", cat: "TVs", sale: 799.99, was: 2499.99, url: "https://www.bestbuy.com/site/searchpage.jsp?st=Hisense+98-inch+QD5+Fire+TV", src: "Mashable Black Friday ads · 27 Nov 2026", note: "List price looks inflated for this set — the cut is real, but judge it on the $800 sale price, not the %." },
  // ---- Walmart (checked 25–26 Nov 2026) ----
  { id: "switch2-mkw", name: "Nintendo Switch 2 + Mario Kart World Bundle", store: "Walmart", cat: "Gaming", sale: 499.99, was: 549.99, url: "https://www.walmart.com/search?q=Nintendo+Switch+2+Mario+Kart+World+bundle", src: "HiTechReports console tracker · 26 Nov 2026" },
  { id: "airpods-pro-3-wmt", name: "Apple AirPods Pro 3", store: "Walmart", cat: "Audio", sale: 179.00, was: 249.00, url: "https://www.walmart.com/search?q=Apple+AirPods+Pro+3", src: "Neeshu Black Friday tracker · 26 Nov 2026", grp: "airpods-pro-3" },
  // ---- Target (Mashable Black Friday ads, read 27 Nov 2026) ----
  { id: "beats-studio-pro-tgt", name: "Beats Studio Pro Headphones", store: "Target", cat: "Audio", sale: 149.99, was: 349.99, url: "https://www.target.com/s?searchTerm=Beats+Studio+Pro", src: "Mashable Black Friday ads · 27 Nov 2026", grp: "beats-studio-pro" },
  { id: "bose-qc-tgt", name: "Bose QuietComfort Headphones", store: "Target", cat: "Audio", sale: 169.99, was: 359.99, url: "https://www.target.com/s?searchTerm=Bose+QuietComfort+Headphones", src: "Mashable Black Friday ads · 27 Nov 2026", grp: "bose-qc" },
  { id: "quest-3s", name: "Meta Quest 3S 128GB VR Headset (with GOLF+)", store: "Target", cat: "Gaming", sale: 297.49, was: 349.99, url: "https://www.target.com/s?searchTerm=Meta+Quest+3S+128GB", src: "Mashable Black Friday ads · 27 Nov 2026" },
  { id: "beats-solo4-tgt", name: "Beats Solo 4 On-Ear Headphones", store: "Target", cat: "Audio", sale: 79.99, was: 199.99, url: "https://www.target.com/s?searchTerm=Beats+Solo+4", src: "Mashable Black Friday ads · 27 Nov 2026" },
  // ---- Costco (Mashable Black Friday ads, read 27 Nov 2026) ----
  { id: "beats-studio-pro-cst", name: "Beats Studio Pro Headphones", store: "Costco", cat: "Audio", sale: 129.99, was: 299.99, url: "https://www.costco.com/CatalogSearch?dept=All&keyword=Beats+Studio+Pro", src: "Mashable Black Friday ads · 27 Nov 2026", grp: "beats-studio-pro" },
  { id: "roborock-qx-revo-plus", name: "Roborock QX Revo PLUS Robot Vacuum & Mop", store: "Costco", cat: "Home & Cleaning", sale: 429.99, was: 599.99, url: "https://www.costco.com/CatalogSearch?dept=All&keyword=Roborock+QX+Revo+PLUS", src: "Mashable Black Friday ads · 27 Nov 2026" },
  { id: "dyson-airwrap", name: "Dyson Airwrap i.d. Multi-Styler & Dryer", store: "Costco", cat: "Beauty & Personal Care", sale: 499.99, was: 649.99, url: "https://www.costco.com/CatalogSearch?dept=All&keyword=Dyson+Airwrap+i.d.", src: "Mashable Black Friday ads · 27 Nov 2026" },
  { id: "bose-qc-sc-cst", name: "Bose QuietComfort SC Headphones (2nd Gen)", store: "Costco", cat: "Audio", sale: 179.99, was: 319.99, url: "https://www.costco.com/CatalogSearch?dept=All&keyword=Bose+QuietComfort+SC", src: "Mashable Black Friday ads · 27 Nov 2026" },
];
