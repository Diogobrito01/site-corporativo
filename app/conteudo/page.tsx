import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import { Section } from "../(components)/Section";

const POSTS = [
  {
    titulo: "Título de artigo ou conteúdo",
    resumo: "Resumo breve do conteúdo jurídico ou informativo que será publicado.",
    data: "10/03/2026",
  },
  {
    titulo: "Exemplo de segundo conteúdo",
    resumo: "Use esta estrutura como base para futuros artigos, notícias ou informativos.",
    data: "05/03/2026",
  },
];

export default function ConteudoPage() {
  return (
    <Section
      title="Conteúdo"
      subtitle="Espaço para artigos, notícias e materiais produzidos pelo escritório."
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
        {POSTS.map((post) => (
          <Box key={post.titulo}>
            <Typography variant="overline" color="text.secondary">
              {post.data}
            </Typography>
            <Typography variant="h3" sx={{ mt: 1 }}>
              {post.titulo}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              {post.resumo}
            </Typography>
          </Box>
        ))}
      </Box>
    </Section>
  );
}
