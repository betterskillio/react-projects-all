import { useEffect, useState } from "react";
import Rating from "./Rating";

export default function BookDetails({ selectedId, onCloseBook, onReadBook, read }) {

    const [book, setBook] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const [userRating, setUserRating] = useState(0);

    const isRead = read.map((b) => b.id).includes(selectedId);
    const readUserRating = read.find((b) => b.id === selectedId)?.userRating

    function handleAdd() {
        const newReadBook = {
            id: selectedId,
            title: book.title,
            authors: book.authors?.map((a) => a.name),
            year: book.first_publish_date,
            cover: book.cover_i ? 
                `https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg` : null,
            pageCount: book.number_of_page || 300,
            userRating
        }

       onReadBook(newReadBook);
       onCloseBook();
    }

    useEffect(() => {
        async function fetchDetails() {
            try{
                setIsLoading(true)
                setError("")

                const res = await fetch(`https://openlibrary.org${selectedId}.json`);
                if (!res.ok) throw new Error("Failed to fetch books.")

                const data = await res.json();
                setBook(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setIsLoading(false)
            }   
        }

        if(selectedId) fetchDetails();
    }, [selectedId]);

    if (isLoading) return <p>Loading Book Details..</p>
    if(error) return <p>Error: {error}</p>
    if(!book) return null

    return(
        <div className="details">
            <button className="btn-back" onClick={onCloseBook}>
                -
            </button>
            <br/> <br/> <br/>
            {book.covers && (
                <img src={`https://covers.openlibrary.org/b/id/${book.covers[0]}-L.jpg`}
                    alt = "Book Cover" />
            )}
            <h2>{book.title}</h2>
            <div> 
                {isRead ? (
                    <p>
                        <em>You rated this book {readUserRating} stars.</em>
                    </p>
                ) : (
                    <>
                        <Rating onSetRating={setUserRating}/>
                        {userRating > 0 && (
                            <button className="btn-add" onClick={handleAdd}>
                                + Add To read
                            </button>
                        )}
                    </>
                )}

            </div>
            <p><strong>Description: </strong>{book.description?.value || book.description || "No description."}</p>  
            <p><strong>First Published: </strong>{book.first_publish_date || "N/A"}</p>
            <p><strong>Subject: </strong>{book.subject?.join(",") || "N/A"}</p>
        </div>
    );
}