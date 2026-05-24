import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  createColumnHelper,
  flexRender,
  useReactTable,
  getCoreRowModel,
} from "@tanstack/react-table";
import {
  Plus,
  ArrowUpDown,
  Trash,
  AtSign,
  User,
  Notebook,
  MapPinHouse,
  AwardIcon,
} from "lucide-react";
import { Link } from "react-router-dom";

const BasicTable = () => {
  const [data, setData] = useState([]);

  const getAllUsers = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/users");
      setData(res.data);
    } catch (error) {
      console.log("Error:", error);
    }
  };

  useEffect(() => {
    getAllUsers();
  }, []);

  const columnHelper = createColumnHelper();

  const columns = [
    columnHelper.accessor("name", {
      header: () => (
        <span className="flex items-center gap-2">
          <User />
          Name
          <ArrowUpDown size={16} />
        </span>
      ),
      cell: (info) => info.getValue(),
    }),

    columnHelper.accessor("email", {
      header: () => (
        <span className="flex items-center gap-2">
          <AtSign size={16} />
          Email
          <ArrowUpDown size={16} />
        </span>
      ),
      cell: (info) => info.getValue(),
    }),

    columnHelper.accessor("address", {
      header: () => (
        <span className="flex items-center gap-2">
          <MapPinHouse size={16} />
          Address
          <ArrowUpDown size={16} />
        </span>
      ),
      cell: (info) => info.getValue(),
    }),

    columnHelper.display({
      header: "Actions",
      cell: ({ row }) => {
        const rowData = row.original;
        return (
          <span className="flex items-center gap-3">
            <Link to={`/updateUser/${rowData._id}`}>
              <button className="flex items-center gap-2 text-[16px] leading-[26px] font-normal text-white bg-p1 px-3 py-2 rounded-[4px]">
                Update
                <Trash size={16} />
              </button>
            </Link>
            <button
              className="flex items-center gap-2 text-[16px] leading-[26px] font-normal text-white bg-p1 px-3 py-2 rounded-[4px]"
              onClick={() => deleteUser(rowData._id)}
            >
              Delete
              <Notebook size={16} />
            </button>
          </span>
        );
      },
    }),
  ];

  const deleteUser = async (userId) => {
    try {
      await axios.delete(`http://localhost:4000/api/delete/user/${userId}`);

      const updatedData = data.filter((user) => {
        return user._id !== userId;
      });

      setData(updatedData);
    } catch (error) {
      console.log("Error:", error);
    }
  };

  const table = useReactTable({
    columns,
    data,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="container">
      <div className="main-container">
        <Link to="/createUser">
          <button className="inline-flex items-center px-3 py-2 bg-s1 rounded-[6px] gap-3">
            <Plus size={16} />
            Add Item
          </button>
        </Link>
        <table className="bg-white ">
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th key={header.id} className="th">
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext(),
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id} className="nth-[even]:bg-s1">
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="td">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BasicTable;
