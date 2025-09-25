import styled from "styled-components";

const FilterContainer = styled.div`
    display: flex;
    gap: 10px;

    select{
        border-radius: 8px;
        border: unset;
        color: ${({theme}) => theme.txtPrimary};
        text-align: center;
        padding: 2px;
        outline: none;
        background-color: ${({theme}) => theme.backgroundSecondary};

        option{
            background-color: ${({theme}) => theme.backgroundSecondary};
        }
    }
`

export default FilterContainer;