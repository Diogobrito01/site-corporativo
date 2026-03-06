import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import { Section } from "../(components)/Section";

const AREAS = [
  { title: "Direito do Trabalho", description: "Atuação consultiva e contenciosa em demandas trabalhistas individuais e coletivas." },
  { title: "Direito Cível", description: "Contratos, responsabilidade civil, cobranças e soluções de controvérsias." },
  { title: "Direito Empresarial", description: "Suporte jurídico para empresas em governança, contratos e operações." },
  { title: "Outras áreas", description: "Adapte esta estrutura às áreas efetivamente atendidas pelo escritório." },
];

export default function AtuacaoPage() {
  return (
    <Section
      title="Áreas de atuação"
      subtitle="Estrutura pensada para apresentar de forma clara e objetiva as principais áreas jurídicas do escritório."
      maxWidth="lg"
      variant="muted"
    >
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
          gap: 4,
        }}
      >
        {AREAS.map((area) => (
          <Box key={area.title}>
            <Typography variant="h3" sx={{ mb: 1 }}>
              {area.title}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {area.description}
            </Typography>
          </Box>
        ))}
      </Box>
    </Section>
  );
}

