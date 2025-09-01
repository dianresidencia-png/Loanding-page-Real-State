import { RiSearch2Line } from "react-icons/ri";

export const SearchButton = () => {
  return (
    <div className="flex items-center gap-4 border-[1px] rounded-lg px-4 py-2 bg-secondary text-white cursor-pointer hover:bg-secondary/80 transition-colors duration-300">
      <RiSearch2Line size={20} />
      <span>Buscar</span>
    </div>
  );
};
