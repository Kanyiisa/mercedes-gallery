import { useState, useEffect } from "react";
import { Box, Typography, TextField } from "@mui/material";

import Sidebar from "./components/Sidebar";
import Gallery from "./components/Gallery";
import { carData } from "./data/cars";

function App() {
  const classes = Object.keys(carData);

  const [selectedClass, setSelectedClass] = useState("");
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  const filteredCars =
    selectedClass !== ""
      ? carData[selectedClass as keyof typeof carData].filter((car) =>
          car.name
            .toLowerCase()
            .includes(debouncedSearch.toLowerCase())
        )
      : [];

  return (
    <Box
      sx={{
        display: "flex",
        backgroundColor: "#0f0f0f",
        minHeight: "100vh",
        width: "100vw",
      }}
    >
      <Sidebar
        classes={classes}
        selected={selectedClass}
        onSelect={setSelectedClass}
      />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          marginLeft: "240px",
          backgroundColor: "#0f0f0f",
          minHeight: "100vh",
          padding: 4,
        }}
      >
        <Typography
          variant="h3"
          sx={{
            color: "#fff",
            fontWeight: 700,
            marginBottom: 3,
          }}
        >
          Mercedes-Benz Gallery
        </Typography>

        <TextField
          label="Search cars"
          variant="outlined"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{
            marginBottom: 4,
            width: "300px",
            input: {
              color: "white",
            },
            label: {
              color: "#aaa",
            },
          }}
        />

        {selectedClass !== "" ? (
          <Gallery images={filteredCars} />
        ) : (
          <Typography sx={{ color: "#777" }}>
            Select a Mercedes class 👈
          </Typography>
        )}
      </Box>
    </Box>
  );
}

export default App;