import React from 'react';
import { Box, Container, Typography, Grid, Card, CardContent, CardActions, Button } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import './Courses.css';

const courses = [
  { id: 'timbres-palco', title: 'Curso: Timbres de palco', desc: 'Do setup ao PA. Monte timbres prontos para show.', price: 'R$ 189' },
  { id: 'pedalboard-sem-ruido', title: 'Curso: Pedalboard sem ruido', desc: 'Organizacao, alimentacao e noise gate na pratica.', price: 'R$ 219' },
  { id: 'captacao-gravacao', title: 'Curso: Captacao e gravacao', desc: 'Grave em casa com resultado profissional.', price: 'R$ 169' }
];

const Courses = () => {
  return (
    <Box className="page-courses" sx={{ pt: { xs: 12, md: 16 }, pb: { xs: 8, md: 10 } }}>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: 6 }}>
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
            Cursos e masterclasses
          </Typography>
          <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)' }}>
            Aprenda timbres, gravacao e setups profissionais.
          </Typography>
        </Box>

        <Grid container spacing={4} alignItems="stretch">
          {courses.map((course) => (
            <Grid item xs={12} sm={6} md={4} key={course.id}>
              <Card
                className="soft-card"
                sx={{
                  height: '100%',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  display: 'flex',
                  flexDirection: 'column'
                }}
              >
                <Box
                  sx={{
                    height: 200,
                    background: 'linear-gradient(135deg, rgba(31, 106, 214, 0.22) 0%, rgba(197, 9, 18, 0.28) 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'rgba(242, 244, 248, 0.75)'
                  }}
                >
                  Foto do curso
                </Box>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="h6" sx={{ color: '#f2f4f8', mb: 1 }}>
                    {course.title}
                  </Typography>
                  <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)' }}>
                    {course.desc}
                  </Typography>
                  <Typography sx={{ color: '#1f6ad6', fontWeight: 700, mt: 2 }}>
                    {course.price}
                  </Typography>
                </CardContent>
                <CardActions sx={{ px: 2, pb: 3, gap: 1, flexWrap: 'wrap' }}>
                  <Button
                    variant="contained"
                    component={RouterLink}
                    to="/carrinho"
                    sx={{ backgroundColor: '#c50912', width: { xs: '100%', sm: 'auto' } }}
                  >
                    Adicionar ao carrinho
                  </Button>
                  <Button
                    variant="outlined"
                    component={RouterLink}
                    to={`/curso/${course.id}`}
                    sx={{
                      borderColor: 'rgba(242, 244, 248, 0.35)',
                      color: '#f2f4f8',
                      width: { xs: '100%', sm: 'auto' }
                    }}
                  >
                    Ver detalhes
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Courses;
