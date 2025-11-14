import { ComplementGroup } from "@models/complement-group.model";
import { Complement } from "@models/complement.model";
import { DeliveryAddress } from "@models/delivery-address.model";
import { Option } from "@models/option.model";
import { OrderItem } from "@models/order-item.model";
import { Order } from "@models/order.model";
import { Payment } from "@models/payment.model";
import { Restaurant } from "@models/restaurant.model";

export const DATA: Restaurant[] = [
  {
    id: "1",
    name: "First Item",
    description: "Comida caseira com tempero brasileiro",
    logoUrl:
      "https://i.postimg.cc/R04xQMyh/Captura-de-tela-2025-08-23-155756.png",
    bannerUrl:
      "https://i.postimg.cc/kXWjNLSh/Captura-de-tela-2025-08-23-161402.png",
    rating: 4.5,
    createdAt: "2025-08-01T10:30:00Z",
    location: { latitude: -23.561684, longitude: -46.655981 },
    address: "Rua das Palmeiras, 123 - Centro, São Paulo - SP, 01010-000",
    isOpen: true,
    cuisine: "Brasileiro",
    deliveryFee: 5.9,
    deliveryTime: "45-55 min",
    categories: [
      {
        id: "c1",
        active: true,
        name: "Pratos Principais",
        imageUrl: "https://i.postimg.cc/XYZ123/pratos-principais.png",
        products: [
          {
            id: "p1",
            name: "Arroz com Feijão",
            description: "Arroz soltinho com feijão temperado à moda da casa.",
            price: 15.9,
            rating: 4.8,
            cookingTime: 25,
            hasComplement: false,
            isAvailable: true,
            publiccookingTime: 25,
            complementGroupIds: [],
            images: [
              "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKLZQLuJU9pvM7Cn0QysELrVvgxrcmuPolCA&s",
            ],
          },
          {
            id: "p2",
            name: "Frango Grelhado",
            description: "Peito de frango grelhado, suculento e temperado.",
            price: 18.5,
            cookingTime: 25,
            rating: 4.6,
            hasComplement: true,
            complementGroupIds: ["cg1"], // grupo de complementos aplicável
            isAvailable: true,
            publiccookingTime: 25,
            images: [
              "https://www.perdigao.com.br/assets/_images/987ef44430d4b511c7a27d377dffaa1ad94cd4ea.webp",
              "https://www.perdigao.com.br/assets/_images/987ef44430d4b511c7a27d377dffaa1ad94cd4ea.webp",
            ],
          },
        ],
      },
      {
        id: "c1",
        active: false,
        name: "Hamburguers",
        imageUrl: "",
        products: [],
      },
    ],
  },
  {
    id: "2",
    name: "Açaí teria",
    description: "Delicioso açaí na tigela com acompanhamentos variados",
    logoUrl:
      "https://i.postimg.cc/k4TpQ6hc/Captura-de-tela-2025-08-23-184717.png",
    bannerUrl:
      "https://i.postimg.cc/0y7XtHBr/Fundo-de-ver-o-com-folhas-em-estilo-de-jornal-Vetor-Premium.jpg",
    rating: 4.5,
    createdAt: "2025-08-01T10:30:00Z",
    address:
      "Avenida Atlântica, 456 - Copacabana, Rio de Janeiro - RJ, 22021-001",
    location: { latitude: -23.561684, longitude: -46.655981 },
    isOpen: true,
    cuisine: "Brasileiro",
    deliveryFee: 5.9,
    deliveryTime: "30-40 min",
    categories: [
      {
        id: "c3",
        name: "Açaí na Tigela",
        active: true,
        imageUrl: "https://i.postimg.cc/XYZ123/acai.png",
        products: [
          {
            id: "p5",
            name: "Açaí Simples 300ml",
            description: "Açaí puro, cremoso e refrescante.",
            price: 12.0,
            rating: 4.7,
            cookingTime: 25,
            hasComplement: true,
            publiccookingTime: 25,
            complementGroupIds: ["cg2", "cg3"], // diferentes grupos
            isAvailable: true,
            images: [
              "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNCtOfzZ9bq7uV4bLSjWH3Q7FSvWu5vLF1dA&s",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "3",
    name: "Faustino Massas Artesanais",
    description:
      "Massas frescas feitas à mão, com ingredientes selecionados e muito sabor italiano.",
    logoUrl:
      "https://i.postimg.cc/WzXSRBPw/Captura-de-tela-2025-08-23-200127.png",
    bannerUrl:
      "https://i.postimg.cc/8kHZr6rf/Free-Photo-Parmesan-pasta-recipe-with-a-piece-of-cheese-and-raw-pasta-and-other-ingredients.jpg",
    rating: 4.5,
    createdAt: "2025-08-01T10:30:00Z",
    address: "Rua XV de Novembro, 789 - Batel, Curitiba - PR, 80230-110",
    location: { latitude: -23.561684, longitude: -46.655981 },
    isOpen: false,
    cuisine: "Italiana",
    deliveryFee: 8.9,
    deliveryTime: "50-60 min",
    categories: [
      {
        id: "c5",
        name: "Massas",
        active: true,
        imageUrl: "https://i.postimg.cc/XYZ123/massas.png",
        products: [
          {
            id: "p9",
            name: "Spaghetti ao Molho Branco",
            description: "Massa fresca com molho branco cremoso.",
            price: 25.0,
            rating: 4.8,
            cookingTime: 25,
            hasComplement: true,
            complementGroupIds: ["cg1"], // mesmo grupo do frango
            isAvailable: true,
            publiccookingTime: 25,
            images: [
              "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTh3i3npBFF39P1Yj0JAlw9AJy-XLouFN5XAg&s",
            ],
          },
        ],
      },
    ],
  },
];

/**
 * Grupos de complementos (reutilizáveis em qualquer produto)
 */

export const COMPLEMENT_GROUPS: ComplementGroup[] = [
  new ComplementGroup("cg1", "Acompanhamentos", 0, 2, [
    new Option("o1", "Arroz", 0, true),
    new Option("o2", "Salada", 0, true),
    new Option("o3", "Molho", 3.0, false),
  ]),
  new ComplementGroup("cg2", "Frutas", 0, 3, [
    new Option("o4", "Banana", 2.0, false),
    new Option("o5", "Morangos", 3.5, false),
  ]),
  new ComplementGroup("cg3", "Extras Doces", 0, 2, [
    new Option("o6", "Granola", 2.5, false),
    new Option("o7", "Leite Ninho", 3.0, false),
    new Option("o8", "Mel", 1.5, false),
  ]),
];

export const MOCKORDER = new Order(
  9001,
  123,
  "pending",
  89.9, // Total price
  "2025-08-28T23:15:00Z",
  [
    new OrderItem(
      101,
      "Hambúrguer Artesanal",
      2,
      25.0,
      50.0,
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCoUhMnPmRh4ILmy00z6avGA5amn6L_eCCRg&s",
      undefined,
      [
        new Complement(1, "Queijo Cheddar", 5.0),
        new Complement(2, "Bacon Crocante", 7.0),
      ]
    ),
    new OrderItem(
      202,
      "Refrigerante Lata",
      2,
      6.95,
      13.9,
      "https://www.shutterstock.com/image-photo/sao-paulo-brazil-april-17-600nw-2617117201.jpg"
    ),
    new OrderItem(
      303,
      "Batata Frita Grande",
      1,
      26.0,
      26.0,
      "https://cdn.awsli.com.br/600x700/2296/2296124/produto/238418160cdc6a766be.jpg"
    ),
  ],
  new DeliveryAddress(
    "Av. Brasil",
    "1000",
    "São Paulo",
    "SP",
    "01000-000",
    -23.561684,
    -46.655981,
    "Casa"
  ),
  new Payment("credit_card", "approved")
);
