import styled from 'styled-components'

const PaginationContainer = styled.div`
    display: flex;
    gap: 8px;
    justify-content: center;

    button{
        width: 25px;
        height: 25px;
        padding: 7px;
        border-radius: 8px;
        background-color: #3fd2ff;
        border: none;
        transition: all .3s ease;

        &:hover{
            transform: scale(1.05);
        }

        &:active{
            background-color: #981beb;
            transform: scale(.9);
        }
    }
`

export default PaginationContainer;