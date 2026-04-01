"use client";

import SearchIcon from "@mui/icons-material/Search";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Typography from "@mui/material/Typography";
import { useState } from "react";

import { toLabel } from "~/api/labels";
import InfoLabel from "~/gen/forest-ui/esm/components/InfoLabel";
import * as Icons from "~/gen/forest-ui/esm/icons";

import IconDialog, { SelectedIcon } from "./IconDialog";

const dynamicComponents = Object.fromEntries(
  Object.entries(Icons).map(([name, Component]) => [name, Component])
);

export default function IconList() {
  const [search, setSearch] = useState<string>("");
  const [selectedIcon, setSelectedIcon] = useState<SelectedIcon | null>(null);

  const components = Object.entries(dynamicComponents).filter(([file]) =>
    file.toLowerCase().includes(search.toLowerCase())
  );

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
        <IconDialog
          selectedIcon={selectedIcon}
          setSelectedIcon={setSelectedIcon}
        />
      )}
    </Card>
  );
}
