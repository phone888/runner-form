import UserTable from "./components/user-table";
import { IoMdPersonAdd } from "react-icons/io";

export default function Users() {
  return (
    <>
      <div className="mb-5 justify-between items-center mt-2">
        <div>
          <h2 className="text-5xl font-semibold text-blue-500 text-center ">
            ຈັດການຜູ້ໃຊ້
          </h2>
        </div>
      </div>
      <div className="flex justify-end mb-3">
        <div className=" flex mr-4  gap-2 items-center border p-2 rounded-md bg-sky-400">
          <IoMdPersonAdd />
          ເພີ່ມຜູ້ໃຊ້
        </div>
      </div>
      <UserTable />
    </>
  );
}
