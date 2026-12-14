import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import DownloadIcon from "@mui/icons-material/Download";

import {
  Container,
  Grid,
  Typography,
  Button,
  Stack,
  Avatar,
  Paper,
  Box,
  Chip,
} from "@mui/material";

import { Link } from "react-router-dom";
import { personalInfo } from "../data/resumeData";

function Hero() {
  return (
    <Container
      maxWidth="lg"
      sx={{
        py: 6,
        minHeight: "calc(100vh - 80px)",
      }}
    >
      <Grid container spacing={4} alignItems="center">
        <Grid size={{ xs: 12, md: 5 }}>
          <Paper
            elevation={8}
            sx={{
              borderRadius: 4,
              p: 3,
              minHeight: 460,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              bgcolor: "background.default",
              border: "1px solid rgba(59,130,246,0.22)",
              boxShadow: "0 24px 60px rgba(15,23,42,0.26)",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
              "&:hover": {
                transform: "translateY(-10px)",
                boxShadow: "0 32px 80px rgba(59,130,246,0.22)",
              },
            }}
          >
            <Box
              sx={{
                width: "100%",
                maxWidth: 360,
                borderRadius: 4,
                border: "1px solid rgba(59,130,246,0.18)",
                p: 4,
                bgcolor: "background.paper",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Avatar
                variant="rounded"
                sx={{
                  width: "100%",
                  aspectRatio: "1 / 1",
                  borderRadius: 4,
                  bgcolor: "#3B82F6",
                  color: "text.primary",
                  fontSize: { xs: "4rem", md: "5rem" },
                  fontWeight: 800,
                  boxShadow: "0 24px 60px rgba(59,130,246,0.22)",
                }}
              >
                PM
              </Avatar>
            </Box>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, md: 7 }}>
          <Typography
            variant="h5"
            color="primary"
            gutterBottom
            sx={{ fontWeight: 700 }}
          >
            Hi There,
          </Typography>

          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: "2.8rem", md: "3.8rem" },
              fontWeight: 800,
              color: "text.primary",
              mb: 1,
            }}
          >
            {personalInfo.name}
          </Typography>

          <Typography
            variant="h6"
            sx={{ color: "text.secondary", mb: 1.5 }}
          >
            B.Tech CSBS • Sri Eshwar College of Engineering
          </Typography>

          <Stack direction="row" flexWrap="wrap" gap={1} sx={{ mb: 3 }}>
            {["Full-Stack (MERN & FastAPI)", "AI / ML & RAG", "DevOps & Docker"].map((role) => (
              <Chip
                key={role}
                label={role}
                size="small"
                sx={{
                  bgcolor: "rgba(59,130,246,0.12)",
                  color: "primary.main",
                  border: "1px solid rgba(59,130,246,0.28)",
                  fontWeight: 600,
                }}
              />
            ))}
          </Stack>

          <Typography
            variant="subtitle1"
            sx={{
              color: "text.primary",
              mb: 2,
              fontWeight: 600,
              letterSpacing: "0.01em",
            }}
          >
            {personalInfo.tagline}
          </Typography>

          <Typography
            variant="body1"
            sx={{
              color: "text.secondary",
              lineHeight: 1.8,
              maxWidth: 680,
              mb: 4,
            }}
          >
            {personalInfo.summary}
          </Typography>

          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <Button
              variant="contained"
              size="large"
              startIcon={<RocketLaunchIcon />}
              component={Link}
              to="/projects"
              sx={{
                minWidth: 180,
                borderRadius: 3,
                py: 1.5,
                backgroundColor: "primary.main",
                color: "common.white",
                fontWeight: 600,
                textTransform: "none",
                transition: "all 0.3s ease",
                "&:hover": {
                  backgroundColor: "#2563EB",
                  transform: "translateY(-2px)",
                  boxShadow: "0 8px 20px rgba(59, 130, 246, 0.3)",
                },
              }}
            >
               Explore Projects
            </Button>

            <Button
              variant="outlined"
              size="large"
              startIcon={<DownloadIcon />}
              component="a"
              href={personalInfo.resumePath}
              download="Pranav_M_Resume.pdf"
              sx={{
                minWidth: 180,
                borderRadius: 3,
                py: 1.5,
                borderColor: "rgba(59,130,246,0.55)",
                color: "text.primary",
                fontWeight: 600,
                textTransform: "none",
                transition: "all 0.3s ease",
                '&:hover': {
                  borderColor: "rgba(59,130,246,0.85)",
                  backgroundColor: "rgba(59,130,246,0.08)",
                  transform: "translateY(-2px)",
                  boxShadow: "0 8px 20px rgba(59, 130, 246, 0.15)",
                },
              }}
            >
               Download Resume
            </Button>
          </Stack>
        </Grid>
      </Grid>
    </Container>
  );
}

export default Hero;
