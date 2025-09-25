import React from "react";
import { useSelector } from "react-redux";
import { RecipeCard, RecipesContainer, RecipesSection } from "../../theme/commonStyles";
import Filter from "../filter";
import loadingImg from '../../img/loading5.gif'
import Pagination from "../pagination";

const SearchResults = () => { // componente que se encarga de renderizar los resultados de busqueda
    const { results, loading, error, searchTerm, filter, currentPage } = useSelector((state) => state.recipes)
    const resultsPerPage = 12;

    // condicionales para antes de renderizar los resultados
    if(loading) return <RecipesSection><img src={loadingImg} alt="cargando..." className="loadingImg" /></RecipesSection>
    if(error) return <RecipesSection>Error {error}</RecipesSection>
    if(searchTerm && results.length === 0) return <RecipesSection>No se enontraron recetas para: <strong>{searchTerm}</strong></RecipesSection>
    if(!searchTerm) return null;

    const filteredResults = results.filter(meal => { // aplica el filtro
        if(!filter) return true;
        return meal.strCategory === filter;
    })

    //aplica la paginacion
    const startIndex = (currentPage - 1) * resultsPerPage;
    const paginatedResults = filteredResults.slice(startIndex, startIndex + resultsPerPage)
   
    return(
        <RecipesSection>
            <h2>Resultados de busqueda para: {searchTerm}</h2>
            <Filter />
            <RecipesContainer>
                {paginatedResults.length > 0 ? ( //Condicional para renderizar los resultados y si no hay renderiza un <p>
                    paginatedResults.map((meal) => (
                        <RecipeCard key={meal.idMeal}>
                            <div>
                                <img src={meal.strMealThumb} alt={meal.strMeal} />
                            </div>
                            <h3>{meal.strMeal}</h3>
                            <p>{meal.strArea} - {meal.strCategory}</p>
                        </RecipeCard>
                    ))
                ) : (
                    <p>No hay resultados para esta categoria</p>
                )}
            </RecipesContainer>
            <Pagination totalResults={filteredResults.length} />
        </RecipesSection>
    )
}

export default SearchResults;