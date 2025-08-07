import clsx from "clsx";
import { useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import {
  TbLayoutSidebarLeftCollapseFilled,
  TbLayoutSidebarRightCollapseFilled,
} from "react-icons/tb";

interface NavbarProps {
  onToggleSidebar: () => void;
  isSidebarOpen: boolean;
}

export function Navbar({ onToggleSidebar, isSidebarOpen }: NavbarProps) {
  const navigate = useNavigate();

  const logout = () => {
    navigate("/login");
  };

  return (
    <nav
      className={clsx(
        "bg-sky-200 shadow-md p-4 w-full  flex items-center justify-between",
        "sticky top-0 z-50"
      )}
    >
      <div className="flex items-center gap-4">
        {isSidebarOpen ? (
          <TbLayoutSidebarLeftCollapseFilled
            onClick={onToggleSidebar}
            className="text-4xl cursor-pointer"
          />
        ) : (
          <TbLayoutSidebarRightCollapseFilled
            onClick={onToggleSidebar}
            className="text-4xl cursor-pointer"
          />
        )}
      </div>

      <Button onClick={logout}>Logout</Button>
    </nav>
  );
}
