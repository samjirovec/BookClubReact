import { AppBar, Grid, Link, List, ListItem, Typography } from "@mui/material";
import "./styles.scss";

const HEADER_STYLE = {
    borderBottom: '3px solid #8B6F47',
}

const SUB_HEADER_STYLE = {
    borderTop: '3px solid #5E8C61',
    height: '60px',
    display: 'flex',
    alignItems: 'center',
}

export function Header() {
  return (
    <AppBar position="static" className="primary-color-bg light-accent-color-text">
        <Grid container>
            <Grid size={12} style={HEADER_STYLE}>
                <div style={{ display: 'flex', alignItems: 'center', paddingLeft: "15px" }}>
                <div className="gorilla-icon-wrapper" style={{ paddingRight: "5px"}}>
                    <span className="gorilla-bg" />
                    <span className="gorilla-emoji" role="img" aria-label="gorilla">🦍</span>
                </div>
                <div style={{ flex: 1 }}>
                    <Typography variant="h6" component="div" sx={{ flexGrow: 1, textAlign: 'left', padding: 2, paddingLeft: 0, paddingBottom: 0 }}>
                        ApesTogether Book Club
                    </Typography>
                    <Typography variant="subtitle1" component="div" sx={{ flexGrow: 1, textAlign: 'left', paddingLeft: 0, paddingBottom: 2 }}>
                        Primates who Read
                    </Typography>
                </div>
                </div>
            </Grid>
            <Grid size={12} className="canopy-color-bg " style={SUB_HEADER_STYLE}>
                <List style={{ display: "flex", flexDirection: "row", padding: 0 }}>
                    <ListItem style={{ width: "auto" }}>
                        <Link className="light-accent-color-text accent-color-hover animated-underline" href="#currentbooks" underline="none">Current Book</Link>
                    </ListItem>
                    <ListItem style={{ width: "auto" }}>
                        <Link className="light-accent-color-text accent-color-hover animated-underline" href="#pastbooks" underline="none">Past Books</Link>
                    </ListItem>
                    <ListItem style={{ width: "auto" }}>
                        <Link className="light-accent-color-text accent-color-hover animated-underline" href="#members" underline="none">Members</Link>
                    </ListItem>
                </List>
            </Grid>
        </Grid>
    </AppBar>
  );
}