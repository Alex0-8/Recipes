import { useState } from "react";
import Header from "./components/header";
import HomePage from "./components/homePage";
import SearchResults from "./components/searchResults";
import { ThemeProvider } from "styled-components";
import { darkTheme, lightTheme } from "./theme";
import GlobalStyle from "./theme/globalStyles";


function App() {
  const[isDarkMode, setIsDarkMode] = useState(false) 

  const toggleTheme = () => setIsDarkMode(!isDarkMode) // funcion para definir modo noche y dia

  return (
    <ThemeProvider theme={isDarkMode ? darkTheme : lightTheme}>
    <GlobalStyle />
        <Header switchTheme={toggleTheme} />
        <HomePage />
        <SearchResults />
    </ThemeProvider>
  );
}

export default App;
