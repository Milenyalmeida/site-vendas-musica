import React from 'react';
import { useParams, Link as RouterLink } from 'react-router-dom';
import { Box, Container, Typography, Button } from '@mui/material';
import './CourseDetail.css';

const CourseDetail = () => {
  const { id } = useParams();

  return (
    <Box className="page-course-detail" sx={{ pt: { xs: 12, md: 16 }, pb: { xs: 8, md: 10 } }}>
      <Container maxWidth="md">
        <Typography
          variant="h2"
          className="page-title"
          sx={{
            color: '#f2f4f8',
            mb: 2,
            fontSize: { xs: '2rem', sm: '2.4rem', md: '3rem' },
            lineHeight: 1.15
          }}
        >
          Curso: {id.replace('-', ' ')}
        </Typography>
        <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)', mb: 4 }}>
          Aula pratica com foco em timbres, setups e gravacao. Conteudo detalhado com exemplos reais.
        </Typography>
        <Button variant="contained" component={RouterLink} to="/checkout" sx={{ backgroundColor: '#c50912' }}>
          Comprar curso
        </Button>
      </Container>
    </Box>
  );
};

export default CourseDetail;
