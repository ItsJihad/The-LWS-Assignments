import { useEffect, useState } from "react";
import FetchAPI from "../utils/FetchAPI";

function useFetch(url) {
  const [Apidata, setApidata] = useState([]);
  const [loader, setLoader] = useState(false);

  useEffect(() => {
    const getBooks = async () => {
      if (!url) return;
      try {
        setLoader(true);
        const data = await FetchAPI(url);

        setApidata(data.data);
      } catch (error) {
        console.error("Failed to fetch books:", error);
      } finally {
        setLoader(false);
      }
    };

    getBooks();
  }, [url]);
  return { Apidata,setApidata, loader ,setLoader};
}
export default useFetch;
