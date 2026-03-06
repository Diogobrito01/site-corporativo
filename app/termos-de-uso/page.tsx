import { Section } from "../(components)/Section";
import Typography from "@mui/material/Typography";

export default function TermosDeUsoPage() {
  return (
    <Section title="Termos de Uso">
      <Typography variant="body2" color="text.secondary">
        Utilize esta página para definir as condições de utilização do site, limitações
        de responsabilidade, direitos autorais e demais disposições aplicáveis.
        O conteúdo definitivo deve ser elaborado e validado pela área jurídica.
      </Typography>
    </Section>
  );
}

