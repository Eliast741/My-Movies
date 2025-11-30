import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import MenuIcon from "@mui/icons-material/Menu";
import Container from "@mui/material/Container";
import Avatar from "@mui/material/Avatar";
import Tooltip from "@mui/material/Tooltip";
import MenuItem from "@mui/material/MenuItem";
import { createTheme, ThemeProvider } from "@mui/material/styles";

import React from "react";
import { NavLink } from "react-router";

export default function LoginHeader() {
  const links = [
    { url: "/MyLibrary", name: "MyLibrary" },
    { url: "/Category", name: "Categories" },
    { url: "/Actor", name: "Actors" },
    { url: "/Movie", name: "Movies" },
    { url: "/Lists", name: "Lists" },
  ];
  //////////////////////////////////////////////////
  const settings = [{ url: "/", name: "Logout" }];
  //////////////////////////////////////////////////
  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [anchorElUser, setAnchorElUser] = React.useState(null);
  //////////////////////////////////////////////////
  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };
  //////////////////////////////////////////////////
  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };
  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };
  //////////////////////////////////////////////////
  const theme = createTheme({
    palette: {
      primary: {
        main: "#3f41b9ff",
      },
      secondary: {
        main: "#ffffff",
      },
    },
    typography: {
      fontFamily: "Roboto",
    },
  });
  //////////////////////////////////////////////////
  return (
    <ThemeProvider theme={theme}>
      <AppBar position="sticky">
        <Container maxWidth="xl">
          <Toolbar disableGutters>
            {/* //////////////////////////////menue/////////////////////////// */}
            <Box sx={{ flexGrow: 1, display: { xs: "flex", md: "none" } }}>
              <IconButton
                size="large"
                aria-label="account of current user"
                aria-controls="menu-appbar"
                aria-haspopup="true"
                onClick={handleOpenNavMenu}
                color="white"
              >
                <MenuIcon />
              </IconButton>
              <Menu
                id="menu-appbar"
                anchorEl={anchorElNav}
                anchorOrigin={{
                  vertical: "bottom",
                  horizontal: "left",
                }}
                keepMounted
                transformOrigin={{
                  vertical: "top",
                  horizontal: "left",
                }}
                open={Boolean(anchorElNav)}
                onClose={handleCloseNavMenu}
                sx={{ display: { xs: "block", md: "none" } }}
              >
                {links.map((link, index) => (
                  <MenuItem key={index} className="my-menu">
                    <NavLink
                      to={link.url}
                      key={link.name}
                      style={{
                        textDecoration: "none",
                      }}
                    >
                      <Typography
                        sx={{
                          textAlign: "center",
                          fontFamily: "Sawarabi Gothic",
                        }}
                        className="headerItems"
                      >
                        {link.name}
                      </Typography>
                    </NavLink>
                  </MenuItem>
                ))}
              </Menu>
            </Box>
            {/* ////////////////////////////bar//////////////////////////// */}

            <Typography
              variant="h4"
              component="div"
              sx={{
                color: "whitesmoke",
                fontWeight: "bold",
                fontFamily: "Montserrat",
                transition: "box-shadow 0.3s ease",
                "&:hover": {
                  color: "#ffffffff",
                  cursor: "default",
                  boxShadow: "0px 4px 20px rgba(255, 251, 251, 0.96)",
                  padding: "5px",
                  borderRadius: "10px",
                },
              }}
            >
              Recommendo
            </Typography>
            <Box sx={{ flexGrow: 1, Color: "White" }} />

            <Box sx={{ flexGrow: 1, display: { xs: "none", md: "flex" } }}>
              {links.map((link, index) => (
                <NavLink
                  to={link.url}
                  key={link.name}
                  style={{ textDecoration: "none" }}
                  onClick={handleCloseNavMenu}
                >
                  <Typography
                    sx={{
                      color: "whitesmoke",

                      mr: 2,
                      textAlign: "center",
                      fontFamily: "Roboto",
                      "&:hover": {
                        color: "#ffffffff",
                        cursor: "default",
                        boxShadow: "0px 4px 20px rgba(255, 251, 251, 0.96)",
                        padding: "5px",
                        borderRadius: "10px",
                      },
                    }}
                    className="headerItems"
                  >
                    {link.name}
                  </Typography>{" "}
                </NavLink>
              ))}
            </Box>
            <Box sx={{ flexGrow: 0 }}>
              <Tooltip title="Open settings">
                <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                  <Avatar
                    alt=":)"
                    src="/images/userIcon.png"
                    sx={{ backgroundColor: "#787ad6ff", borderRadius: "10px" }}
                  />
                </IconButton>
              </Tooltip>
              <Menu
                sx={{ mt: "45px" }}
                id="menu-appbar"
                anchorEl={anchorElUser}
                anchorOrigin={{
                  vertical: "top",
                  horizontal: "right",
                }}
                keepMounted
                transformOrigin={{
                  vertical: "top",
                  horizontal: "right",
                }}
                open={Boolean(anchorElUser)}
                onClose={handleCloseUserMenu}
              >
                {settings.map((setting, index) => (
                  <MenuItem
                    key={index}
                    onClick={handleCloseUserMenu}
                    className="my-menu"
                  >
                    <NavLink
                      to={setting.url}
                      style={{
                        textDecoration: "none",
                      }}
                    >
                      <Typography sx={{ textAlign: "center" }}>
                        {setting.name}
                      </Typography>
                    </NavLink>
                  </MenuItem>
                ))}
              </Menu>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>
    </ThemeProvider>
  );
}
