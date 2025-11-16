import ArticleList from "./ArticleList";
import SearchForm from "./SearchForm";
import { fetchArticles } from "../services/articleService";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { useState } from "react";
import ReactPaginate from "react-paginate";
import css from "./AppSearch.module.css";

export default function AppSearch() {
  const [topic, setTopic] = useState("");
  const [page, setPage] = useState(1);

  const { data, isSuccess, isLoading, isError } = useQuery({
    queryKey: ["articles", topic, page],
    queryFn: () => fetchArticles(topic, page),
    enabled: topic !== "",
    placeholderData: keepPreviousData,
  });

  const handleSearch = (topic: string) => {
    setTopic(topic);
    setPage(1);
    // console.log({ topic });
  };

  const handlePageClick = ({ selected }: { selected: number }) => {
    setPage(selected + 1);
  };

  return (
    <>
      <h2>SearchForm</h2>
      <SearchForm onSubmit={handleSearch} />
      {isLoading && <p>Loading...</p>}
      {isError && <p>Oops! Something went wrong...</p>}
      {isSuccess && (
        <>
          <ArticleList items={data?.hits} />
          <ReactPaginate
            breakLabel="..."
            nextLabel=">"
            // initialPage={page}
            onPageChange={handlePageClick}
            containerClassName={css.pagination}
            activeClassName={css.active}
            pageRangeDisplayed={5}
            pageCount={data?.nbPages}
            forcePage={page - 1}
            previousLabel="<"
            renderOnZeroPageCount={null}
          />
        </>
      )}
    </>
  );
}
