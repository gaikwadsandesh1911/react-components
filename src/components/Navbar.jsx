import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  
  const NavLinks = [
    { name: "Home", href: "" },
    { name: "About", href: "" },
    { name: "Services", href: "" },
    { name: "Contact", href: "" },
  ];

  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-blue-900 text-white p-4">
      <div className="flex items-center justify-between">
        {/* logo */}
        <h1 className="text-2xl font-bold">React</h1>

        {/* desktop link */}
        <div className="hidden md:flex items-center gap-4">
          {NavLinks.map((link) => (
            <Link to={link.href} key={link.name}>
              {link.name}
            </Link>
          ))}
        </div>

        {/* desktop button */}
        <button className="hidden md:block bg-white text-blue-900 px-4 py-2 rounded-lg">
          Login
        </button>

        {/* mobile button */}
        <button className="md:hidden " onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* mobile navlinks */}

      {/* conditional rendering cant see animation, because we add and remove in DOM */}
      {/* {isOpen && (
        <div className="md:hidden flex flex-col gap-5 mt-4">
          {NavLinks.map((link) => (
            <Link to={link.href} key={link.name}>
              {link.name}
            </Link>
          ))}
          <button className="bg-white text-blue-900 px-4 py-2 rounded-lg">Login</button>
        </div>
      )} */}

      {/* 
          we want div is there in dom, we control its height according to content
      */}

      <div
        className={`grid md:hidden transition-all duration-200 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <div className="overflow-hidden">
          {NavLinks.map((link) => (
            <Link to={link.href} key={link.name} className="block px-4 py-3" onClick={()=>setIsOpen(false)}>
              {link.name}
            </Link>
          ))}
          <button className="bg-white text-blue-900 px-4 py-2 rounded-lg w-full">
            Login
          </button>
        </div>
      </div>
    </nav>
  );
}
