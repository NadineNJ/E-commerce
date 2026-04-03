import p1_img from "./product_1.png";
import p2_img from "./product_2.png";
import p3_img from "./product_3.png";
import p4_img from "./product_4.png";
import p5_img from "./product_5.png";
import p6_img from "./product_6.png";
import p7_img from "./product_7.png";
import p8_img from "./product_8.png";
import p9_img from "./product_9.png";
import p10_img from "./product_10.png";
import p11_img from "./product_11.png";
import p12_img from "./product_12.png";
import p13_img from "./product_13.png";
import p14_img from "./product_14.png";
import p15_img from "./product_15.png";
import p16_img from "./product_16.png";
import p17_img from "./product_17.png";
import p18_img from "./product_18.png";
import p19_img from "./product_19.png";
import p20_img from "./product_20.png";
import p21_img from "./product_21.png";
import p22_img from "./product_22.png";
import p23_img from "./product_23.png";
import p24_img from "./product_24.png";
import p25_img from "./product_25.png";
import p26_img from "./product_26.png";
import p27_img from "./product_27.png";
import p28_img from "./product_28.png";
import p29_img from "./product_29.png";
import p30_img from "./product_30.png";
import p31_img from "./product_31.png";
import p32_img from "./product_32.png";
import p33_img from "./product_33.png";
import p34_img from "./product_34.png";
import p35_img from "./product_35.png";
import p36_img from "./product_36.png";

let all_product = [
  { id: 1,  name: "Blouse Femme Rayée Col Croisé Manches Volantées", category: "women", image: p1_img,  new_price: 49.900,  old_price: 79.900 },
  { id: 2,  name: "Blouse Femme Élégante Imprimé Floral Été",         category: "women", image: p2_img,  new_price: 84.900,  old_price: 119.900 },
  { id: 3,  name: "Tunique Femme Légère Col V Manches Courtes",        category: "women", image: p3_img,  new_price: 59.900,  old_price: 99.900 },
  { id: 4,  name: "Robe Femme Casual Coton Doux Coupe Moderne",        category: "women", image: p4_img,  new_price: 99.900,  old_price: 149.900 },
  { id: 5,  name: "Blouse Femme Brodée Manches Longues Chic",          category: "women", image: p5_img,  new_price: 84.900,  old_price: 119.900 },
  { id: 6,  name: "Top Femme Satiné Col Rond Tendance",                category: "women", image: p6_img,  new_price: 69.900,  old_price: 109.900 },
  { id: 7,  name: "Chemisier Femme Lin Naturel Coupe Ample",           category: "women", image: p7_img,  new_price: 74.900,  old_price: 114.900 },
  { id: 8,  name: "Blouse Femme Imprimé Géométrique Moderne",          category: "women", image: p8_img,  new_price: 84.900,  old_price: 119.900 },
  { id: 9,  name: "Haut Femme Dentelle Col Carré Romantique",          category: "women", image: p9_img,  new_price: 79.900,  old_price: 114.900 },
  { id: 10, name: "Blouse Femme Bohème Manches Évasées",               category: "women", image: p10_img, new_price: 64.900,  old_price: 99.900 },
  { id: 11, name: "Top Femme Coton Bio Coupe Ajustée",                 category: "women", image: p11_img, new_price: 54.900,  old_price: 84.900 },
  { id: 12, name: "Blouse Femme Rayures Fines Coupe Peplum",           category: "women", image: p12_img, new_price: 89.900,  old_price: 129.900 },

  { id: 13, name: "Veste Homme Bomber Zippée Coupe Slim Verte",        category: "men",   image: p13_img, new_price: 149.900, old_price: 219.900 },
  { id: 14, name: "Blouson Homme Casual Léger Printemps",              category: "men",   image: p14_img, new_price: 139.900, old_price: 199.900 },
  { id: 15, name: "Veste Homme Zippée Coton Stretch Moderne",          category: "men",   image: p15_img, new_price: 129.900, old_price: 189.900 },
  { id: 16, name: "Blouson Homme Uni Col Montant Tendance",            category: "men",   image: p16_img, new_price: 144.900, old_price: 209.900 },
  { id: 17, name: "Veste Homme Légère Doublée Intérieur",              category: "men",   image: p17_img, new_price: 159.900, old_price: 229.900 },
  { id: 18, name: "Blouson Homme Style Urbain Fermeture Éclair",       category: "men",   image: p18_img, new_price: 134.900, old_price: 194.900 },
  { id: 19, name: "Veste Homme Bicolore Coupe Ajustée",                category: "men",   image: p19_img, new_price: 154.900, old_price: 224.900 },
  { id: 20, name: "Blouson Homme Imperméable Léger Outdoor",           category: "men",   image: p20_img, new_price: 169.900, old_price: 249.900 },
  { id: 21, name: "Veste Homme Classique Poches Zippées",              category: "men",   image: p21_img, new_price: 124.900, old_price: 179.900 },
  { id: 22, name: "Blouson Homme Coton Épais Hiver Doux",              category: "men",   image: p22_img, new_price: 179.900, old_price: 259.900 },
  { id: 23, name: "Veste Homme Sport Respirante Légère",               category: "men",   image: p23_img, new_price: 119.900, old_price: 174.900 },
  { id: 24, name: "Blouson Homme Tendance Streetwear Zippé",           category: "men",   image: p24_img, new_price: 164.900, old_price: 239.900 },

  { id: 25, name: "Sweat Enfant Capuche Colorblock Orange",            category: "kid",   image: p25_img, new_price: 49.900,  old_price: 74.900 },
  { id: 26, name: "Pull Enfant Coton Doux Motif Étoiles",              category: "kid",   image: p26_img, new_price: 44.900,  old_price: 69.900 },
  { id: 27, name: "Sweat Enfant Zippé Capuche Imprimé",                category: "kid",   image: p27_img, new_price: 54.900,  old_price: 79.900 },
  { id: 28, name: "Haut Enfant Manches Longues Rayé Coloré",           category: "kid",   image: p28_img, new_price: 39.900,  old_price: 59.900 },
  { id: 29, name: "Sweat Enfant Polaire Chaud Hiver",                  category: "kid",   image: p29_img, new_price: 59.900,  old_price: 89.900 },
  { id: 30, name: "Pull Enfant Col Rond Motif Animaux",                category: "kid",   image: p30_img, new_price: 42.900,  old_price: 64.900 },
  { id: 31, name: "Sweat Enfant Capuche Brodé Tendance",               category: "kid",   image: p31_img, new_price: 52.900,  old_price: 77.900 },
  { id: 32, name: "Haut Enfant Coton Bio Confortable",                 category: "kid",   image: p32_img, new_price: 37.900,  old_price: 54.900 },
  { id: 33, name: "Sweat Enfant Bicolore Fermeture Éclair",            category: "kid",   image: p33_img, new_price: 56.900,  old_price: 84.900 },
  { id: 34, name: "Pull Enfant Laine Douce Motif Géométrique",         category: "kid",   image: p34_img, new_price: 64.900,  old_price: 94.900 },
  { id: 35, name: "Sweat Enfant Orange Capuche Colorblock",            category: "kid",   image: p35_img, new_price: 47.900,  old_price: 72.900 },
  { id: 36, name: "Haut Enfant Imprimé Cartoon Manches Longues",       category: "kid",   image: p36_img, new_price: 34.900,  old_price: 52.900 },
];

export default all_product;
