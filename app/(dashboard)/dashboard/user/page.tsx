import Link from "next/link";
import React from "react";

const User = () => {
  const userList = [
    { id: 1, link: "/dashboard/user/1" },
    { id: 2, link: "/dashboard/user/2" },
    { id: 3, link: "/dashboard/user/3" },
    { id: 4, link: "/dashboard/user/4" },
    { id: 5, link: "/dashboard/user/5" },
    { id: 6, link: "/dashboard/user/6" },
  ];
  return (
    <div className="mx-auto mt-36">
      <h1 className="text-3xl font-semibold">Dashboard User</h1>

      <ul className="mt-10 flex  gap-4 p-6">
        {userList.map((u) => (
          <li key={u.id} className="px-4 py-2 bg-indigo-200  rounded-lg">
            <Link href={u.link}>User {u.id}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default User;
