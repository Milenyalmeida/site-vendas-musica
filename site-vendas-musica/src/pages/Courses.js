import React, { useEffect, useMemo, useState } from 'react';
import { Box, Container, Typography, Grid, Card, CardContent, CardActions, Button } from '@mui/material';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import './Courses.css';
import { apiRequest, formatCurrency } from '../utils/api';
import { addToCart } from '../utils/cart';

const isCourseCategory = (category) => String(category || '').toLowerCase().includes('curso');

const Courses = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    let canceled = false;

    const loadCourses = async () => {
      setLoading(true);
      setLoadError('');

      try {
        const data = await apiRequest('/products');
        if (!canceled) {
          setProducts(Array.isArray(data) ? data : []);
        }
      } catch (error) {
        if (!canceled) {
          setLoadError(error.message || 'Nao foi possivel carregar os cursos.');
        }
      } finally {
        if (!canceled) {
          setLoading(false);
        }
      }
    };

    loadCourses();

    return () => {
      canceled = true;
    };
  }, []);

  const courses = useMemo(
    () => products.filter((product) => isCourseCategory(product.category)),
    [products]
  );

  const handleAddToCart = (course, checkoutNow = false) => {
    addToCart(course, 1);
    navigate(checkoutNow ? '/checkout' : '/carrinho');
  };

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

        {loading ? (
          <Box className="soft-card" sx={{ p: 3, mb: 3, border: '1px solid rgba(255, 255, 255, 0.08)' }}>
            <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)' }}>Carregando cursos...</Typography>
          </Box>
        ) : null}

        {loadError ? (
          <Box className="soft-card" sx={{ p: 3, mb: 3, border: '1px solid rgba(255, 255, 255, 0.08)' }}>
            <Typography sx={{ color: '#f28f8f' }}>{loadError}</Typography>
          </Box>
        ) : null}

        {!loading && !loadError && courses.length === 0 ? (
          <Box className="soft-card" sx={{ p: 3, mb: 3, border: '1px solid rgba(255, 255, 255, 0.08)' }}>
            <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)' }}>Nenhum curso publicado no momento.</Typography>
          </Box>
        ) : null}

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
                  sx={
                    course.images?.[0]?.url
                      ? {
                          height: 200,
                          backgroundImage: `url(${course.images[0].url})`,
                          backgroundSize: 'cover',
                          backgroundPosition: 'center'
                        }
                      : {
                          height: 200,
                          background: 'linear-gradient(135deg, rgba(31, 106, 214, 0.22) 0%, rgba(197, 9, 18, 0.28) 100%)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'rgba(242, 244, 248, 0.75)'
                        }
                  }
                >
                  {course.images?.[0]?.url ? '' : 'Foto do curso'}
                </Box>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="h6" sx={{ color: '#f2f4f8', mb: 1 }}>
                    {course.title}
                  </Typography>
                  <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)' }}>
                    {course.description}
                  </Typography>
                  <Typography sx={{ color: '#1f6ad6', fontWeight: 700, mt: 2 }}>
                    {formatCurrency(course.price)}
                  </Typography>
                </CardContent>
                <CardActions sx={{ px: 2, pb: 3, gap: 1, flexWrap: 'wrap' }}>
                  <Button
                    variant="contained"
                    onClick={() => handleAddToCart(course)}
                    sx={{ backgroundColor: '#c50912', width: { xs: '100%', sm: 'auto' } }}
                  >
                    Adicionar ao carrinho
                  </Button>
                  <Button
                    variant="outlined"
                    component={RouterLink}
                    to={`/produto/${course.id}`}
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
