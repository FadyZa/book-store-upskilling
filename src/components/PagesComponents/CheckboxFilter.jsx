import { Checkbox, FormControlLabel, FormGroup } from "@mui/material";

export default function CheckboxFilter({ options }) {
  return (
    <FormGroup>
      {options.map((option) => (
        <FormControlLabel control={<Checkbox />} label={option} />
      ))}
    </FormGroup>
  );
}
