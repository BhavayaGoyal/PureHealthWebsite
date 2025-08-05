import pair1 from './data/diseases/pair1.json';
import pair2 from './data/diseases/pair2.json';
import pair3 from './data/diseases/pair3.json';
import pair4 from './data/diseases/pair4.json';
import pair5 from './data/diseases/pair5.json';
import pair6 from './data/diseases/pair6.json';
import pair7 from './data/diseases/pair7.json';
import { Search } from 'lucide-react';
import React, { useState,useEffect,useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const allDiseases = [
  ...Object.values(pair1),
  ...Object.values(pair2),
  ...Object.values(pair3),
  ...Object.values(pair4),
  ...Object.values(pair5),
  ...Object.values(pair6),
  ...Object.values(pair7),
];

function DiseaseSearchBar() {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();
  const [showSearch, setShowSearch] = useState(false);
  const inputRef = useRef(null);

const handleSearch = (e) => {
  e.preventDefault();

  const normalizedSearchTerm = searchTerm.toLowerCase().replace(/[-\s]/g, '');

  const match = allDiseases.find((disease) =>
    disease?.title &&
    disease.title.toLowerCase().replace(/[-\s]/g, '').includes(normalizedSearchTerm)
  );

  if (match) {
    navigate(`/disease/${match.slug}`);
    setSearchTerm('');
      setShowSearch(false);
  } else {
    alert('No disease found.');
  }
};
 useEffect(() => {
    if (showSearch && inputRef.current) {
      inputRef.current.focus();
    }
  }, [showSearch]);

  // ✅ RETURN the JSX here, outside the handler
  return (
      <div className="d-flex align-items-center">
      {!showSearch && (
        <button
          className="btn btn-outline-secondary"
          onClick={() => setShowSearch(true)}
        >
          <Search size={18} />
        </button>
      )}
      {showSearch && (
    <form className="d-flex " onSubmit={handleSearch}>
      <input
        type="text"
            ref={inputRef}
        className="form-control me-2"
        placeholder="Search diseases..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <button className="btn btn-outline-primary" type="submit">
        Search
      </button>
    </form>
      )}
      </div>
  
  );
}

export default DiseaseSearchBar;
