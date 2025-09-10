import React from "react";

const Search = ({ searchTerm, setSearchTerm }) => {
  return (
    <div className="search">
        <div>

            <img src="/search.svg" alt="Search" />

            <input type="text"
                placeholder="Search for movies from thousands of collections"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}

            />
        </div>
    </div>
  );
};

export default Search;
