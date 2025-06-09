import { Grid } from "@mui/material";
import "../global/styles.scss";
import { CurrentBook } from "./CurrentBook";

export function Body() {
  return (
    <Grid 
        className="secondary-color-bg" 
        container spacing={2} 
        style={{ padding: '20px', minHeight: 'calc(100vh - 150px)', justifyContent: 'center' }}
    >
      <Grid size={6} id="currentbooks">
        <h2>Current Book Section</h2>
        <CurrentBook 
            title="Parable of the Sower" 
            author="Octavia Butler" 
            summary="In 2024, with the world descending into madness and anarchy, one woman begins a fateful journey toward a better future." 
            coverImageUrl="https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1442169447i/52397.jpg" 
            meetingDate="Monday, May 13" 
            location="Discord" 
            discussionLeader="Louis" 
        />
      </Grid>

      <Grid size={12} id="pastbooks">
        <h2>Past Books Section</h2>
        {/* Placeholder for past books content */}
      </Grid>

      <Grid size={12} id="members">
        <h2>Members Section</h2>
        {/* Placeholder for members content */}
      </Grid>
    </Grid>
  );
}