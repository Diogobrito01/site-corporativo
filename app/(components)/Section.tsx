import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { ReactNode } from "react";

type SectionProps = {
  title?: string;
  subtitle?: string;
  maxWidth?: "sm" | "md" | "lg";
  children: ReactNode;
  variant?: "default" | "muted" | "emphasis";
};

export function Section({
  title,
  subtitle,
  maxWidth = "md",
  children,
  variant = "default",
}: SectionProps) {
  return (
    <Box
      sx={{
        py: { xs: 6, md: 8 },
        bgcolor:
          variant === "muted"
            ? "rgba(15,36,56,0.02)"
            : variant === "emphasis"
            ? "primary.main"
            : "transparent",
        color: variant === "emphasis" ? "common.white" : "inherit",
      }}
    >
      <Container maxWidth={maxWidth}>
        {(title || subtitle) && (
          <Box sx={{ mb: 4 }}>
            {title && (
              <Typography variant="h2" sx={{ mb: subtitle ? 1 : 0 }}>
                {title}
              </Typography>
            )}
            {subtitle && (
              <Typography variant="body1" color="text.secondary">
                {subtitle}
              </Typography>
            )}
          </Box>
        )}
        {children}
      </Container>
    </Box>
  );
}

