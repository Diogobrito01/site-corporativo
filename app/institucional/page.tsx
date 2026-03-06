import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import { Section } from "../(components)/Section";

export default function InstitucionalPage() {
  return (
    <>
      <Box
        sx={{
          bgcolor: "primary.main",
          color: "common.white",
          py: { xs: 6, md: 8 },
        }}
      >
        <Section title="Institucional" subtitle="História, valores e propósito do escritório.">
          <Typography variant="body1">
            Esta página apresenta a história do escritório, a trajetória da advogada,
            os valores e os diferenciais. Substitua este texto pelos conteúdos
            definitivos assim que estiverem aprovados.
          </Typography>
        </Section>
      </Box>

      <Section title="História">
        <Typography variant="body1" color="text.secondary">
          Espaço reservado para contar a trajetória profissional, formações,
          principais marcos da carreira e consolidação do escritório.
        </Typography>
      </Section>
    </>
  );
}

