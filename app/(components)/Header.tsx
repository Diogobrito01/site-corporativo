"use client";

import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Link from "next/link";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import InstagramIcon from "@mui/icons-material/Instagram";
import FacebookIcon from "@mui/icons-material/Facebook";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import { useState } from "react";

const NAV_ITEMS = [
  { label: "Início", href: "/" },
  { label: "Institucional", href: "/institucional" },
  { label: "Serviços", href: "/atuacao" },
  { label: "Equipe", href: "/equipe" },
  { label: "Conteúdo", href: "/conteudo" },
  { label: "LGPD", href: "/compliance-lgpd" },
];

const SOCIAL_ITEMS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com",
    icon: <LinkedInIcon fontSize="small" />,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com",
    icon: <InstagramIcon fontSize="small" />,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com",
    icon: <FacebookIcon fontSize="small" />,
  },
  {
    label: "WhatsApp",
    // Substitua pelo número real, ex: https://wa.me/5599999999999
    href: "https://wa.me/5500000000000",
    icon: <WhatsAppIcon fontSize="small" />,
  },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <AppBar position="sticky" color="inherit" elevation={0}>
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ justifyContent: "space-between" }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
              <Typography
                component={Link}
                href="/"
                variant="h6"
                sx={{
                  fontWeight: 600,
                  letterSpacing: 0.8,
                  textDecoration: "none",
                  color: "primary.main",
                }}
              >
                Escritório de Advocacia
              </Typography>
            </Box>

            <Box
              sx={{
                display: { xs: "none", md: "flex" },
                gap: 3,
                alignItems: "center",
              }}
            >
              {NAV_ITEMS.map((item) => (
                <Typography
                  key={item.href}
                  component={Link}
                  href={item.href}
                  variant="body2"
                  sx={{
                    textTransform: "uppercase",
                    fontSize: 12,
                    letterSpacing: 1,
                    color: "text.secondary",
                    "&:hover": { color: "primary.main" },
                  }}
                >
                  {item.label}
                </Typography>
              ))}

              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, ml: 2 }}>
                {SOCIAL_ITEMS.map((item) => (
                  <IconButton
                    key={item.label}
                    component="a"
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    size="small"
                    sx={{ color: "text.secondary", "&:hover": { color: "primary.main" } }}
                    aria-label={item.label}
                  >
                    {item.icon}
                  </IconButton>
                ))}
              </Box>

              <Typography
                component={Link}
                href="/contato"
                variant="body2"
                sx={{
                  ml: 1,
                  px: 2.5,
                  py: 1,
                  borderRadius: 999,
                  bgcolor: "secondary.main",
                  color: "primary.main",
                  fontWeight: 500,
                }}
              >
                Fale conosco
              </Typography>
            </Box>

            <IconButton
              edge="end"
              color="inherit"
              sx={{ display: { xs: "inline-flex", md: "none" } }}
              onClick={() => setOpen(true)}
              aria-label="abrir menu"
            >
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer
        anchor="right"
        open={open}
        onClose={() => setOpen(false)}
        PaperProps={{ sx: { width: 260 } }}
      >
        <Box sx={{ p: 2, display: "flex", flexDirection: "column", height: "100%" }}>
          <Typography variant="subtitle1" sx={{ mb: 1.5, fontWeight: 600 }}>
            Menu
          </Typography>
          <List>
            {NAV_ITEMS.concat({ label: "Contato", href: "/contato" }).map((item) => (
              <ListItem key={item.href} disablePadding>
                <ListItemButton
                  component={Link}
                  href={item.href}
                  onClick={() => setOpen(false)}
                >
                  <ListItemText primary={item.label} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>

          <Box sx={{ mt: "auto", pt: 2, borderTop: "1px solid", borderColor: "divider" }}>
            <Box sx={{ display: "flex", gap: 1.5 }}>
              {SOCIAL_ITEMS.map((item) => (
                <IconButton
                  key={item.label}
                  component="a"
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  size="small"
                  sx={{ color: "text.secondary", "&:hover": { color: "primary.main" } }}
                  aria-label={item.label}
                >
                  {item.icon}
                </IconButton>
              ))}
            </Box>
          </Box>
        </Box>
      </Drawer>
    </>
  );
}

