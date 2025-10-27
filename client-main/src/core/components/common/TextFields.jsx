// import React from "react";
// import { TextField } from "@mui/material";

// const TextFields = ({
//   label,
//   name,
//   value,
//   onChange,
//   type = "text",
//   fullWidth = true,
// }) => {
//   return (
//     <TextField
//       label={label}
//       name={name}
//       value={value}
//       onChange={onChange}
//       type={type}
//       fullWidth={fullWidth}
//       margin="normal"
//       sx={{
//         borderRadius: 2,
//         backgroundColor: "#fff",
//       }}
//     ></TextField>
//   );
// };

// export default TextFields;

import React from "react";

import { TextField } from "@mui/material";

const CommonTextField = ({
  label,
  value,
  onChange,
  type = "text",
  variant = "outlined",
  size = "small",
  fullWidth = true,
  ...rest
}) => {
  return (
    <TextField
      label={label}
      value={value}
      onChange={onChange}
      type={type}
      variant={variant}
      size={size}
      fullWidth={fullWidth}
      sx={{
        borderRadius: 2,
        "& .MuiOutlinedInput-root": {
          borderRadius: 2,
        },
      }}
      {...rest}
    />
  );
};

export default CommonTextField;