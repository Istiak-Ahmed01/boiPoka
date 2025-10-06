import React from 'react';
import { useLoaderData, useParams } from 'react-router';

const BookDetails = () => {
    const { id } = useParams()
    const bookId = parseInt(id)
    const data = useLoaderData()
    const singleBook = data.find(book => book.bookId === bookId)
    const { bookName, image, author, category, review,totalPages,publisher,yearOfPublishing,rating } = singleBook

    return (
        <div className='border-2 w-2/3 mx-auto  flex '>
            <img className='w-[40%]' src={image} alt="" />
            <div className='p-5 space-y-3'>
                <h1 className='font-bold text-4xl'>{bookName}</h1>
                <p>By:{author}</p>
                <div className='border-t-1 border-gray-300'></div>
                <p>{category}</p>
                <div className='border-t-1 border-gray-300'></div>
                <p>Review:{review}</p>

                <p>Number of Pages:{totalPages}</p>
                <p>Publisher:{publisher}</p>
                <p>Year of Publishing:{yearOfPublishing}</p>
                <p>Rating::{rating}</p>
                <div>
                    <button className="btn btn-accent m-2">Read</button>
                    <button className="btn btn-info m-2">WishList</button>
                </div>

            </div>
        </div>
    );
};

export default BookDetails;