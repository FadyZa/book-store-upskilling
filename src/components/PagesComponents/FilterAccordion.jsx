import { ExpandMore } from "@mui/icons-material";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Typography,
} from "@mui/material";

export default function FilterAccordion({ children, title }) {
  return (
    <Accordion
      elevation={0}
      sx={{
        background: "transparent",
        px: 0,
        borderBottom: "1px solid #E0E0E0",
        "&:before": {
          display: "none",
        },
      }}
    >
      <AccordionSummary expandIcon={<ExpandMore />} sx={{ px: "0" }}>
        <Typography fontWeight={600} component="span">
          {title}
        </Typography>
      </AccordionSummary>
      <AccordionDetails>{children}</AccordionDetails>
    </Accordion>
  );
}
