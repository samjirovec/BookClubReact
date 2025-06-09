import { Card, Grid, Typography } from "@mui/material";

interface BookProps {
    title: string;
    author: string;
    summary: string;
    coverImageUrl: string;
    meetingDate: string;
    location: string;
    discussionLeader: string;
}

export function CurrentBook(props: BookProps) {
  return (
    <Card style={{backgroundColor: 'white'}}>
        <Grid container spacing={4}>
            <Grid size={3}>
                {/* Book cover image */}
                <img src={props.coverImageUrl} alt="Book Cover" style={{ width: '100%', height: 'auto', padding: "20px" }} />
            </Grid>
            <Grid size={9} style={{ padding: "20px" }}>
                <Typography variant="h6" component="div" sx={{ marginBottom: 1, textAlign: 'left' }}>
                    {props.title}
                </Typography>
                <Typography className="accent-color-text" variant="subtitle1" component="div" sx={{ textAlign: 'left' }}>
                    by {props.author}
                </Typography>
                <Typography variant="subtitle1" component="div" sx={{ textAlign: 'left' }}>
                    {props.summary}
                </Typography>
                <hr style={{ border: "none", borderTop: "1px solid #eee", margin: "16px 0" }} />
                <Typography variant="body2" component="div" sx={{ textAlign: 'left', marginTop: 1 }}>
                    Meeting: {props.meetingDate} at {props.location}
                </Typography>
                <Typography variant="body2" component="div" sx={{ textAlign: 'left' }}>
                    Discussion Leader: {props.discussionLeader}
                </Typography>
            </Grid>
        </Grid>
    </Card>
  );
}