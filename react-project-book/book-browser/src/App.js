import { useEffect, useState } from "react";
import BookDetails from "./BookDetails";

const tempBookData = [
  {
    id: "book1",
    title: "Atomic Habits",
    authors: ["James Clear"],
    year: "2018",
    cover:
      "https://images-na.ssl-images-amazon.com/images/I/91bYsX41DVL.jpg",
  },
  {
    id: "book2",
    title: "The Pragmatic Programmer",
    authors: ["Andrew Hunt", "David Thomas"],
    year: "1999",
    cover:
      "https://images-na.ssl-images-amazon.com/images/I/41as+WafrFL.jpg",
  },
  {
    id: "book3",
    title: "Sapiens",
    authors: ["Yuval Noah Harari"],
    year: "2011",
    cover:
      "https://images-na.ssl-images-amazon.com/images/I/713jIoMO3UL.jpg",
  },
];

const tempReadData = [
  {
    id: "book1",
    title: "Atomic Habits",
    authors: ["James Clear"],
    year: "2018",
    cover:
      "https://images-na.ssl-images-amazon.com/images/I/91bYsX41DVL.jpg",
    pageCount: 320,
    userRating: 9,
  },
  {
    id: "book4",
    title: "Deep Work",
    authors: ["Cal Newport"],
    year: "2016",
    cover:
      "https://images-na.ssl-images-amazon.com/images/I/81vpsIs58WL.jpg",
    pageCount: 304,
    userRating: 8,
  },
];


const average = (arr) =>
  arr.reduce((acc, cur) => acc + cur / arr.length, 0);

//const query = "Oma NY"

export default function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [read, setRead] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedId, setSelectedId] = useState(null);

  function handleSelectedBook(id) {
    setSelectedId((curr) => curr === id ? null : id)
  }

  function handleCloseBook() {
    setSelectedId(null);
  }

  function handleAddRead(book) {
    setRead((read) => {
    // If the book is already in the list, replace it
    if (read.map((b) => b.id).includes(book.id)) {
      return read.map((b) => (b.id === book.id ? book : b));
    }
    return [...read, book];
  });
  }


  useEffect(function() {
    const controller = new AbortController();

    async function fetchBooks() {
      try {
        setIsLoading(true)
        setError("")

        const res = await fetch(
          `https://openlibrary.org/search.json?q=${query}`,
          { signal: controller.signal }
        );

        if (!res.ok) 
          throw new Error("Something went wrong");
          
        const data = await res.json();

        setBooks(
          data.docs.map((doc) => ({
            id: doc.key,
            title: doc.title,
            authors: doc.author_name,
            year: doc.first_publish_year,
            cover: doc.cover_i ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-L.jpg` : null

          }))
        ); 
        console.log(data.docs)
      } catch(err) {
          if (err.message !== "AbortError")
            setError(err.message)
      } finally {
        setIsLoading(false);
      }
    }

    if(query.length < 3) {
      setBooks([]);
      setError("");
      return
    }

    fetchBooks();

    return () => controller.abort();

  }, [query])


  return (
    <>
      <NavBar> 
        <Search query={query} setQuery={setQuery}/>
        <NumResults books={books}/>
      </NavBar>

      <Main> 
        <Box> 
          {isLoading && <Loader/>}
          {!isLoading && !error && <BookList books={books} onSelectBook={handleSelectedBook}/>}
          {error && <ErrorMessage message={error}/>}
        </Box>
        
        <Box>
          { selectedId ? 
            (
              <BookDetails 
                onCloseBook = {handleCloseBook} 
                selectedId={selectedId}
                onReadBook={handleAddRead}
                read={read}
              />) :
            (
              <>
              <ReadSummary read={read} />
              <ReadBookList read={read} />
              </>
            )
          }
        </Box>

        {/* <Box element={<BookList books={books}/>}/>
        <Box element={<><ReadSummary read={read} />
          <ReadBookList read={read} /></>}/> */}
        
      </Main>
    </>
  );
}

function Loader() {
  return <p className="loader">Loading...</p>
}

function ErrorMessage({ message }) {
  return(
    <p className="error">
      <span>-</span> {message}
    </p>
  );
}


function NavBar({ children }) {
  return(
    <nav className="nav-bar">
      <Logo/> 
      {children}
    </nav>
  );
}

function Logo() {
  return(
    <div className="logo">
      <span role="img">📚</span>
      <h1>Book Browser</h1>
    </div>
  );
}

function Search({ query, setQuery }) {

  return(
    <input
          className="search"
          type="text"
          placeholder="Search books..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
    />
  );
}

function NumResults({ books }) {
  return(
    <p className="num-results">
      Found <strong>{books.length}</strong> results
    </p>
  );
}

function Main({ children }) {

  return(
    <main className="main">
      {children}
    </main>
  );
}


function Box({ children }) {
  const [isOpen, setIsOpen] = useState(true);

  return(
    <div className="box">
          <button
            className="btn-toggle"
            onClick={() => setIsOpen((open) => !open)}
          >
            {isOpen ? "–" : "+"}
          </button>
          {isOpen && (
            children
          )}
    </div>
  );
}

/*
function ReadBox() {
  const [read, setRead] = useState(tempReadData);
  const [isOpen2, setIsOpen2] = useState(true);

  return(
     <div className="box">
          <button
            className="btn-toggle"
            onClick={() => setIsOpen2((open) => !open)}
          >
            {isOpen2 ? "–" : "+"}
          </button>
          {isOpen2 && (
            <>
              <ReadSummary read={read} />
              <ReadBookList read={read} />
            </>
          )}
    </div>
  );
}
*/

function BookList({ books, onSelectBook }) {

  return(
    <ul className="list">
      {books.map((book) => (
        <Book book={book} key={book.id} onSelectBook={onSelectBook}/>
      ))}
    </ul>
  ); 
}

function Book({ book, onSelectBook }) {
  return(
    <li onClick={() => onSelectBook(book.id)}>
        <img
          src={book.cover}
          alt={`${book.title} cover`}
        />
        <h3>{book.title}</h3>
        <div>
          <p>
            <span>👤</span>
            <span>{book.authors?.join(", ")}</span>
          </p>
          <p>
            <span>📅</span>
            <span>{book.year}</span>
          </p>
        </div>
     </li>
  );
}


function ReadSummary({ read }) {
  const avgUserRating = average(read.map((book) => book.userRating));
  const avgPages = average(read.map((book) => book.pageCount));

  return(
    <div className="summary">
                <h2>Books you’ve read</h2>
                <div>
                  <p>
                    <span>#️⃣</span>
                    <span>{read.length} books</span>
                  </p>
                  <p>
                    <span>🌟</span>
                    <span>{avgUserRating.toFixed(1)}</span>
                  </p>
                  <p>
                    <span>📄</span>
                    <span>{Math.round(avgPages)} pages</span>
                  </p>
                </div>
    </div>
  );
}

function ReadBookList({ read }) {

  return(
    <ul className="list">
      {read.map((book) => (
        <ReadBooks book={book}/>  
      ))}
    </ul>
  );
}

function ReadBooks({ book }) {

  return(
    <li key={book.id}>
      <img
        src={book.cover}
        alt={`${book.title} cover`}
      />
      <h3>{book.title}</h3>
       <div>
          <p>
            <span>🌟</span>
            <span>{book.userRating}</span>
          </p>
          <p>
            <span>📄</span>
            <span>{book.pageCount} pages</span>
          </p>
        </div>
    </li>
  );
}


