import styled from "styled-components";

const SearchBarSection = styled.section`
    display: flex;
    align-items: center;
`

const SearchInput = styled.input`
    width: clamp(8.125rem, 6.786rem + 3.571vw, 10rem);
    height: 30px;
    color: ${({theme}) => theme.txtPrimary};
    font-size: 20px;
    background-color: ${({theme}) => theme.surfaceSecondary};
    outline: none;
    padding: 5px;
    border: 2px solid rgba(255, 255, 255, 0);
    border-radius: 8px 0 0 8px;
    transition: all .3s ease;

    &:focus{
        border: 2px solid ${({theme}) => theme.borderPrimary};
    }
`

const SubmitBtn = styled.button`
    cursor: pointer;
    background-color: ${({theme}) => theme.btn};
    width: 50px;
    height: 30px;
    border-radius: 0 8px 8px 0;
    border: none;
    transition: all .3s ease;

    &:hover{
        transform: scale(1.05);
        background-color: #26b0d3;
    }

    &:active{
      background-color: #c92ff8;
      transform: scale(0.8);
    }
`

export {
    SearchBarSection,
    SearchInput,
    SubmitBtn
}