import axios from "axios";
import type { Person } from "../types/person";

export const fetchPerson = async (id: number): Promise<Person> => {
  const response = await axios.get<Person>(
    `https://swapi.info/api/people/${id}`
  );
  return response.data;
};
