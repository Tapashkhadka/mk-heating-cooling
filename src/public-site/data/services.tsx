import { Thermometer, Snowflake, Wind, Globe, Droplets, Wrench } from "lucide-react";

export const SERVICES = [
  {
    id: "heating",
    title: "Heating Systems",
    description:
      "Furnace and boiler installation, repair, and replacement. Stay warm all winter with reliable, energy-efficient heating.",
    icon: <Thermometer className="w-6 h-6" />,
    category: "Heating",
    image:
      "https://images.unsplash.com/photo-1581094288338-2314dddb7ecb?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "cooling",
    title: "Air Conditioning",
    description:
      "Central AC installation, repair, and tune-ups. Beat the heat with high-efficiency cooling systems.",
    icon: <Snowflake className="w-6 h-6" />,
    category: "Cooling",
    image:
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "minisplit",
    title: "Ductless Mini-Splits",
    description:
      "Flexible, zone-controlled comfort without ductwork. Perfect for additions, garages, and older homes.",
    icon: <Wind className="w-6 h-6" />,
    category: "Cooling",
    image:
      "https://images.unsplash.com/photo-1631545806609-35d4ae440431?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "geothermal",
    title: "Geothermal Systems",
    description:
      "Harness the earth's natural energy for ultra-efficient heating and cooling. Lower bills, smaller footprint.",
    icon: <Globe className="w-6 h-6" />,
    category: "Heating",
    image:
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "water-heater",
    title: "Water Heaters",
    description:
      "Tank and tankless water heater installation and service. Hot water on demand, every time.",
    icon: <Droplets className="w-6 h-6" />,
    category: "Maintenance",
    image:
      "https://images.unsplash.com/photo-1620626011761-9963d7521476?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "maintenance",
    title: "Maintenance Plans",
    description:
      "Preventive tune-ups that extend system life, reduce breakdowns, and keep your warranty valid.",
    icon: <Wrench className="w-6 h-6" />,
    category: "Maintenance",
    image:
      "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=800",
  },
];
