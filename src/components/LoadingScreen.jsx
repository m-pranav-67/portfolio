import React, { useEffect, useState } from "react";
import { Box, Typography, Fade, LinearProgress, Stack } from "@mui/material";

const LoadingScreen = ({ onComplete }) => {
  const [showLogo, setShowLogo] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const logoTimer = window.setTimeout(() => setShowLogo(true), 100);
    const contentTimer = window.setTimeout(() => setShowContent(true), 500);
    const fadeOutTimer = window.setTimeout(() => setFadeOut(true), 1800);
    const completeTimer = window.setTimeout(() => onComplete?.(), 2200);

    return () => {
      window.clearTimeout(logoTimer);
      window.clearTimeout(contentTimer);
      window.clearTimeout(fadeOutTimer);
      window.clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <Fade in={!fadeOut} timeout={{ enter: 800, exit: 600 }}>
      <Box
        sx={{
          position: "fixed",
          inset: 0,
          zIndex: 1400,
          backgroundColor: "#0F172A",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100vh",
          width: "100vw",
        }}
      >
        <Stack spacing={3} alignItems="center" textAlign="center" sx={{ width: "100%", px: 3 }}>
          <Fade in={showLogo} timeout={800}>
            <Typography
              variant="h2"
              sx={{
                color: "common.white",
                fontWeight: 700,
                letterSpacing: 1,
                fontFamily: "inherit",
              }}
            >
              {"<PRANAV />"}
            </Typography>
          </Fade>

          <Fade in={showContent} timeout={800}>
            <Box sx={{ width: "100%", maxWidth: 360 }}>
              <Typography
                variant="h6"
                sx={{
                  color: "rgba(255,255,255,0.78)",
                  mt: 1,
                  mb: 3,
                }}
              >
                Building...
              </Typography>
              <LinearProgress
                variant="indeterminate"
                sx={{
                  height: 6,
                  borderRadius: 3,
                  backgroundColor: "rgba(255,255,255,0.12)",
                  overflow: "hidden",
                  ".MuiLinearProgress-bar": {
                    borderRadius: 3,
                    backgroundImage:
                      "linear-gradient(90deg, #60A5FA 0%, #3B82F6 50%, #2563EB 100%)",
                  },
                }}
              />
            </Box>
          </Fade>
        </Stack>
      </Box>
    </Fade>
  );
};

export default LoadingScreen;
