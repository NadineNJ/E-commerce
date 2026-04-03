require('dotenv').config();
const mongoose = require('mongoose');
const Product  = require('./models/Product');

const products = [
  { id:1,  name:"Blouse Femme Rayée Col Croisé Manches Volantées",      category:"women", image:"/uploads/product_1.png",  new_price:49.900,  old_price:79.900 },
  { id:2,  name:"Blouse Femme Élégante Imprimé Floral Été",              category:"women", image:"/uploads/product_2.png",  new_price:84.900,  old_price:119.900 },
  { id:3,  name:"Tunique Femme Légère Col V Manches Courtes",             category:"women", image:"/uploads/product_3.png",  new_price:59.900,  old_price:99.900 },
  { id:4,  name:"Robe Femme Casual Coton Doux Coupe Moderne",             category:"women", image:"/uploads/product_4.png",  new_price:99.900,  old_price:149.900 },
  { id:5,  name:"Blouse Femme Brodée Manches Longues Chic",               category:"women", image:"/uploads/product_5.png",  new_price:84.900,  old_price:119.900 },
  { id:6,  name:"Top Femme Satiné Col Rond Tendance",                     category:"women", image:"/uploads/product_6.png",  new_price:69.900,  old_price:109.900 },
  { id:7,  name:"Chemisier Femme Lin Naturel Coupe Ample",                category:"women", image:"/uploads/product_7.png",  new_price:74.900,  old_price:114.900 },
  { id:8,  name:"Blouse Femme Imprimé Géométrique Moderne",               category:"women", image:"/uploads/product_8.png",  new_price:84.900,  old_price:119.900 },
  { id:9,  name:"Haut Femme Dentelle Col Carré Romantique",               category:"women", image:"/uploads/product_9.png",  new_price:79.900,  old_price:114.900 },
  { id:10, name:"Blouse Femme Bohème Manches Évasées",                    category:"women", image:"/uploads/product_10.png", new_price:64.900,  old_price:99.900 },
  { id:11, name:"Top Femme Coton Bio Coupe Ajustée",                      category:"women", image:"/uploads/product_11.png", new_price:54.900,  old_price:84.900 },
  { id:12, name:"Blouse Femme Rayures Fines Coupe Peplum",                category:"women", image:"/uploads/product_12.png", new_price:89.900,  old_price:129.900 },
  { id:13, name:"Veste Homme Bomber Zippée Coupe Slim Verte",             category:"men",   image:"/uploads/product_13.png", new_price:149.900, old_price:219.900 },
  { id:14, name:"Blouson Homme Casual Léger Printemps",                   category:"men",   image:"/uploads/product_14.png", new_price:139.900, old_price:199.900 },
  { id:15, name:"Veste Homme Zippée Coton Stretch Moderne",               category:"men",   image:"/uploads/product_15.png", new_price:129.900, old_price:189.900 },
  { id:16, name:"Blouson Homme Uni Col Montant Tendance",                 category:"men",   image:"/uploads/product_16.png", new_price:144.900, old_price:209.900 },
  { id:17, name:"Veste Homme Légère Doublée Intérieur",                   category:"men",   image:"/uploads/product_17.png", new_price:159.900, old_price:229.900 },
  { id:18, name:"Blouson Homme Style Urbain Fermeture Éclair",            category:"men",   image:"/uploads/product_18.png", new_price:134.900, old_price:194.900 },
  { id:19, name:"Veste Homme Bicolore Coupe Ajustée",                     category:"men",   image:"/uploads/product_19.png", new_price:154.900, old_price:224.900 },
  { id:20, name:"Blouson Homme Imperméable Léger Outdoor",                category:"men",   image:"/uploads/product_20.png", new_price:169.900, old_price:249.900 },
  { id:21, name:"Veste Homme Classique Poches Zippées",                   category:"men",   image:"/uploads/product_21.png", new_price:124.900, old_price:179.900 },
  { id:22, name:"Blouson Homme Coton Épais Hiver Doux",                   category:"men",   image:"/uploads/product_22.png", new_price:179.900, old_price:259.900 },
  { id:23, name:"Veste Homme Sport Respirante Légère",                    category:"men",   image:"/uploads/product_23.png", new_price:119.900, old_price:174.900 },
  { id:24, name:"Blouson Homme Tendance Streetwear Zippé",                category:"men",   image:"/uploads/product_24.png", new_price:164.900, old_price:239.900 },
  { id:25, name:"Sweat Enfant Capuche Colorblock Orange",                 category:"kid",   image:"/uploads/product_25.png", new_price:49.900,  old_price:74.900 },
  { id:26, name:"Pull Enfant Coton Doux Motif Étoiles",                   category:"kid",   image:"/uploads/product_26.png", new_price:44.900,  old_price:69.900 },
  { id:27, name:"Sweat Enfant Zippé Capuche Imprimé",                     category:"kid",   image:"/uploads/product_27.png", new_price:54.900,  old_price:79.900 },
  { id:28, name:"Haut Enfant Manches Longues Rayé Coloré",                category:"kid",   image:"/uploads/product_28.png", new_price:39.900,  old_price:59.900 },
  { id:29, name:"Sweat Enfant Polaire Chaud Hiver",                       category:"kid",   image:"/uploads/product_29.png", new_price:59.900,  old_price:89.900 },
  { id:30, name:"Pull Enfant Col Rond Motif Animaux",                     category:"kid",   image:"/uploads/product_30.png", new_price:42.900,  old_price:64.900 },
  { id:31, name:"Sweat Enfant Capuche Brodé Tendance",                    category:"kid",   image:"/uploads/product_31.png", new_price:52.900,  old_price:77.900 },
  { id:32, name:"Haut Enfant Coton Bio Confortable",                      category:"kid",   image:"/uploads/product_32.png", new_price:37.900,  old_price:54.900 },
  { id:33, name:"Sweat Enfant Bicolore Fermeture Éclair",                 category:"kid",   image:"/uploads/product_33.png", new_price:56.900,  old_price:84.900 },
  { id:34, name:"Pull Enfant Laine Douce Motif Géométrique",              category:"kid",   image:"/uploads/product_34.png", new_price:64.900,  old_price:94.900 },
  { id:35, name:"Sweat Enfant Orange Capuche Colorblock",                 category:"kid",   image:"/uploads/product_35.png", new_price:47.900,  old_price:72.900 },
  { id:36, name:"Haut Enfant Imprimé Cartoon Manches Longues",            category:"kid",   image:"/uploads/product_36.png", new_price:34.900,  old_price:52.900 },
];

mongoose.connect(process.env.MONGO_URI).then(async () => {
  await Product.deleteMany({});
  await Product.insertMany(products);
  console.log('✅ Base de données peuplée avec', products.length, 'produits');
  process.exit(0);
}).catch(err => { console.error(err); process.exit(1); });
