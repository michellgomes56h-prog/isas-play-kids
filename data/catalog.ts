export type Product = {
  id: string;
  name: string;
  price: number | null;
  category: string[];
  description: string;
  image: string;
  unitPending?: boolean;
};
export const products: Product[] = [
  {
    id: "kit-baby",
    name: "Kit Área Baby",
    price: 230,
    category: ["Espaço Baby", "Combos"],
    description:
      "1 escorregador, 2 cavalinhos, 1 toca túnel 3 em 1 e tatame colorido ou tapete.",
    image: "kit-baby",
  },
  {
    id: "bolinhas",
    name: "Casinha de bolinhas 1 × 1 m",
    price: 100,
    category: ["Brinquedos", "Espaço Baby"],
    description: "Uma casinha colorida cheia de bolinhas para brincar.",
    image: "bolinhas",
  },
  {
    id: "air-hockey",
    name: "Mesa de disco (Air Hockey)",
    price: 130,
    category: ["Brinquedos", "Jogos interativos"],
    description: "Diversão em dupla com mesa de disco.",
    image: "air-hockey",
  },
  {
    id: "toca",
    name: "Toca túnel 3 em 1",
    price: 100,
    category: ["Brinquedos", "Espaço Baby"],
    description: "Tocas conectadas por um túnel para explorar.",
    image: "toca",
  },
  {
    id: "escorregador",
    name: "Escorregador infantil médio",
    price: 80,
    category: ["Brinquedos", "Espaço Baby"],
    description: "Escorregador colorido para a diversão dos pequenos.",
    image: "escorregador",
  },
  {
    id: "cavalinho",
    name: "Cavalinho gangorra",
    price: 40,
    category: ["Brinquedos", "Espaço Baby"],
    description: "Cavalinho de balanço. Consulte as cores disponíveis.",
    image: "cavalinho",
  },
  {
    id: "pula-pula",
    name: "Pula-pula 2,5 m",
    price: 100,
    category: ["Brinquedos"],
    description: "Cama elástica colorida com rede lateral.",
    image: "pula-pula",
  },
  {
    id: "churros",
    name: "Churros",
    price: 3,
    category: ["Guloseimas"],
    description: "Deliciosos churros de doce de leite.",
    image: "churros",
    unitPending: true,
  },
  {
    id: "hamburguer",
    name: "Mini hambúrguer",
    price: 3.5,
    category: ["Guloseimas"],
    description: "Mini hambúrguer aquecido na hora.",
    image: "hamburguer",
    unitPending: true,
  },
  {
    id: "barraca",
    name: "Barraca de guloseimas",
    price: null,
    category: ["Guloseimas", "Combos"],
    description: "Vários itens; monte uma combinação personalizada.",
    image: "barraca",
  },
];
export const money = (n: number) =>
  n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
export const instagram = "https://www.instagram.com/isasplaykids/";
export const whatsapp = (process.env.NEXT_PUBLIC_WHATSAPP || "").replace(
  /\D/g,
  "",
);
