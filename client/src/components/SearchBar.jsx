function SearchBar() {
  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Search events by title..."
        className="search-input"
      />
    </div>
  );
}

export default SearchBar;