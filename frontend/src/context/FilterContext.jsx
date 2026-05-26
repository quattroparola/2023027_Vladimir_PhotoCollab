import { createContext, useContext, useState } from 'react'

const FilterContext = createContext()

export function FilterProvider({ children }) {
  const [searchText, setSearchText] = useState('')
  const [selectedCity, setSelectedCity] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('')
  const [selectedRole, setSelectedRole] = useState('')
  const [selectedTags, setSelectedTags] = useState([])

  function clearFilters() {
    setSearchText('')
    setSelectedCity('')
    setSelectedStatus('')
    setSelectedRole('')
    setSelectedTags([])
  }

  return (
    <FilterContext.Provider
      value={{
        searchText,
        selectedCity,
        selectedStatus,
        selectedRole,
        selectedTags,
        setSearchText,
        setSelectedCity,
        setSelectedStatus,
        setSelectedRole,
        setSelectedTags,
        clearFilters,
      }}
    >
      {children}
    </FilterContext.Provider>
  )
}

export function useFilters() {
  return useContext(FilterContext)
}
