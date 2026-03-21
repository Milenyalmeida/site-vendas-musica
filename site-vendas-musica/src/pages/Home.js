import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Box, Container, Typography, Button, Grid, Card, CardContent, CardActions, Chip, IconButton } from '@mui/material';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Hero from '../components/Hero';
import { apiRequest, formatCurrency } from '../utils/api';
import { addToCart } from '../utils/cart';
import './Home.css';

const isCourseCategory = (category) => String(category || '').toLowerCase().includes('curso');

const getTagByIndex = (index) => {
    if (index === 0) return 'Destaque';
    if (index === 1) return 'Novo';
    if (index === 2) return 'Mais vendido';
    return 'Em alta';
};

const Home = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const marketplaceRef = useRef(null);
    const coursesRef = useRef(null);
    const [products, setProducts] = useState([]);
    const [loadingProducts, setLoadingProducts] = useState(false);
    const [loadError, setLoadError] = useState('');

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

    useEffect(() => {
        let canceled = false;

        const loadPublishedProducts = async () => {
            setLoadingProducts(true);
            setLoadError('');

            try {
                const data = await apiRequest('/products');
                if (!canceled) {
                    setProducts(Array.isArray(data) ? data : []);
                }
            } catch (error) {
                if (!canceled) {
                    setLoadError(error.message || 'Nao foi possivel carregar os produtos.');
                }
            } finally {
                if (!canceled) {
                    setLoadingProducts(false);
                }
            }
        };

        loadPublishedProducts();

        return () => {
            canceled = true;
        };
    }, []);

    const marketplaceProducts = useMemo(
        () => products.filter((product) => !isCourseCategory(product.category)).slice(0, 10),
        [products]
    );

    const courses = useMemo(
        () => products.filter((product) => isCourseCategory(product.category)).slice(0, 10),
        [products]
    );

    const creatorSpotlights = useMemo(() => {
        const ownerMap = new Map();

        products.forEach((product) => {
            const ownerName = product.owner?.name || 'Musico convidado';

            if (!ownerMap.has(ownerName)) {
                ownerMap.set(ownerName, {
                    ownerName,
                    totalProducts: 0,
                    categories: new Set(),
                    featuredProduct: product
                });
            }

            const ownerData = ownerMap.get(ownerName);
            ownerData.totalProducts += 1;
            ownerData.categories.add(product.category || 'Timbres');

            if (!ownerData.featuredProduct?.images?.[0]?.url && product.images?.[0]?.url) {
                ownerData.featuredProduct = product;
            }
        });

        return Array.from(ownerMap.values())
            .sort((a, b) => b.totalProducts - a.totalProducts)
            .slice(0, 3)
            .map((item, index) => ({
                id: `${item.ownerName}-${index}`,
                ownerName: item.ownerName,
                totalProducts: item.totalProducts,
                categories: Array.from(item.categories).slice(0, 3),
                featuredProduct: item.featuredProduct
            }));
    }, [products]);

    const handleAddToCart = (product, checkoutNow = false) => {
        addToCart(product, 1);
        navigate(checkoutNow ? '/checkout' : '/carrinho');
    };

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
                            {marketplaceProducts.map((product, index) => (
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
                                            sx={
                                                product.images?.[0]?.url
                                                    ? {
                                                        height: 180,
                                                        backgroundImage: `url(${product.images[0].url})`,
                                                        backgroundSize: 'cover',
                                                        backgroundPosition: 'center'
                                                    }
                                                    : {
                                                        height: 180,
                                                        background: 'linear-gradient(135deg, rgba(31, 106, 214, 0.2) 0%, rgba(197, 9, 18, 0.25) 100%)',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        color: 'rgba(242, 244, 248, 0.7)',
                                                        fontSize: '0.9rem'
                                                    }
                                            }
                                        >
                                            {product.images?.[0]?.url ? '' : 'Foto do produto'}
                                        </Box>
                                        <CardContent>
                                            <Chip label={getTagByIndex(index)} size="small" sx={{ mb: 2, backgroundColor: 'rgba(31, 106, 214, 0.2)', color: '#f2f4f8' }} />
                                            <Typography variant="h6" sx={{ color: '#f2f4f8', mb: 1 }}>
                                                {product.title}
                                            </Typography>
                                            <Typography sx={{ color: 'rgba(180, 188, 200, 0.8)', mb: 2 }}>
                                                {product.category}
                                            </Typography>
                                            <Typography sx={{ color: '#1f6ad6', fontWeight: 700 }}>
                                                {formatCurrency(product.price)}
                                            </Typography>
                                        </CardContent>
                                        <CardActions sx={{ px: 2, pb: 3, gap: 1, flexWrap: 'wrap' }}>
                                            <Button
                                                variant="contained"
                                                onClick={() => handleAddToCart(product)}
                                                sx={{
                                                    backgroundColor: '#c50912',
                                                    flex: { xs: '1 1 100%', sm: '0 0 auto' }
                                                }}
                                            >
                                                Adicionar ao carrinho
                                            </Button>
                                            <Button
                                                variant="text"
                                                onClick={() => handleAddToCart(product, true)}
                                                sx={{ color: '#f2f4f8', flex: { xs: '1 1 100%', sm: '0 0 auto' } }}
                                            >
                                                Comprar agora
                                            </Button>
                                        </CardActions>
                                    </Card>
                                </Box>
                            ))}

                            {!loadingProducts && !loadError && marketplaceProducts.length === 0 ? (
                                <Box className="soft-card" sx={{ p: 3, border: '1px solid rgba(255, 255, 255, 0.08)', minWidth: 320 }}>
                                    <Typography sx={{ color: 'rgba(180, 188, 200, 0.9)' }}>
                                        Nenhum produto publicado no momento.
                                    </Typography>
                                </Box>
                            ) : null}
                        </Box>
                    </Box>

                    {loadingProducts ? (
                        <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)', mt: 2 }}>
                            Carregando produtos reais...
                        </Typography>
                    ) : null}

                    {loadError ? (
                        <Typography sx={{ color: '#f28f8f', mt: 2 }}>
                            {loadError}
                        </Typography>
                    ) : null}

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
                                            sx={
                                                course.images?.[0]?.url
                                                    ? {
                                                        height: 180,
                                                        backgroundImage: `url(${course.images[0].url})`,
                                                        backgroundSize: 'cover',
                                                        backgroundPosition: 'center'
                                                    }
                                                    : {
                                                        height: 180,
                                                        background: 'linear-gradient(135deg, rgba(31, 106, 214, 0.2) 0%, rgba(197, 9, 18, 0.25) 100%)',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        color: 'rgba(242, 244, 248, 0.7)',
                                                        fontSize: '0.9rem'
                                                    }
                                            }
                                        >
                                            {course.images?.[0]?.url ? '' : 'Foto do curso'}
                                        </Box>
                                        <CardContent>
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
                                                to={`/produto/${course.id}`}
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

                            {!loadingProducts && !loadError && courses.length === 0 ? (
                                <Box className="soft-card" sx={{ p: 3, border: '1px solid rgba(255, 255, 255, 0.08)', minWidth: 320 }}>
                                    <Typography sx={{ color: 'rgba(180, 188, 200, 0.9)' }}>
                                        Nenhum curso publicado no momento.
                                    </Typography>
                                </Box>
                            ) : null}
                        </Box>
                    </Box>
                </Container>
            </Box>

            <Box
                id="radar"
                sx={{
                    py: { xs: 8, md: 10 },
                    background: 'radial-gradient(circle at 20% 20%, rgba(31, 106, 214, 0.2), transparent 50%), radial-gradient(circle at 80% 80%, rgba(197, 9, 18, 0.2), transparent 45%)'
                }}
            >
                <Container maxWidth="lg">
                    <Grid container spacing={3} alignItems="stretch">
                        <Grid item xs={12} md={5}>
                            <Box className="soft-card" sx={{ p: { xs: 3.5, md: 4.5 }, height: '100%', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                                <Typography variant="overline" sx={{ color: 'rgba(180, 188, 200, 0.75)', letterSpacing: '0.12em' }}>
                                    Radar da comunidade
                                </Typography>
                                <Typography variant="h2" sx={{ mb: 2, fontSize: { xs: '2rem', md: '2.6rem' }, lineHeight: 1.15 }}>
                                    Criadores em evidência
                                </Typography>
                                <Typography sx={{ color: 'rgba(180, 188, 200, 0.9)', mb: 3 }}>
                                    Seleção automática dos músicos com mais produtos publicados agora.
                                </Typography>
                                <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 1.5, mb: 3 }}>
                                    <Box sx={{ p: 1.5, borderRadius: 2, border: '1px solid rgba(255, 255, 255, 0.08)', backgroundColor: 'rgba(10, 16, 24, 0.75)' }}>
                                        <Typography sx={{ color: '#1f6ad6', fontWeight: 700, fontSize: '1.2rem' }}>{products.length}</Typography>
                                        <Typography sx={{ color: 'rgba(180, 188, 200, 0.8)', fontSize: '0.8rem' }}>Anuncios</Typography>
                                    </Box>
                                    <Box sx={{ p: 1.5, borderRadius: 2, border: '1px solid rgba(255, 255, 255, 0.08)', backgroundColor: 'rgba(10, 16, 24, 0.75)' }}>
                                        <Typography sx={{ color: '#1f6ad6', fontWeight: 700, fontSize: '1.2rem' }}>{creatorSpotlights.length}</Typography>
                                        <Typography sx={{ color: 'rgba(180, 188, 200, 0.8)', fontSize: '0.8rem' }}>Criadores</Typography>
                                    </Box>
                                    <Box sx={{ p: 1.5, borderRadius: 2, border: '1px solid rgba(255, 255, 255, 0.08)', backgroundColor: 'rgba(10, 16, 24, 0.75)' }}>
                                        <Typography sx={{ color: '#1f6ad6', fontWeight: 700, fontSize: '1.2rem' }}>{courses.length}</Typography>
                                        <Typography sx={{ color: 'rgba(180, 188, 200, 0.8)', fontSize: '0.8rem' }}>Cursos</Typography>
                                    </Box>
                                </Box>
                                <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
                                    <Button variant="contained" component={RouterLink} to="/marketplace" sx={{ backgroundColor: '#c50912' }}>
                                        Explorar marketplace
                                    </Button>
                                    <Button variant="outlined" component={RouterLink} to="/musico/novo" sx={{ borderColor: 'rgba(242, 244, 248, 0.35)', color: '#f2f4f8' }}>
                                        Quero anunciar
                                    </Button>
                                </Box>
                            </Box>
                        </Grid>

                        <Grid item xs={12} md={7}>
                            <Grid container spacing={2}>
                                {creatorSpotlights.map((creator) => (
                                    <Grid item xs={12} sm={6} md={4} key={creator.id}>
                                        <Card className="soft-card" sx={{ height: '100%', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                                            <Box
                                                sx={
                                                    creator.featuredProduct?.images?.[0]?.url
                                                        ? {
                                                            height: 130,
                                                            backgroundImage: `url(${creator.featuredProduct.images[0].url})`,
                                                            backgroundSize: 'cover',
                                                            backgroundPosition: 'center'
                                                        }
                                                        : {
                                                            height: 130,
                                                            background: 'linear-gradient(135deg, rgba(31, 106, 214, 0.24), rgba(197, 9, 18, 0.24))'
                                                        }
                                                }
                                            />
                                            <CardContent>
                                                <Typography variant="subtitle1" sx={{ color: '#f2f4f8', fontWeight: 700, mb: 1 }}>
                                                    {creator.ownerName}
                                                </Typography>
                                                <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)', fontSize: '0.9rem', mb: 1.5 }}>
                                                    {creator.totalProducts} produtos publicados
                                                </Typography>
                                                <Box sx={{ display: 'flex', gap: 0.8, flexWrap: 'wrap' }}>
                                                    {creator.categories.map((category) => (
                                                        <Chip
                                                            key={`${creator.id}-${category}`}
                                                            label={category}
                                                            size="small"
                                                            sx={{ backgroundColor: 'rgba(31, 106, 214, 0.2)', color: '#f2f4f8' }}
                                                        />
                                                    ))}
                                                </Box>
                                            </CardContent>
                                        </Card>
                                    </Grid>
                                ))}

                                {!loadingProducts && creatorSpotlights.length === 0 ? (
                                    <Grid item xs={12}>
                                        <Box className="soft-card" sx={{ p: 3, border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                                            <Typography sx={{ color: 'rgba(180, 188, 200, 0.9)' }}>
                                                Assim que os músicos publicarem produtos, o radar vai destacar automaticamente os criadores em evidência.
                                            </Typography>
                                        </Box>
                                    </Grid>
                                ) : null}
                            </Grid>
                        </Grid>
                    </Grid>
                </Container>
            </Box>

        </div>
    );
};

export default Home;