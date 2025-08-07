import clsx from "clsx";
import logo from "../assets/react.svg";
import { FaHotel, FaRunning, FaUserSecret } from "react-icons/fa";
import { GrLanguage} from "react-icons/gr"
import { Link } from "react-router-dom";

interface SidebarProps {
  isOpen: boolean;
}

export function Sidebar({ isOpen }: SidebarProps) {
  return (
    <aside
      className={clsx(
        "bg-sky-200  text-shadow-gray-950 p-6 flex flex-col items-center transition-width duration-300",
        isOpen ? "w-60" : "w-15"
      )}
    >
      <div className="logo mb-8">
        <img
          src={logo}
          alt="logo"
          className={clsx("transition-all", isOpen ? "w-18 h-18" : "w-10 h-10")}
        />

        <nav className="flex flex-col gap-4 w-full">
          <Link
            to="/dashboard/users"
            className="group flex items-center   mt-12 gap-2 p-2 rounded-lg hover:bg-sky-600 transition-colors"
          >
            <FaUserSecret className="w-6 h-6  text-gray-900 " />
            {isOpen && <span className="  text-gray-900">Users</span>}
          </Link>
          
          <Link
            to="/dashboard/traveling"
            className="group flex items-center  gap-2 p-2 rounded-lg hover:bg-sky-600 transition-colors"
          >
            <GrLanguage className="w-6 h-6  text-gray-900 " />
            {isOpen && <span className="  text-gray-900">Setting</span>}
          </Link>
          <Link
            to="/dashboard/hotels"
            className="group flex items-center  gap-2 p-2 rounded-lg hover:bg-sky-600 transition-colors"
          >
            <FaHotel className="w-6 h-6  text-gray-900 " />
            {isOpen && <span className="  text-gray-900">Hotels</span>}
          </Link>
          <Link
            to="/dashboard/running"
            className="group flex items-center  gap-2 p-2 rounded-lg hover:bg-sky-600 transition-colors"
          >
            
            <FaRunning className="w-6 h-6  text-gray-900 " />
            {isOpen && <span className="  text-gray-900">Running</span>}
          </Link>
        </nav>
      </div>
    </aside>
  );
}
