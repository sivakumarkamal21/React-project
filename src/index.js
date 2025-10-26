import React from "react";
import ReactDOM from "react-dom/client";
import { books } from "./books";
import Book from "./book";
import "./index.css";

const BookList = () => {
  return (
    <>
      <h1> Amazon BestSellers</h1>
      <section className="bookList">
        {books.map((book, index) => {
          return <Book {...book} key={book.id} number={index} />;
        })}
      </section>
    </>
  );
};

// const Book = (props) => {
//   return (
//     <article class="book">
//       <img src={props.img} alt={props.title} />
//       <h2>{props.title}</h2>
//       <h4>{props.author.toUpperCase()}</h4>
//     </article>
//   );
// };

// const Book = (props) => {
//   const { img, title, author } = props;
//   return (
//     <article class="book">
//       <img src={img} alt={title} />
//       <h2>{title}</h2>
//       <h4>{author.toUpperCase()}</h4>
//     </article>
//   );
// };

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<BookList />);
