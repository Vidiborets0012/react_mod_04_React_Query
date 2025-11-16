import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchPerson } from "../services/swapiService";
// import axios from "axios";

// const fetchPerson = async (id: number) => {
//   const response = await axios.get(`https://swapi.info/api/people/${id}`);
//   return response.data;
// };

export default function Person() {
  const [count, setCount] = useState<number>(1);

  const { data, error, isLoading, isError } = useQuery({
    queryKey: ["person", count],
    queryFn: () => fetchPerson(count),
    // Щоб React Query використовував кешовані дані без повторного запиту при поверненні до вже завантаженого ID, вам потрібно встановити staleTime на вище значення (наприклад, 5 хвилин):
    staleTime: 1000 * 60 * 5,
  });

  return (
    <>
      <button onClick={() => setCount((prevCounter) => prevCounter - 1)}>
        Get prev character
      </button>
      <span>ID: {count}</span>
      <button onClick={() => setCount((prevCounter) => prevCounter + 1)}>
        Get next character
      </button>

      {isLoading && <p>Loading...</p>}
      {isError && <p>An error occurred: {error.message}</p>}
      {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
    </>
  );
}
