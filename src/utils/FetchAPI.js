const FetchAPI = async (url) => {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Failed to Respond");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    throw new error();
  }
};

export default FetchAPI;
