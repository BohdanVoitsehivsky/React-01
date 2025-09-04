
// src/components/Product.tsx
// interface ProductProps {
//     name: string;
//     imgUrl: string;
//     price: number;
    
// }


// export default function Product({name, imgUrl, price}: ProductProps) {
//   return (
//     <div>
//       <h2>{name}</h2>
//       <img src={imgUrl} alt={name} width="320" />
//       <p>Price: {price}</p>
//     </div>
//   );
// }



// ********* Висновок
// Props – це спосіб передавати дані з батьківського компонента до дочірнього.
// У TypeScript потрібно явно типізувати пропси за допомогою type або interface.
// Props – це об'єкт, який ви можете деструктуризувати в сигнатурі функції.
// Props доступні лише для читання – їх не можна змінювати всередині компонента.
// Один і той самий компонент можна використовувати з різними пропсами, щоб створювати унікальні елементи інтерфейсу.




// Умовний рендеринг
// Умовний рендеринг – це механізм, 
// який дозволяє відображати різний вміст у React 
// залежно від певної умови. 
// Його використовують для динамічного управління тим,
//  що бачить користувач: наприклад, повідомлення про нові
//  листи, стан завантаження або наявність доступу.



// Оператор &&



// Логічний оператор && дозволяє відрендерити JSX тільки якщо умова істинна (true). Якщо умова хибна (false), React ігнорує праву частину виразу.



// {умова && JSX}



// Будемо рендерити повідомлення
//  про непрочитані листи лише в разі, 
// якщо масив повідомлень не порожній – 
// тобто його довжина більша за нуль.

// interface MailboxProps {
//   username: string;
//   messages: string[];
// }

// export default function Mailbox({ username, messages }: MailboxProps) {
//   return (
//     <>
//       <p>Hello {username}</p>
//       {messages.length > 0 && (
//         <p>You have {messages.length} unread messages</p>
//       )}
//     </>
//   );
// }

// Якщо за умови нічого не повинно бути відрендерено,
//  можна повернути null, undefined або false.
//  Ці значення не будуть відображені.






// Тернарний оператор



// Тернарний оператор дозволяє відображати 
// один з двох варіантів JSX залежно від умови:



// {умова ? JSX_1 : JSX_2}



// Якщо умова істинна – рендериться перший варіант (JSX_1),
//  інакше – другий (JSX_2).



// Будемо рендерити різні повідомлення про непрочитані листи,
//  залежно від довжини масиву messages. Для цього всередині
//  тега абзацу додаємо JSX-вираз і повертаємо рядок.






// Якщо результатом має бути не просто рядок,
//  а різна структура JSX, пишемо так:


// interface MailboxProps {
//   username: string;
//   messages: string[];
// }

// export default function Mailbox({ username, messages }: MailboxProps) {
//   return (
//     <>
//       <p>Hello {username}</p>
//       {messages.length > 0 ? (
//         <>
//           <p>You have {messages.length} unread messages</p>
//           <p>Check your inbox to read them!</p>
//           <button>Open inbox</button>
//         </>
//       ) : (
//         <p>No unread messages</p>
//       )}
//     </>
//   );
// }






// У цьому прикладі:

// при наявності повідомлень рендериться кілька елементів (два <p> і <button>);
// при відсутності – лише один <p>.


// Підсумок

// Для простого умовного рендерингу – використовуйте &&.
// Якщо потрібно обрати один із двох варіантів
//  — використовуйте тернарний оператор ? :.
// Вираз завжди має бути обгорнутий у фігурні дужки {}.
// React ігнорує значення false, null, undefined, 
// тому вони не рендеряться у DOM.



// interface Book {
//   id: string;
//   name: string;
// }

// const books: Book[] = [
//   { id: "id-1", name: "JS for beginners" },
//   { id: "id-2", name: "React basics" },
//   { id: "id-3", name: "React Query overview" },
// ];

// export default function App() {
//   return (
//     <>
//       <h1>Books of the week</h1>
//       <ul>
//         {books.map((book) => (
//           <li key={book.id}>{book.name}</li>
//         ))}
//       </ul>
//     </>
//   );
// }




import { useState } from "react";

export default function ClickCounter() {
  const [clicks, setClicks] = useState(0);

  const handleClick = () => {
    setClicks(clicks + 1);
  };

  return <button onClick={handleClick}>Clicked: {clicks}</button>;
}
