import "./home.css";
import HeroSwiper from "../../sections/HeroSwiper";
import CategoriesSwiper from "../../sections/CategoriesSwiper";
import NewBooks from "../../sections/NewBooks";
import FeaturedBook from "../../sections/FeaturedBook";
import BookSale from "../../sections/BookSale";
import Newsletter from "../../sections/NewsLetter";
import LatestArticles from "../../sections/LatestArticles";
import { useDispatch, useSelector } from "react-redux";
import { fetchBooks } from "../../redux/bookSlice";
import { useEffect } from "react";

export default function Home() {
  const dispatch = useDispatch();

  const { list, loading } = useSelector((state) => state.books);

  useEffect(() => {
    dispatch(fetchBooks({ page: 1, limit: 10 }));
  }, [dispatch]);

  return (
    <>
      <HeroSwiper />
      <CategoriesSwiper />
      <NewBooks loading={loading} books={list} />
      <FeaturedBook loading={loading} books={list} />
      <BookSale />
      <Newsletter />
      <LatestArticles />
    </>
  );
}
