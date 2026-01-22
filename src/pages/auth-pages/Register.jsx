import FormHead from "../../components/authComponents/FormHead";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import {
  Box,
  Button,
  FormControl,
  Grid,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import { registerApi } from "../../apis/enpoints/authApi";

export default function Register() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const res = await registerApi(data);
      console.log("FormData: " + data);
      console.log(res);
      toast.success(res.data.data.message);
      navigate("/login", { replace: true });
    } catch (error) {
      console.log(error);
      const errMsg = error?.response?.data?.message || error.message;
      console.log(errMsg);
      const isMsgArr = Array.isArray(errMsg);
      toast.error(
        (isMsgArr ? errMsg[0] : errMsg) || "Sorry, Something Went Wrong !"
      );
    }

    reset();
  };

  return (
    <>
      <FormHead title="Register a new account" subtitle="Create new acccount" />
      <form onSubmit={handleSubmit(onSubmit)} style={{ width: "100%" }}>
        <Grid container spacing={2} sx={{ mb: 2 }}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Box>
              <Typography sx={{ mb: 0.5, color: "#090937", fontWeight: "600" }}>
                First Name
              </Typography>
              <TextField
                fullWidth
                type="text"
                {...register("first_name", {
                  required: "First Name is required",
                })}
                placeholder="John"
                error={errors.first_name}
                helperText={errors?.first_name?.message}
              />
            </Box>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Box>
              <Typography sx={{ mb: 0.5, color: "#090937", fontWeight: "600" }}>
                Last Name
              </Typography>
              <TextField
                fullWidth
                type="text"
                {...register("last_name", {
                  required: "First Name is required",
                })}
                placeholder="Doe"
                error={errors.last_name}
                helperText={errors?.last_name?.message}
              />
            </Box>
          </Grid>
        </Grid>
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
        </Box>

        <Box sx={{ mb: 2 }}>
          <Typography sx={{ mb: 0.5, color: "#090937", fontWeight: "600" }}>
            Role
          </Typography>
          <FormControl fullWidth>
            <Select
              {...register("role", {
                required: "Role is required",
              })}
              defaultValue={"Customer"}
              id="demo-simple-select"
            >
              <MenuItem value={"Admin"}>Admin</MenuItem>
              <MenuItem value={"Customer"}>Customer</MenuItem>
            </Select>
          </FormControl>
        </Box>

        <Stack spacing={2}>
          <Button
            variant="contained"
            fullWidth
            className="main-btn"
            type="submit"
          >
            Register
          </Button>
          <Button
            component={Link}
            to="/login"
            variant="outlined"
            fullWidth
            className="sec-btn"
            type="button"
          >
            Login
          </Button>
        </Stack>
      </form>
    </>
  );
}
