import Typography from "@mui/material/Typography";
import { Section } from "../(components)/Section";

export default function ComplianceLgpdPage() {
  return (
    <Section
      title="Compliance e LGPD"
      subtitle="Espaço dedicado a explicar como o escritório trata os dados pessoais e observa a legislação aplicável."
    >
      <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
        Utilize esta página para detalhar a governança de dados, bases legais de
        tratamento, medidas de segurança da informação e canais de atendimento
        ao titular.
      </Typography>
      <Typography variant="body2" color="text.secondary">
        Inclua também links para a Política de Privacidade e para os termos de
        uso, que podem estar em páginas específicas, já previstas no rodapé.
      </Typography>
    </Section>
  );
}

