import React from "react";
import { Box, Container, Typography, Card, CardContent, Grid, Chip } from "@mui/material";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import WorkspacePremiumIcon from "@mui/icons-material/WorkspacePremium";
import LightbulbIcon from "@mui/icons-material/Lightbulb";
import MilitaryTechIcon from "@mui/icons-material/MilitaryTech";
import { achievements } from "../data/resumeData";

const icons = [
  <EmojiEventsIcon key="trophy" sx={{ fontSize: 40, color: "#3B82F6" }} />,
  <MilitaryTechIcon key="medal" sx={{ fontSize: 40, color: "#3B82F6" }} />,
  <LightbulbIcon key="idea" sx={{ fontSize: 40, color: "#3B82F6" }} />,
  <WorkspacePremiumIcon key="award" sx={{ fontSize: 40, color: "#3B82F6" }} />,
];

const Achievements = () => {
  return (
    <Box
      sx={{
        py: { xs: 6, md: 9 },
        backgroundColor: "background.default",
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ textAlign: "center", mb: { xs: 6, md: 8 } }}>
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: "2rem", md: "2.5rem" },
              fontWeight: 700,
              color: "text.primary",
              mb: 2,
            }}
          >
            Achievements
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
            Recognitions from hackathons and Model United Nations conferences.
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {achievements.map((achievement, index) => (
            <Grid
              key={achievement.title}
              size={{
                xs: 12,
                sm: 6,
                md: 3,
              }}
            >
              <Card
                sx={{
                  height: "100%",
                  backgroundColor: "background.paper",
                  borderRadius: 3,
                  transition: "all 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-6px)",
                    boxShadow: "0 12px 24px rgba(59, 130, 246, 0.15)",
                  },
                  border: "1px solid rgba(59, 130, 246, 0.15)",
                }}
              >
                <CardContent
                  sx={{
                    p: { xs: 3, md: 4 },
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    textAlign: "center",
                    height: "100%",
                  }}
                >
                  <Box sx={{ mb: 2 }}>{icons[index % icons.length]}</Box>
                  <Chip
                    label={achievement.year}
                    size="small"
                    sx={{
                      mb: 1.5,
                      bgcolor: "rgba(59,130,246,0.12)",
                      color: "primary.main",
                      fontWeight: 600,
                    }}
                  />
                  <Typography
                    variant="h6"
                    sx={{
                      fontSize: { xs: "1.05rem", md: "1.15rem" },
                      fontWeight: 700,
                      color: "text.primary",
                      mb: 0.75,
                    }}
                  >
                    {achievement.title}
                  </Typography>
                  <Typography
                    variant="subtitle2"
                    sx={{
                      fontWeight: 600,
                      color: "primary.main",
                      mb: 1,
                    }}
                  >
                    {achievement.event}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      fontSize: "0.875rem",
                      color: "text.secondary",
                    }}
                  >
                    {achievement.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Achievements;
