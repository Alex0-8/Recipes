import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { fetchRecipes, setSearchTerm } from "../../redux/slices/recipeSlice";
import { SearchBarSection, SearchInput, SubmitBtn } from "./styles";

const SearchBar = () => { // componente que se encarga de buscar lo que escriba el usuario
    const [query, setQuery] = useState("");
    const dispatch = useDispatch();

    const handleSearch = () => { // la busqueda se maneja solo con el botón por que asi e más facil y solo lo hice asi para la practica
        if(query.trim() !== ""){
            dispatch(setSearchTerm(query))
            dispatch(fetchRecipes(query))
        }
    }

    return(
        <SearchBarSection>
            <SearchInput 
                name="serchRecipe"
                type="text"
                placeholder="buscar recetas"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />
            <SubmitBtn onClick={handleSearch}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-search"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            </SubmitBtn>
        </SearchBarSection>
    )
}

export default SearchBar