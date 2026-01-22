// import "./login.css";
import FormHead from "../../components/authComponents/FormHead";
import { Box, Button, TextField, Typography } from "@mui/material";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { resetPasswordApi } from "../../apis/enpoints/authApi";

export default function ResetPass() {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = async (data) => {
    try {
      console.log(data);
      setIsLoading(true);
      const res = await resetPasswordApi(data);
      toast.success(res.data.message);
      navigate("/changepass", { replace: true });
    } catch (error) {
      toast.error(error.response.data.message);
    } finally {
      setIsLoading(false);
    }

    reset();
  };

  return (
    <>
      <FormHead title="Reset Your Password Now !" subtitle="Welcome Back!" />
      <form onSubmit={handleSubmit(onSubmit)} style={{ width: "100%" }}>
        <Box sx={{ mb: 2 }}>
          <Typography sx={{ mb: 0.5, color: "#090937", fontWeight: "600" }}>
            E-mail
          </Typography>
          <TextField
            fullWidth
            type="text"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^\S+@\S+\.\S+$/,
                message: "Invalid Email!",
              },
            })}
            placeholder="john@mail.com"
            error={errors.email}
            helperText={errors?.email?.message}
          />
        </Box>

        <Box sx={{ mb: 2 }}>
          <Typography sx={{ mb: 0.5, color: "#090937", fontWeight: "600" }}>
            OTP
          </Typography>
          <TextField
            fullWidth
            type="number"
            {...register("otp", {
              required: "OTP is required",
            })}
            placeholder="1234"
            error={errors?.otp}
            helperText={errors?.otp?.message}
          />
        </Box>

        <Box sx={{ mb: 2 }}>
          <Typography sx={{ mb: 0.5, color: "#090937", fontWeight: "600" }}>
            Password
          </Typography>
          <TextField
            fullWidth
            type="password"
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: "6",
                message: "Min Length of password is 6 characters",
              },
            })}
            placeholder="***********"
            error={errors?.password}
            helperText={errors?.password?.message}
          />
        </Box>

        <Button
          variant="outlined"
          fullWidth
          className="sec-btn"
          type="submit"
          loading={isLoading}
          loadingPosition="end"
        >
          Send
        </Button>
      </form>
    </>
  );
}
