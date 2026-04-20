//import node modules libraries
import { v4 as uuid } from "uuid";
import {
  BsGrid,
  BsCalendar,
  BsChat,
  BsBook,
  BsCashCoin,
  BsPeople,
  BsTrophy,
  BsPerson,
} from "react-icons/bs";

//import custom type
import { MenuItemType } from "types/menuTypes";

export const DashboardMenu: MenuItemType[] = [
  {
    id: uuid(),
    title: "Dashboard",
    link: "/",
    icon: <BsGrid size={18} strokeWidth={1.5} />,
  },
  {
    id: uuid(),
    title: "Shift Schedule",
    link: "/shifts",
    icon: <BsCalendar size={18} strokeWidth={1.5} />,
  },
  {
    id: uuid(),
    title: "Incoming Leads",
    link: "/leads",
    icon: <BsChat size={18} strokeWidth={1.5} />,
  },
  {
    id: uuid(),
    title: "Study First",
    link: "/learning",
    icon: <BsBook size={18} strokeWidth={1.5} />,
  },

  {
    id: uuid(),
    title: "Pages",
    grouptitle: true,
  },
  {
    id: uuid(),
    title: "Pages",
    icon: <BsCashCoin size={18} strokeWidth={1.5} />,
    children: [
      { id: uuid(), name: "Maintenance", link: "maintenance" },
      { id: uuid(), name: "404 Error", link: "not-found" },
    ],
  },
];
