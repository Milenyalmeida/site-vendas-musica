import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { Box, Container, Typography, Button, Grid, Card, CardContent, CardActions, Chip, IconButton } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Hero from '../components/Hero';
import './Home.css';

const Home = () => {
    const location = useLocation();
    const marketplaceRef = useRef(null);
    const coursesRef = useRef(null);

    useEffect(() => {
        if (location.hash) {
            const target = document.querySelector(location.hash);
            if (target) {
                setTimeout(() => {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 0);
            }
        } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }, [location]);

    const products = [
        { id: 1, title: 'Preset Aurora Clean', type: 'Preset', price: 'R$ 59', tag: 'Novo', imageLabel: 'Foto do preset' },
        { id: 2, title: 'Pedalboard Vintage Tour', type: 'Pedalboard', price: 'R$ 420', tag: 'Destaque', imageLabel: 'Foto do pedalboard' },
        { id: 3, title: 'Pack Drive Fusion', type: 'Pack', price: 'R$ 89', tag: 'Mais vendido', imageLabel: 'Foto do pack' },
        { id: 4, title: 'Preset Synth Wave', type: 'Preset', price: 'R$ 69', tag: 'Exclusivo', imageLabel: 'Foto do preset' }
    ];

    const courses = [
        { id: 1, title: 'Curso: Timbres de palco', desc: 'Do setup ao PA. Monte timbres prontos para show.', imageLabel: 'Foto do curso' },
        { id: 2, title: 'Curso: Pedalboard sem ruido', desc: 'Organizacao, alimentacao e noise gate na pratica.', imageLabel: 'Foto do curso' },
        { id: 3, title: 'Curso: Captacao e gravacao', desc: 'Grave em casa com resultado profissional.', imageLabel: 'Foto do curso' }
    ];

    const handleScroll = (ref, direction) => {
        if (!ref.current) return;
        const amount = direction === 'left' ? -360 : 360;
        ref.current.scrollBy({ left: amount, behavior: 'smooth' });
    };

    return (
        <div className="page-home">
            <Hero />

            <Box id="marketplace" sx={{ py: { xs: 8, md: 10 } }}>
                <Container maxWidth="lg">
                    <Box sx={{ textAlign: 'center', mb: 6 }}>
                        <Typography
                            variant="h2"
                            sx={{
                                mb: 2,
                                color: '#f2f4f8',
                                fontSize: { xs: '2rem', sm: '2.4rem', md: '3rem' },
                                lineHeight: 1.15
                            }}
                        >
                            Marketplace de timbres e pedalboards
                        </Typography>
                        <Typography sx={{ color: 'rgba(180, 188, 200, 0.9)', maxWidth: 760, mx: 'auto' }}>
                            Para quem compra: encontre presets, packs e pedalboards prontos para palco. Para o musico: suba
                            seus produtos e venda para uma comunidade que valoriza timbre e identidade.
                        </Typography>
                    </Box>

                    <Box sx={{ position: 'relative' }}>
                        <Box
                            sx={{
                                display: { xs: 'none', md: 'flex' },
                                position: 'absolute',
                                inset: 0,
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                pointerEvents: 'none',
                                zIndex: 1
                            }}
                        >
                            <IconButton
                                onClick={() => handleScroll(marketplaceRef, 'left')}
                                sx={{
                                    pointerEvents: 'auto',
                                    backgroundColor: 'rgba(8, 12, 18, 0.9)',
                                    border: '1px solid rgba(255, 255, 255, 0.08)',
                                    color: '#f2f4f8',
                                    ml: -2
                                }}
                            >
                                <ArrowBackIcon />
                            </IconButton>
                            <IconButton
                                onClick={() => handleScroll(marketplaceRef, 'right')}
                                sx={{
                                    pointerEvents: 'auto',
                                    backgroundColor: 'rgba(8, 12, 18, 0.9)',
                                    border: '1px solid rgba(255, 255, 255, 0.08)',
                                    color: '#f2f4f8',
                                    mr: -2
                                }}
                            >
                                <ArrowForwardIcon />
                            </IconButton>
                        </Box>

                        <Box
                            ref={marketplaceRef}
                            sx={{
                                display: 'flex',
                                gap: 3,
                                overflowX: 'auto',
                                scrollSnapType: { md: 'x mandatory' },
                                pb: 2,
                                scrollbarWidth: 'none',
                                '&::-webkit-scrollbar': {
                                    display: 'none'
                                }
                            }}
                        >
                            {products.map((product) => (
                                <Box
                                    key={product.id}
                                    sx={{
                                        minWidth: { xs: '80%', sm: 320, md: 300 },
                                        scrollSnapAlign: 'start',
                                        height: '100%'
                                    }}
                                >
                                    <Card className="soft-card" sx={{ height: '100%', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                                        <Box
                                            sx={{
                                                height: 180,
                                                background: 'linear-gradient(135deg, rgba(31, 106, 214, 0.2) 0%, rgba(197, 9, 18, 0.25) 100%)',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                color: 'rgba(242, 244, 248, 0.7)',
                                                fontSize: '0.9rem'
                                            }}
                                        >
                                            {product.imageLabel}
                                        </Box>
                                        <CardContent>
                                            <Chip label={product.tag} size="small" sx={{ mb: 2, backgroundColor: 'rgba(31, 106, 214, 0.2)', color: '#f2f4f8' }} />
                                            <Typography variant="h6" sx={{ color: '#f2f4f8', mb: 1 }}>
                                                {product.title}
                                            </Typography>
                                            <Typography sx={{ color: 'rgba(180, 188, 200, 0.8)', mb: 2 }}>
                                                {product.type}
                                            </Typography>
                                            <Typography sx={{ color: '#1f6ad6', fontWeight: 700 }}>
                                                {product.price}
                                            </Typography>
                                        </CardContent>
                                        <CardActions sx={{ px: 2, pb: 3, gap: 1, flexWrap: 'wrap' }}>
                                            <Button
                                                variant="contained"
                                                sx={{
                                                    backgroundColor: '#c50912',
                                                    flex: { xs: '1 1 100%', sm: '0 0 auto' }
                                                }}
                                            >
                                                Adicionar ao carrinho
                                            </Button>
                                            <Button
                                                variant="text"
                                                sx={{ color: '#f2f4f8', flex: { xs: '1 1 100%', sm: '0 0 auto' } }}
                                            >
                                                Comprar agora
                                            </Button>
                                        </CardActions>
                                    </Card>
                                </Box>
                            ))}
                        </Box>
                    </Box>

                </Container>
            </Box>

            <Box id="cursos" sx={{ py: { xs: 8, md: 10 }, backgroundColor: 'rgba(9, 13, 20, 0.85)' }}>
                <Container maxWidth="lg">
                    <Box sx={{ textAlign: 'center', mb: 6 }}>
                        <Typography
                            variant="h2"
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
                            Aprenda a construir timbres do zero e domine o seu som.
                        </Typography>
                    </Box>
                    <Box sx={{ position: 'relative' }}>
                        <Box
                            sx={{
                                display: { xs: 'none', md: 'flex' },
                                position: 'absolute',
                                inset: 0,
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                pointerEvents: 'none',
                                zIndex: 1
                            }}
                        >
                            <IconButton
                                onClick={() => handleScroll(coursesRef, 'left')}
                                sx={{
                                    pointerEvents: 'auto',
                                    backgroundColor: 'rgba(8, 12, 18, 0.9)',
                                    border: '1px solid rgba(255, 255, 255, 0.08)',
                                    color: '#f2f4f8',
                                    ml: -2
                                }}
                            >
                                <ArrowBackIcon />
                            </IconButton>
                            <IconButton
                                onClick={() => handleScroll(coursesRef, 'right')}
                                sx={{
                                    pointerEvents: 'auto',
                                    backgroundColor: 'rgba(8, 12, 18, 0.9)',
                                    border: '1px solid rgba(255, 255, 255, 0.08)',
                                    color: '#f2f4f8',
                                    mr: -2
                                }}
                            >
                                <ArrowForwardIcon />
                            </IconButton>
                        </Box>

                        <Box
                            ref={coursesRef}
                            sx={{
                                display: 'flex',
                                gap: 3,
                                overflowX: 'auto',
                                scrollSnapType: { md: 'x mandatory' },
                                pb: 2,
                                scrollbarWidth: 'none',
                                '&::-webkit-scrollbar': {
                                    display: 'none'
                                }
                            }}
                        >
                            {courses.map((course) => (
                                <Box
                                    key={course.id}
                                    sx={{
                                        minWidth: { xs: '80%', sm: 320, md: 320 },
                                        scrollSnapAlign: 'start'
                                    }}
                                >
                                    <Card className="soft-card" sx={{ height: '100%', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                                        <Box
                                            sx={{
                                                height: 180,
                                                background: 'linear-gradient(135deg, rgba(31, 106, 214, 0.2) 0%, rgba(197, 9, 18, 0.25) 100%)',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                color: 'rgba(242, 244, 248, 0.7)',
                                                fontSize: '0.9rem'
                                            }}
                                        >
                                            {course.imageLabel}
                                        </Box>
                                        <CardContent>
                                            <Typography variant="h6" sx={{ color: '#f2f4f8', mb: 1 }}>
                                                {course.title}
                                            </Typography>
                                            <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)' }}>
                                                {course.desc}
                                            </Typography>
                                        </CardContent>
                                        <CardActions sx={{ px: 2, pb: 3, gap: 1, flexWrap: 'wrap' }}>
                                            <Button
                                                variant="contained"
                                                component={RouterLink}
                                                to="/carrinho"
                                                sx={{
                                                    backgroundColor: '#c50912',
                                                    flex: { xs: '1 1 100%', sm: '0 0 auto' }
                                                }}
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
                                                    flex: { xs: '1 1 100%', sm: '0 0 auto' }
                                                }}
                                            >
                                                Ver detalhes
                                            </Button>
                                        </CardActions>
                                    </Card>
                                </Box>
                            ))}
                        </Box>
                    </Box>
                </Container>
            </Box>

            <Box
                id="sob-medida"
                sx={{
                    py: { xs: 8, md: 10 },
                    background: 'linear-gradient(120deg, rgba(31, 106, 214, 0.12) 0%, rgba(197, 9, 18, 0.18) 100%)'
                }}
            >
                <Container maxWidth="lg">
                    <Box className="soft-card" sx={{ p: { xs: 4, md: 6 } }}>
                        <Typography variant="h2" className="section-title" sx={{ mb: 2 }}>
                            Sob medida para o seu timbre
                        </Typography>
                        <Typography sx={{ color: 'rgba(180, 188, 200, 0.9)', maxWidth: 720, mb: 4 }}>
                            Conte o timbre que voce precisa e o contexto em que vai usar. Criamos presets e
                            configuracoes especificas para a sua pegada, guitarra e repertorio.
                        </Typography>
                        <Box className="cta-group" sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                            <Button variant="contained" sx={{ backgroundColor: '#c50912' }}>
                                Iniciar projeto
                            </Button>
                            <Button variant="outlined" sx={{ borderColor: 'rgba(242, 244, 248, 0.35)', color: '#f2f4f8' }}>
                                Ver briefing
                            </Button>
                        </Box>
                    </Box>
                </Container>
            </Box>

            <Box id="quem-sou-eu" sx={{ py: { xs: 8, md: 10 } }}>
                <Container maxWidth="lg">
                    <Grid container spacing={4} alignItems="center">
                        <Grid item xs={12} md={6}>
                            <Box className="soft-card home-image" sx={{ height: 320, border: '1px dashed rgba(255, 255, 255, 0.15)' }} />
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <Typography variant="h2" className="section-title" sx={{ color: '#f2f4f8', mb: 2 }}>
                                Quem sou eu
                            </Typography>
                            <Typography sx={{ color: 'rgba(180, 188, 200, 0.9)', mb: 3 }}>
                                Musico, produtor e pesquisador de timbres. Crio presets e pedalboards com foco em palco,
                                responsividade e identidade sonora.
                            </Typography>
                            <Button variant="outlined" sx={{ borderColor: 'rgba(242, 244, 248, 0.35)', color: '#f2f4f8' }}>
                                Conhecer historia
                            </Button>
                        </Grid>
                    </Grid>
                </Container>
            </Box>

        </div>
    );
};

export default Home;