import React, { useState, useRef, useEffect } from 'react';
import './PageSelectorModal.css';

const PageSelectorModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [pages, setPages] = useState([
    { id: 1, name: 'Page 1', checked: false },
    { id: 2, name: 'Page 2', checked: false },
    { id: 3, name: 'Page 3', checked: false },
    { id: 4, name: 'Page 4', checked: false },
  ]);

  const dropdownRef = useRef(null);

  const allChecked = pages.every(page => page.checked);
  const someChecked = pages.some(page => page.checked) && !allChecked;

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleAllPagesChange = () => {
    const newCheckedState = !allChecked;
    setPages(pages.map(page => ({ ...page, checked: newCheckedState })));
  };

  const handlePageChange = (id) => {
    setPages(pages.map(page =>
      page.id === id ? { ...page, checked: !page.checked } : page
    ));
  };

  const handleDone = () => {
    console.log('Selected pages:', pages.filter(p => p.checked));
    setIsOpen(false);
  };

  const getSelectedText = () => {
    const selectedPages = pages.filter(p => p.checked);
    if (selectedPages.length === 0) return 'Select pages';
    if (selectedPages.length === pages.length) return 'All pages';
    if (selectedPages.length === 1) return selectedPages[0].name;
    return `${selectedPages.length} pages selected`;
  };

  return (
    <div className="dropdown-container" ref={dropdownRef}>
      {/* Dropdown Trigger */}
      <button
        className="dropdown-trigger"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>{getSelectedText()}</span>
        <svg
          className={`dropdown-arrow ${isOpen ? 'open' : ''}`}
          width="12"
          height="8"
          viewBox="0 0 12 8"
          fill="none"
        >
          <path d="M1 1L6 6L11 1" stroke="#1F2128" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="modal-card">
          {/* All pages header with master checkbox */}
          <div className="list-item">
            <span className="item-label">All pages</span>
            <div
              className={`checkbox ${allChecked ? 'checked' : ''} ${someChecked ? 'indeterminate' : ''}`}
              onClick={handleAllPagesChange}
            >
              {allChecked && (
                <svg className="checkmark" viewBox="0 0 24 24" fill="none">
                  <path d="M20 6L9 17L4 12" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
              {someChecked && (
                <div className="indeterminate-mark"></div>
              )}
            </div>
          </div>

          {/* Individual page items */}
          {pages.map(page => (
            <div key={page.id} className="list-item">
              <span className="item-label">{page.name}</span>
              <div
                className={`checkbox ${page.checked ? 'checked' : ''}`}
                onClick={() => handlePageChange(page.id)}
              >
                {page.checked && (
                  <svg className="checkmark" viewBox="0 0 24 24" fill="none">
                    <path d="M20 6L9 17L4 12" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
              </div>
            </div>
          ))}

          {/* Done button */}
          <button className="done-button" onClick={handleDone}>
            Done
          </button>
        </div>
      )}
    </div>
  );
};

export default PageSelectorModal;
