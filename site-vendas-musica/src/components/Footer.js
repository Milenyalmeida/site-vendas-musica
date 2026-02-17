//Este é um componente React Footer (rodapé) que aparece 
// na parte inferior do seu site. É como a "assinatura" ou "base" da sua página.

import React from 'react';
import './Footer.css';
import { 
  Container, 
  Typography, 
  Box, 
  Grid,
  Link
} from '@mui/material';

const Footer = () => {
  return (
    <Box
      component="footer"
      className="site-footer"
      sx={{
        background: 'rgba(0, 0, 0, 0.2)',
        color: '#ffffff',
        pt: 6,
        pb: 4,
        borderTop: '1px solid rgba(255, 255, 255, 0.1)',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid item xs={12} md={6} className="footer-col">
            <Typography variant="h5" gutterBottom sx={{ 
              color: '#ff3d00', // Vermelho para o título
              fontWeight: 'bold',
              mb: 3,
            }}>
              Escobar Store
            </Typography>
            <Typography variant="body1" sx={{ 
              color: 'rgba(255, 255, 255, 0.7)',
              mb: 3,
              lineHeight: 1.6
            }}>
              Instrumentos musicais artesanais de alta qualidade, criados com tradição e paixão por músicos exigentes.
            </Typography>
          </Grid>
          
          <Grid item xs={12} md={3} className="footer-col">
            <Typography variant="h6" gutterBottom sx={{ color: '#ffffff', mb: 3 }}>
              Links Rápidos
            </Typography>
            <Box className="footer-links">
              <Link href="#" className="footer-link" sx={{ color: 'rgba(255, 255, 255, 0.7)', '&:hover': { color: '#ff3d00' } }}>
                Produtos
              </Link>
              <Link href="#" className="footer-link" sx={{ color: 'rgba(255, 255, 255, 0.7)', '&:hover': { color: '#ff3d00' } }}>
                Nossa História
              </Link>
              <Link href="#" className="footer-link" sx={{ color: 'rgba(255, 255, 255, 0.7)', '&:hover': { color: '#ff3d00' } }}>
                Contato
              </Link>
            </Box>
          </Grid>
          
          <Grid item xs={12} md={3} className="footer-col">
            <Typography variant="h6" gutterBottom sx={{ color: '#ffffff', mb: 3 }}>
              Contato
            </Typography>
            <Typography variant="body2" className="footer-contact" sx={{ color: 'rgba(255, 255, 255, 0.7)', mb: 2 }}>
              Email: contato@escobarmusic.com
            </Typography>
            <Typography variant="body2" className="footer-contact" sx={{ color: 'rgba(255, 255, 255, 0.7)' }}>
              Telefone: (11) 98765-4321
            </Typography>
          </Grid>
        </Grid>
        
        <Box mt={6} pt={4} borderTop="1px solid rgba(255, 255, 255, 0.1)">
          <Typography variant="body2" align="center" sx={{ color: 'rgba(255, 255, 255, 0.5)' }}>
            © {new Date().getFullYear()} Escobar Store. Todos os direitos reservados.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;