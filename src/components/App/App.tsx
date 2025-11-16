import Character from "../Character/Character.";
import Person from "../Person/Person";

export default function App() {
  return (
    <>
      <h2> Отримання нового персонажа з API (Star Wars API)</h2>
      <Person />
      <h2>Запит на сервер тільки після підтвердження введених даних.</h2>
      <Character />
    </>
  );
}
