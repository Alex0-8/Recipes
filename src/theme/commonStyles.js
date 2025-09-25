import styled from 'styled-components'

// estos son estilos que se repiten en 2 componentes diferentes asi que los puse aquí
const RecipesSection = styled.section`
    width: 80%;
    margin: 0 auto;
    padding: 10px;
    border-radius: 8px;
    box-shadow: 0px 0px 10px 3px #11ffd7ff;

    h2 {
        text-align: center;
        font-size: clamp(1.75rem, 1.571rem + 0.476vw, 2rem);;
    }

    h3 {
        margin: 15px;
        font-size: clamp(1.438rem, 1.348rem + 0.238vw, 1.563rem);
    }

    p{
        margin-bottom: 15px;
    }

    .loadingImg {
        width: 80%;
        margin: 0 auto;
    }
`

const RecipesContainer = styled.div`
    padding: 20px;
    margin: 20px 0 20px 0;
    overflow-y: auto;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    justify-items: center;
    align-items: start;
    gap: 20px;

    &::-webkit-scrollbar{
        height: 5px;
        background-color: #000;
        border-radius: 5px;
    }

    &::-webkit-scrollbar-thumb {
        background-color: #c92ff8;
        border-radius: 5px;
    }
`

const RecipeCard = styled.article`
    background-color: ${({theme}) => theme.surface};
    border-radius: 8px;
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 7px;
    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    overflow: hidden;
    box-sizing: border-box;
    cursor: pointer;
    transition: all .3s ease;

    img{
        width: 35%;
    }

    div{
        width: 100%;

        img {
            object-fit: cover;
            width: 100%;
        }
    }

    &:hover{
        transform: scale(1.05);
        background-color: #30ad4fff;
    }
`

export {
    RecipesSection,
    RecipesContainer,
    RecipeCard
}