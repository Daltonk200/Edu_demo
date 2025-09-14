'use client';

import React, { useState, useRef, useEffect } from 'react';

interface MultiTagProps {
  value: string[];
  onChange: (tags: string[]) => void;
  suggestions: string[];
  placeholder?: string;
  label?: string;
  disabled?: boolean;
}

export default function MultiTag({ 
  value, 
  onChange, 
  suggestions, 
  placeholder = "Add subjects...",
  label,
  disabled = false
}: MultiTagProps) {
  const [inputValue, setInputValue] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [filteredSuggestions, setFilteredSuggestions] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const filtered = suggestions.filter(
      suggestion => 
        suggestion.toLowerCase().includes(inputValue.toLowerCase()) &&
        !value.includes(suggestion)
    );
    setFilteredSuggestions(filtered);
  }, [inputValue, suggestions, value]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const addTag = (tag: string) => {
    if (tag.trim() && !value.includes(tag.trim()) && !disabled) {
      onChange([...value, tag.trim()]);
      setInputValue('');
      setIsOpen(false);
    }
  };

  const removeTag = (indexToRemove: number) => {
    if (!disabled) {
      onChange(value.filter((_, index) => index !== indexToRemove));
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!disabled) {
      setInputValue(e.target.value);
      setIsOpen(true);
    }
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (disabled) return;
    
    if (e.key === 'Enter') {
      e.preventDefault();
      if (inputValue.trim()) {
        addTag(inputValue);
      }
    } else if (e.key === 'Backspace' && !inputValue && value.length > 0) {
      removeTag(value.length - 1);
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    addTag(suggestion);
  };

  return (
    <div className="space-y-1">
      {label && (
        <label className="block text-sm font-medium text-gray-700">
          {label}
        </label>
      )}
      
      <div ref={containerRef} className="relative">
        <div className={`min-h-[42px] w-full px-3 py-2 border border-gray-300 rounded-md bg-white ${
          disabled ? 'bg-gray-50 cursor-not-allowed' : 'focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500'
        }`}>
          <div className="flex flex-wrap gap-1 items-center">
            {/* Selected Tags */}
            {value.map((tag, index) => (
              <span
                key={index}
                className={`inline-flex items-center px-2 py-1 text-xs font-medium rounded-full ${
                  disabled 
                    ? 'bg-gray-200 text-gray-600' 
                    : 'bg-green-100 text-green-800'
                }`}
              >
                {tag}
                {!disabled && (
                  <button
                    type="button"
                    onClick={() => removeTag(index)}
                    className="ml-1 inline-flex items-center justify-center w-4 h-4 text-green-600 hover:text-green-800 focus:outline-none"
                  >
                    ×
                  </button>
                )}
              </span>
            ))}
            
            {/* Input Field */}
            {!disabled && (
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={handleInputChange}
                onKeyDown={handleInputKeyDown}
                onFocus={() => setIsOpen(true)}
                placeholder={value.length === 0 ? placeholder : ''}
                className="flex-1 min-w-[120px] outline-none bg-transparent text-sm"
              />
            )}
          </div>
        </div>

        {/* Suggestions Dropdown */}
        {!disabled && isOpen && filteredSuggestions.length > 0 && (
          <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-auto">
            {filteredSuggestions.map((suggestion, index) => (
              <button
                key={index}
                type="button"
                onClick={() => handleSuggestionClick(suggestion)}
                className="w-full px-3 py-2 text-left text-sm hover:bg-gray-100 focus:bg-gray-100 focus:outline-none"
              >
                {suggestion}
              </button>
            ))}
          </div>
        )}
      </div>
      
      {!disabled && value.length === 0 && (
        <p className="text-xs text-gray-500">
          Add subjects for this class
        </p>
      )}
    </div>
  );
}
