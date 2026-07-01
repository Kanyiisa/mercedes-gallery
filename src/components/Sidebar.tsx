import {
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Typography,
  Box,
} from "@mui/material";

interface Props {
  classes: string[];
  selected: string;
  onSelect: (carClass: string) => void;
}

function Sidebar({ classes, selected, onSelect }: Props) {
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: 240,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
           width: 240,
           backgroundColor: "#ffffff",
             height: "100vh", // Force the sidebar to hit the bottom
           borderRight: "1px solid #ffffff",
          display: "flex",
          flexDirection: "column",
          paddingX: 2,
        },
      }}
    >
      {/* Logo / Title Area */}
      <Box sx={{ paddingY: 6, textAlign: "center" }}>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 800,
            letterSpacing: "0.2rem",
            textTransform: "uppercase",
            fontSize: "1rem",
            borderBottom: "1px solid rgb(0, 0, 0)",
            pb: 2,
          }}
        >
        Mercedes-Benz
        </Typography>
      </Box>

      <List sx={{ mt: 2 }}>
        {classes.map((item) => {
          const isSelected = selected === item;
          return (
            <ListItemButton
              key={item}
              selected={isSelected}
              onClick={() => onSelect(item)}
              sx={{
                borderRadius: "4px",
                mb: 1.5,
                transition: "all 0.3s ease",
                // Styling for when the item is selected
                "&.Mui-selected": {
                  backgroundColor: "#ffffff",
                  color: "#f8f2f2",
                  "&:hover": {
                    backgroundColor: "#eeeeee",
                  },
                },
                // Hover effect for non-selected items
                "&:hover": {
                  backgroundColor: "#d1d4da",
                  pl: 3, // Subtle "slide right" effect on hover
                },
              }}
            >
              <ListItemText
                primary={item}
                primaryTypographyProps={{
                  fontSize: "0.85rem",
                  fontWeight: isSelected ? 700 : 400,
                  letterSpacing: "0.05rem",
                }}
              />
            </ListItemButton>
          );
        })}
      </List>

      {/* Optional Footer Decoration */}
      <Box sx={{ mt: "auto", mb: 4, textAlign: "center", opacity: 0.3 }}>
        <Typography variant="caption" sx={{ fontSize: "0.6rem", letterSpacing: 2 }}>
          © 2026 MERCEDES-BENZ
        </Typography>
      </Box>
    </Drawer>
  );
}

export default Sidebar; 