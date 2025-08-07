import { useEffect, useMemo, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeaderCell,
  TableRow,
} from "../../../components/ui/table";
import { Input } from "../../../components/ui/input";
import { FiEdit, FiTrash2 } from "react-icons/fi";

interface User {
  id: number;
  username: string;
  email: string;
}

const initialUsers: User[] = [
  { id: 1, username: "john", email: "john@example.com" },
  { id: 2, username: "jen", email: "jen@example.com" },
  { id: 3, username: "phone", email: "phone@example.com" },
  { id: 4, username: "john", email: "john@example.com" },
  { id: 5, username: "jenny", email: "jenny@example.com" },
  { id: 6, username: "AAA", email: "aaa@example.com" },
  { id: 7, username: "BBB", email: "bbb@example.com" },
  { id: 8, username: "CCC", email: "ccc@example.com" },
  { id: 9, username: "DDD", email: "ddd@example.com" },
  { id: 10, username: "EEE", email: "eee@example.com" },
  { id: 11, username: "SSS", email: "sss@example.com" },
  { id: 12, username: "SSS", email: "sss@example.com" },
  { id: 13, username: "SSS", email: "sss@example.com" },
];

const ITEMS_PER_PAGE = 10;

export default function TableUsers() {
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedTerm, setDebouncedTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  // Debounce search term
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedTerm(searchTerm);
      setCurrentPage(1); // reset page to 1 on search term change
    }, 600);
    return () => clearTimeout(handler);
  }, [searchTerm]);

  // กรองข้อมูลตามคำค้นหา
  const filteredUsers = useMemo(() => {
    if (!debouncedTerm) return initialUsers;
    const lowerSearch = debouncedTerm.toLowerCase();
    return initialUsers.filter(
      (user) =>
        user.username.toLowerCase().includes(lowerSearch) ||
        user.email.toLowerCase().includes(lowerSearch)
    );
  }, [debouncedTerm]);

  // คำนวณข้อมูลสำหรับหน้าปัจจุบัน
  const paginatedUsers = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredUsers.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [currentPage, filteredUsers]);

  // คำนวณจำนวนหน้าทั้งหมด
  const totalPages = Math.ceil(filteredUsers.length / ITEMS_PER_PAGE);

  // ฟังก์ชันเปลี่ยนหน้า
  const goToPage = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  return (
    <>
      <div className="mb-4 flex justify-end">
        <Input
          type="text"
          placeholder="ຄົ້ນຫາ username ຫຼື email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border-gray-300 rounded max-w-[15rem] mr-4"
        />
      </div>

      <Table>
        <TableHead>
          <TableRow>
            <TableHeaderCell>ID</TableHeaderCell>
            <TableHeaderCell>Username</TableHeaderCell>
            <TableHeaderCell>Email</TableHeaderCell>
            <TableHeaderCell className="w-16 text-center">
              Actions
            </TableHeaderCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {paginatedUsers.length === 0 ? (
            <TableRow>
              <TableCell colSpan={4} className="text-center">
                ບໍ່ພົບຂໍ້ມູນທີ່ຄົ້ນຫາ
              </TableCell>
            </TableRow>
          ) : (
            paginatedUsers.map((user) => (
              <TableRow key={user.id}>
                <TableCell>{user.id}</TableCell>
                <TableCell>{user.username}</TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell className="w-24 text-center">
                  <div className="flex justify-center gap-2">
                    <button
                      className="text-blue-600 hover:text-blue-800"
                      title="ແກ້ໄຂ"
                    >
                      <FiEdit />
                    </button>
                    <button
                      className="text-red-600 hover:text-red-800"
                      title="ລຶບ"
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

      {/* Pagination Controls */}
      <div className="mt-4 flex justify-center items-center gap-2">
        <button
          onClick={() => goToPage(currentPage - 1)}
          disabled={currentPage === 1}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          ก่อนหน้า
        </button>

        {[...Array(totalPages)].map((_, i) => {
          const pageNum = i + 1;
          return (
            <button
              key={pageNum}
              onClick={() => goToPage(pageNum)}
              className={`px-3 py-1 border rounded ${
                currentPage === pageNum ? "bg-blue-500 text-white" : ""
              }`}
            >
              {pageNum}
            </button>
          );
        })}

        <button
          onClick={() => goToPage(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          ถัดไป
        </button>
      </div>
    </>
  );
}
