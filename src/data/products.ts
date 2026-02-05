export type Product = {
  id: string;
  name: string;
  price: number;
  imageUri?: string;
  sizes?: string[];
  image : any;
};

export const PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "Bodycon Ruffle Top",
    price: 250,
    sizes: ["XS", "S", "M", "L", "XL"],
    image: require("../../assets/tops/BODYCON.png"),
  },
  {
    id: "p2",
    name: "Trendy Camisole",
    price: 700,
    sizes: ["S", "M", "L"],
    image: require("../../assets/tops/TRENDY CAMISOLE.png"),
  },
  {
    id: "p3",
    name: "Y2K Grunge Top",
    price: 470,
    sizes: ["XS", "S", "M", "L"],
    image: require("../../assets/tops/Y2K.png"),
  },
  {
    id: "p4",
    name: "Wide Leg Sweat Pants",
    price: 500,
    sizes: ["S", "M", "L", "XL"],
    image: require("../../assets/pants/WLSP.png"),
  },
  {
    id: "p5",
    name: "Casual Zip-Up Polo Shirt",
    price: 830,
    sizes: ["S", "M", "L", "XL"],
    image: require("../../assets/tops/CZP.jpg"),
  },
  {
    id: "p6",
    name: "Vintage Sexy Skirt",
    price: 590,
    sizes: ["S", "M", "L", "XL"],
    image: require("../../assets/pants/VSS.jpg"),
  },
   {
    id: "p7",
    name: "Streetwear Oversized Shirt",
    price: 599,
    sizes: ["S", "M", "L", "XL"],
    image: require("../../assets/tops/STWS.jpg"),
  },
   {
    id: "p8",
    name: "Wide Leg Loose Pants",
    price: 920,
    sizes: ["S", "M", "L", "XL"],
    image: require("../../assets/pants/WLLP.jpg"),
  },
  {
    id: "p9",
    name: "Coquette Pants",
    price: 920,
    sizes: ["S", "M", "L", "XL"],
    image: require("../../assets/pants/CP.jpg"),
  },
  {
    id: "p10",
    name: "Elegant Romantic Dress",
    price: 340,
    sizes: ["S", "M", "L", "XL"],
    image: require("../../assets/tops/DRESS.jpg"),
  },
];

