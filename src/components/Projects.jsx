import React from "react";
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Chip,
  Button,
  Grid,
  Stack,
} from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import { projects } from "../data/resumeData";

const Projects = () => {
  return (
    <Box
      sx={{
        py: { xs: 6, md: 9 },
        backgroundColor: "background.default",
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ textAlign: "center", mb: { xs: 5, md: 7 } }}>
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: "2rem", md: "2.5rem" },
              fontWeight: 700,
              color: "text.primary",
              mb: 2,
            }}
          >
            Projects
          </Typography>
          <Typography
            variant="body1"
            sx={{
              fontSize: { xs: "1rem", md: "1.1rem" },
              color: "text.secondary",
              maxWidth: 600,
              mx: "auto",
            }}
          >
            A showcase of my technical projects and their impact.
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {projects.map((project) => (
            <Grid size={{ xs: 12, md: 6 }} key={project.name}>
              <Card
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  backgroundColor: "background.paper",
                  borderRadius: 3,
                  transition: "all 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: "0 12px 24px rgba(59, 130, 246, 0.15)",
                  },
                  border: "1px solid rgba(59, 130, 246, 0.16)",
                }}
              >
                <CardContent sx={{ p: { xs: 3, md: 4 }, display: "flex", flexDirection: "column", flexGrow: 1 }}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                    <Chip
                      label={project.category}
                      size="small"
                      sx={{ bgcolor: "rgba(59,130,246,0.12)", color: "primary.main", fontWeight: 600 }}
                    />
                    <Typography variant="caption" color="text.secondary" fontWeight={600}>
                      {project.year}
                    </Typography>
                  </Stack>

                  <Typography
                    variant="h5"
                    sx={{ fontWeight: 700, color: "text.primary", mb: 0.5 }}
                  >
                    {project.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2, lineHeight: 1.7 }}>
                    {project.description}
                  </Typography>

                  <Box sx={{ mt: "auto" }}>
                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75, mb: 2.5 }}>
                      {project.technologies.map((tech) => (
                        <Chip key={tech} label={tech} size="small" variant="outlined" />
                      ))}
                    </Box>
                    <Button
                      variant="outlined"
                      startIcon={<GitHubIcon />}
                      component="a"
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      size="small"
                    >
                      GitHub
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Projects;
