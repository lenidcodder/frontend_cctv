import { Search } from "lucide-react"
import "../styles/search.css"

export default function SearchBar () {
    return (
        <div className="search-container">
            <input
            type="text"
            placeholder="Search camera..."
            className="search-input"
            />
            <Search className="search-icon" />
        </div>
    );
}