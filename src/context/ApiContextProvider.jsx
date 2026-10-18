import ApiContext from "./ApiContext";
import useFetch from "../hooks/useFetch";

const ApiProvider = ({ children }) => {
  const {Apidata,loader}=useFetch('http://localhost:4020/api/books')
  let AllBooks=Apidata
  return (
    <ApiContext.Provider value={{ AllBooks, loader }}>
      {children}
    </ApiContext.Provider>
  );
};

export default ApiProvider
