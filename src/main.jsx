// import { StrictMode } from "react";
// import { createRoot } from "react-dom/client";
// import "./index.css";
// import App from "./App.jsx";
// import { BrowserRouter } from "react-router-dom";
// import { FavoriteProvider } from "./Context/FavoritesContext.jsx";
// import { CartProvider } from "./Context/CartContext.jsx";
// import { AuthProvider } from "./Context/AuthContext.jsx";

// createRoot(document.getElementById("root")).render(
//   <BrowserRouter>
//     <AuthProvider>
//       <FavoriteProvider>
//         <CartProvider>
//           <App />
//         </CartProvider>
//       </FavoriteProvider>
//     </AuthProvider>
//   </BrowserRouter>
// );


import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";

import { AuthProvider } from "./Context/AuthContext.jsx";
import { FavoriteProvider } from "./Context/FavoritesContext.jsx";
import { CartProvider } from "./Context/CartContext.jsx";

createRoot(document.getElementById("root")).render(
  // <StrictMode>  ❌ شيله مؤقتًا أثناء التطوير
    <BrowserRouter>
      <AuthProvider>
        <FavoriteProvider>
          <CartProvider>
            <App />
          </CartProvider>
        </FavoriteProvider>
      </AuthProvider>
    </BrowserRouter>
  // </StrictMode>
);