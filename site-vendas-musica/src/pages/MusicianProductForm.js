import React from 'react';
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
import { Link as RouterLink } from 'react-router-dom';
import './MusicianProductForm.css';

const tagOptions = ['Preset', 'Pack', 'Pedalboard', 'Curso', 'Live Pack', 'Bundle'];

const MusicianProductForm = () => {
  return (
    <Box className="page-musician form" sx={{ pt: { xs: 12, md: 16 }, pb: { xs: 8, md: 10 } }}>
      <Container maxWidth="lg">
        <Box className="musician-hero soft-card form-hero" sx={{ p: { xs: 3, md: 5 }, mb: 6 }}>
          <Typography variant="overline" className="form-kicker">
            Studio do musico
          </Typography>
          <Typography variant="h2" sx={{ mb: 1, fontSize: { xs: '2.1rem', md: '2.8rem' } }}>
            Novo produto
          </Typography>
          <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)', maxWidth: 640 }}>
            Preencha os detalhes do seu preset, pack ou curso. So quem estiver logado como musico pode publicar.
          </Typography>
        </Box>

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
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField select fullWidth label="Categoria" defaultValue="Preset">
                    {tagOptions.map((option) => (
                      <MenuItem key={option} value={option}>
                        {option}
                      </MenuItem>
                    ))}
                  </TextField>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="Preco" placeholder="R$ 79" />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    multiline
                    rows={4}
                    label="Descricao"
                    placeholder="Conte a historia do timbre, equipamentos usados e aplicacao." 
                  />
                </Grid>
              </Grid>
            </Box>

            <Box className="soft-card form-section" sx={{ p: { xs: 3, md: 4 }, mb: 3 }}>
              <Box className="form-section-header">
                <Typography variant="h5">Imagens do produto</Typography>
                <Typography className="form-section-subtitle">Capa e galeria que fazem vender.</Typography>
              </Box>
              <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)', mb: 3 }}>
                Envie uma capa e ate 5 imagens de apoio para dar contexto ao timbre.
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <Box className="image-dropzone">
                    <Typography variant="subtitle2">Capa principal</Typography>
                    <Typography className="image-hint">PNG ou JPG, minimo 1400x1400</Typography>
                    <Button variant="outlined" component="label" sx={{ mt: 2, borderColor: 'rgba(242, 244, 248, 0.35)', color: '#f2f4f8' }}>
                      Selecionar imagem
                      <input hidden accept="image/*" type="file" />
                    </Button>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Box className="image-dropzone">
                    <Typography variant="subtitle2">Galeria do produto</Typography>
                    <Typography className="image-hint">Ate 5 imagens para detalhes do setup</Typography>
                    <Button variant="outlined" component="label" sx={{ mt: 2, borderColor: 'rgba(242, 244, 248, 0.35)', color: '#f2f4f8' }}>
                      Enviar imagens
                      <input hidden accept="image/*" type="file" multiple />
                    </Button>
                  </Box>
                </Grid>
              </Grid>
            </Box>

            <Box className="soft-card form-section" sx={{ p: { xs: 3, md: 4 } }}>
              <Box className="form-section-header">
                <Typography variant="h5">Arquivos e licenca</Typography>
                <Typography className="form-section-subtitle">Entrega digital e termos claros.</Typography>
              </Box>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="Formato do arquivo" placeholder="Ex: .ir, .wav, .zip" />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="Tamanho aproximado" placeholder="Ex: 180 MB" />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Link para upload"
                    placeholder="Cole o link do Google Drive, Dropbox ou S3"
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    multiline
                    rows={3}
                    label="Politica de uso"
                    placeholder="Ex: Uso pessoal, proibido revenda, licenca vitalicia."
                  />
                </Grid>
              </Grid>
            </Box>
          </Grid>

          <Grid item xs={12} md={5} className="form-side">
            <Box className="sticky-stack">
              <Box className="soft-card form-section" sx={{ p: { xs: 3, md: 4 }, mb: 3 }}>
                <Box className="form-section-header">
                  <Typography variant="h5">Destaques e tags</Typography>
                  <Typography className="form-section-subtitle">Ajudam o publico a encontrar seu produto.</Typography>
                </Box>
                <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)', mb: 3 }}>
                  Escolha ate 3 tags para ajudar o publico a encontrar seu produto.
                </Typography>
                <Box className="tag-grid">
                  {tagOptions.map((tag) => (
                    <Chip key={tag} label={tag} variant="outlined" />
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
                    Preset Aurora Clean
                  </Typography>
                  <Typography sx={{ color: 'rgba(180, 188, 200, 0.8)', mb: 2 }}>
                    Clean encorpado, perfeito para bases atmosfericas e worship.
                  </Typography>
                  <Typography sx={{ color: '#1f6ad6', fontWeight: 700, mb: 2 }}>
                    R$ 79
                  </Typography>
                  <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.08)', my: 2 }} />
                  <Typography sx={{ color: 'rgba(180, 188, 200, 0.7)' }}>
                    Apos publicar, o produto aparece no marketplace e no seu perfil de musico.
                  </Typography>
                </Box>
              </Box>

              <Box className="form-actions">
                <Button variant="outlined" component={RouterLink} to="/musico" sx={{ borderColor: 'rgba(242, 244, 248, 0.35)', color: '#f2f4f8' }}>
                  Voltar ao painel
                </Button>
                <Button variant="contained" sx={{ backgroundColor: '#c50912' }}>
                  Publicar produto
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
