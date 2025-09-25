import React from "react";
import SearchBar from "../searchBar";
import { HeaderSection, SwitchTheme } from "./styles";

const Header = ({switchTheme}) => {
    return(
        <HeaderSection>
            <i><img src="https://cdn-icons-png.freepik.com/256/10717/10717699.png?semt=ais_white_label" alt="logo principal"/></i>

            <SearchBar />

            <SwitchTheme onClick={switchTheme}><svg viewBox="0 0 24 24" width="24" height="24" stroke="#000" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="css-i6dzq1"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg></SwitchTheme>
        </HeaderSection>
    )
}

export default Header;