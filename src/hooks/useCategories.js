import { fetchAllCategories } from "../apis/enpoints/categoryApi";
import useApi from "./useApi";

export default function useCategories() {
  return useApi(fetchAllCategories);
}
