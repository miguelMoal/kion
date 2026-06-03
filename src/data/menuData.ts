export interface PriceOption {
  label: string
  price: number
}

export interface MenuItem {
  id: string
  name: string
  description?: string
  price?: number
  prices?: PriceOption[]
}

export interface MenuSection {
  id: string
  title: string
  description?: string
  items: MenuItem[]
}

export const menuSections: MenuSection[] = [
  {
    id: 'aperitivos',
    title: 'Aperitivos',
    description:
      'Comienza probando nuestros aperitivos deliciosos bocadillos que crearán en tu paladar una expectativa de lo que está por venir.',
    items: [
      {
        id: 'rollos-primavera',
        name: 'Rollos primavera con salsa de chile dulce (2 pz)',
        price: 43,
      },
      {
        id: 'dumpling-cerdo',
        name: 'Dumpling de cerdo al vapor en salsa de ciruela (4 pz)',
        price: 75,
      },
      {
        id: 'gyozas-camaron',
        name: 'Gyozas de camarón en salsa de mango (4 pz)',
        price: 85,
      },
      {
        id: 'kushiage-queso',
        name: 'Kushiage de queso con salsa kushiage (2 pz)',
        price: 69,
      },
      {
        id: 'kushiage-camaron',
        name: 'Kushiage de camarón con salsa de chile dulce y queso crema (2 pz)',
        price: 79,
      },
    ],
  },
  {
    id: 'aperitivos-especiales',
    title: 'Aperitivos Especiales',
    description:
      'Si lo que quieres es más que un bocadillo te presento aperitivos que puedes disfrutar solo o con tu acompañante.',
    items: [
      {
        id: 'vegetales-tempura',
        name: 'Vegetales Tempura',
        description:
          'Crujientes y deliciosos bañados con una deliciosa salsa de chile dulce, cebollín y ajonjolí tostado',
        price: 87,
      },
      {
        id: 'camarones-tempura',
        name: 'Camarones Tempura',
        description:
          'Con su inigualable sabor acompañados con una pequeña ensalada de lechugas frescas y bañados con salsa de chile dulce, cebollín y furikake',
        price: 192,
      },
      {
        id: 'yakimeshi',
        name: 'Yakimeshi',
        description:
          'Nuestro delicioso arroz frito con sabor único con vegetales, huevo y la proteína de tu agrado',
        prices: [
          { label: 'Pollo', price: 120 },
          { label: 'Res', price: 130 },
          { label: 'Camarón', price: 150 },
          { label: 'Mixto', price: 150 },
        ],
      },
      {
        id: 'onigiri',
        name: 'Onigiri (5 piezas)',
        description:
          'Deliciosas bolitas de arroz rellenas con queso crema y camarón empanizados con panko y salsa de chile dulce y ajonjolí tostado',
        price: 75,
      },
    ],
  },
  {
    id: 'sopas',
    title: 'Sopas',
    items: [
      {
        id: 'ramen',
        name: 'Ramen',
        description:
          'Tradicional sopa ramen con fideos, huevo, naruto de pescado, tofu, cebollín y costilla de cerdo con un sabor único de nuestro restaurante',
        price: 196,
      },
      {
        id: 'ramen-mariscos-picante',
        name: 'Ramen de mariscos picante',
        description:
          'Una creación de nuestro chef con ingredientes japoneses que sale de lo tradicional sin cambiar su sabor oriental. Con camarones, pescado, pulpo, mejillones y surimi',
        price: 230,
      },
      {
        id: 'sopa-miso',
        name: 'Sopa Miso',
        description:
          'Tradicional sopa japonesa con tofu, cebollín, algas marinas y fideos vermicelli',
        price: 75,
      },
    ],
  },
  {
    id: 'snacks',
    title: 'Snacks',
    description: 'Opciones clásicas para compartir o disfrutar con calma.',
    items: [
      {
        id: 'hamburguesa-clasica',
        name: 'Hamburguesa a la parrilla grande (200 g)',
        description: 'Clásica con papas a la francesa',
        price: 90,
      },
      {
        id: 'hamburguesa-hawaiana',
        name: 'Hamburguesa hawaiana grande (200 g)',
        description: 'Con jamón, piña, tocino y papas a la francesa',
        price: 110,
      },
      {
        id: 'alitas',
        name: 'Orden de 6 alitas',
        description:
          'Con papas a la francesa y aderezo ranchero. Salsa BBQ o Mango Habanero',
        price: 120,
      },
    ],
  },
  {
    id: 'platillos-fuertes',
    title: 'Platillos Fuertes',
    items: [
      {
        id: 'teppanyaki',
        name: 'Teppanyaki',
        description:
          'Nuestro popular platillo con teppanyaki de verduras, yakimeshi de vegetales y la proteína de su preferencia',
        prices: [
          { label: 'Pollo', price: 183 },
          { label: 'Camarón', price: 256 },
          { label: 'Ryb Eye', price: 276 },
          { label: 'Mixto', price: 256 },
        ],
      },
      {
        id: 'cerdo-pollo-agripicante',
        name: 'Cerdo o pollo Agripicante',
        description: 'Acompañado con arroz gohan, cacahuate y chile de árbol',
        price: 145,
      },
      {
        id: 'pechuga-teriyaki',
        name: 'Pechuga Teriyaki',
        description:
          'Pechuga previamente marinada a la plancha con salsa teriyaki, acompañada de arroz gohan y teppanyaki de verduras',
        price: 178,
      },
      {
        id: 'salmon-teriyaki',
        name: 'Salmón Teriyaki',
        description:
          'Filete de salmón acompañado de arroz gohan y teppanyaki de verduras, bañado en salsa teriyaki y furikake',
        price: 245,
      },
      {
        id: 'mongoliana-res',
        name: 'Mongoliana de Res',
        description:
          'Platillo tradicional de Taiwán con puntas de res salteadas, vegetales, fideos y picante gochujang. Sabor especial',
        price: 185,
      },
      {
        id: 'okonomiyaki',
        name: 'Okonomiyaki',
        description:
          'Platillo tradicional cocido a la plancha con verduras mixtas, carne de res, pollo y camarón, tiras de tocino, salsa de anguila y mayonesa picante',
        price: 230,
      },
      {
        id: 'pad-thai-camaron',
        name: 'Pad Thai de Camarón',
        description:
          'Camarones salteados con verduras mixtas, noodles y cebollín, con una salsa agridulce de tamarindo, huevo y limón',
        price: 185,
      },
      {
        id: 'pollo-salsa-curry',
        name: 'Pollo en Salsa Curry',
        description:
          'Pechuga de pollo salteada y marinada en ajo y jengibre con verduras y un delicioso curry rojo picante, acompañado con arroz gohan',
        price: 170,
      },
      {
        id: 'kushiage-pollo',
        name: 'Kushiage de Pollo',
        description:
          '2 ricas brochetas de pollo rellenas de queso crema y empanizadas con panko, acompañadas de chop suey de vegetales',
        price: 170,
      },
      {
        id: 'chow-mein',
        name: 'Chow mein',
        description: 'Platillo tradicional chino con pechuga de pollo, vegetales y tallarines',
        prices: [
          { label: 'Pollo', price: 170 },
          { label: 'Ryb Eye', price: 245 },
        ],
      },
      {
        id: 'guarnicion-gohan',
        name: 'Guarnición de arroz gohan',
        description: 'Arroz jazmín al vapor ideal para acompañar sus platillos',
        price: 45,
      },
      {
        id: 'guarnicion-yakimeshi',
        name: 'Guarnición de arroz yakimeshi',
        description: 'Vegetales y arroz frito japonés',
        price: 65,
      },
    ],
  },
  {
    id: 'rollos',
    title: 'Rollos',
    description: 'Rollos elaborados con ingredientes frescos y combinaciones únicas.',
    items: [
      {
        id: 'rollo-california',
        name: 'Rollo California',
        description: 'Cangrejo, aguacate y pepino',
        price: 145,
      },
      {
        id: 'rollo-philadelphia',
        name: 'Rollo Philadelphia',
        description: 'Salmón, queso crema y aguacate',
        price: 158,
      },
      {
        id: 'rollo-jalapeno',
        name: 'Rollo Jalapeño',
        description: 'Camarón tempura, queso crema y jalapeño',
        price: 162,
      },
      {
        id: 'rollo-furai',
        name: 'Rollo Furai',
        description: 'Camarón empanizado, queso crema y aguacate',
        price: 155,
      },
      {
        id: 'rollo-ebi-maki',
        name: 'Rollo Ebi Maki',
        description: 'Camarón tempura, aguacate y salsa especial',
        price: 168,
      },
      {
        id: 'rollo-dragon',
        name: 'Rollo Dragón',
        description: 'Anguila, aguacate y salsa unagi',
        price: 178,
      },
      {
        id: 'rollo-rainbow',
        name: 'Rollo Rainbow',
        description: 'California roll cubierto con variedad de pescados',
        price: 185,
      },
      {
        id: 'especial-4x8',
        name: 'Especial 4×8',
        description: '4 piezas de 8 rollos diferentes a elegir',
        price: 560,
      },
      {
        id: 'especial-2-personas',
        name: 'Especial para 2 Personas',
        description:
          '4 piezas de 4 rollos diferentes: Furai, Jalapeño, Philadelphia y California',
        price: 280,
      },
    ],
  },
  {
    id: 'postres',
    title: 'Postres',
    description: 'El broche de oro para tu experiencia KION.',
    items: [
      {
        id: 'helados-fritos',
        name: 'Helados Fritos',
        description: 'Vainilla o fresa con salsa de cajeta',
        prices: [
          { label: 'Vainilla', price: 58 },
          { label: 'Fresa', price: 58 },
        ],
      },
      {
        id: 'platano-tempura',
        name: 'Plátano Tempura',
        description: 'Con helado de vainilla y salsa de chocolate',
        price: 62,
      },
      {
        id: 'pastel-tres-leches',
        name: 'Pastel de Tres Leches',
        description: 'Suave bizcocho bañado en tres leches',
        price: 65,
      },
      {
        id: 'mochi',
        name: 'Mochi (3 pz)',
        description: 'Delicados bocados de arroz glutinoso rellenos',
        price: 60,
      },
    ],
  },
]

export function formatPrice(price: number): string {
  return `$ ${price.toFixed(2)}`
}
