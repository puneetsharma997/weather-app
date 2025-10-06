import { Input } from "antd";
import "./searchbar.scss";

const SearchBar = ({ searchText, setSearchText, handleSubmit, searchViaEnter }) => {

  // function for saving search input text into state
  const handleSearchChange = (e) => {
    setSearchText(e.target.value);
  };

  return (
    <div className="searchbar-container">
      <Input
        placeholder="Enter your city here"
        type="text"
        className="search-inputbox"
        onChange={handleSearchChange}
        value={searchText}
        onKeyPress={searchViaEnter}
      />
      <button className="search-btn" onClick={handleSubmit}>
        <span className="material-symbols-outlined">search</span>
      </button>
    </div>
  );
};

export default SearchBar;
