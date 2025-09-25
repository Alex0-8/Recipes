import React from "react";
import { useDispatch, useSelector } from 'react-redux'
import { setCurrentPage } from "../../redux/slices/recipeSlice";
import PaginationContainer from "./styles";

const Pagination = ({ totalResults }) => { // componente que se encarga de manejar la paginacion de los resultados y mostrar 12 por pagina
    const dispatch = useDispatch();
    const { currentPage } = useSelector((state) => state.recipes);
    const resultsPerPage = 12;
    const totalPages = Math.ceil(totalResults / resultsPerPage);

    if(totalPages <= 1) return null;

    const handlePageChange = (page) => {
        dispatch(setCurrentPage(page))
    };

    return(
        <PaginationContainer>
            {Array.from({length: totalPages}, (_, i) => (
                <button 
                    key={i + 1} 
                    onClick={() => handlePageChange(i + 1)}
                    disabled={currentPage === i + 1}
                    >
                        {i + 1}
                </button>
            ))}
        </PaginationContainer>
    )
}

export default Pagination