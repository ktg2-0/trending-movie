import React from 'react'

const Search = ({searchTerm, setSearchTerm}) => {
  return (
    <div className="search">
        <div>
            <img src="./search.svg" alt="Search" />

            <input
                type="text"
                placeholder="Search for movies, TV shows..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
        </div>
        {searchTerm}</div>
  )
}
export default Search