import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Marketplace from './pages/Marketplace';
import Product from './pages/Product';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Courses from './pages/Courses';
import CourseDetail from './pages/CourseDetail';
import OrderSuccess from './pages/OrderSuccess';
import NotFound from './pages/NotFound';
import Plans from './pages/Plans';
import MusicianDashboard from './pages/MusicianDashboard';
import MusicianProductForm from './pages/MusicianProductForm';
import { isOwnerLoggedIn } from './utils/auth';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#c50912',
    },
    secondary: {
      main: '#1f6ad6',
    },
    background: {
      default: '#05070b',
      paper: '#0b111a',
    },
    text: {
      primary: '#f2f4f8',
      secondary: '#b4bcc8',
    },
  },
  typography: {
    fontFamily: '"Space Grotesk", "Helvetica", "Arial", sans-serif',
    h1: {
      fontFamily: '"Playfair Display", "Times New Roman", serif',
      fontWeight: 700,
      color: '#f2f4f8',
      letterSpacing: '-0.02em',
    },
    h2: {
      fontFamily: '"Playfair Display", "Times New Roman", serif',
      fontWeight: 700,
      color: '#f2f4f8',
      letterSpacing: '-0.015em',
    },
    h3: {
      fontFamily: '"Playfair Display", "Times New Roman", serif',
      fontWeight: 600,
      color: '#f2f4f8',
    },
    button: {
      textTransform: 'none',
      fontWeight: 600,
      letterSpacing: '0.02em',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 999,
        },
      },
    },
  },
});

function App() {
  const MusicianRoute = ({ children }) => {
    if (!isOwnerLoggedIn()) {
      return <Navigate to="/login" replace />;
    }

    return children;
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/produto/:id" element={<Product />} />
          <Route path="/carrinho" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/login" element={<Login />} />
          <Route path="/planos" element={<Plans />} />
          <Route
            path="/musico"
            element={
              <MusicianRoute>
                <MusicianDashboard />
              </MusicianRoute>
            }
          />
          <Route
            path="/musico/novo"
            element={
              <MusicianRoute>
                <MusicianProductForm />
              </MusicianRoute>
            }
          />
          <Route path="/cursos" element={<Courses />} />
          <Route path="/curso/:id" element={<CourseDetail />} />
          <Route path="/pedido/sucesso" element={<OrderSuccess />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;