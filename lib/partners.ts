/** Vendor / partner logos shown on the home page. Files live in public/images/partners/. */
export type Partner = { name: string; logo: string };

const p = (name: string, file: string): Partner => ({ name, logo: `/images/partners/${file}.png` });

export const partners: Partner[] = [
  p("Avexor Logistics", "avexor-logistics"),
  p("Classic Papers", "classic-papers"),
  p("KF Bioplants", "kf-bioplants"),
  p("DHK Modular", "dhk-modular"),
  p("Rajshri Pan Masala", "rajshri-pan-masala"),
  p("Sarda", "sarda"),
  p("Viva Boards", "viva-boards"),
  p("Lubing", "lubing"),
  p("Tiffyy", "tiffyy"),
  p("Kunal Enterprises", "kunal-enterprises"),
  p("Nasa Sports", "nasa-sports"),
  p("Artize", "artize"),
  p("Precision Weighing Systems", "precision-weighing-systems"),
  p("Ganesh Bhel and Chaat", "ganesh-bhel-and-chaat"),
  p("Florence", "florence"),
];
