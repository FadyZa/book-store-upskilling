import {
  Box,
  CircularProgress,
  Container,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  NativeSelect,
  Pagination,
  Select,
  Skeleton,
} from "@mui/material";
import "./products.css";
import AppBreadcrumb from "../../components/sharedComponents/AppBreadcrumb";
import ProductsSidebar from "../../sections/ProductsSidebar";
import BookCard from "../../components/PagesComponents/BookCard";
import { useEffect, useState } from "react";
import { ArrowDownward } from "@mui/icons-material";
import { useDispatch, useSelector } from "react-redux";
import { fetchBooks } from "../../redux/bookSlice";

function Products() {
  const dispatch = useDispatch();
  const { list, loading, total } = useSelector((state) => state.books);
  const limit = 5;
  const pagesCount = total / limit;
  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState("alphabetically-az");

  const handleChange = (event) => {
    setSortBy(event.target.value);
    console.log("Selected:", event.target.value);
  };

  function handlePaginate(event, value) {
    setPage(value);
  }

  useEffect(() => {
    dispatch(fetchBooks({ page: page, limit: limit }));
  }, [dispatch, page, limit]);

  return (
    <>
      <AppBreadcrumb path="products" />
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 3 }}>
            <ProductsSidebar />
          </Grid>

          <Grid size={{ xs: 12, md: 9 }}>
            <Box sx={{ minWidth: "220px", mb: "15px" }}>
              <FormControl>
                <Select
                  anchorOrigin={{
                    vertical: "bottom",
                    horizontal: "right",
                  }}
                  transformOrigin={{
                    vertical: "top",
                    horizontal: "right",
                  }}
                  value={sortBy}
                  onChange={handleChange}
                  sx={{
                    fontSize: "18px",
                    fontWeight: 600,
                    color: "#3f3f8f",
                    border: "none",
                    "& .MuiOutlinedInput-notchedOutline": {
                      border: "none",
                    },
                    "&:hover .MuiOutlinedInput-notchedOutline": {
                      border: "none",
                    },
                    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                      border: "none",
                    },
                    "& .MuiSelect-icon": {
                      color: "#3f3f8f",
                      fontSize: "28px",
                    },
                  }}
                >
                  <MenuItem value="alphabetically-az">
                    Alphabetically, A-Z
                  </MenuItem>
                  <MenuItem value="alphabetically-za">
                    Alphabetically, Z-A
                  </MenuItem>
                  <MenuItem value="price-low-high">Price, Low to High</MenuItem>
                  <MenuItem value="price-high-low">Price, High to Low</MenuItem>
                  <MenuItem value="date-new-old">Date, New to Old</MenuItem>
                  <MenuItem value="date-old-new">Date, Old to New</MenuItem>
                </Select>
              </FormControl>
            </Box>
            <Grid container spacing={5}>
              {loading
                ? Array.from({ length: 4 }).map((_, index) => (
                    <Grid key={index} size={{ xs: 12, sm: 6, md: 4 }}>
                      <Skeleton variant="rectangular" height={360} />
                      <Skeleton
                        variant="text"
                        width="50%"
                        gutterBottom
                        sx={{
                          fontSize: "1rem",
                          marginInline: "auto",
                        }}
                      />
                      <Skeleton
                        variant="text"
                        width="25%"
                        gutterBottom
                        sx={{ fontSize: "1rem", marginInline: "auto" }}
                      />
                      <Skeleton
                        variant="text"
                        width="20%"
                        sx={{ fontSize: "1rem", marginInline: "auto" }}
                      />
                    </Grid>
                  ))
                : list.map((book) => (
                    <Grid key={book._id} size={{ xs: 12, sm: 6, md: 4 }}>
                      <BookCard
                        name={book.name}
                        price={book.price}
                        author={book.author}
                        img={book.image}
                        id={book._id}
                      />
                    </Grid>
                  ))}
            </Grid>
          </Grid>

          <Grid size={12}>
            <Pagination
              onChange={handlePaginate}
              sx={{ margin: "20px auto" }}
              count={Math.ceil(pagesCount)}
              variant="outlined"
              shape="rounded"
            />
          </Grid>
        </Grid>
      </Container>
    </>
  );
}

export default Products;
