import { Link, Outlet } from "react-router-dom"
import SideBar from "../Sidebar"
export default function Layout() {
    return (
        <>
            <SideBar />
            <Outlet />
        </>
    )
}