import React from "react"
import { useDispatch, useSelector } from 'react-redux'
import { setFilter } from "../../redux/slices/recipeSlice";
import FilterContainer from "./styles";


const Filter = () => { //componente que se encarga de filtrar los resultados de la busqueda
    const dispatch = useDispatch();
    const { filter } = useSelector((state) => state.recipes);

    const handleChange = (e) => {
        dispatch(setFilter(e.target.value))
    }

    return (
        <FilterContainer>
            <label htmlFor="filter">Filtrar por categoria</label>
            <select id="filter" value={filter} onChange={handleChange}>
                <option value="">Todas</option>
                <option value="Beef">Carne</option>
                <option value="Chicken">Pollo</option>
                <option value="Dessert">Postres</option>
                <option value="Seafood">Mariscos</option>
            </select>
        </FilterContainer>
    )
}

export default Filter;