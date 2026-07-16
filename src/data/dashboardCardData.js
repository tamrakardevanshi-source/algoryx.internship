import {
  FaUsers,
  FaCartShopping,
  FaFolderOpen,
  FaMoneyBillTrendUp,
} from "react-icons/fa6";

export const DashboardItems = [
  {
    id: 1,
    title: "Users",
    value: "1,250",
    change: "+12%",
    icon: FaUsers,
  },
  {
    id: 2,
    title: "Revenue",
    value: "₹52,000",
    change: "+8%",
    icon: FaMoneyBillTrendUp,
  },
  {
    id: 3,
    title: "Orders",
    value: "325",
    change: "+15%",
    icon: FaCartShopping,
  },
  {
    id: 4,
    title: "Projects",
    value: "24",
    change: "+5%",
    icon: FaFolderOpen,
  },
];