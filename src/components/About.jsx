import { Container, Typography, Grid, Paper, Box, Stack, Divider } from "@mui/material";

function About() {
  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Box sx={{ mb: 5, textAlign: { xs: "center", md: "left" } }}>
        <Typography
          variant="h4"
          sx={{ fontWeight: 700, color: "text.primary", mb: 1 }}
        >
          Get To Know Me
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
        <Typography
          variant="subtitle1"
          sx={{ color: "text.secondary", maxWidth: 700, mx: { xs: "auto", md: 0 } }}
        >
          The journey that shaped my passion for technology.
        </Typography>
      </Box>

      <Grid container spacing={4} alignItems="stretch">
        <Grid size={{ xs: 12, md: 5 }}>
          <Paper
            elevation={4}
            sx={{
              p: 4,
              borderRadius: 3,
              border: "1px solid rgba(59,130,246,0.18)",
              bgcolor: "background.paper",
              height: "100%",
              transition: "all 0.3s ease",
              "&:hover": {
                transform: "translateY(-4px)",
                boxShadow: "0 12px 24px rgba(59, 130, 246, 0.15)",
              },
            }}
          >
            <Stack spacing={3}>
              <Box>
                <Typography
                  variant="subtitle2"
                  sx={{ color: "primary.main", fontWeight: 700, mb: 0.75 }}
                >
                  🎓 Education
                </Typography>
                <Typography color="text.secondary">
                  B.Tech CSBS — Sri Eshwar College of Engineering (CGPA: 8.64)
                </Typography>
              </Box>

              <Box>
                <Typography
                  variant="subtitle2"
                  sx={{ color: "primary.main", fontWeight: 700, mb: 0.75 }}
                >
                  💼 Traineeships
                </Typography>
                <Typography color="text.secondary">
                  MERN Stack Trainee (2026) & AI Trainee (2025) at Maiyyam
                </Typography>
              </Box>

              <Box>
                <Typography
                  variant="subtitle2"
                  sx={{ color: "primary.main", fontWeight: 700, mb: 0.75 }}
                >
                  🏆 Activities
                </Typography>
                <Typography color="text.secondary">
                  Hackathons • Model United Nations (MUN) • Competitive Coding
                </Typography>
              </Box>

              <Box>
                <Typography
                  variant="subtitle2"
                  sx={{ color: "primary.main", fontWeight: 700, mb: 0.75 }}
                >
                  💻 Coding Profiles
                </Typography>
                <Typography color="text.secondary">
                  LeetCode (1,644 Max Rating) • CodeChef (100+) • SkillRack (710+)
                </Typography>
              </Box>

              <Box>
                <Typography
                  variant="subtitle2"
                  sx={{ color: "primary.main", fontWeight: 700, mb: 0.75 }}
                >
                  🎯 Focus Areas
                </Typography>
                <Typography color="text.secondary">
                  Full-Stack Engineering, AI/RAG Systems, and DevOps Automation
                </Typography>
              </Box>
            </Stack>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, md: 7 }}>
          <Paper
            elevation={4}
            sx={{
              p: 4,
              borderRadius: 3,
              border: "1px solid rgba(59,130,246,0.18)",
              bgcolor: "background.paper",
              transition: "all 0.3s ease",
              "&:hover": {
                transform: "translateY(-4px)",
                boxShadow: "0 12px 24px rgba(59, 130, 246, 0.15)",
              },
            }}
          >
            <Typography
              variant="body1"
              sx={{ color: "text.secondary", lineHeight: 1.8, mb: 3 }}
            >
              I'm Pranav M, a B.Tech Computer Science and Business Systems student at Sri Eshwar College of Engineering (2025–2029) with a CGPA of 8.64. I specialize in building full-stack web applications, AI/RAG pipelines, and containerized DevOps workflows.
            </Typography>

            <Typography
              variant="body1"
              sx={{ color: "text.secondary", lineHeight: 1.8, mb: 3 }}
            >
              Through hands-on traineeships in MERN Stack and Artificial Intelligence at Maiyyam, I have built production-style platforms including QualiPilot (automated test orchestration), AstraQ (post-quantum cryptography readiness), IntelliGuard (LLM + RAG compliance assistant), Sangam, and a real-time Driver Drowsiness Detection System.
            </Typography>

            <Typography variant="body1" sx={{ color: "text.secondary", lineHeight: 1.8 }}>
              Beyond coursework and projects, I actively compete in hackathons and Model United Nations conferences—earning Top 3 Experienced Delegate at SNS'I MUN, Honourable Mention at K'MUN, and Top 7 at SELF-E Hackathon—while sharpening my problem-solving skills on LeetCode, CodeChef, and SkillRack.
            </Typography>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
}

export default About;