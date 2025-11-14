import React from "react";
import { Outlet } from "react-router-dom";

import AppHeader from "../components/AppHeader";
import AppNavbar from "../components/AppNavbar";
import AppFooter from "../components/AppFooter";


export const AppLayout = ({products, carts, setToken, setRole}) => {
  return (
    <div className="app-container">
      <AppHeader />
      <AppNavbar
        products={products}
        carts={carts}
        setToken={setToken}
        setRole={setRole}
      />
      <main>
        <div>
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default AppLayout;