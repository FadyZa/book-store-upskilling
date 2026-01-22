// import "./login.css";
import FormHead from "../../components/authComponents/FormHead";
import { Box, Button, Stack, TextField, Typography } from "@mui/material";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { forgotPasswordApi } from "../../apis/enpoints/authApi";
import { toast } from "react-toastify";

export default function ForgetPass() {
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
      setIsLoading(true);
      const res = await forgotPasswordApi(data.email);
      toast.success(res.data.message);
      navigate("/resetpass", { replace: true });
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }

    reset();
  };

  return (
    <>
      <FormHead title="Forget Password!!" subtitle="Welcome Back!" />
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
