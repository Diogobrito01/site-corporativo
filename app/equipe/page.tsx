import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import { Section } from "../(components)/Section";

const EQUIPE = [
  {
    nome: "Nome da Advogada",
    cargo: "Advogada Responsável",
    oab: "OAB/UF 000000",
    bio: "Breve resumo da formação, especialidades e abordagem de atuação.",
  },
  {
    nome: "Profissional de apoio",
    cargo: "Cargo",
    oab: "",
    bio: "Use este espaço para adicionar outros membros do time, se houver.",
  },
];

export default function EquipePage() {
  return (
    <Section
      title="Equipe"
      subtitle="Apresente as pessoas que compõem o escritório, com foco em credibilidade e proximidade."
      maxWidth="lg"
    >
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
          gap: 4,
        }}
      >
        {EQUIPE.map((pessoa) => (
          <Box key={pessoa.nome}>
            <Typography variant="h3">{pessoa.nome}</Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              {pessoa.cargo}
              {pessoa.oab && ` • ${pessoa.oab}`}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>
              {pessoa.bio}
            </Typography>
          </Box>
        ))}
      </Box>
    </Section>
  );
}
