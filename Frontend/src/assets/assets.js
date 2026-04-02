import Logo from "./Logo.png";
import MainBanner from "./MainBanner.jpg";
import Star from "./star.png";
import HalfStar from "./halfStar.png";

// Categories
import Furniture from "./Furniture.png";
import Appliances from "./Appliances.png";
import Electronics from "./Electronics.png";
import Decor from "./Decor.png";
import Kitchenware from "./Kitchenware.png";
import Outdoor from "./Outdoor.png";

// Products
import Bed from "./Bed.jpg";
import Sofa from "./Sofa.jpg";
import Chair from "./Chair.jpg";
import Dining from "./DiningRoom.jpg";

export const assets = {
  Logo,
  MainBanner,
  Star,
  HalfStar,
};

// Categories
export const categories = {
  Furniture,
  Appliances,
  Electronics,
  Decor,
  Kitchenware,
  Outdoor,
};

// Recent Offers house
import KathmanduHouse from "./KathmanduHome.jpg";
import PhokharaHouse from "./PokharaHome.jpg";
import CityHouse from "./CityHeights.jpg";
import LakeSideHouse from "./LakeViewHome.jpg";

// Recent Places for Sale
import Sales1 from "./Sels1.jpeg";
import Sales2 from "./Sels2.jpg";
import Sales3 from "./Sels3.jpg";
import Sales4 from "./Sels4.jpg";

// Products
export const products = [
  {
    name: "Single Bed",
    category: "Furniture",
    monthlyRent: 1200,
    securityDeposit: 3000,
    tenureOptions: ["1 Month", "3 Months", "6 Months"],
    image: Bed,
    rating: [Star, HalfStar],
  },
  {
    name: "Sofa Set",
    category: "Furniture",
    monthlyRent: 2500,
    securityDeposit: 5000,
    tenureOptions: ["1 Month", "6 Months", "12 Months"],
    image: Sofa,
    rating: [Star, HalfStar],
  },
  {
    name: "Chair",
    category: "Furniture",
    monthlyRent: 500,
    securityDeposit: 1500,
    tenureOptions: ["1 Month", "3 Months"],
    image: Chair,
    rating: [Star],
  },
  {
    name: "Dining Room",
    category: "Furniture",
    monthlyRent: 500,
    securityDeposit: 1500,
    tenureOptions: ["1 Month", "3 Months"],
    image: Dining,
    rating: [Star],
  },
];

// Recent Places for Rent
export const recentOffer = [
  {
    name: "Funista",
    description: "I need a house",
    category: "House",
    monthlyRent: 50,
    rating: 4.5,
    location: "House-10, Kathmandu, Nepal",
    image: KathmanduHouse,
    beds: 3,
    baths: 3,
  },
  {
    name: "Green Villa",
    description: "Luxury apartment for rent",
    monthlyRent: 120,
    location: "Pokhara, Nepal",
    image: PhokharaHouse,
    beds: 2,
    baths: 2,
  },
  {
    name: "City Heights",
    description: "Modern apartment in city center",
    monthlyRent: 90,
    location: "Lalitpur, Nepal",
    image: CityHouse,
    beds: 2,
    baths: 1,
  },
  {
    name: "Lake View Home",
    description: "Peaceful house near the lake",
    monthlyRent: 150,
    location: "Pokhara, Nepal",
    image: LakeSideHouse,
    beds: 4,
    baths: 3,
  },
];

// Recent Places for Sale
export const recentplacesels = [
  {
    id: 1,
    name: "Sunrise Residency",
    description: "Spacious modern home with parking and garden",
    price: 120000,
    location: "Boudha, Kathmandu, Nepal",
    image: Sales1,
    beds: 3,
    baths: 2,
    area: "1500 sqft",
    type: "House",
    status: "For Sale",
  },
  {
    id: 2,
    name: "Himalayan Villa",
    description: "Luxury villa with mountain view and private yard",
    price: 250000,
    location: "Lakeside, Pokhara, Nepal",
    image: Sales2,
    beds: 4,
    baths: 3,
    area: "2800 sqft",
    type: "Villa",
    status: "For Sale",
  },
  {
    id: 3,
    name: "City Apartment",
    description: "Affordable apartment in prime city location",
    price: 80000,
    location: "Jawalakhel, Lalitpur, Nepal",
    image: Sales3,
    beds: 2,
    baths: 1,
    area: "900 sqft",
    type: "Apartment",
    status: "For Sale",
  },
  {
    id: 4,
    name: "Green Valley Home",
    description: "Peaceful house surrounded by greenery",
    price: 175000,
    location: "Bhaktapur, Nepal",
    image: Sales4,
    beds: 3,
    baths: 2,
    area: "1800 sqft",
    type: "House",
    status: "For Sale",
  },
];
