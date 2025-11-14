import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

export default function AppNavbar({ products = [], carts = [], setToken, setRole }) {
  const navigate = useNavigate();
  const navItems = [
    { to: "/", label: "Home", color: "primary", activeColor: "#0d6efd" },
    {
      to: "/calculator",
      label: "Calculator",
      color: "success",
      activeColor: "#198754",
    },
    {
      to: "/animation",
      label: "Animation",
      color: "warning",
      activeColor: "#fd7e14",
    },
    {
      to: "/components",
      label: "Components",
      color: "info",
      activeColor: "#0dcaf0",
    },
    { to: "/todos", label: "Todo", color: "danger", activeColor: "#dc3545" },
    {
      to: "/products",
      label: "Products",
      color: "secondary",
      activeColor: "#6c757d",
      count: products.length,
      showBadge: true,
    },
    {
      to: "/carts",
      label: "Carts",
      color: "dark",
      activeColor: "#212529",
      count: carts.length,
      isCart: true,
    },
  ];

  const handleLogout = () => {
  if (confirm("คุณต้องการออกจากระบบหรือไม่?")) {
    setToken(""); 
    setRole("");  
    navigate("/");
  }
};

  return (
    <nav>
      <div
        className="container"
        style={{ display: "flex", alignItems: "center", gap: "10px" }}
      >
        {navItems.map((item, i) => (
          <NavLink
            key={i}
            to={item.to}
            className={({ isActive }) =>
              `btn fw-semibold px-3 ${
                isActive ? `btn-${item.color}` : `btn-outline-${item.color}`
              }`
            }
            style={({ isActive }) => ({
              minWidth: "110px",
              height: "38px",
              transition: "all 0.2s ease-in-out",
              backgroundColor: isActive
                ? item.activeColor
                : "rgba(255, 255, 255, 0.9)",
              borderColor: isActive ? item.activeColor : item.activeColor,
              color: isActive ? "white" : item.activeColor,
              fontWeight: isActive ? "bold" : "600",
              transform: isActive ? "translateY(-1px)" : "none",
              boxShadow: isActive ? `0 4px 8px ${item.activeColor}40` : "none",
              position: item.isCart ? "relative" : "static",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "6px",
              textDecoration: "none",
            })}
          >
            {({ isActive }) => (
              <>
                <span>{item.label}</span>

                {/* Regular Badge for Products */}
                {item.showBadge && item.count > 0 && (
                  <span
                    className="badge rounded-pill"
                    style={{
                      backgroundColor: isActive
                        ? "rgba(255,255,255,0.4)"
                        : item.activeColor,
                      color: "white",
                      fontSize: "0.7rem",
                      fontWeight: "bold",
                      minWidth: "20px",
                      height: "20px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {item.count}
                  </span>
                )}

                {/* Cart Badge with 9+ limit */}
                {item.isCart && item.count > 0 && (
                  <span
                    className="position-absolute badge rounded-pill bg-danger"
                    style={{
                      top: "-8px",
                      right: "-8px",
                      fontSize: "0.65rem",
                      fontWeight: "bold",
                      minWidth: "18px",
                      height: "18px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      zIndex: 5,
                    }}
                  >
                    {item.count > 9 ? "9+" : item.count}
                  </span>
                )}
              </>
            )}
          </NavLink>
        ))}

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="btn btn-outline-danger fw-semibold px-3"
          style={{
            minWidth: "110px",
            height: "38px",
            transition: "all 0.2s ease-in-out",
            backgroundColor: "rgba(255, 255, 255, 0.9)",
            borderColor: "#dc3545",
            color: "#dc3545",
            fontWeight: "600",
            marginLeft: "15px",
          }}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = "#dc3545";
            e.target.style.color = "white";
            e.target.style.transform = "translateY(-1px)";
            e.target.style.boxShadow = "0 4px 8px #dc354540";
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = "rgba(255, 255, 255, 0.9)";
            e.target.style.color = "#dc3545";
            e.target.style.transform = "none";
            e.target.style.boxShadow = "none";
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
