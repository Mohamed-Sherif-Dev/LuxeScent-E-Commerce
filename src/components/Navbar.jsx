

// import { useState } from "react";
// import { Link, NavLink , useLocation } from "react-router-dom";
// import {
//   FiHeart,
//   FiUser,
//   FiShoppingCart,
//   FiMenu,
//   FiX,
// } from "react-icons/fi";
// import { useFavorites } from "../Context/FavoritesContext";
// import { useCart } from "../Context/CartContext";
// import { useAuth } from "../Context/AuthContext"; // مهم جداً

// const Navbar = () => {
//   const [open, setOpen] = useState(false);

//   const { favorites } = useFavorites();
//   const { totalQty } = useCart();
//   const { user } = useAuth(); // 👈 هل المستخدم داخل ولا لأ ؟
//   const location = useLocation();


//   // Hide navbar inside dashboard
//   if(location.pathname.startsWith('/dashboard')) {
//     return null
//   }
//   const navItems = [
//     { name: "Home", path: "/" },
//     { name: "Collections", path: "/collections" },
//     { name: "Blog", path: "/blog" },
//     { name: "About Us", path: "/about" },
//     { name: "Contact Us", path: "/contact" },
//   ];

//   return (
//     <nav className="fixed top-0 left-0 w-full z-50 bg-black/30 backdrop-blur-xl border-b border-white/10">
//       <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

//         {/* LOGO */}
//         <Link
//           to="/"
//           className='text-2xl font-bold tracking-wider text-white font-["Playfair_Display"]'
//         >
//           LUXE SCENT
//         </Link>

//         {/* Desktop Menu */}
//         <ul className="hidden md:flex items-center gap-10">
//           {navItems.map((item) => (
//             <li key={item.name}>
//               <NavLink
//                 to={item.path}
//                 className={({ isActive }) =>
//                   `text-xl transition font-semibold tracking-wide ${
//                     isActive ? "text-yellow-400" : "text-gray-100"
//                   } hover:text-yellow-400`
//                 }
//               >
//                 {item.name}
//               </NavLink>
//             </li>
//           ))}
//         </ul>

//         {/* Desktop Right Icons */}
//         <div className="hidden md:flex items-center gap-6 text-xl text-gray-300">

//           {/* لو المستخدم داخل */}
//           {user ? (
//             <>
//               {/* Favorites */}
//               <NavLink
//                 to="/favorites"
//                 className="hover:text-yellow-400 transition relative"
//               >
//                 <FiHeart />
//                 {favorites.length > 0 && (
//                   <span className="absolute -top-2 -right-3 bg-yellow-400 text-black text-xs w-5 h-5 rounded-full flex items-center justify-center font-semibold">
//                     {favorites.length}
//                   </span>
//                 )}
//               </NavLink>

//               {/* Cart */}
//               <NavLink
//                 to="/cart"
//                 className="hover:text-yellow-400 transition relative"
//               >
//                 <FiShoppingCart size={25} />
//                 <span className="absolute -top-2 -right-3 bg-yellow-400 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-semibold">
//                   {totalQty}
//                 </span>
//               </NavLink>

//               {/* Profile */}
//               <NavLink
//                 to="/profile"
//                 className="hover:text-yellow-400 transition"
//               >
//                 <FiUser />
//               </NavLink>
//             </>
//           ) : (
//             // لو مش داخل → Login فقط
//             <NavLink
//               to="/login"
//               className="hover:text-yellow-400 transition text-lg font-semibold"
//             >
//               Login
//             </NavLink>
//           )}
//         </div>

//         {/* MOBILE MENU BUTTON */}
//         <div
//           className="md:hidden text-gray-300 text-2xl"
//           onClick={() => setOpen(!open)}
//         >
//           {open ? <FiX /> : <FiMenu />}
//         </div>
//       </div>

//       {/* MOBILE MENU */}
//       {open && (
//         <div className="md:hidden bg-black/70 backdrop-blur-xl border-t border-white/10 p-6">
//           <ul className="flex flex-col items-center gap-6 text-white text-xl">

//             {navItems.map((item) => (
//               <NavLink
//                 key={item.name}
//                 to={item.path}
//                 onClick={() => setOpen(false)}
//                 className="hover:text-yellow-400 transition"
//               >
//                 {item.name}
//               </NavLink>
//             ))}

//             {/* Mobile Icons */}
//             <div className="flex items-center gap-6 text-3xl mt-4">

//               {user ? (
//                 <>
//                   {/* Favorites */}
//                   <NavLink
//                     to="/favorites"
//                     className="hover:text-yellow-400 transition"
//                     onClick={() => setOpen(false)}
//                   >
//                     <FiHeart />
//                   </NavLink>

//                   {/* Cart */}
//                   <NavLink
//                     to="/cart"
//                     className="hover:text-yellow-400 transition relative"
//                     onClick={() => setOpen(false)}
//                   >
//                     <FiShoppingCart size={30} />
//                     <span className="absolute -top-2 -right-3 bg-yellow-400 text-black text-xs w-5 h-5 rounded-full flex items-center justify-center font-semibold">
//                       {totalQty}
//                     </span>
//                   </NavLink>

//                   {/* Profile */}
//                   <NavLink
//                     to="/profile"
//                     className="hover:text-yellow-400 transition"
//                     onClick={() => setOpen(false)}
//                   >
//                     <FiUser />
//                   </NavLink>
//                 </>
//               ) : (
//                 <NavLink
//                   to="/login"
//                   className="hover:text-yellow-400 transition text-xl font-semibold"
//                   onClick={() => setOpen(false)}
//                 >
//                   Login
//                 </NavLink>
//               )}
//             </div>
//           </ul>
//         </div>
//       )}
//     </nav>
//   );
// };

// export default Navbar;


import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  FiHeart,
  FiUser,
  FiShoppingCart,
  FiMenu,
  FiX,
} from "react-icons/fi";

import { useFavorites } from "../Context/FavoritesContext";
import { useCart } from "../Context/CartContext";
import { useAuth } from "../Context/AuthContext"; // مهم جداً

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const { favorites } = useFavorites();
  const { totalQty } = useCart();
  const { user, profile } = useAuth(); // 👈 هنا اضفنا profile
  const location = useLocation();

  // Hide navbar inside dashboard
  if (location.pathname.startsWith("/dashboard")) {
    return null;
  }

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Collections", path: "/collections" },
    { name: "Blog", path: "/blog" },
    { name: "About Us", path: "/about" },
    { name: "Contact Us", path: "/contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/30 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* LOGO */}
        <Link
          to="/"
          className='text-2xl font-bold tracking-wider text-white font-["Playfair_Display"]'
        >
          LUXE SCENT
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-10">
          {navItems.map((item) => (
            <li key={item.name}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `text-xl transition font-semibold tracking-wide ${
                    isActive ? "text-yellow-400" : "text-gray-100"
                  } hover:text-yellow-400`
                }
              >
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Desktop Right Icons */}
        <div className="hidden md:flex items-center gap-6 text-xl text-gray-300">
          {user ? (
            <>
              {/* Favorites */}
              <NavLink
                to="/favorites"
                className="hover:text-yellow-400 transition relative"
              >
                <FiHeart />
                {favorites.length > 0 && (
                  <span className="absolute -top-2 -right-3 bg-yellow-400 text-black text-xs w-5 h-5 rounded-full flex items-center justify-center font-semibold">
                    {favorites.length}
                  </span>
                )}
              </NavLink>

              {/* Cart */}
              <NavLink
                to="/cart"
                className="hover:text-yellow-400 transition relative"
              >
                <FiShoppingCart size={25} />
                <span className="absolute -top-2 -right-3 bg-yellow-400 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-semibold">
                  {totalQty}
                </span>
              </NavLink>

              {/* Profile */}
              <NavLink
                to="/profile"
                className="hover:text-yellow-400 transition"
              >
                <FiUser />
              </NavLink>

              {/* ⭐ Dashboard Button (Admin Only) */}
              {profile?.role === "admin" && (
                <NavLink
                  to="/dashboard"
                  className="hover:text-yellow-400 transition text-lg font-semibold"
                >
                  Dashboard
                </NavLink>
              )}
            </>
          ) : (
            <NavLink
              to="/login"
              className="hover:text-yellow-400 transition text-lg font-semibold"
            >
              Login
            </NavLink>
          )}
        </div>

        {/* MOBILE MENU BUTTON */}
        <div
          className="md:hidden text-gray-300 text-2xl"
          onClick={() => setOpen(!open)}
        >
          {open ? <FiX /> : <FiMenu />}
        </div>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden bg-black/70 backdrop-blur-xl border-t border-white/10 p-6">
          <ul className="flex flex-col items-center gap-6 text-white text-xl">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={() => setOpen(false)}
                className="hover:text-yellow-400 transition"
              >
                {item.name}
              </NavLink>
            ))}

            {/* Mobile Icons */}
            <div className="flex flex-col items-center gap-6 text-3xl mt-4">
              {user ? (
                <>
                  {/* Favorites */}
                  <NavLink
                    to="/favorites"
                    className="hover:text-yellow-400 transition"
                    onClick={() => setOpen(false)}
                  >
                    <FiHeart />
                  </NavLink>

                  {/* Cart */}
                  <NavLink
                    to="/cart"
                    className="hover:text-yellow-400 transition relative"
                    onClick={() => setOpen(false)}
                  >
                    <FiShoppingCart size={30} />
                    <span className="absolute -top-2 -right-3 bg-yellow-400 text-black text-xs w-5 h-5 rounded-full flex items-center justify-center font-semibold">
                      {totalQty}
                    </span>
                  </NavLink>

                  {/* Profile */}
                  <NavLink
                    to="/profile"
                    className="hover:text-yellow-400 transition"
                    onClick={() => setOpen(false)}
                  >
                    <FiUser />
                  </NavLink>

                  {/* ⭐ Dashboard (Mobile) */}
                  {profile?.role === "admin" && (
                    <NavLink
                      to="/dashboard"
                      className="hover:text-yellow-400 transition text-xl font-semibold"
                      onClick={() => setOpen(false)}
                    >
                      Dashboard
                    </NavLink>
                  )}
                </>
              ) : (
                <NavLink
                  to="/login"
                  className="hover:text-yellow-400 transition text-xl font-semibold"
                  onClick={() => setOpen(false)}
                >
                  Login
                </NavLink>
              )}
            </div>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;