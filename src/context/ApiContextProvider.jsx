
import { useState } from "react";
import useFetch from "../hooks/useFetch";
import ApiContext from "./ApiContext";

const ApiProvider = ({ children }) => {
  const [OpenModal, setOpenModal] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const {
    Apidata: AllBooks,
    loader: booksLoader,
  } = useFetch("http://localhost:4020/api/books");



  return (
    <ApiContext.Provider
      value={{
        AllBooks,
        booksLoader,
        selectedId,
        setSelectedId,
        OpenModal,
        setOpenModal,
      }}
    >
      {children}
    </ApiContext.Provider>
  );
};

export default ApiProvider;
