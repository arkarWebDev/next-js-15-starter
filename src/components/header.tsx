import Image from "next/image";
import Link from "next/link";
import React from "react";

function Header() {
  return (
    <nav className="flex items-center justify-between my-10">
      <Link href={"/"} className="text-2xl font-bold">
        Simple Blog
      </Link>
      <div>
        <Link
          href={"/posts"}
          className="cursor-pointer font-semibold underline"
        >
          posts
        </Link>
      </div>
    </nav>
  );
}

export default Header;
