import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchRandomRecipes } from "../../redux/slices/recipeSlice";
import { RecipeCard, RecipesContainer, RecipesSection } from "../../theme/commonStyles";

const HomePage = () => {
    const dispatch = useDispatch();
    const { random, loading, searchTerm } = useSelector((state) => state.recipes)

    useEffect(() => { // al ingresar a la pagina se mostrarán resetas aleatorias
        dispatch(fetchRandomRecipes());
    }, [dispatch]);

    if(searchTerm){
        return null
    }
    
    return(
        <RecipesSection>
            <h2>Recetas recomendadas</h2>
            {loading && <p>Cargando...</p>}
            <RecipesContainer>
                {random.map((meal) => (
                    <RecipeCard key={meal.idMeal}>
                        <div>
                            <img src={meal.strMealThumb} alt={meal.strMeal} />
                        </div>
                        <h3>{meal.strMeal}</h3>
                    </RecipeCard>
                ))}
            </RecipesContainer>
        </RecipesSection>
    )
}

export default HomePage;