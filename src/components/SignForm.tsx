import React, {useState} from "react";
import type { Book } from "../types/Book";
import "../styles/SignForm.css";
const BookCreate: React.FC = () =>{
    const [book, setBook] = useState<Book>({
        title:"",
        author:"",
        ISBN:"",
        price:"",
        image:"",
        description:"",
        IsExist:false,
    });
     
    const [errors, setErrors] = useState<string>("");

    const adding = (e:React.ChangeEvent<HTMLInputElement| HTMLTextAreaElement>) =>{

   const { name, value, type } = e.target;

    if (name === "price" && !/^\d*\.?\d*$/.test(value)) return;

    if (type === "checkbox") {
      setBook({ ...book, [name]: (e.target as HTMLInputElement).checked });
    } else {
      setBook({ ...book, [name]: value });
    }
    };
    const validate = ():boolean =>{
        if(
            !book.title||
            !book.author||
            !book.ISBN||
            !book.price||
            !book.description
        ){
            setErrors("Усі обовʼязкові поля повинні бути заповнені");
            return false;
        }
        setErrors("");
        return true;
    };
    const handleSubmit = (e:React.FormEvent) =>{
        e.preventDefault();
        if(!validate()) return;
        alert(`
Назва: ${book.title}
Автор: ${book.author}
ISBN: ${book.ISBN}
Ціна: ${book.price}
Зображення: ${book.image}
Опис: ${book.description}
Є в наявності: ${book.IsExist ? "Так" : "Ні"}
    `);
    };
    return(
        <form onSubmit={handleSubmit} style={{ maxWidth: 400 }}>
      <h2>Нова книга</h2>

      <input
        name="title"
        placeholder="Title *"
        value={book.title}
        onChange={adding}
      />

      <input
        name="author"
        placeholder="Author *"
        value={book.author}
        onChange={adding}
      />

      <input
        name="ISBN"
        placeholder="ISBN *"
        value={book.ISBN}
        onChange={adding}
      />

      <input
        name="price"
        placeholder="Price *"
        value={book.price}
        onChange={adding}
      />

      <input
        name="image"
        placeholder="Image"
        value={book.image}
        onChange={adding}
      />

      <input
        name="description"
        placeholder="Description *"
        value={book.description}
        onChange={adding}
      />

      <label>
        <input
          type="checkbox"
          name="IsExist"
          checked={book.IsExist}
          onChange={adding}
        />
        isExist
      </label>

      {errors && <p style={{ color: "red" }}>{errors}</p>}

      <button type="submit">Зберегти</button>
    </form>
    );
};

export default BookCreate;