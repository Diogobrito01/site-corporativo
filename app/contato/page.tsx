"use client";

import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import { Section } from "../(components)/Section";

export default function ContatoPage() {
  return (
    <Section
      title="Contato"
      subtitle="Formulário pronto para integração futura com serviço de e-mail ou API externa."
      maxWidth="lg"
    >
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "minmax(0, 2fr) minmax(0, 1fr)" },
          gap: 6,
        }}
      >
        <Box
          component="form"
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            // Placeholder: aqui entra a chamada para API / serviço externo
          }}
        >
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
              gap: 2,
            }}
          >
            <TextField fullWidth label="Nome" required />
            <TextField fullWidth label="E-mail" required type="email" />
            <TextField fullWidth label="Telefone / WhatsApp" />
            <TextField fullWidth label="Assunto" />
          </Box>
          <Box sx={{ mt: 2 }}>
            <TextField
              fullWidth
              label="Mensagem"
              required
              multiline
              minRows={4}
            />
          </Box>
          <Box sx={{ mt: 3 }}>
            <Button type="submit" variant="contained" size="large">
              Enviar mensagem
            </Button>
          </Box>
        </Box>

        <Box>
          <Typography variant="h3">Dados de contato</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>
            Endereço do escritório
            <br />
            Cidade – UF, CEP 00000-000
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Tel.: (00) 0000-0000
            <br />
            WhatsApp: (00) 00000-0000
            <br />
            E-mail: contato@exemplo.com
          </Typography>
        </Box>
      </Box>
    </Section>
  );
}
