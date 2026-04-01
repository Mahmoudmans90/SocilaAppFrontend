import React from "react";
import {
  Navbar,
  NavbarBrand,
  NavbarMenuToggle,
  NavbarMenuItem,
  NavbarMenu,
  NavbarContent,
  NavbarItem,
  Dropdown,
  DropdownTrigger,
  Avatar,
  DropdownItem,
  DropdownMenu,
} from "@heroui/react";
import { useNavigate } from "react-router-dom";

import AcmeLogo from "../UtilsComponents/Logo";
import { Link } from "react-router-dom";
import { AuthContext } from "../AuthContext/AuthContext";
import { useContext } from "react";
import { refreshtokenapi } from "../Apis/refreshtoken.api";
export default function Header() {
  const { getLoginInfo, logout, IsloggedIn } = useContext(AuthContext);
  console.log(IsloggedIn());
  const navigate = useNavigate();

  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const menuItems = ["Profile", "Posts", "Home", "Log Out"];

  return (
    <Navbar
      className="bg-slate-950/80 backdrop-blur-md border-b border-slate-800 text-white"
      isMenuOpen={isMenuOpen}
      onMenuOpenChange={setIsMenuOpen}
    >
      <NavbarContent className="sm:hidden" justify="start">
        <NavbarMenuToggle
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        />
      </NavbarContent>

      <NavbarContent className="sm:hidden pr-3" justify="center">
        <NavbarBrand>
          <AcmeLogo />
          <p className="font-bold text-inherit">Blog App</p>
        </NavbarBrand>
      </NavbarContent>

      <NavbarContent className="hidden sm:flex gap-4" justify="center">
        <NavbarBrand>
          <AcmeLogo />
          <p className="font-bold text-inherit">Blog App</p>
        </NavbarBrand>
        <NavbarItem>
          <Link color="foreground" to="/profile">
            My Posts
          </Link>
        </NavbarItem>
        <NavbarItem className="">
          <Link aria-current="page" to="/posts">
            Posts
          </Link>
        </NavbarItem>
      </NavbarContent>
      {IsloggedIn() ? (
        <>
          {" "}
          <Dropdown placement="bottom-end">
            <DropdownTrigger>
              <Avatar
                isBordered
                as="button"
                className="transition-transform"
                color="secondary"
                name="Jason Hughes"
                size="sm"
                src={
                  getLoginInfo().userInfo.profile_pic
                    ? "http://localhost:3000/" +
                      getLoginInfo().userInfo.profile_pic
                    : "https://plus.unsplash.com/premium_photo-1689977927774-401b12d137d6?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bWFuJTIwYmVhcmR8ZW58MHx8MHx8fDA%3D"
                }
              />
            </DropdownTrigger>
            <DropdownMenu aria-label="Profile Actions" variant="flat">
              <DropdownItem key="profile" className="h-14 gap-2">
                <p className="font-semibold">Signed in as</p>
                <p className="font-semibold">{getLoginInfo().userInfo.email}</p>
              </DropdownItem>

              <DropdownItem
                key="profile"
                onClick={() => {
                  navigate("/profile-data");
                }}
                color="danger"
              >
                My Profile
              </DropdownItem>
              <DropdownItem
                key="profile"
                onClick={() => {
                  refreshtokenapi();
                }}
                color="danger"
              >
                RefreshToken
              </DropdownItem>
              <DropdownItem
                key="logout"
                onClick={() => {
                  logout();
                  navigate("/login");
                }}
                color="danger"
              >
                Log Out
              </DropdownItem>
            </DropdownMenu>
          </Dropdown>
        </>
      ) : (
        <>
          {" "}
          <NavbarContent justify="end">
            <NavbarItem className="hidden lg:flex">
              <Link to="/login">Login</Link>
            </NavbarItem>
            <NavbarItem>
              <Link color="warning" to="register" variant="flat">
                Sign Up
              </Link>
            </NavbarItem>
          </NavbarContent>
        </>
      )}

      <NavbarMenu>
        {menuItems.map((item, index) => (
          <NavbarMenuItem key={`${item}-${index}`}>
            <Link
              className="w-full"
              color={
                index === 2
                  ? "warning"
                  : index === menuItems.length - 1
                    ? "danger"
                    : "foreground"
              }
              to="#"
              size="lg"
            >
              {item}
            </Link>
          </NavbarMenuItem>
        ))}
      </NavbarMenu>
    </Navbar>
  );
}
