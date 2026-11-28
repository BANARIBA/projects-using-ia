import { NavLink } from "react-router";
import type { MenuRoutesItem } from "../interfaces";

export interface Props {
  option: MenuRoutesItem;
}

export const SidebarMenuItem = ({ option }: Props) => {
  return (
    <NavLink
      to={option.to}
      key={option.to}
      className={({ isActive }) =>
        isActive
          ? "flex justify-center items-center bg-gray-800 rounded-md p-2 transition-colors"
          : "flex justify-center items-center hover:bg-gray-800 rounded-md p-2 transition-colors"
      }
    >
      <i className={`${option.icon} text-2xl mr-4 text-indigo-400`}></i>
      <div className="flex flex-col grow">
        <span className="text-white text-lg font-semibold ">
          {option.title}
        </span>
        <span className="text-gray-400 text-sm">{option.description}</span>
      </div>
    </NavLink>
  );
};
