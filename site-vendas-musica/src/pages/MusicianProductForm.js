import React, { useEffect, useMemo, useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  TextField,
  MenuItem,
  Button,
  Chip,
  Divider
} from '@mui/material';
import { Link as RouterLink, useNavigate, useSearchParams } from 'react-router-dom';
import './MusicianProductForm.css';
import { apiRequest, formatCurrency } from '../utils/api';

const tagOptions = ['Preset', 'Pack', 'Pedalboard', 'Curso', 'Live Pack', 'Bundle'];

const initialForm = {
  title: '',
  category: 'Preset',
  price: '',
  description: '',
  status: 'draft',
  coverUrl: '',
  galleryUrls: '',
  fileFormat: '',
  fileSize: '',
  downloadLink: '',
  usagePolicy: ''
};

const parseGalleryUrls = (rawValue) =>
  Array.from(
    new Set(
      String(rawValue || '')
        .split(/\r?\n|,/)
        .map((item) => item.trim())
        .filter(Boolean)
    )
  ).slice(0, 5);

const MusicianProductForm = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const editingProductId = searchParams.get('editar') || '';
  const isEditMode = Boolean(editingProductId);

  const [form, setForm] = useState(initialForm);
  const [busy, setBusy] = useState(false);
  const [loadingProduct, setLoadingProduct] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    let canceled = false;

    const loadProduct = async () => {
      if (!isEditMode) return;

      setLoadingProduct(true);
      setError('');

      try {
        const data = await apiRequest('/products/admin/all');
        if (canceled) return;

        const product = Array.isArray(data) ? data.find((item) => item.id === editingProductId) : null;

        if (!product) {
          setError('Produto nao encontrado para edicao.');
          return;
        }

        const coverImage = product.images?.find((image) => image.type === 'cover')?.url || '';
        const galleryImages = (product.images || [])
          .filter((image) => image.type !== 'cover')
          .map((image) => image.url)
          .join('\n');

        setForm((prev) => ({
          ...prev,
          title: product.title || '',
          category: product.category || 'Preset',
          price: product.price ? String(product.price) : '',
          description: product.description || '',
          status: product.status || 'draft',
          coverUrl: coverImage,
          galleryUrls: galleryImages
        }));
      } catch (requestError) {
        if (!canceled) {
          setError(requestError.message || 'Nao foi possivel carregar o produto.');
        }
      } finally {
        if (!canceled) {
          setLoadingProduct(false);
        }
      }
    };

    loadProduct();

    return () => {
      canceled = true;
    };
  }, [editingProductId, isEditMode]);

  const previewPrice = useMemo(() => {
    const parsed = Number(form.price);
    if (!Number.isFinite(parsed) || parsed <= 0) return 'R$ 0,00';
    return formatCurrency(parsed);
  }, [form.price]);

  const updateField = (field) => (event) => {
    setForm((prev) => ({
      ...prev,
      [field]: event.target.value
    }));
  };

  const handleSubmit = async () => {
    setError('');
    setSuccess('');

    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      category: form.category,
      price: Number(form.price),
      status: form.status
    };

    if (!payload.title || !payload.description || !payload.category || !Number.isFinite(payload.price) || payload.price <= 0) {
      setError('Preencha titulo, descricao, categoria e preco valido.');
      return;
    }

    setBusy(true);

    try {
      if (isEditMode) {
        await apiRequest(`/products/${editingProductId}`, {
          method: 'PUT',
          body: payload
        });

        setSuccess('Produto atualizado com sucesso.');
      } else {
        const product = await apiRequest('/products', {
          method: 'POST',
          body: payload
        });

        const imageRequests = [];

        if (form.coverUrl.trim()) {
          imageRequests.push(
            apiRequest(`/products/${product.id}/images`, {
              method: 'POST',
              body: {
                url: form.coverUrl.trim(),
                type: 'cover'
              }
            })
          );
        }

        const galleryUrls = parseGalleryUrls(form.galleryUrls);
        galleryUrls.forEach((url) => {
          imageRequests.push(
            apiRequest(`/products/${product.id}/images`, {
              method: 'POST',
              body: {
                url,
                type: 'gallery'
              }
            })
          );
        });

        if (imageRequests.length) {
          await Promise.all(imageRequests);
        }

        setSuccess('Produto cadastrado com sucesso no banco de dados.');
        setForm(initialForm);
      }

      setTimeout(() => {
        navigate('/musico');
      }, 900);
    } catch (requestError) {
      setError(requestError.message || 'Nao foi possivel salvar o produto.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <Box className="page-musician form" sx={{ pt: { xs: 12, md: 16 }, pb: { xs: 8, md: 10 } }}>
      <Container maxWidth="lg">
        <Box className="musician-hero soft-card form-hero" sx={{ p: { xs: 3, md: 5 }, mb: 6 }}>
          <Typography variant="overline" className="form-kicker">
            Studio do musico
          </Typography>
          <Typography variant="h2" sx={{ mb: 1, fontSize: { xs: '2.1rem', md: '2.8rem' } }}>
            {isEditMode ? 'Editar produto' : 'Novo produto'}
          </Typography>
          <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)', maxWidth: 640 }}>
            Preencha os detalhes do seu preset, pack ou curso. So quem estiver logado como owner pode publicar.
          </Typography>
        </Box>

        {loadingProduct ? (
          <Box className="soft-card form-section" sx={{ p: { xs: 3, md: 4 }, mb: 4 }}>
            <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)' }}>Carregando dados do produto...</Typography>
          </Box>
        ) : null}

        <Grid container spacing={4}>
          <Grid item xs={12} md={7}>
            <Box className="soft-card form-section" sx={{ p: { xs: 3, md: 4 }, mb: 3 }}>
              <Box className="form-section-header">
                <Typography variant="h5">Informacoes principais</Typography>
                <Typography className="form-section-subtitle">Base do produto e precificacao.</Typography>
              </Box>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Nome do produto"
                    placeholder="Ex: Preset Aurora Clean"
                    variant="outlined"
                    value={form.title}
                    onChange={updateField('title')}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField select fullWidth label="Categoria" value={form.category} onChange={updateField('category')}>
                    {tagOptions.map((option) => (
                      <MenuItem key={option} value={option}>
                        {option}
                      </MenuItem>
                    ))}
                  </TextField>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="Preco" placeholder="79" value={form.price} onChange={updateField('price')} />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField select fullWidth label="Status" value={form.status} onChange={updateField('status')}>
                    <MenuItem value="draft">Rascunho</MenuItem>
                    <MenuItem value="published">Publicado</MenuItem>
                  </TextField>
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    multiline
                    rows={4}
                    label="Descricao"
                    placeholder="Conte a historia do timbre, equipamentos usados e aplicacao."
                    value={form.description}
                    onChange={updateField('description')}
                  />
                </Grid>
              </Grid>
            </Box>

            <Box className="soft-card form-section" sx={{ p: { xs: 3, md: 4 }, mb: 3 }}>
              <Box className="form-section-header">
                <Typography variant="h5">Imagens do produto</Typography>
                <Typography className="form-section-subtitle">Use links validos para salvar no banco.</Typography>
              </Box>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="URL da capa"
                    placeholder="https://seu-cdn.com/capa.jpg"
                    value={form.coverUrl}
                    onChange={updateField('coverUrl')}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    multiline
                    rows={4}
                    label="URLs da galeria"
                    placeholder="Cole uma URL por linha (maximo 5)"
                    value={form.galleryUrls}
                    onChange={updateField('galleryUrls')}
                  />
                </Grid>
              </Grid>
            </Box>

            <Box className="soft-card form-section" sx={{ p: { xs: 3, md: 4 } }}>
              <Box className="form-section-header">
                <Typography variant="h5">Arquivos e licenca</Typography>
                <Typography className="form-section-subtitle">Campos de apoio para seu controle.</Typography>
              </Box>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="Formato do arquivo" placeholder="Ex: .ir, .wav, .zip" value={form.fileFormat} onChange={updateField('fileFormat')} />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="Tamanho aproximado" placeholder="Ex: 180 MB" value={form.fileSize} onChange={updateField('fileSize')} />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Link para upload"
                    placeholder="Cole o link do Google Drive, Dropbox ou S3"
                    value={form.downloadLink}
                    onChange={updateField('downloadLink')}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    multiline
                    rows={3}
                    label="Politica de uso"
                    placeholder="Ex: Uso pessoal, proibido revenda, licenca vitalicia."
                    value={form.usagePolicy}
                    onChange={updateField('usagePolicy')}
                  />
                </Grid>
              </Grid>
            </Box>

            {error ? <Typography sx={{ color: '#f28f8f', mt: 2 }}>{error}</Typography> : null}
            {success ? <Typography sx={{ color: '#9be5bc', mt: 2 }}>{success}</Typography> : null}
          </Grid>

          <Grid item xs={12} md={5} className="form-side">
            <Box className="sticky-stack">
              <Box className="soft-card form-section" sx={{ p: { xs: 3, md: 4 }, mb: 3 }}>
                <Box className="form-section-header">
                  <Typography variant="h5">Destaques e tags</Typography>
                  <Typography className="form-section-subtitle">Ajudam o publico a encontrar seu produto.</Typography>
                </Box>
                <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)', mb: 3 }}>
                  Escolha uma categoria principal para manter o marketplace organizado.
                </Typography>
                <Box className="tag-grid">
                  {tagOptions.map((tag) => (
                    <Chip
                      key={tag}
                      label={tag}
                      variant={form.category === tag ? 'filled' : 'outlined'}
                      onClick={() => setForm((prev) => ({ ...prev, category: tag }))}
                    />
                  ))}
                </Box>
              </Box>

              <Box className="soft-card form-section" sx={{ p: { xs: 3, md: 4 } }}>
                <Box className="form-section-header">
                  <Typography variant="h5">Preview rapido</Typography>
                  <Typography className="form-section-subtitle">Como seu produto aparece no marketplace.</Typography>
                </Box>
                <Box className="preview-card">
                  <Typography variant="subtitle1" sx={{ mb: 1 }}>
                    {form.title || 'Novo produto'}
                  </Typography>
                  <Typography sx={{ color: 'rgba(180, 188, 200, 0.8)', mb: 2 }}>
                    {form.description || 'Descricao do produto para convencer o cliente sobre seu timbre.'}
                  </Typography>
                  <Typography sx={{ color: '#1f6ad6', fontWeight: 700, mb: 2 }}>
                    {previewPrice}
                  </Typography>
                  <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.08)', my: 2 }} />
                  <Typography sx={{ color: 'rgba(180, 188, 200, 0.7)' }}>
                    Status: {form.status === 'published' ? 'Publicado no marketplace' : 'Rascunho salvo no painel'}.
                  </Typography>
                </Box>
              </Box>

              <Box className="form-actions">
                <Button variant="outlined" component={RouterLink} to="/musico" sx={{ borderColor: 'rgba(242, 244, 248, 0.35)', color: '#f2f4f8' }}>
                  Voltar ao painel
                </Button>
                <Button variant="contained" onClick={handleSubmit} disabled={busy || loadingProduct} sx={{ backgroundColor: '#c50912' }}>
                  {busy ? (isEditMode ? 'Salvando...' : 'Publicando...') : isEditMode ? 'Salvar alteracoes' : 'Publicar produto'}
                </Button>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default MusicianProductForm;
