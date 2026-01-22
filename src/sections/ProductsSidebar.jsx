import FilterAccordion from "../components/PagesComponents/FilterAccordion";
import PriceFilter from "../components/PagesComponents/PriceFilter";
import CheckboxFilter from "../components/PagesComponents/CheckboxFilter";

export default function ProductsSidebar() {
  const categoryOptions = [
    "category 1",
    "category 2",
    "category 3",
    "category 4",
  ];
  const authorOptions = [
    "author 1",
    "author 2",
    "author 3",
    "author 4",
    "author 5",
    "author 6",
  ];
  return (
    <div>
      <FilterAccordion title={"title"}>
        <PriceFilter />
      </FilterAccordion>

      <FilterAccordion title={"category"}>
        <CheckboxFilter options={categoryOptions} />
      </FilterAccordion>

      <FilterAccordion title={"author"}>
        <CheckboxFilter options={authorOptions} />
      </FilterAccordion>
    </div>
  );
}
