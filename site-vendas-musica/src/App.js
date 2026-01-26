import React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Home from './pages/Home';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#0d1b2a',     // Azul muito escuro
    },
    secondary: {
      main: '#ff3d00',     // Vermelho/laranja forte
    },
    background: {
      default: '#0d1b2a',  // Fundo azul escuro
      paper: '#1b3a4b',    // Cards/containers azul médio
    },
    text: {
      primary: '#ffffff',  // Texto branco
      secondary: '#e0e1dd', // Texto cinza claro
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 700,
      color: '#ffffff',
    },
    h2: {
      fontWeight: 600,
      color: '#ffffff',
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Home />
    </ThemeProvider>
  );
}

export default App;