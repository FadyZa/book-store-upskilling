import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import MenuIcon from "@mui/icons-material/Menu";
import Container from "@mui/material/Container";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import MenuItem from "@mui/material/MenuItem";
import { CircularProgress, Divider, Link, Paper, Stack } from "@mui/material";
import {
  Facebook,
  FavoriteBorderOutlined,
  Instagram,
  LinkedIn,
  Person2Outlined,
  Phone,
  ShoppingBagOutlined,
  Twitter,
  YouTube,
} from "@mui/icons-material";
import styled from "@emotion/styled";
import { logoutApi } from "../../apis/enpoints/authApi";
import { useContext, useState } from "react";
import { AuthContext } from "../../context/authContext";
import { useSelector } from "react-redux";
import { selectTotalQuantity } from "../../redux/cartSlice";
import { Link as RouterLink } from "react-router-dom";

const SocialIconButton = styled(IconButton)(() => ({
  color: "#fff",
  transition: "color 0.3s ease",
  "&:hover": {
    color: "#ED553B",
  },
}));

const pages = ["Home", "About Us", "Books", "New Relase", "Contact us", "Blog"];

function Header() {
  const cartLoading = useSelector((state) => state.cart.loading);
  const totalQty = useSelector(selectTotalQuantity);
  const totalCount = useSelector((state) => state.cart.items.length);

  const [anchorEl, setAnchorEl] = useState(null);
  const [anchorElNav, setAnchorElNav] = useState(null);
  const { logout } = useContext(AuthContext);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
    console.log("clicked");
  };

  async function handleLogout() {
    try {
      setIsLoggingOut(true);
      const res = await logoutApi();
      logout();
      console.log("Logging Out");
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoggingOut(false);
      console.log("Loged Out");
    }
  }

  return (
    <>
      <Paper
        sx={{
          backgroundColor: "#393280",
          padding: "10px",
          borderRadius: "0px",
        }}
      >
        <Container maxWidth="xl">
          <Box
            sx={{
              display: "flex",
              justifyContent: { xs: "center", md: "space-between" },
              flexDirection: { xs: "column", md: "row" },
              gap: "10px",
            }}
          >
            <Link
              href="tel:+918374902234"
              underline="hover"
              color="#fff"
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: "600",
                gap: "3px",
              }}
            >
              <Phone sx={{ fontSize: "16px" }} />
              +91 8374902234
            </Link>

            <Stack
              className="social-media-header"
              direction="row"
              spacing={2}
              sx={{ justifyContent: "center" }}
            >
              <SocialIconButton
                component="a"
                href="#"
                target="_blank"
                aria-label="facebook"
              >
                <Facebook />
              </SocialIconButton>
              <SocialIconButton
                component="a"
                href="#"
                target="_blank"
                aria-label="instagram"
              >
                <Instagram />
              </SocialIconButton>

              <SocialIconButton
                component="a"
                href="#"
                target="_blank"
                aria-label="LinkedIn"
              >
                <LinkedIn />
              </SocialIconButton>
              <SocialIconButton
                component="a"
                href="#"
                target="_blank"
                aria-label="Twitter"
              >
                <Twitter />
              </SocialIconButton>
              <SocialIconButton
                component="a"
                href="#"
                target="_blank"
                aria-label="YouTube"
              >
                <YouTube />
              </SocialIconButton>
            </Stack>
          </Box>
        </Container>
      </Paper>
      <AppBar
        sx={{ padding: "10px 0px", backgroundColor: "#fff" }}
        position="static"
      >
        <Container maxWidth="xl">
          <Toolbar disableGutters>
            <Avatar sx={{ width: "70px", height: "70px" }}>Logo</Avatar>

            {/* Desktop Nav Links */}

            <Stack
              sx={{
                flexGrow: 1,
                display: { xs: "none", md: "flex" },
                justifyContent: "center",
                gap: "10px",
              }}
              direction="row"
              divider={<Divider orientation="vertical" flexItem />}
              spacing={2}
            >
              {/* {pages.map((page) => (
                <Button
                  key={page}
                  onClick={handleCloseNavMenu}
                  sx={{
                    my: 2,
                    display: "block",
                    color: "#000",
                    fontWeight: "600",
                    letterSpacing: "2px",
                  }}
                >
                  {page}
                </Button>
              ))} */}
              <Button
                component={RouterLink}
                to={"/app"}
                sx={{
                  my: 2,
                  display: "block",
                  color: "#000",
                  fontWeight: "600",
                  letterSpacing: "2px",
                }}
              >
                Home
              </Button>
              <Button
                component={RouterLink}
                to={"products"}
                sx={{
                  my: 2,
                  display: "block",
                  color: "#000",
                  fontWeight: "600",
                  letterSpacing: "2px",
                }}
              >
                Books
              </Button>
              <Button
                sx={{
                  my: 2,
                  display: "block",
                  color: "#000",
                  fontWeight: "600",
                  letterSpacing: "2px",
                }}
              >
                New Realesa
              </Button>
              <Button
                sx={{
                  my: 2,
                  display: "block",
                  color: "#000",
                  fontWeight: "600",
                  letterSpacing: "2px",
                }}
              >
                Contact Us
              </Button>
              <Button
                sx={{
                  my: 2,
                  display: "block",
                  color: "#000",
                  fontWeight: "600",
                  letterSpacing: "2px",
                }}
              >
                Blog
              </Button>
            </Stack>

            <Stack
              sx={{
                marginInlineStart: { xs: "auto", md: "unset" },
                justifyContent: "center",
              }}
              direction="row"
              divider={<Divider orientation="vertical" flexItem />}
              spacing={2}
            >
              <IconButton
                aria-label="account of current user"
                aria-controls="menu-appbar"
                aria-haspopup="true"
                onClick={handleMenu}
                sx={{ color: "#393280" }}
              >
                <Person2Outlined />
              </IconButton>
              <IconButton
                sx={{ color: "#393280" }}
                aria-label="cart"
                component={RouterLink}
                to="cart"
              >
                <ShoppingBagOutlined />
                {cartLoading ? <CircularProgress size={12} /> : totalCount}
              </IconButton>
              <IconButton sx={{ color: "#393280" }} aria-label="favorite">
                <FavoriteBorderOutlined />
              </IconButton>
            </Stack>

            {/* Profile drop menu */}
            <Menu
              id="menu-appbar"
              anchorEl={anchorEl}
              anchorOrigin={{
                vertical: "bottom",
                horizontal: "right",
              }}
              transformOrigin={{
                vertical: "top",
                horizontal: "right",
              }}
              keepMounted
              open={Boolean(anchorEl)}
              onClose={handleClose}
            >
              <MenuItem onClick={handleClose}>Profile</MenuItem>
              <MenuItem
                onClick={handleLogout}
                disabled={isLoggingOut}
                sx={{ color: "red" }}
              >
                {isLoggingOut ? "Logging out..." : "Logout"}
                {isLoggingOut && <CircularProgress size={16} />}
              </MenuItem>
            </Menu>

            {/* Mobile Nav Links */}
            <Box
              sx={{
                display: { xs: "flex", md: "none" },
                justifyContent: "flex-end",
              }}
            >
              <IconButton
                size="large"
                aria-label="account of current user"
                aria-controls="menu-appbar"
                aria-haspopup="true"
                sx={{ color: "#000" }}
                onClick={handleOpenNavMenu}
                color="inherit"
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
                {pages.map((page) => (
                  <MenuItem key={page} onClick={handleCloseNavMenu}>
                    <Typography sx={{ textAlign: "center" }}>{page}</Typography>
                  </MenuItem>
                ))}
              </Menu>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>
    </>
  );
}
export default Header;
