import { Search } from "lucide-react";

interface SearchboxProps {
  searchTerm: string;
  onSearchchange: (term: string) => void;
}

const Searchbox = ({ searchTerm, onSearchchange }: SearchboxProps) => {
  return (
    <div className="search-container">
      <div className="search-input-wrapper">
        <Search className="search-icon" size={20} />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => onSearchchange(e.target.value)}
          placeholder="Search todos..."
          className="search-input"
        />
      </div>
    </div>
  );
};

export default Searchbox;
