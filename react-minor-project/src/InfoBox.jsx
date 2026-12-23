import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

export default function InfoBox() {
    const imageUrl = "https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80";

    let info = {
        city: "London",
        country: "UK",
        temperature: 19.24,
        humidity: 78,
        sunrise: 1687000000,
        sunset: 1687050000
    }
   
    return (
         <div ClassName="InfoBox">
            <h1>Weather Information-{info.city}, {info.country}</h1>
        <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={imageUrl}
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}, {info.country}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
         <div>Temperature: {info.temperature}°C</div>
         <div>Humidity: {info.humidity}%</div>
         <div>Sunrise: {new Date(info.sunrise * 1000).toLocaleTimeString()}</div>
         <div>Sunset: {new Date(info.sunset * 1000).toLocaleTimeString()}</div>
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small">Share</Button>
        <Button size="small">Learn More</Button>
      </CardActions>
    </Card>
 </div>
    )
}; 