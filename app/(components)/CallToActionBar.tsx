import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";

export function CallToActionBar() {
  return (
    <Box
      sx={{
        bgcolor: "secondary.main",
        color: "common.white",
        py: 3,
        mt: 4,
      }}
    >
      <Container
        maxWidth="lg"
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: { xs: "flex-start", md: "center" },
          justifyContent: "space-between",
          gap: 2,
        }}
      >
        <Box>
          <Typography variant="h3">Precisa de suporte jurídico?</Typography>
          <Typography variant="body2" sx={{ mt: 0.5 }}>
            Utilize esta barra para reforçar o principal canal de contato ou agendamento.
          </Typography>
        </Box>
        <Button
          href="/contato"
          variant="contained"
          color="inherit"
          sx={{ color: "secondary.main" }}
        >
          Fale conosco agora
        </Button>
      </Container>
    </Box>
  );
}

