import {
  FaHome,
  FaUsers,
  FaShoppingCart,
  FaFolderOpen,
  FaChartBar,
  FaCog,
} from "react-icons/fa";

export const sidebarItems = [
  {
    id: 1,
    title: "Dashboard",
    icon: FaHome,
    active: true,
  },
  {
    id: 2,
    title: "Users",
    icon: FaUsers,
    active: false,
  },
  {
    id: 3,
    title: "Orders",
    icon: FaShoppingCart,
    active: false,
  },
  {
    id: 4,
    title: "Projects",
    icon: FaFolderOpen,
    active: false,
  },
  {
    id: 5,
    title: "Analytics",
    icon: FaChartBar,
    active: false,
  },
  {
    id: 6,
    title: "Settings",
    icon: FaCog,
    active: false,
  },
];