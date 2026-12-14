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
  Divider,
} from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import LaunchIcon from "@mui/icons-material/Launch";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const topProjects = [
  {
    name: "AstraQ",
    category: "Cybersecurity & Quantum",
    tagline: "Enterprise Post-Quantum Cryptography (PQC) Migration Platform",
    description:
      "An engineering-grade framework and dashboard that assesses quantum readiness through enterprise YAML/TLS discovery, dependency graph analysis, ML-KEM/ML-DSA benchmarking, 4-qubit quantum threat simulation, and migration planning.",
    features: [
      "YAML & active SSL/TLS socket asset discovery",
      "Directed communication dependency graph & cycle detection",
      "ML-KEM / ML-DSA cryptographic benchmarking (CPU & memory)",
      "Migration sequencing & executive audit reporting",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "React.js",
      "Material UI",
      "PostgreSQL",
      "NetworkX",
      "liboqs",
    ],
    github: "https://github.com/m-pranav-67/AstraQ",
    demo: "https://astra-q-enterprise-pqc-migration-en.vercel.app",
  },
  {
    name: "campus_marketplace",
    category: "Java Full-Stack & SQL",
    tagline: "Peer-to-Peer College Marketplace with Java Servlets & MySQL",
    description:
      "A full-stack web marketplace built for college students to buy and sell pre-owned textbooks and lab equipment, featuring a Java Servlets backend, JDBC MySQL persistence, and jBCrypt authentication.",
    features: [
      "Java Servlets (Java 17/21) RESTful request handling",
      "JDBC connectivity with MySQL & PreparedStatements",
      "Secure password hashing using jBCrypt",
      "Apache Maven build & embedded Tomcat server",
    ],
    technologies: [
      "Java",
      "Servlets",
      "JDBC",
      "MySQL",
      "jBCrypt",
      "Maven",
      "Tomcat",
      "JavaScript",
    ],
    github: "https://github.com/m-pranav-67/campus_marketplace",
  },
  {
    name: "Driver-Drowsiness-Detection-System",
    category: "Computer Vision & ML",
    tagline: "Real-Time Driver Fatigue Monitoring & Safety Alert System",
    description:
      "A real-time computer vision system that continuously monitors eye blink patterns and eye closure duration using facial landmark detection to identify driver drowsiness and trigger safety alerts.",
    features: [
      "Real-time facial landmark & eye-aspect-ratio tracking",
      "Automated drowsiness detection & warning alerts",
      "Django web interface for monitoring",
      "MongoDB data persistence",
    ],
    technologies: [
      "Python",
      "Django",
      "OpenCV",
      "Dlib",
      "NumPy",
      "SciPy",
      "MongoDB",
    ],
    github: "https://github.com/m-pranav-67/Driver-Drowsiness-Detection-System",
  },
  {
    name: "Student-Management",
    category: "Full-Stack & DevOps",
    tagline: "Containerized Student Management Web Application",
    description:
      "A full-stack student management web application built with modern JavaScript, featuring structured student record workflows, responsive UI, and Docker containerization for consistent deployment.",
    features: [
      "Responsive JavaScript frontend & record management",
      "Containerized environment with Dockerfile",
      "Production deployment on Vercel",
      "Clean, modular component architecture",
    ],
    technologies: [
      "JavaScript",
      "React",
      "Docker",
      "HTML5",
      "CSS3",
    ],
    github: "https://github.com/m-pranav-67/Student-Management",
    demo: "https://student-management-eight-ruby.vercel.app",
  },
];

function Projects() {
  return (
    <Box>
      <Navbar />
      <Box
        sx={{
          backgroundColor: "background.default",
          minHeight: "calc(100vh - 80px)",
        }}
      >
        <Container maxWidth="lg" sx={{ py: { xs: 6, md: 9 } }}>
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
              Featured Projects
            </Typography>
            <Typography
              variant="body1"
              sx={{
                fontSize: { xs: "1rem", md: "1.1rem" },
                color: "text.secondary",
                maxWidth: 700,
                mx: "auto",
              }}
            >
              Top 4 repositories selected from my GitHub profile across Cybersecurity, Java Backend, Computer Vision, and Containerized Full-Stack development.
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {topProjects.map((project) => (
              <Grid key={project.name} size={{ xs: 12, md: 6 }}>
                <Card
                  sx={{
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    backgroundColor: "background.paper",
                    borderRadius: 3,
                    transition: "all 0.3s ease",
                    "&:hover": {
                      transform: "translateY(-6px)",
                      boxShadow: "0 16px 32px rgba(59, 130, 246, 0.16)",
                      borderColor: "rgba(59, 130, 246, 0.4)",
                    },
                    border: "1px solid rgba(59, 130, 246, 0.18)",
                  }}
                >
                  <CardContent
                    sx={{
                      p: { xs: 3, md: 4 },
                      display: "flex",
                      flexDirection: "column",
                      flexGrow: 1,
                    }}
                  >
                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      alignItems="center"
                      spacing={1}
                      sx={{ mb: 1.5 }}
                    >
                      <Chip
                        label={project.category}
                        size="small"
                        sx={{
                          bgcolor: "rgba(59,130,246,0.12)",
                          color: "primary.main",
                          fontWeight: 600,
                          border: "1px solid rgba(59,130,246,0.25)",
                        }}
                      />
                    </Stack>

                    <Typography
                      variant="h4"
                      sx={{
                        fontSize: { xs: "1.35rem", md: "1.6rem" },
                        fontWeight: 700,
                        color: "text.primary",
                        mb: 0.5,
                        wordBreak: "break-word",
                      }}
                    >
                      {project.name}
                    </Typography>

                    <Typography
                      variant="subtitle2"
                      sx={{
                        color: "primary.main",
                        fontWeight: 600,
                        mb: 2,
                      }}
                    >
                      {project.tagline}
                    </Typography>

                    <Typography
                      variant="body2"
                      sx={{
                        color: "text.secondary",
                        lineHeight: 1.7,
                        mb: 2.5,
                      }}
                    >
                      {project.description}
                    </Typography>

                    <Divider sx={{ borderColor: "divider", mb: 2 }} />

                    <Typography
                      variant="caption"
                      sx={{
                        color: "text.primary",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: "0.06em",
                        mb: 1,
                      }}
                    >
                      Key Implemented Features
                    </Typography>

                    <Stack spacing={0.75} sx={{ mb: 3 }}>
                      {project.features.map((feature) => (
                        <Stack key={feature} direction="row" spacing={1} alignItems="center">
                          <CheckCircleIcon sx={{ fontSize: 16, color: "primary.main", flexShrink: 0 }} />
                          <Typography variant="body2" sx={{ color: "text.secondary" }}>
                            {feature}
                          </Typography>
                        </Stack>
                      ))}
                    </Stack>

                    <Box sx={{ mt: "auto" }}>
                      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75, mb: 3 }}>
                        {project.technologies.map((tech) => (
                          <Chip
                            key={tech}
                            label={tech}
                            size="small"
                            sx={{
                              bgcolor: "rgba(59,130,246,0.08)",
                              color: "text.primary",
                              border: "1px solid rgba(59,130,246,0.2)",
                              fontSize: "0.75rem",
                            }}
                          />
                        ))}
                      </Box>

                      <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
                        <Button
                          variant="outlined"
                          startIcon={<GitHubIcon />}
                          component="a"
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          fullWidth
                          sx={{
                            borderRadius: 2.5,
                            py: 1,
                            borderColor: "rgba(59,130,246,0.5)",
                            color: "primary.main",
                            fontWeight: 600,
                            "&:hover": {
                              borderColor: "primary.main",
                              backgroundColor: "rgba(59,130,246,0.08)",
                            },
                          }}
                        >
                          GitHub Repo
                        </Button>

                        {project.demo && (
                          <Button
                            variant="contained"
                            startIcon={<LaunchIcon />}
                            component="a"
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            fullWidth
                            sx={{
                              borderRadius: 2.5,
                              py: 1,
                              fontWeight: 600,
                            }}
                          >
                            Live Demo
                          </Button>
                        )}
                      </Stack>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
      <Footer />
    </Box>
  );
}

export default Projects;
