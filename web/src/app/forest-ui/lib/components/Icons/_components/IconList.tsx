"use client";

import SearchIcon from "@mui/icons-material/Search";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Divider from "@mui/material/Divider";
import Grid from "@mui/material/Grid";
import { OverridableComponent } from "@mui/material/OverridableComponent";
import Stack from "@mui/material/Stack";
import { useTheme } from "@mui/material/styles";
import { SvgIconTypeMap } from "@mui/material/SvgIcon";
import TextField from "@mui/material/TextField";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Typography from "@mui/material/Typography";
import { useState } from "react";

import { toLabel } from "~/api/labels";
import CodeBlock from "~/components/CodeBlock";
import InfoLabel from "~/gen/forest-ui/esm/components/InfoLabel";
import * as Icons from "~/gen/forest-ui/esm/icons";

const dynamicComponents = Object.fromEntries(
  Object.entries(Icons).map(([name, Component]) => [name, Component])
);

interface SelectIcon {
  icon: OverridableComponent<SvgIconTypeMap<object, "svg">> & {
    muiName: string;
  };
  name: string;
  title: string;
}

export default function IconList() {
  const theme = useTheme();
  const [search, setSearch] = useState<string>("");
  const [selectedIcon, setSelectedIcon] = useState<SelectIcon | null>(null);

  const components = Object.entries(dynamicComponents).filter(([file]) =>
    file.toLowerCase().includes(search.toLowerCase())
  );

  const palettes: {
    foreground: string | undefined;
    background: string | undefined;
  }[] = [
    {
      foreground: theme.vars?.palette.primary.main,
      background: theme.vars?.palette.primary.contrastText,
    },
    {
      foreground: theme.vars?.palette.text.primary,
      background: theme.vars?.palette.background.default,
    },
    {
      foreground: theme.vars?.palette.text.disabled,
      background: theme.vars?.palette.background.default,
    },
  ];

  return (
    <Card>
      <CardContent>
        <Stack gap={2}>
          <InfoLabel
            info="Enter the name of the icon you wish to search for."
            label="Search"
          >
            <TextField
              fullWidth
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search..."
              slotProps={{
                input: {
                  endAdornment: <SearchIcon />,
                },
              }}
              value={search}
            />
          </InfoLabel>
          <ToggleButtonGroup
            exclusive
            onChange={(_, value) => {
              console.log(value);
              const found = components.find(([name]) => name === value);
              if (found) {
                console.log("found");
                const [name, component] = found;
                setSelectedIcon({
                  title: toLabel(value.replace("Icon", "")).label,
                  name,
                  icon: component,
                });
              }
            }}
          >
            <Grid
              columns={{ xs: 6, sm: 8, md: 6, lg: 8, xl: 12 }}
              container
              spacing={1}
              width="100%"
            >
              {components.length ? (
                components.map(([file, Component]) => (
                  <Grid key={file} size={1}>
                    <ToggleButton
                      fullWidth
                      sx={{
                        border: 0,
                      }}
                      value={file}
                    >
                      <Stack
                        alignItems="center"
                        gap={1}
                        justifyContent="center"
                        width="100%"
                      >
                        <Component {...{ fontSize: "large" }} />
                        <Typography
                          noWrap
                          textAlign="center"
                          textOverflow="ellipsis"
                          textTransform="none"
                          variant="caption"
                          width="100%"
                        >
                          {toLabel(file.replace("Icon", "")).label}
                        </Typography>
                      </Stack>
                    </ToggleButton>
                  </Grid>
                ))
              ) : (
                <Typography
                  color="textSecondary"
                  textAlign="center"
                  width="100%"
                >
                  No components match your search
                </Typography>
              )}
            </Grid>
          </ToggleButtonGroup>
        </Stack>
      </CardContent>
      {selectedIcon && (
        <Dialog fullWidth onClose={() => setSelectedIcon(null)} open>
          <DialogTitle>{selectedIcon.title}</DialogTitle>
          <DialogContent>
            <Stack>
              <CodeBlock language="typescript">
                {`import ${selectedIcon.name}Icon from "@forest/ui/icons/${selectedIcon.name.replace("Icon", "")}";`}
              </CodeBlock>
              <Grid
                alignItems="center"
                columns={5}
                container
                px={4}
                py={2}
                spacing={3}
              >
                <Grid
                  alignItems="center"
                  container
                  justifyContent="center"
                  size={3}
                  sx={{
                    borderRadius: (theme) => theme.shape.borderRadius,
                    background: (theme) =>
                      `repeating-conic-gradient(rgba(${theme.vars?.palette.text.primaryChannel} / 0.3) 0 25%, rgba(${theme.vars?.palette.text.primaryChannel} / 0.1) 0 50%) 50% / 20px 20px`,
                  }}
                >
                  <selectedIcon.icon
                    sx={{
                      fontSize: "unset",
                      width: "80%",
                      height: "unset",
                      aspectRatio: 1,
                    }}
                  />
                </Grid>
                <Grid columns={1} container height="80%" size={2}>
                  <Grid size={1}>
                    <Stack
                      alignItems="center"
                      direction="row"
                      gap={3}
                      justifyContent="center"
                    >
                      <selectedIcon.icon fontSize="small" />
                      <selectedIcon.icon fontSize="medium" />
                      <selectedIcon.icon fontSize="large" />
                    </Stack>
                  </Grid>
                  {palettes.map(({ foreground, background }, index) => (
                    <Grid
                      columns={2}
                      container
                      key={index}
                      size={1}
                      spacing={0}
                    >
                      <Grid container justifyContent="end" size={1}>
                        <Stack
                          alignItems="center"
                          justifyContent="center"
                          sx={{
                            py: 1,
                            px: 2,
                            borderRadius: (theme) => theme.shape.borderRadius,
                          }}
                        >
                          <selectedIcon.icon
                            sx={{
                              color: foreground,
                            }}
                          />
                        </Stack>
                      </Grid>
                      <Grid container justifyContent="start" size={1}>
                        <Stack
                          alignItems="center"
                          justifyContent="center"
                          sx={{
                            py: 1,
                            px: 2,
                            borderRadius: (theme) => theme.shape.borderRadius,
                            background: foreground,
                          }}
                        >
                          <selectedIcon.icon
                            sx={{
                              color: background,
                            }}
                          />
                        </Stack>
                      </Grid>
                    </Grid>
                  ))}
                </Grid>
              </Grid>
            </Stack>
          </DialogContent>
          <Divider />
          <DialogActions>
            <Button onClick={() => setSelectedIcon(null)}>Close</Button>
          </DialogActions>
        </Dialog>
      )}
    </Card>
  );
}
