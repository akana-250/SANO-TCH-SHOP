/* SANO TECH SHOP: hindura amakuru yawe hano gusa */
const SHOP = {
  whatsapp: "250780985577",
  email: "sanotech250@gmail.com",
  momoCode: "",          // MoMo Pay code
  momoPhone: "",         // nimero yakira amafaranga
  bankName: "Equity Bank",
  bankAccount: "4015100919277",
  accountName: "NIYONKURU JEAN PIERRE",
  url: "https://uyyedxhfoltuwggziifs.supabase.co",
  key: "sb_publishable_p72K1hzYEIu7xVRxZxzuGA_6u7BsnC6"
};
const CATEGORIES = [
  ["📱","Phones"],["🎧","Phone Accessories"],["🔌","Chargers & Cables"],["🔋","Phone Batteries"],
  ["💻","Computers"],["⌨️","Computer Accessories"],["📺","Televisions"],["📻","Radios & Speakers"],
  ["📹","CCTV Cameras"],["🛠️","CCTV Accessories & Installation"],["⌚","Watches"],["🫖","Kettles"],
  ["🍲","Microwaves"],["🏠","Home Appliances"],["📦","Other"]
];
const db = window.supabase ? window.supabase.createClient(SHOP.url, SHOP.key) : null;
function el(tag, cls, text){ const n=document.createElement(tag); if(cls)n.className=cls; if(text!=null)n.textContent=text; return n; }
const rwf = v => Number(v||0).toLocaleString("en-US") + " RWF";
