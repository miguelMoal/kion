export interface PriceOption {
  label: string;
  price: number;
}

export interface MenuItem {
  id: string;
  name: string;
  description?: string;
  price?: number;
  prices?: PriceOption[];
}

export interface MenuSection {
  id: string;
  title: string;
  description?: string;
  items: MenuItem[];
}

export const menuSections: MenuSection[] = [
  {
    id: "aperitivos",
    title: "Aperitivos",
    description:
      "Comienza probando nuestros aperitivos deliciosos bocadillos que crearán en tu paladar una expectativa de lo que está por venir.",
    items: [
      {
        id: "rollos-primavera",
        name: "Rollos primavera con salsa de chile dulce (2 pz)",
        price: 43,
      },
      {
        id: "dumpling-cerdo",
        name: "Dumpling de cerdo al vapor en salsa de ciruela (4 pz)",
        price: 75,
      },
      {
        id: "gyozas-camaron",
        name: "Gyozas de camarón en salsa de mango (4 pz)",
        price: 95,
      },
      {
        id: "kushiage-queso",
        name: "Kushiage de queso con salsa kushiage (2 pz)",
        price: 69,
      },
      {
        id: "kushiage-camaron",
        name: "Kushiage de camarón con salsa de chile dulce y queso crema (2 pz)",
        price: 79,
      },
      {
        id: "onigiri",
        name: "Onigiri (5 piezas)",
        description:
          "Deliciosas bolitas de arroz rellenas con queso crema y camarón empanizados con panko y salsa de chile dulce y ajonjolí tostado",
        price: 75,
      },
    ],
  },
  {
    id: "aperitivos-especiales",
    title: "Aperitivos Especiales",
    description:
      "Si lo que quieres es más que un bocadillo te presento aperitivos que puedes disfrutar solo o con tu acompañante.",
    items: [
      {
        id: "vegetales-tempura",
        name: "Vegetales Tempura",
        description:
          "Crujientes y deliciosos bañados con una deliciosa salsa de chile dulce, cebollín y ajonjolí tostado",
        price: 87,
      },
      {
        id: "camarones-tempura",
        name: "Camarones Tempura",
        description:
          "Con su inigualable sabor acompañados con una pequeña ensalada de lechugas frescas y bañados con salsa de chile dulce, cebollín y furikake",
        price: 192,
      },
      {
        id: "yakimeshi",
        name: "Yakimeshi",
        description:
          "Nuestro delicioso arroz frito con sabor único con vegetales, huevo y la proteína de tu agrado",
        prices: [
          { label: "Pollo", price: 120 },
          { label: "Res", price: 130 },
          { label: "Camarón", price: 150 },
          { label: "Mixto", price: 150 },
        ],
      },
      {
        id: "guarnicion-gohan",
        name: "Guarnición de arroz gohan",
        description: "Arroz jazmín al vapor ideal para acompañar sus platillos",
        price: 45,
      },
      {
        id: "guarnicion-yakimeshi",
        name: "Guarnición de arroz yakimeshi",
        description: "Vegetales y arroz frito japonés",
        price: 65,
      },
    ],
  },
  {
    id: "sopas",
    title: "Sopas",
    items: [
      {
        id: "ramen",
        name: "Ramen",
        description:
          "Tradicional sopa ramen con fideos, huevo, naruto de pescado, tofu, cebollín y costilla de cerdo con un sabor único de nuestro restaurante",
        price: 196,
      },
      {
        id: "ramen-mariscos-picante",
        name: "Ramen de mariscos picante",
        description:
          "Una creación de nuestro chef con ingredientes japoneses que sale de lo tradicional sin cambiar su sabor oriental. Con camarones, pescado, pulpo, mejillones y surimi",
        price: 230,
      },
      {
        id: "sopa-miso",
        name: "Sopa Miso",
        description:
          "Tradicional sopa japonesa con tofu, cebollín, algas marinas y fideos vermicelli",
        price: 75,
      },
    ],
  },
  {
    id: "snacks",
    title: "Snacks",
    description: "Opciones clásicas para compartir o disfrutar con calma.",
    items: [
      {
        id: "hamburguesa-clasica",
        name: "Hamburguesa a la parrilla grande (200 g)",
        description: "Clásica con papas a la francesa",
        price: 90,
      },
      {
        id: "hamburguesa-hawaiana",
        name: "Hamburguesa hawaiana grande (200 g)",
        description: "Con jamón, piña, tocino y papas a la francesa",
        price: 110,
      },
      {
        id: "alitas",
        name: "Orden de 6 alitas",
        description:
          "Con papas a la francesa, ensalada y aderezo ranchero. Salsa BBQ o Mango Habanero",
        price: 130,
      },
    ],
  },
  {
    id: "platillos-fuertes",
    title: "Platillos Fuertes",
    items: [
      {
        id: "cerdo-pollo-agripicante",
        name: "Cerdo o pollo Agripicante",
        description: "Acompañado con arroz gohan, cacahuate y chile de árbol",
        price: 145,
      },
      {
        id: "pechuga-teriyaki",
        name: "Pechuga Teriyaki",
        description:
          "Pechuga previamente marinada a la plancha con salsa teriyaki, acompañada de arroz gohan y teppanyaki de verduras",
        price: 178,
      },
      {
        id: "salmon-teriyaki",
        name: "Salmón Teriyaki",
        description:
          "Filete de salmón acompañado de arroz gohan y teppanyaki de verduras, bañado en salsa teriyaki y furikake",
        price: 245,
      },
      {
        id: "mongoliana",
        name: "Mongoliana",
        description:
          "Platillo tradicional de Taiwán con puntas de res o camarón salteadas, vegetales, fideos y picante gochujang. Sabor especial",
        prices: [
          { label: "Res", price: 185 },
          { label: "Camarón", price: 230 },
        ],
      },
      {
        id: "okonomiyaki",
        name: "Okonomiyaki",
        description:
          "Platillo tradicional cocido a la plancha con verduras mixtas, carne de res, pollo y camarón, tiras de tocino, salsa de anguila y mayonesa picante",
        price: 230,
      },
      {
        id: "pollo-salsa-curry",
        name: "Pollo en Salsa Curry",
        description:
          "Pechuga de pollo salteada y marinada en ajo y jengibre con verduras y un delicioso curry rojo picante, acompañado con arroz gohan",
        price: 170,
      },
      {
        id: "kushiage-pollo",
        name: "Kushiage de Pollo",
        description:
          "2 ricas brochetas de pollo rellenas de queso crema y empanizadas con panko, acompañadas de chop suey de vegetales",
        price: 156,
      },
      {
        id: "chow-mein",
        name: "Chow mein",
        description:
          "Platillo tradicional chino con pechuga de pollo o camarón, vegetales y tallarines",
        prices: [
          { label: "Pollo", price: 170 },
          { label: "Camarón", price: 230 },
        ],
      },
    ],
  },
  {
    id: "rollos",
    title: "Rollos",
    description:
      "Rollos elaborados con ingredientes frescos y combinaciones únicas.",
    items: [
      {
        id: "rollo-california",
        name: "Rollo California",
        description: "Cangrejo, queso crema, aguacate, pepino y caviar de pez volador",
        price: 186,
      },
      {
        id: "rollo-philadelphia",
        name: "Rollo Philadelphia",
        description: "Salmón, queso crema, aguacate y pepino",
        price: 183,
      },
      {
        id: "rollo-jalapeno",
        name: "Rollo Jalapeño",
        description: "Arrachera, jalapeño, queso crema, pepino y plátano frito",
        price: 162,
      },
      {
        id: "rollo-furai",
        name: "Rollo Furai",
        description: "Camarón empanizado, queso crema y aguacate",
        price: 173,
      },
      {
        id: "rollo-ebi-maki",
        name: "Rollo Ebi Maki",
        description:
          "Camarón tempura, aguacate y salsa especial, con cobertura de aguacate y papa crujiente",
        price: 168,
      },
      {
        id: "rollo-futomaki",
        name: "Futomaki",
        description:
          "Rollo con camarones tempura, zanahoria, espinacas blanqueadas, papa crujiente, cobertura de camarones y queso philadelphia",
        price: 182,
      },
      {
        id: "rollo-spicy-tuna",
        name: "Spicy Tuna",
        description:
          "Atún fresco, mayonesa picante, queso philadelphia, aguacate y especias japonesas. Sabor picante, dulce y salado",
        price: 168,
      },
      {
        id: "rollo-tempura",
        name: "Tempura Roll",
        description:
          "Rollo tibio. Surimi, queso crema, aguacate, zanahoria y pepino. Suave y crujiente a la vez",
        price: 157,
      },
      {
        id: "rollo-tampico",
        name: "Tampico Roll",
        description:
          "Ensalada de surimi y especias japonesas con aguacate. Servido con mayonesa picante, salsas y caviar de pez volador",
        price: 110,
      },
      {
        id: "rollo-unagi",
        name: "Unagi Maki",
        description:
          "Anguila ahumada de la mejor calidad, aguacate, espárragos, pepino y zanahoria. Envuelto en queso crema y anguila. Bañado con salsa de anguila y furikake",
        price: 279,
      },
      {
        id: "rollo-tako-maki",
        name: "Tako Maki",
        description:
          "Pulpo por dentro y fuera, pepino, aguacate, queso crema, papa crujiente y ajonjolí tostado",
        price: 183,
      },
      {
        id: "rollo-ebi-shitake",
        name: "Ebi Shitake",
        description:
          "Camarones y shitake. Camarones marinados, shitakes salteados, pepino, espárragos y queso crema con cobertura de camarón y Furikake",
        price: 185,
      },
      {
        id: "especial-4x8",
        name: "Especial 4×8",
        description:
          "4 piezas de 8 rollos diferentes con atún, salmón, camarón, surimi, cangrejo y arrachera",
        price: 560,
      },
      {
        id: "especial-2-personas",
        name: "Especial para 2 Personas",
        description:
          "4 piezas de 4 rollos diferentes: Furai, Jalapeño, Philadelphia y California",
        price: 300,
      },
    ],
  },
  {
    id: "nigiri",
    title: "Nigiri (1 pz)",
    items: [
      { id: "nigiri-atun", name: "Atún", price: 30 },
      { id: "nigiri-salmon", name: "Salmón", price: 28 },
      { id: "nigiri-camaron", name: "Camarón", price: 32 },
      { id: "nigiri-pulpo", name: "Pulpo", price: 28 },
      { id: "nigiri-anguila", name: "Anguila", price: 35 },
    ],
  },
  {
    id: "sashimi",
    title: "Sashimi",
    items: [
      { id: "sashimi-atun", name: "Atún", price: 180 },
      { id: "sashimi-salmon", name: "Salmón", price: 170 },
      { id: "sashimi-camaron", name: "Camarón", price: 178 },
      { id: "sashimi-pulpo", name: "Pulpo", price: 178 },
      { id: "sashimi-anguila", name: "Anguila", price: 275 },
    ],
  },
  {
    id: "postres",
    title: "Postres",
    description: "El broche de oro para tu experiencia KION.",
    items: [
      {
        id: "helados-fritos",
        name: "Helados Fritos",
        description: "Vainilla o fresa con salsa de cajeta",
        prices: [
          { label: "Vainilla", price: 58 },
          { label: "Fresa", price: 58 },
        ],
      },
      {
        id: "platano-tempura",
        name: "Plátano Tempura",
        description: "Con helado de vainilla y salsa de chocolate",
        price: 62,
      },
      {
        id: "pastel-tres-leches",
        name: "Pastel de Tres Leches",
        description: "Suave bizcocho bañado en tres leches",
        price: 65,
      },
    ],
  },
  {
    id: "bebidas-con-alcohol",
    title: "Bebidas con Alcohol",
    items: [
      {
        id: "pina-colada",
        name: "Piña Colada",
        description:
          "Bebida cremosa a base de ron, crema de coco y jugo de piña",
        price: 95,
      },
      {
        id: "mojito",
        name: "Mojito",
        description:
          "Refrescante combinación de ron, hierbabuena, limón, azúcar y agua mineral",
        price: 85,
      },
      {
        id: "vampiro",
        name: "Vampiro",
        description:
          "Energética mezcla de vodka, sangrita, jugo de naranja y granadina",
        price: 90,
      },
      {
        id: "margarita",
        name: "Margarita",
        description:
          "Tequila, licor de naranja y jugo de limón, servida en vaso escarchado",
        price: 100,
      },
      {
        id: "daiquiri-fresa",
        name: "Daiquiri de Fresa",
        description: "Ron, licor de fresa, jugo de limón y fresas naturales",
        price: 95,
      },
      {
        id: "cuba-libre",
        name: "Cuba Libre",
        description:
          "Clásica mezcla de ron, refresco de cola y un toque de limón",
        price: 75,
      },
      {
        id: "negroni",
        name: "Negroni",
        description:
          "Ginebra, Campari y vermut rojo, decorado con una rodaja de naranja",
        price: 120,
      },
      {
        id: "gin-tonic",
        name: "Gin-tonic",
        description:
          "Ginebra de alta calidad con agua tónica y decorado cítrico",
        price: 105,
      },
      {
        id: "tequila-sunrise",
        name: "Tequila sunrise",
        description: "Tequila, jugo de naranja y granadina",
        price: 95,
      },
      {
        id: "sangria",
        name: "Sangría",
        description:
          "Vino tinto, frutas de temporada y un toque de brandy",
        price: 90,
      },
      {
        id: "paloma",
        name: "Paloma",
        description: "Tequila, refresco de toronja y un toque de sal",
        price: 80,
      },
    ],
  },
  {
    id: "bebidas-sin-alcohol",
    title: "Bebidas sin Alcohol",
    items: [
      {
        id: "limonada",
        name: "Limonada",
        description: "Jugo de limón y agua mineral",
        price: 45,
      },
      {
        id: "naranjada",
        name: "Naranjada",
        description: "Jugo de naranja y agua mineral",
        price: 45,
      },
      {
        id: "mojito-sin-alcohol",
        name: "Mojito sin alcohol",
        description: "Hierbabuena, limón, azúcar y agua mineral",
        price: 50,
      },
    ],
  },
];

export function formatPrice(price: number): string {
  return `$ ${price.toFixed(2)}`;
}
