import React, { useState } from 'react';
import './CSS/SearchBar.css'
import Search from '../components/Search/Search.jsx';
import Item from '../components/Item/Item.jsx';

const SearchBar = () => {
    const [results, setResults] = useState([]);

    const handleSearch = async (query) => {
        try {
            const response = await fetch(`http://localhost:5000/search?query=${query}`);
            if (response.ok) {
                const data = await response.json();
                setResults(data);
                console.log(data);
            } else {
                console.error('Failed to fetch search results');
            }
        } catch (error) {
            console.error('Error fetching search results:', error);
        }
    };

    return (
        <div className='searchBar'>
            <h1>Search Products</h1>
            <Search className='searchBar-main' onSearch={handleSearch} />
            <div className='resultItems'>
                {results.length > 0 ? (
                    results.map(product => (
                        <div className='resultItem' key={product._id}>
                            
                            <Item id={product.id} name={product.name} image={product.image} old_price={product.old_price} new_price={product.new_price}/>
          
                        </div>
                    ))
                ) : (
                    <p>No results found</p>
                )}
            </div>
        </div>
    );
};

export default SearchBar;
