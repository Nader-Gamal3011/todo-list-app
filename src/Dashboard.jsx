    import "./index.css";
    import { useState } from "react";
    import { Link, Outlet } from "react-router-dom";
    import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
    import {
    faListCheck,
    faCheckCircle,
    faCircleXmark,
    faChartBar,
    faBars,
    } from "@fortawesome/free-solid-svg-icons";

    const Dashboard = () => {
    const [activeItem, setActiveItem] = useState("");
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const menuItems = [
        { key: "", label: "كل المهام", icon: faListCheck },
        { key: "done", label: "المهام المنجزة", icon: faCheckCircle },
        { key: "notdone", label: "المهام غير المنجزة", icon: faCircleXmark },
        { key: "stats", label: "الإحصائيات", icon: faChartBar },
    ];

    const menuItemsList = menuItems.map((item) => (
        <li
        key={item.key}
        className={activeItem === item.key ? "active" : ""}
        onClick={() => {
            setActiveItem(item.key);
            setIsSidebarOpen(false); 
        }}
        >
        <Link to={`/${item.key}`}>
            <FontAwesomeIcon icon={item.icon} className="icon" />
            {item.label}
        </Link>
        </li>
    ));

    return (
        <div className="dashboard" dir="rtl">
        <aside className={`sidebar ${!isSidebarOpen ? "hidden" : ""}`}>
            <h2 className="logo">مهماتي</h2>
            <ul className="menu">{menuItemsList}</ul>
        </aside>

        {/* Toggle Button for Mobile */}
        <button
            className="sidebar-toggle"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        >
            <FontAwesomeIcon icon={faBars} />
        </button>

        <main className="main">
            <Outlet />
        </main>
        </div>
    );
    };

    export default Dashboard;