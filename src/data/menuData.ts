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
  highlight?: boolean
}

export interface MenuSection {
  id: string
  title: string
  description?: string
  items: MenuItem[]
}

const SIDE_PRICE = 55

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
      {
        id: 'kushiage-pollo',
        name: 'Kushiage de pollo con salsa kushiage (2 pz)',
        price: 156,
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
        id: 'arroz-gohan',
        name: 'Arroz Gohan',
        description: 'Guarnición de arroz blanco al vapor',
        price: SIDE_PRICE,
      },
      {
        id: 'porcion-yakimeshi',
        name: 'Porción de Yakimeshi',
        description: 'Guarnición de arroz frito con vegetales',
        price: SIDE_PRICE,
      },
      {
        id: 'sopa-miso',
        name: 'Sopa Miso',
        description: 'Tradicional sopa japonesa con tofu, cebollín y algas wakame',
        price: 75,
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
    id: 'ensaladas',
    title: 'Ensaladas',
    description: 'Frescas y ligeras para acompañar tu experiencia.',
    items: [
      {
        id: 'ensalada-verde',
        name: 'Ensalada Verde',
        description: 'Lechugas frescas, pepino, zanahoria y aderezo oriental',
        price: 89,
      },
      {
        id: 'ensalada-kion',
        name: 'Ensalada KION',
        description: 'Mix de lechugas, aguacate, mango, almendras y vinagreta de jengibre',
        price: 115,
      },
    ],
  },
  {
    id: 'teppanyaki',
    title: 'Teppanyaki',
    description:
      'Todos nuestros platillos teppanyaki incluyen verduras a la plancha, porción de yakimeshi y la proteína de tu elección.',
    items: [
      {
        id: 'teppanyaki-pollo',
        name: 'Pollo Teppanyaki',
        description: 'Pechuga a la plancha con salsa teriyaki',
        price: 195,
      },
      {
        id: 'teppanyaki-res',
        name: 'Filete de Res Teppanyaki',
        description: 'Corte premium sellado a la plancha',
        price: 265,
      },
      {
        id: 'teppanyaki-camaron',
        name: 'Camarón Teppanyaki',
        description: 'Camarones salteados con mantequilla y ajo',
        price: 255,
      },
      {
        id: 'salmon-teriyaki',
        name: 'Salmón Teriyaki',
        description: 'Filete de salmón glaseado con salsa teriyaki casera',
        price: 245,
        highlight: true,
      },
      {
        id: 'teppanyaki-mixto',
        name: 'Teppanyaki Mixto',
        description: 'Combinación de res, pollo y camarón',
        price: 285,
      },
    ],
  },
  {
    id: 'platillos',
    title: 'Platillos',
    description: 'Especialidades de la casa con sabores únicos.',
    items: [
      {
        id: 'mongoliana-res',
        name: 'Mongoliana de Res',
        description:
          'Platillo tradicional de Taiwán con puntas de res salteadas, vegetales, fideos y picante gochujang. Sabor especial',
        price: 185,
        highlight: true,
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
        highlight: true,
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
        highlight: true,
      },
      {
        id: 'especial-2-personas',
        name: 'Especial para 2 Personas',
        description:
          '4 piezas de 4 rollos diferentes: Furai, Jalapeño, Philadelphia y California',
        price: 280,
        highlight: true,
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
