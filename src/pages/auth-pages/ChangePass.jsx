// import "./login.css";
import FormHead from "../../components/authComponents/FormHead";
import { Box, Button, Stack, TextField, Typography } from "@mui/material";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

export default function ChangePass() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = (data) => {
    try {
      console.log(data);
      toast.success("User Logged In !");
    } catch (error) {
      console.log(error);
    }

    reset();
  };

  return (
    <>
      <FormHead title="Login to your account" subtitle="Welcome Back!" />
      <form onSubmit={handleSubmit(onSubmit)} style={{ width: "100%" }}>
        <Box sx={{ mb: 2 }}>
          <Typography sx={{ mb: 0.5, color: "#090937", fontWeight: "600" }}>
            Old Password
          </Typography>
          <TextField
            fullWidth
            type="password"
            {...register("oldPassword", {
              required: "Password is required",
              minLength: {
                value: "6",
                message: "Min Length of password is 6 characters",
              },
            })}
            placeholder="***********"
            error={errors?.oldPassword}
            helperText={errors?.oldPassword?.message}
          />
        </Box>

        <Box sx={{ mb: 2 }}>
          <Typography sx={{ mb: 0.5, color: "#090937", fontWeight: "600" }}>
            New Password
          </Typography>
          <TextField
            fullWidth
            type="password"
            {...register("newPassword", {
              required: "Password is required",
              minLength: {
                value: "6",
                message: "Min Length of password is 6 characters",
              },
            })}
            placeholder="***********"
            error={errors?.newPassword}
            helperText={errors?.newPassword?.message}
          />
        </Box>

        <Button
          variant="contained"
          fullWidth
          className="main-btn"
          type="submit"
        >
          Send
        </Button>
      </form>
    </>
  );
}
