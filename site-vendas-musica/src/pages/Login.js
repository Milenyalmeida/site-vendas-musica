import React, { useState } from 'react';
import { Box, Container, Typography, Button, Grid, TextField, Divider } from '@mui/material';
import LoginIcon from '@mui/icons-material/Login';
import PersonAddAlt1Icon from '@mui/icons-material/PersonAddAlt1';
import { useNavigate } from 'react-router-dom';
import { clearAuthSession, getAuthUser, setAuthSession } from '../utils/auth';
import { apiRequest } from '../utils/api';

const Login = () => {
  const navigate = useNavigate();
  const [sessionUser, setSessionUser] = useState(getAuthUser());
  const [authView, setAuthView] = useState('login');

  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [registerForm, setRegisterForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const [loginBusy, setLoginBusy] = useState(false);
  const [registerBusy, setRegisterBusy] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [registerError, setRegisterError] = useState('');

  const [registerSuccess, setRegisterSuccess] = useState('');

  const isMusician = (user) => user?.type === 'musico' || user?.role === 'owner';

  const afterAuth = (payload) => {
    setAuthSession(payload);
    setSessionUser(payload.user);
    navigate(isMusician(payload.user) ? '/musico' : '/marketplace', { replace: true });
  };

  const handleLogin = async () => {
    setLoginError('');

    if (!loginForm.email.trim() || !loginForm.password) {
      setLoginError('Preencha email e senha.');
      return;
    }

    setLoginBusy(true);

    try {
      const payload = await apiRequest('/auth/login', {
        method: 'POST',
        body: {
          email: loginForm.email.trim(),
          password: loginForm.password
        }
      });

      afterAuth(payload);
    } catch (error) {
      setLoginError(error.message || 'Nao foi possivel entrar.');
    } finally {
      setLoginBusy(false);
    }
  };

  const handleRegister = async () => {
    setRegisterError('');
    setRegisterSuccess('');

    if (!registerForm.name.trim() || !registerForm.email.trim() || !registerForm.password) {
      setRegisterError('Preencha nome, email e senha.');
      return;
    }

    if (registerForm.password.length < 6) {
      setRegisterError('A senha precisa ter pelo menos 6 caracteres.');
      return;
    }

    if (registerForm.password !== registerForm.confirmPassword) {
      setRegisterError('As senhas nao conferem.');
      return;
    }

    setRegisterBusy(true);

    try {
      const payload = await apiRequest('/auth/register', {
        method: 'POST',
        body: {
          name: registerForm.name.trim(),
          email: registerForm.email.trim(),
          password: registerForm.password
        }
      });

      setRegisterSuccess('Conta criada com sucesso.');
      afterAuth(payload);
    } catch (error) {
      setRegisterError(error.message || 'Nao foi possivel cadastrar.');
    } finally {
      setRegisterBusy(false);
    }
  };

  const handleLogout = () => {
    clearAuthSession();
    setSessionUser(null);
  };

  return (
    <Box sx={{ pt: { xs: 12, md: 16 }, pb: { xs: 8, md: 10 } }}>
      <Container maxWidth="lg">
        {!sessionUser ? (
          <Box sx={{ mb: 4 }}>
            <Typography variant="h2" sx={{ color: '#f2f4f8', fontSize: { xs: '2rem', md: '2.8rem' } }}>
              Fazer login
            </Typography>
            <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)' }}>
              Entre na sua conta para comprar e acessar seus pedidos.
            </Typography>
          </Box>
        ) : null}

        {sessionUser ? (
          <Box className="soft-card" sx={{ p: 4, mb: 4, border: '1px solid rgba(255, 255, 255, 0.08)' }}>
            <Typography sx={{ color: '#f2f4f8', fontWeight: 600, mb: 1 }}>
              Sessao ativa: {sessionUser.name || sessionUser.email}
            </Typography>
            <Typography sx={{ color: 'rgba(180, 188, 200, 0.85)', mb: 3 }}>
              Perfil: {isMusician(sessionUser) ? 'musico' : 'cliente'}
            </Typography>
            <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
              <Button
                variant="contained"
                onClick={() => navigate(isMusician(sessionUser) ? '/musico' : '/marketplace')}
                sx={{ backgroundColor: '#1f6ad6' }}
              >
                Ir para o sistema
              </Button>
              <Button
                variant="outlined"
                onClick={handleLogout}
                sx={{ borderColor: 'rgba(242, 244, 248, 0.35)', color: '#f2f4f8' }}
              >
                Sair
              </Button>
            </Box>
          </Box>
        ) : null}

        {!sessionUser ? (
          <Grid container spacing={4} justifyContent="center">
            <Grid item xs={12} md={6}>
              <Box className="soft-card" sx={{ p: 4, height: '100%', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                {authView === 'login' ? (
                  <>
                    <Typography variant="h3" sx={{ color: '#f2f4f8', mb: 3, fontSize: '1.8rem' }}>
                      Fazer login
                    </Typography>
                    <Box sx={{ display: 'grid', gap: 2 }}>
                      <TextField
                        fullWidth
                        label="Email"
                        placeholder="seu@email.com"
                        value={loginForm.email}
                        onChange={(event) => setLoginForm((prev) => ({ ...prev, email: event.target.value }))}
                      />
                      <TextField
                        fullWidth
                        label="Senha"
                        type="password"
                        value={loginForm.password}
                        onChange={(event) => setLoginForm((prev) => ({ ...prev, password: event.target.value }))}
                      />
                    </Box>

                    {loginError ? <Typography sx={{ color: '#f28f8f', mt: 2 }}>{loginError}</Typography> : null}

                    <Button
                      variant="contained"
                      startIcon={<LoginIcon />}
                      onClick={handleLogin}
                      disabled={loginBusy}
                      sx={{ backgroundColor: '#c50912', mt: 3 }}
                    >
                      {loginBusy ? 'Entrando...' : 'Fazer login'}
                    </Button>

                    <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.12)', my: 3 }} />

                    <Box sx={{ display: 'grid', gap: 1 }}>
                      <Button
                        variant="text"
                        onClick={() => {
                          setRegisterError('');
                          setRegisterSuccess('');
                          setAuthView('register');
                        }}
                        sx={{ justifyContent: 'flex-start', px: 0, color: '#8fb9ff' }}
                      >
                        Crie sua conta
                      </Button>
                      <Button variant="text" sx={{ justifyContent: 'flex-start', px: 0, color: '#b4bcc8' }}>
                        Esqueceu sua senha?
                      </Button>
                    </Box>
                  </>
                ) : (
                  <>
                    <Typography variant="h3" sx={{ color: '#f2f4f8', mb: 3, fontSize: '1.8rem' }}>
                      Criar Conta
                    </Typography>

                    <Box sx={{ display: 'grid', gap: 2 }}>
                      <TextField
                        fullWidth
                        label="Nome"
                        placeholder="Seu nome"
                        value={registerForm.name}
                        onChange={(event) => setRegisterForm((prev) => ({ ...prev, name: event.target.value }))}
                      />
                      <TextField
                        fullWidth
                        label="Email"
                        placeholder="seu@email.com"
                        value={registerForm.email}
                        onChange={(event) => setRegisterForm((prev) => ({ ...prev, email: event.target.value }))}
                      />
                      <TextField
                        fullWidth
                        label="Senha"
                        type="password"
                        value={registerForm.password}
                        onChange={(event) => setRegisterForm((prev) => ({ ...prev, password: event.target.value }))}
                      />
                      <TextField
                        fullWidth
                        label="Confirmar senha"
                        type="password"
                        value={registerForm.confirmPassword}
                        onChange={(event) => setRegisterForm((prev) => ({ ...prev, confirmPassword: event.target.value }))}
                      />
                    </Box>

                    <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.12)', my: 3 }} />

                    {registerError ? <Typography sx={{ color: '#f28f8f', mb: 2 }}>{registerError}</Typography> : null}
                    {registerSuccess ? <Typography sx={{ color: '#9be5bc', mb: 2 }}>{registerSuccess}</Typography> : null}

                    <Box sx={{ display: 'grid', justifyItems: 'start', gap: 1.5 }}>
                      <Button
                        variant="contained"
                        startIcon={<PersonAddAlt1Icon />}
                        onClick={handleRegister}
                        disabled={registerBusy}
                        sx={{ backgroundColor: '#1f6ad6' }}
                      >
                        {registerBusy ? 'Criando conta...' : 'Criar conta'}
                      </Button>

                      <Button
                        variant="text"
                        onClick={() => {
                          setLoginError('');
                          setAuthView('login');
                        }}
                        sx={{ px: 0, minWidth: 0, justifyContent: 'flex-start', color: '#b4bcc8' }}
                      >
                        Voltar para login
                      </Button>
                    </Box>
                  </>
                )}
              </Box>
            </Grid>
          </Grid>
        ) : null}
      </Container>
    </Box>
  );
};

export default Login;
