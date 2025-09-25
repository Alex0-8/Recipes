import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'

//fetch para el buscador
export const fetchRecipes = createAsyncThunk('recipes/fetchRecipes', async (endpoint, thunkAPI) => {
    try{
        const response = await axios.get(`https://www.themealdb.com/api/json/v1/1/search.php?s=${endpoint}`)
        return response.data.meals;
    }catch(err){
        return thunkAPI.rejectWithValue(`Error al obtener los datos: ${err}`)
    }
})

// un fetch para las recetas de la pagina de inicio
export const fetchRandomRecipes = createAsyncThunk('recipes/fetchRandomRecipes', async (_, thunkAPI) => {
    try{
        const promises = Array.from({length: 6}, () => //promises consigue 6 recetas recomendadas para la pagina de inicio
            axios.get('https://www.themealdb.com/api/json/v1/1/random.php')
        );

        const responses = await Promise.all(promises);
        return responses.map(res => res.data.meals[0]);
    }catch(err){
        return thunkAPI.rejectWithValue(`Error al obtener las recomendaciones: ${err}`)
    }
})

const recipeSlice = createSlice({
    name: 'recipes',
    initialState: {
        status: 'idle',
        results: [],
        error: null,
        loading: false,
        searchTerm: '',
        random: [],
        filter: "",
        currentPage: 1,
    },
    reducers: {
        setSearchTerm: (state, action) => { // reducer para mandar un termino a la api
            state.searchTerm = action.payload
            state.currentPage = 1
        },
        setFilter: (state, action) => { // reducer para filtrar los resultados
            state.filter = action.payload
            state.currentPage = 1
        },
        setCurrentPage: (state, action) => { // reducer para la paginacion de los resultados
            state.currentPage = action.payload
        }
    },
    extraReducers: (builder) => { // extra reducers para manejar los estados de "carga" "exito" y "error"
        builder
        .addCase(fetchRecipes.pending, (state) => {
            state.status = "loading";
            state.loading = true;
            state.error = null;
        })
        .addCase(fetchRecipes.fulfilled, (state, action) => {
            state.status = "succeded";
            state.loading = false;
            state.results = action.payload;
        })
        .addCase(fetchRecipes.rejected, (state, action) => {
            state.status = "failed";
            state.error = action.payload || "Ha ocurrido un error";
            state.results = [];
        })
        .addCase(fetchRandomRecipes.fulfilled, (state, action) => {
            state.random = action.payload;
        })
    }
})

export const {setSearchTerm, setFilter, setCurrentPage} = recipeSlice.actions;

export default recipeSlice.reducer;