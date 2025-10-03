import {
  IconHome,
  IconLeaf,
  IconHistory,
  IconRobot,
  IconBulb,
  IconSun,
  IconCamera,
  IconUsers,
  IconNews,
  IconCalendar,
} from "@tabler/icons-react";
import type { JSX } from "react";

export type SideNavItem = {
  title: string;
  path: string;
  icon?: JSX.Element;
};

export const SIDENAV_ITEMS: SideNavItem[] = [
  {
    title: "Dashboard",
    path: "/farmer/dashboard",
    icon: <IconHome size={28} />,
  },
  {
    title: "Predict Disease",
    path: "/farmer/predict",
    icon: <IconLeaf size={28} />,
  },
  {
    title: "Prediction History",
    path: "/farmer/history",
    icon: <IconHistory size={28} />,
  },
  {
    title: "Chatbot",
    path: "/farmer/chatbot",
    icon: <IconRobot size={28} />,
  },
  {
    title: "FAQ",
    path: "/farmer/faq",
    icon: <IconBulb size={28} />,
  },
  {
    title: "Weather & Crop Advisory",
    path: "/farmer/weather-advisory",
    icon: <IconSun size={28} />,
  },
  {
    title: "Disease Detection",
    path: "/farmer/disease-detection",
    icon: <IconCamera size={28} />,
  },
  {
    title: "Market Prices",
    path: "/farmer/market-prices",
    icon: <IconUsers size={28} />,
  },
  {
    title: "Agri News & Updates",
    path: "/farmer/agri-news",
    icon: <IconNews size={28} />,
  },
  {
    title: "Crop Calendar",
    path: "/farmer/crop-calendar",
    icon: <IconCalendar size={28} />,
  },
];
