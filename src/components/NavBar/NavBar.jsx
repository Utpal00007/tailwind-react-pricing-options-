import { Menu, X } from "lucide-react";
import Link from "./Link";
import { useState } from "react";

const navigationData = [
  {
    id: 1,
    name: "Home",
    path: "/",
  },
  {
    id: 2,
    name: "Dashboard",
    path: "/dashboard",
  },
  {
    id: 3,
    name: "Tickets",
    path: "/tickets",
  },
  {
    id: 4,
    name: "Customers",
    path: "/customers",
  },
  {
    id: 5,
    name: "Settings",
    path: "/settings",
  },
];

const links = navigationData.map((route) => (
  <Link key={route.id} route={route} />
));

const NavBar = () => {
  const [open, setOpen] = useState(false);
  return (
    <nav className="flex justify-between items-center  mx-10 my-5">
      <span className="flex   gap-3" onClick={() => setOpen(!open)}>
        {open ? (
          <X className="md:hidden"></X>
        ) : (
          <Menu className="md:hidden"></Menu>
        )}
        <ul
          className={`md:hidden absolute duration-1000 ${open ? "top-16" : "-top-60"} bg-amber-200  p-3 pl-8 rounded-md space-y-2`}
        >
          {links}
        </ul>
        <h3>My NavBar</h3>
      </span>
      <ul className="md:flex hidden">{links}</ul>
      {/* <ul className="flex">
        <li className="mr-10">
          <a href="/Home">Home</a>
        </li>
        <li className="mr-10">
          <a href="/About">About</a>
        </li>
        <li className="mr-10">
          <a href="/Blog">Blog</a>
        </li>
      </ul> */}

      <button className="bg-amber-200 hover:bg-blue-300 px-8 py-2 rounded-md text-white">
        Sign Up
      </button>
    </nav>
  );
};

export default NavBar;
