import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { Route } from "next";

import Error404 from "~/components/images/Error404";
import NextLink from "~/components/NextLink";

export default function NotFound() {
  return (
    <Container>
      <Stack
        sx={{
          alignItems: "center",
          justifyContent: "center",
          width: 1,
          height: "100vh",
          minHeight: { xs: 450, sm: 600, md: 800 },
        }}
      >
        <Stack
          spacing={{ xs: 4, sm: 1 }}
          sx={{ height: 1, width: "100%", justifyContent: "center" }}
        >
          <Error404 />
          <Stack
            spacing={2.25}
            sx={{ mt: { sm: -5, lg: -6.25 }, alignItems: "center" }}
          >
            <Typography
              sx={{ width: { xs: 210, sm: 300 }, textAlign: "center" }}
            >
              Looks like you&apos;ve taken a wrong turn. Let&apos;s get you back
              on track!
            </Typography>
            <Button
              component={NextLink}
              href={"/" satisfies Route}
              size="medium"
              variant="contained"
            >
              Back to Home Page
            </Button>
          </Stack>
        </Stack>
      </Stack>
    </Container>
  );
}
