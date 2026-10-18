import { useEffect, useState } from "react";
import FetchAPI from "../utils/FetchAPI";
import ApiContext from "./ApiContext";

const ApiProvider = ({ children }) => {
  const [AllBooks, setAllBooks] = useState([]);
  const [loader, setLoader] = useState(false);

  useEffect(() => {
    const getBooks = async () => {
      try {
        setLoader(true);
        const data = await FetchAPI("http://localhost:4020/api/books");

        setAllBooks(data.data);
      } catch (error) {
        console.error("Failed to fetch books:", error);
      } finally {
        setLoader(false);
      }
    };

    getBooks();
  }, []);

  return (
    <ApiContext.Provider value={{ AllBooks, loader }}>
      {children}
    </ApiContext.Provider>
  );
};

export default ApiProvider
