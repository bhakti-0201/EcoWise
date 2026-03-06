import React, { useState } from 'react';
import './Search.css'


const Search = ({ onSearch }) => {
    const [query, setQuery] = useState('');

    const handleChange = (event) => {
        setQuery(event.target.value);
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        onSearch(query);
    };

    return (
        <form onSubmit={handleSubmit} className='search-bar'>
            <input type="text" value={query} onChange={handleChange} placeholder="Search products..." />
            <button type="submit">Search</button>
        </form>
    );
};



export default Search;
