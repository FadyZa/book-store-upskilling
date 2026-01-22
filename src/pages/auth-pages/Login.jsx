// import "./login.css";
import { useContext, useState } from "react";
import FormHead from "../../components/authComponents/FormHead";
import { Box, Button, Stack, TextField, Typography } from "@mui/material";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { AuthContext } from "../../context/authContext";
import { loginApi } from "../../apis/enpoints/authApi";

export default function Login() {
  const { login } = useContext(AuthContext);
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
      const res = await loginApi(data);
      login(res.data.data.accessToken, res.data.data.profile);
      toast.success("User Logged In !");
      navigate("/app", { replace: true });
    } catch (error) {
      console.log(error);
      const errMsg = error?.response?.data?.message || error.message;
      console.log(errMsg);
      const isMsgArr = Array.isArray(errMsg);
      toast.error(
        (isMsgArr ? errMsg[0] : errMsg) || "Sorry, Something Went Wrong !"
      );
      console.log(error);
    } finally {
      setIsLoading(false);
      reset();
    }
  };

  return (
    <>
      <FormHead title="Login to your account" subtitle="Welcome Back!" />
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
          <Link
            style={{ marginBlock: "10px", color: "#6251DD", display: "block" }}
            to="/forgetpass"
          >
            Did you forget your password?
          </Link>
        </Box>

        <Stack spacing={2}>
          <Button
            variant="contained"
            fullWidth
            className="main-btn"
            type="submit"
            loading={isLoading}
            loadingPosition="end"
          >
            Login
          </Button>
          <Button
            component={Link}
            to="/register"
            variant="outlined"
            fullWidth
            className="sec-btn"
            type="button"
          >
            Register
          </Button>
        </Stack>
      </form>
    </>
  );
}
