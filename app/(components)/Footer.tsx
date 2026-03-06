import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Link from "next/link";

export function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        borderTop: "1px solid",
        borderColor: "divider",
        mt: 8,
        py: 4,
        bgcolor: "background.paper",
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            justifyContent: "space-between",
            gap: 3,
          }}
        >
          <Box>
            <Typography variant="subtitle1" fontWeight={600}>
              Nome do Negócio
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              Endereço do negócio
              <br />
              Cidade - UF
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              Tel.: (00) 0000-0000<br />
              E-mail: contato@exemplo.com
            </Typography>
          </Box>

          <Box>
            <Typography variant="subtitle2" fontWeight={600}>
              Navegação
            </Typography>
            <Box sx={{ mt: 1.5, display: "flex", flexDirection: "column", gap: 0.5 }}>
              <Link href="/institucional">Institucional</Link>
              <Link href="/atuacao">Atuação</Link>
              <Link href="/equipe">Equipe</Link>
              <Link href="/conteudo">Conteúdo</Link>
              <Link href="/compliance-lgpd">Compliance e LGPD</Link>
              <Link href="/contato">Contato</Link>
            </Box>
          </Box>

          <Box>
            <Typography variant="subtitle2" fontWeight={600}>
              Legal
            </Typography>
            <Box sx={{ mt: 1.5, display: "flex", flexDirection: "column", gap: 0.5 }}>
              <Link href="/politica-de-privacidade">Política de Privacidade</Link>
              <Link href="/termos-de-uso">Termos de Uso</Link>
            </Box>
          </Box>
        </Box>

        <Box
          sx={{
            mt: 4,
            pt: 2,
            borderTop: "1px solid",
            borderColor: "divider",
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            justifyContent: "space-between",
            gap: 1,
          }}
        >
          <Typography variant="caption" color="text.secondary">
            © {new Date().getFullYear()} Escritório de Advocacia. Todos os direitos reservados.
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Desenvolvido por Diogo Brito
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}

