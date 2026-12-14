import React from "react";
import { Container, Grid, Paper, Typography, Divider, Chip, Stack, Box } from "@mui/material";
import CodeIcon from "@mui/icons-material/Code";
import StorageIcon from "@mui/icons-material/Storage";
import TerminalIcon from "@mui/icons-material/Terminal";
import BuildIcon from "@mui/icons-material/Build";
import CloudQueueIcon from "@mui/icons-material/CloudQueue";
import PsychologyIcon from "@mui/icons-material/Psychology";
import { skillCategories } from "../data/resumeData";

const categoryIcons = {
  "Programming & Core": <TerminalIcon fontSize="medium" sx={{ color: "primary.main" }} />,
  "Web Technologies": <CodeIcon fontSize="medium" sx={{ color: "primary.main" }} />,
  "AI & Machine Learning": <PsychologyIcon fontSize="medium" sx={{ color: "primary.main" }} />,
  Databases: <StorageIcon fontSize="medium" sx={{ color: "primary.main" }} />,
  "DevOps & Cloud": <CloudQueueIcon fontSize="medium" sx={{ color: "primary.main" }} />,
  "Tools & Design": <BuildIcon fontSize="medium" sx={{ color: "primary.main" }} />,
};

function TechStack() {
  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Box sx={{ textAlign: { xs: "center", md: "left" }, mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, color: "text.primary", mb: 1 }}>
          Technology Stack
        </Typography>
        <Divider
          sx={{
            width: 72,
            height: 4,
            bgcolor: "primary.main",
            borderRadius: 2,
            mx: { xs: "auto", md: 0 },
            mb: 2,
          }}
        />
        <Typography variant="subtitle1" sx={{ color: "text.secondary", maxWidth: 720, mx: { xs: "auto", md: 0 } }}>
          Languages, frameworks, AI/ML libraries, databases, and DevOps tools I work with.
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {skillCategories.map(({ title, chips }) => (
          <Grid key={title} size={{ xs: 12, sm: 6, md: 4 }}>
            <Paper
              elevation={3}
              sx={{
                p: 3,
                height: "100%",
                borderRadius: 3,
                border: "1px solid rgba(59,130,246,0.16)",
                bgcolor: "background.paper",
                transition: "transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease",
                "&:hover": {
                  transform: "translateY(-6px)",
                  boxShadow: "0 12px 24px rgba(59,130,246,0.18)",
                  borderColor: "rgba(59,130,246,0.35)",
                },
              }}
            >
              <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
                {categoryIcons[title]}
                <Typography variant="h6" sx={{ fontWeight: 700, color: "text.primary" }}>
                  {title}
                </Typography>
              </Stack>
              <Divider sx={{ borderColor: "rgba(148,163,184,0.24)", mb: 2 }} />
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                {chips.map((chip) => (
                  <Chip
                    key={chip}
                    label={chip}
                    size="small"
                    sx={{
                      bgcolor: "rgba(59,130,246,0.12)",
                      color: "text.primary",
                      border: "1px solid rgba(59,130,246,0.22)",
                      fontWeight: 500,
                    }}
                  />
                ))}
              </Box>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}

export default TechStack;
