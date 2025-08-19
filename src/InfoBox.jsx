import React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";

export default function InfoBox({ info }) {
  const INIT_URL = "https://images.unsplash.com/photo-1504384308090-c894fdcc538d";

  return (
    <div className="InfoBox">
      <h1>Weather Info</h1>
      <Card sx={{ maxWidth: 345, margin: "auto" }}>
        <CardMedia
          sx={{ height: 140 }}
          image={INIT_URL}
          title="Weather background"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            {info.city}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            <p>Temperature = {info.temp}°C</p>
            <p>Humidity = {info.humidity}%</p>
            <p>Min Temp = {info.tempMin}°C</p>
            <p>Max Temp = {info.tempMax}°C</p>
            <p>Feels Like = {info.feelsLike}°C</p>
            <p>Weather: {info.weather}</p>
          </Typography>
        </CardContent>
      </Card>
    </div>
  );
}
