/* English, Français, Kinyarwanda */
const TEXT={
 en:{search:"Search products...",head:"Smart tech for your life",sub:"Phones, computers, TVs and CCTV installation",shop:"Shop now",featured:"Featured products",cats:"Categories",newp:"New arrivals",all:"All",buy:"Buy Now",none:"No products here yet.",about:"About us",abouttext:"We sell electronics and install CCTV cameras.",pay:"How to pay",paytext:"MoMo, phone or bank. Details are on the order page.",delivery:"Delivery",deltext:"Ask us about delivery to your area.",contact:"Contact",order:"Your order",name:"Your name",phone:"Your phone",qty:"Quantity",place:"Delivery place",payment:"Payment",check:"Before you confirm a payment, check that the name shown is",wa:"Order on WhatsApp",mail:"Order by Email"},
 fr:{search:"Rechercher un produit...",head:"La technologie au service de votre vie",sub:"Téléphones, ordinateurs, télévisions et installation de CCTV",shop:"Acheter",featured:"Produits vedettes",cats:"Catégories",newp:"Nouveautés",all:"Tout",buy:"Acheter",none:"Aucun produit pour le moment.",about:"À propos",abouttext:"Nous vendons des appareils électroniques et installons des caméras CCTV.",pay:"Comment payer",paytext:"MoMo, téléphone ou banque. Les détails sont sur la page de commande.",delivery:"Livraison",deltext:"Demandez-nous pour la livraison chez vous.",contact:"Contact",order:"Votre commande",name:"Votre nom",phone:"Votre téléphone",qty:"Quantité",place:"Lieu de livraison",payment:"Paiement",check:"Avant de confirmer un paiement, vérifiez que le nom affiché est",wa:"Commander sur WhatsApp",mail:"Commander par e-mail"},
 rw:{search:"Shakisha igicuruzwa...",head:"Ikoranabuhanga rigufasha mu buzima",sub:"Telefone, mudasobwa, televiziyo no gushyiraho kamera za CCTV",shop:"Gura ubu",featured:"Ibicuruzwa byatoranyijwe",cats:"Ibyiciro",newp:"Ibishya",all:"Byose",buy:"Gura",none:"Nta bicuruzwa birimo ubu.",about:"Abo turi bo",abouttext:"Ducuruza ibikoresho by'ikoranabuhanga kandi dushyiraho kamera za CCTV.",pay:"Uko wishyura",paytext:"MoMo, telefone cyangwa banki. Ibisobanuro biri ku ipaji yo gutumiza.",delivery:"Kugeza ku mukiriya",deltext:"Tubaze niba tubasha kubigeza aho uri.",contact:"Twandikire",order:"Ibyo utumiza",name:"Izina ryawe",phone:"Telefone yawe",qty:"Umubare",place:"Aho tubigeza",payment:"Kwishyura",check:"Mbere yo kwemeza kwishyura, reba ko izina rigaragara ari",wa:"Tumiza kuri WhatsApp",mail:"Tumiza kuri Email"}
};
let LANG="en";
try{ const s=localStorage.getItem("lang"); if(TEXT[s]) LANG=s; }catch(e){}
const t=k=>TEXT[LANG][k];
function applyLang(){
  document.documentElement.lang=LANG;
  document.querySelectorAll("[data-t]").forEach(n=>n.textContent=t(n.dataset.t));
  document.querySelectorAll("[data-ph]").forEach(n=>{ n.placeholder=t(n.dataset.ph); n.setAttribute("aria-label",t(n.dataset.ph)); });
  document.querySelectorAll("[data-lang]").forEach(b=>b.classList.toggle("active",b.dataset.lang===LANG));
}
document.querySelectorAll("[data-lang]").forEach(b=>b.onclick=()=>{ LANG=b.dataset.lang; try{localStorage.setItem("lang",LANG);}catch(e){} applyLang(); document.dispatchEvent(new Event("lang")); });
applyLang();
