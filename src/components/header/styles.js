import styled from 'styled-components'

const HeaderSection = styled.header`
    background-color: ${({theme}) => theme.backgroundSecondary};
    border-bottom: 2px solid #67d5ff;
    padding: 10px;
    margin-bottom: 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;

    i img {
        width: 50px;
    }
`

const SwitchTheme = styled.button`
    width: 45px;
    padding: 7px;
    border-radius: 8px;
    background-color: #3fd2ff;
    border: none;
    transition: all .3s ease;

    &:hover{
        transform: scale(1.01);
    }

    &:active{
        background-color: #981beb;
        transform: scale(.9);
    }
    
`

export {HeaderSection, SwitchTheme};