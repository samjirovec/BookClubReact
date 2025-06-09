import { Typography } from "@mui/material";
import "./styles.scss";

const FOOTER_STYLE = {
    height: '90px',
    display: 'flex',
    alignItems: 'center',
    left: 0,
    bottom: 0,
    width: '100%',
    zIndex: 1300, // above default content
}

export function Footer() {
  return (
    <div className="primary-color-bg light-accent-color-text" style={FOOTER_STYLE}>
        <Typography variant="subtitle2" component="div" sx={{ flexGrow: 1, textAlign: 'center', padding: 2 }}>
            © 2025 ApesTogether Book Club. All rights reserved.
        </Typography>
    </div>
  );
}