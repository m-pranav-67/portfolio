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
import DownloadIcon from "@mui/icons-material/Download";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  personalInfo,
  education,
  traineeships,
  skillCategories,
  certifications,
  achievements,
  codingProfiles,
} from "../data/resumeData";

const cardSx = {
  backgroundColor: "background.paper",
  borderRadius: 3,
  transition: "all 0.3s ease",
  "&:hover": {
    transform: "translateY(-4px)",
    boxShadow: "0 12px 24px rgba(59, 130, 246, 0.15)",
  },
  border: "1px solid rgba(59, 130, 246, 0.16)",
};

function Profile() {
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
              Resume
            </Typography>
            <Typography
              variant="body1"
              sx={{
                fontSize: { xs: "1rem", md: "1.1rem" },
                color: "text.secondary",
                maxWidth: 700,
                mx: "auto",
                mb: 3,
              }}
            >
              A complete overview of my education, traineeships, technical skills, certifications, and achievements.
            </Typography>
            <Button
              variant="contained"
              size="large"
              startIcon={<DownloadIcon />}
              component="a"
              href={personalInfo.resumePath}
              download="Pranav_M_Resume.pdf"
              sx={{
                borderRadius: 3,
                px: 3.5,
                py: 1.25,
                fontWeight: 600,
              }}
            >
              Download Resume (PDF)
            </Button>
          </Box>

          <Grid container spacing={4}>
            {/* Summary */}
            <Grid size={{ xs: 12 }}>
              <Card sx={cardSx}>
                <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                  <Typography variant="h4" sx={{ fontSize: { xs: "1.35rem", md: "1.6rem" }, fontWeight: 700, mb: 2 }}>
                    Professional Summary
                  </Typography>
                  <Typography variant="body1" sx={{ color: "text.secondary", lineHeight: 1.8 }}>
                    {personalInfo.summary}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            {/* Education */}
            <Grid size={{ xs: 12, md: 6 }}>
              <Card sx={{ ...cardSx, height: "100%" }}>
                <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                  <Typography variant="h4" sx={{ fontSize: { xs: "1.35rem", md: "1.6rem" }, fontWeight: 700, mb: 3 }}>
                    Education
                  </Typography>
                  <Stack spacing={2.5} divider={<Divider sx={{ borderColor: "divider" }} />}>
                    {education.map((edu) => (
                      <Box key={edu.degree}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 700, color: "primary.main" }}>
                          {edu.degree}
                        </Typography>
                        <Typography variant="body2" sx={{ color: "text.primary", fontWeight: 500 }}>
                          {edu.institution}
                        </Typography>
                        <Typography variant="body2" sx={{ color: "text.secondary", mt: 0.5 }}>
                          {edu.score} • {edu.period}
                        </Typography>
                      </Box>
                    ))}
                  </Stack>
                </CardContent>
              </Card>
            </Grid>

            {/* Traineeships */}
            <Grid size={{ xs: 12, md: 6 }}>
              <Card sx={{ ...cardSx, height: "100%" }}>
                <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                  <Typography variant="h4" sx={{ fontSize: { xs: "1.35rem", md: "1.6rem" }, fontWeight: 700, mb: 3 }}>
                    Traineeships
                  </Typography>
                  <Stack spacing={2.5} divider={<Divider sx={{ borderColor: "divider" }} />}>
                    {traineeships.map((item) => (
                      <Box key={item.role}>
                        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 0.5 }}>
                          <Typography variant="subtitle1" sx={{ fontWeight: 700, color: "primary.main" }}>
                            {item.organization} — {item.role}
                          </Typography>
                          <Chip label={item.year} size="small" />
                        </Stack>
                        <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.7 }}>
                          {item.description}
                        </Typography>
                      </Box>
                    ))}
                  </Stack>
                </CardContent>
              </Card>
            </Grid>

            {/* Technical Skills */}
            <Grid size={{ xs: 12 }}>
              <Card sx={cardSx}>
                <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                  <Typography variant="h4" sx={{ fontSize: { xs: "1.35rem", md: "1.6rem" }, fontWeight: 700, mb: 3 }}>
                    Technical Skills
                  </Typography>
                  <Grid container spacing={3}>
                    {skillCategories.map((category) => (
                      <Grid key={category.title} size={{ xs: 12, sm: 6, md: 4 }}>
                        <Typography variant="subtitle2" sx={{ color: "primary.main", fontWeight: 700, mb: 1.25 }}>
                          {category.title}
                        </Typography>
                        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75 }}>
                          {category.chips.map((skill) => (
                            <Chip
                              key={skill}
                              label={skill}
                              size="small"
                              sx={{
                                bgcolor: "rgba(59,130,246,0.1)",
                                border: "1px solid rgba(59,130,246,0.22)",
                              }}
                            />
                          ))}
                        </Box>
                      </Grid>
                    ))}
                  </Grid>
                </CardContent>
              </Card>
            </Grid>

            {/* Certifications */}
            <Grid size={{ xs: 12, md: 6 }}>
              <Card sx={{ ...cardSx, height: "100%" }}>
                <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                  <Typography variant="h4" sx={{ fontSize: { xs: "1.35rem", md: "1.6rem" }, fontWeight: 700, mb: 3 }}>
                    Certifications
                  </Typography>
                  <Stack spacing={1.5}>
                    {certifications.map((cert) => (
                      <Stack
                        key={`${cert.title}-${cert.issuer}`}
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                        sx={{
                          p: 1.5,
                          borderRadius: 2,
                          bgcolor: "rgba(59,130,246,0.06)",
                          border: "1px solid rgba(59,130,246,0.12)",
                        }}
                      >
                        <Box>
                          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                            {cert.title}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {cert.issuer}
                          </Typography>
                        </Box>
                        <Chip label={cert.year} size="small" />
                      </Stack>
                    ))}
                  </Stack>
                </CardContent>
              </Card>
            </Grid>

            {/* Achievements & Coding Profiles */}
            <Grid size={{ xs: 12, md: 6 }}>
              <Stack spacing={4} sx={{ height: "100%" }}>
                <Card sx={cardSx}>
                  <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                    <Typography variant="h4" sx={{ fontSize: { xs: "1.35rem", md: "1.6rem" }, fontWeight: 700, mb: 2.5 }}>
                      Achievements
                    </Typography>
                    <Stack spacing={1.75}>
                      {achievements.map((ach) => (
                        <Box key={ach.title}>
                          <Typography variant="subtitle2" sx={{ fontWeight: 700, color: "primary.main" }}>
                            {ach.title} — {ach.event} ({ach.year})
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {ach.description}
                          </Typography>
                        </Box>
                      ))}
                    </Stack>
                  </CardContent>
                </Card>

                <Card sx={cardSx}>
                  <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                    <Typography variant="h4" sx={{ fontSize: { xs: "1.35rem", md: "1.6rem" }, fontWeight: 700, mb: 2.5 }}>
                      Coding Profiles
                    </Typography>
                    <Stack spacing={1.5}>
                      {codingProfiles.map((profile) => (
                        <Stack
                          key={profile.platform}
                          direction="row"
                          justifyContent="space-between"
                          alignItems="center"
                          sx={{
                            p: 1.5,
                            borderRadius: 2,
                            bgcolor: "rgba(59,130,246,0.06)",
                            border: "1px solid rgba(59,130,246,0.12)",
                          }}
                        >
                          <Box>
                            <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                              {profile.platform}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {profile.stats}
                            </Typography>
                          </Box>
                          <Button
                            size="small"
                            endIcon={<OpenInNewIcon fontSize="small" />}
                            component="a"
                            href={profile.url}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Profile
                          </Button>
                        </Stack>
                      ))}
                    </Stack>
                  </CardContent>
                </Card>
              </Stack>
            </Grid>
          </Grid>
        </Container>
      </Box>
      <Footer />
    </Box>
  );
}

export default Profile;
