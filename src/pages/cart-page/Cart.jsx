import CartProductsTable from "../../sections/CartProductsTable";
import CartTotalCard from "../../sections/CartTotalCard";
import AppBreadcrumb from "../../components/sharedComponents/AppBreadcrumb";
import { Grid, Container } from "@mui/material";
function Cart() {
  return (
    <>
      <AppBreadcrumb path="cart" />
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Grid container spacing={3}>
          {/* Products Details Section */}
          <Grid item size={{ xs: 12, md: 7 }}>
            <CartProductsTable />
          </Grid>

          {/* Cart Total Card */}
          <Grid size={{ xs: 12, md: 5 }}>
            <CartTotalCard />
          </Grid>
        </Grid>
      </Container>
    </>
  );
}

export default Cart;
