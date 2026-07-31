import { FiSun, FiMoon } from "react-icons/fi";

export default function ThemeToggle() {
  return (
    <button
      className="
      flex
      items-center
      gap-3

      rounded-full

      bg-[#171717]

      px-4
      py-2

      border
      border-white/10

      transition-all
      duration-300

      hover:border-red-500
      "
    >
      <FiSun className="text-gray-400 text-lg" />
      <FiMoon className="text-white text-lg" />
    </button>
  );
}