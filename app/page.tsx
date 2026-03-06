import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import { CallToActionBar } from "./(components)/CallToActionBar";

export default function Home() {
  return (
    <>
      <Box
        sx={{
          position: "relative",
          bgcolor: "primary.main",
          color: "common.white",
          py: { xs: 8, md: 11 },
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            opacity: 0.18,
            background:
              "radial-gradient(circle at 0% 0%, rgba(255,255,255,0.2) 0, transparent 55%), radial-gradient(circle at 100% 100%, rgba(0,0,0,0.65) 0, transparent 60%)",
          }}
        />
        <Container maxWidth="lg" sx={{ position: "relative" }}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "minmax(0, 3fr) minmax(0, 2fr)" },
              gap: 6,
              alignItems: "center",
            }}
          >
            <Box>
              <Typography variant="overline" sx={{ letterSpacing: 3, opacity: 0.85 }}>
                Advocacia especializada
              </Typography>
              <Typography variant="h1" sx={{ mt: 2, maxWidth: 620 }}>
                Tradição, estratégia e excelência jurídica.
              </Typography>
              <Typography variant="body1" sx={{ mt: 3, maxWidth: 520, opacity: 0.9 }}>
                Estrutura voltada à alta performance, com atuação ética e
                personalizada para pessoas físicas e empresas, em demandas de alta
                complexidade.
              </Typography>
              <Box sx={{ mt: 4, display: "flex", gap: 2, flexWrap: "wrap" }}>
                <Button
                  variant="contained"
                  color="secondary"
                  size="large"
                  href="/contato"
                >
                  Agendar consulta
                </Button>
                <Button variant="outlined" color="inherit" size="large" href="/atuacao">
                  Áreas de atuação
                </Button>
              </Box>
            </Box>
            <Box
              sx={{
                borderRadius: 4,
                border: "1px solid rgba(255,255,255,0.25)",
                bgcolor: "rgba(15,36,56,0.6)",
                backdropFilter: "blur(10px)",
                p: 3,
                display: "flex",
                flexDirection: "column",
                gap: 2.5,
              }}
            >
              {[
                { title: "Tradição e excelência", text: "Atuação sólida, com visão estratégica e foco em resultados consistentes." },
                { title: "Estratégia e ética", text: "Planejamento jurídico cuidadoso, sempre alinhado aos mais altos padrões éticos." },
                { title: "Seriedade e compromisso", text: "Atendimento próximo, transparente e comprometido com cada cliente." },
              ].map((item) => (
                <Box key={item.title}>
                  <Typography variant="h3">{item.title}</Typography>
                  <Typography variant="body2" sx={{ mt: 0.5, opacity: 0.9 }}>
                    {item.text}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 8 } }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "minmax(0, 3fr) minmax(0, 2fr)" },
            gap: 6,
            alignItems: "flex-start",
          }}
        >
          <Box>
            <Typography variant="h2">Principais áreas de atuação</Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mt: 1.5, mb: 3 }}>
              Estrutura pensada para contemplar as principais frentes do escritório.
              Substitua estes textos conforme as especialidades da advogada.
            </Typography>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                gap: 2.5,
              }}
            >
              {[
                "Direito do Trabalho",
                "Direito Cível",
                "Direito Empresarial",
                "Consultivo e Preventivo",
              ].map((area) => (
                <Box
                  key={area}
                  sx={{
                    borderRadius: 2,
                    border: "1px solid rgba(15,36,56,0.08)",
                    bgcolor: "background.paper",
                    p: 2,
                  }}
                >
                  <Typography variant="h3">{area}</Typography>
                </Box>
              ))}
            </Box>
          </Box>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
            <Typography variant="overline" sx={{ letterSpacing: 2 }}>
              Conteúdo e experiência
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Use este espaço para destacar produção de conteúdo jurídico,
              participações em eventos, publicações e reconhecimentos.
            </Typography>
            <Divider />
            <Typography variant="body2" color="text.secondary">
              Esta coluna funciona como vitrine de credenciais e diferenciais,
              mantendo a estética institucional semelhante à referência.
            </Typography>
          </Box>
        </Box>
      </Container>

      <CallToActionBar />
    </>
  );
}
