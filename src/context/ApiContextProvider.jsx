import { useState } from "react";
import useFetch from "../hooks/useFetch";
import ApiContext from "./ApiContext";

const ApiProvider = ({ children }) => {
  const [OpenModal, setOpenModal] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [filteredBooks, setFilteredBooks] = useState(null);


  const {
    Apidata: AllBooks,
    loader: booksLoader,
    setLoader,
  } = useFetch("http://localhost:4020/api/books");

  const { Apidata: SummaryData } = useFetch('http://localhost:4020/api/reading-list/summary')
  const { Apidata: ReadingList } = useFetch('http://localhost:4020/api/reading-list')




  return (
    <ApiContext.Provider
      value={{
        AllBooks,
        booksLoader,
        selectedId,
        setSelectedId,
        OpenModal,
        setOpenModal,
        filteredBooks,
        setFilteredBooks,
        setLoader,
        SummaryData,
        ReadingList
      }}
    >
      {children}
    </ApiContext.Provider>
  );
};

export default ApiProvider;
