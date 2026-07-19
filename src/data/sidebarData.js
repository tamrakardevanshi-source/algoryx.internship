import {
  FaHome,
  FaShoppingCart,
  FaBell,
  FaUser,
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
    title: "Orders",
    icon: FaShoppingCart,
    active: false,
  },
  {
    id: 3,
    title: "Notifications",
    icon: FaBell,
    active: false,
  },
  {
    id: 4,
    title: "Profile",
    icon: FaUser,
    active: false,
  },
];