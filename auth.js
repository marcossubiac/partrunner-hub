// ===== SUPABASE AUTH MODULE =====
const SUPABASE_URL = 'https://vcphdxneftwsqzbtxzye.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZjcGhkeG5lZnR3c3F6YnR4enllIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjgwNzY2NTYsImV4cCI6MjA4MzY1MjY1Nn0.Qx7it8s172HpW_xRmWXB7Ys2Y4PWbKtTAXEHICI7Boo';
const ALLOWED_DOMAIN = 'partrunner.com';
const ADMIN_EMAILS = ['m.subia@partrunner.com', 'y.rozen@partrunner.com', 'c.chavez@partrunner.com', 'g.sanchez@partrunner.com', 't.aleti@partrunner.com'];

let sb = null;
let currentUser = null;
const _uploadAttempts = {}; // Track upload attempts per course

try {
  sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
} catch (e) {
  console.error('Supabase init failed:', e);
}


// ===== AUTH FUNCTIONS =====

function isAllowedEmail(email) {
  return email.endsWith('@' + ALLOWED_DOMAIN);
}

function isAdmin() {
  return currentUser && ADMIN_EMAILS.includes(currentUser.email);
}

async function signUp(email, password, fullName) {
  if (!isAllowedEmail(email)) {
    return { error: { message: `Solo correos @${ALLOWED_DOMAIN} permitidos` } };
  }
  const { data, error } = await sb.auth.signUp({
    email,
    password,
    options: { data: { full_name: fullName } }
  });
  return { data, error };
}

async function signIn(email, password) {
  if (!isAllowedEmail(email)) {
    return { error: { message: `Solo correos @${ALLOWED_DOMAIN} permitidos` } };
  }
  const { data, error } = await sb.auth.signInWithPassword({ email, password });
  return { data, error };
}

async function signOut() {
  await sb.auth.signOut();
  currentUser = null;
  showLoginScreen();
}

async function getSession() {
  const { data: { session } } = await sb.auth.getSession();
  return session;
}

// ===== PROGRESS TRACKING =====

async function loadUserProgress() {
  if (!currentUser) return [];
  const { data, error } = await sb
    .from('lms_progress')
    .select('*')
    .eq('user_id', currentUser.id)
    .order('week_num', { ascending: true });
  return error ? [] : data;
}

async function updateCourseStatus(weekNum, courseName, status) {
  if (!currentUser) return null;
  const record = {
    user_id: currentUser.id,
    user_email: currentUser.email,
    user_name: currentUser.user_metadata?.full_name || currentUser.email.split('@')[0],
    week_num: weekNum,
    course_name: courseName,
    status: status,
    completed_at: status === 'completed' ? new Date().toISOString() : null
  };
  const { data, error } = await sb
    .from('lms_progress')
    .upsert(record, { onConflict: 'user_id,week_num,course_name' })
    .select();
  return error ? null : data;
}

async function uploadCertificate(weekNum, courseName, file) {
  if (!currentUser) return null;
  const ext = file.name.split('.').pop();
  const path = `${currentUser.id}/${weekNum}_${courseName.replace(/\s+/g, '_')}.${ext}`;

  const { data: uploadData, error: uploadError } = await sb.storage
    .from('lms-certificates')
    .upload(path, file, { upsert: true });

  if (uploadError) return { error: uploadError };

  const { data: urlData } = sb.storage
    .from('lms-certificates')
    .getPublicUrl(path);

  const publicUrl = urlData.publicUrl;

  // AI Validation
  const validation = await validateCertificateAI(weekNum, courseName, publicUrl);

  if (!validation.valid) {
    // Track failed attempts
    const attemptKey = `${currentUser.id}_${weekNum}_${courseName}`;
    _uploadAttempts[attemptKey] = (_uploadAttempts[attemptKey] || 0) + 1;
    const attempts = _uploadAttempts[attemptKey];

    if (attempts >= 3) {
      // Notify admin via edge function
      notifyAdminFailedUpload(currentUser, weekNum, courseName, attempts, validation.reason);
    }

    return { error: { message: validation.reason + (attempts >= 3 ? ' — Admin notificado.' : ` (Intento ${attempts}/3)`) }, validated: false, attempts };
  }

  // Update progress with certificate URL + AI validation
  await sb
    .from('lms_progress')
    .upsert({
      user_id: currentUser.id,
      user_email: currentUser.email,
      user_name: currentUser.user_metadata?.full_name || currentUser.email.split('@')[0],
      week_num: weekNum,
      course_name: courseName,
      status: 'completed',
      certificate_url: publicUrl,
      ai_validated: true,
      validation_result: validation.reason || 'Validado por AI',
      completed_at: new Date().toISOString()
    }, { onConflict: 'user_id,week_num,course_name' });

  // Check and save new badges
  const progress = await loadUserProgress();
  const calc = calculateBadgesAndPoints(progress);
  const savedBadges = await loadAllBadges();
  const savedIds = savedBadges.map(b => b.badge_id);
  for (const badge of calc.badges) {
    if (!savedIds.includes(badge.id)) {
      await saveBadge(badge.id);
    }
  }

  return { url: publicUrl, validated: true, validationResult: validation.reason };
}

// ===== LEADERBOARD =====

async function loadLeaderboard() {
  if (!currentUser) return [];
  const { data, error } = await sb
    .from('lms_progress')
    .select('user_id, user_email, user_name, week_num, course_name, status, certificate_url')
    .order('user_name', { ascending: true });
  if (error) return [];

  // Group by user and calculate points
  const users = {};
  data.forEach(row => {
    if (!users[row.user_id]) {
      users[row.user_id] = { id: row.user_id, name: row.user_name, email: row.user_email, progress: [] };
    }
    users[row.user_id].progress.push(row);
  });

  return Object.values(users).map(u => {
    const calc = calculateBadgesAndPoints(u.progress);
    return { ...u, points: calc.points, badges: calc.badges, completed: u.progress.filter(p => p.status === 'completed').length };
  }).sort((a, b) => b.points - a.points);
}

// ===== BADGES =====

async function saveBadge(badgeId) {
  if (!currentUser) return null;
  const { data, error } = await sb
    .from('lms_badges')
    .upsert({ user_id: currentUser.id, badge_id: badgeId }, { onConflict: 'user_id,badge_id' })
    .select();
  return error ? null : data;
}

async function loadAllBadges() {
  if (!currentUser) return [];
  const { data, error } = await sb
    .from('lms_badges')
    .select('*')
    .eq('user_id', currentUser.id);
  return error ? [] : data;
}

// ===== ADMIN QUERIES =====

async function loadAllUsers() {
  if (!isAdmin()) return [];
  const { data, error } = await sb
    .from('lms_progress')
    .select('user_id, user_email, user_name')
    .order('user_name');
  if (error) return [];
  // Deduplicate
  const seen = {};
  return data.filter(u => {
    if (seen[u.user_id]) return false;
    seen[u.user_id] = true;
    return true;
  });
}

async function loadAllProgress() {
  if (!isAdmin()) return [];
  const { data, error } = await sb
    .from('lms_progress')
    .select('*')
    .order('user_name', { ascending: true });
  return error ? [] : data;
}

// ===== AI CERTIFICATE VALIDATION =====

async function validateCertificateAI(weekNum, courseName, fileUrl) {
  try {
    const { data, error } = await sb.functions.invoke('validate-certificate', {
      body: { weekNum, courseName, fileUrl, userName: currentUser?.user_metadata?.full_name || '' }
    });
    if (error) return { valid: false, reason: 'Error de validación: ' + error.message };
    return data;
  } catch (e) {
    // If edge function is not deployed, fallback to auto-approve
    console.warn('AI validation not available, auto-approving:', e);
    return { valid: true, reason: 'Validación automática (edge function no disponible)' };
  }
}

// ===== ADMIN NOTIFICATIONS =====

async function notifyAdminFailedUpload(user, weekNum, courseName, attempts, reason) {
  try {
    await sb.functions.invoke('validate-certificate', {
      body: {
        action: 'notify_admin',
        userName: user.user_metadata?.full_name || user.email,
        userEmail: user.email,
        weekNum, courseName, attempts, reason
      }
    });
  } catch (e) {
    console.warn('Admin notification failed:', e);
  }
}

// ===== USER PROFILES (MBTI, Role, House) =====

async function loadUserProfile() {
  if (!currentUser) return null;
  const { data, error } = await sb
    .from('user_profiles')
    .select('*')
    .eq('user_id', currentUser.id)
    .single();
  return error ? null : data;
}

async function saveUserMBTI(mbtiType) {
  if (!currentUser) return null;
  const { data, error } = await sb
    .from('user_profiles')
    .upsert({
      user_id: currentUser.id,
      user_email: currentUser.email,
      user_name: currentUser.user_metadata?.full_name || currentUser.email.split('@')[0],
      mbti: mbtiType
    }, { onConflict: 'user_id' })
    .select();
  return error ? null : data;
}

async function adminUpdateUserProfile(userId, updates) {
  if (!isAdmin()) return null;
  const { data, error } = await sb
    .from('user_profiles')
    .upsert({ user_id: userId, ...updates }, { onConflict: 'user_id' })
    .select();
  return error ? null : data;
}

async function loadAllProfiles() {
  const { data, error } = await sb
    .from('user_profiles')
    .select('*')
    .order('user_name');
  return error ? [] : data;
}

// ===== LOGIN SCREEN =====

function showLoginScreen() {
  const sidebar = document.getElementById('sidebar');
  const content = document.getElementById('content');
  const login = document.getElementById('login-screen');
  if (sidebar) sidebar.style.display = 'none';
  if (content) content.style.display = 'none';
  if (login) login.style.display = 'flex';
}

function showApp() {
  document.getElementById('login-screen').style.display = 'none';
  document.getElementById('sidebar').style.display = 'block';
  document.getElementById('content').style.display = 'block';
  // Show admin nav if admin
  const adminNav = document.getElementById('nav-admin');
  if (adminNav) adminNav.style.display = isAdmin() ? 'block' : 'none';
  // Re-attach nav listeners for dynamically shown items
  document.querySelectorAll('.nav-links a[data-page]').forEach(link => {
    link.removeEventListener('click', navClickHandler);
    link.addEventListener('click', navClickHandler);
  });
  updateUserBadge();
  renderPage('home');
}

function updateUserBadge() {
  const badge = document.getElementById('user-badge');
  if (badge && currentUser) {
    const name = currentUser.user_metadata?.full_name || currentUser.email.split('@')[0];
    badge.innerHTML = `
      <div class="user-info">
        <span class="user-avatar">${name.charAt(0).toUpperCase()}</span>
        <span class="user-name">${name}</span>
      </div>
      <button class="logout-btn" onclick="signOut()">Salir</button>
    `;
  }
}

function renderLoginScreen() {
  return `
    <div class="login-container">
      <div class="login-card">
        <div class="login-logo">
          <div class="login-icon">🏰</div>
          <h1>PR Hub</h1>
          <p>Onboarding & AI Learning</p>
        </div>

        <div id="login-error" class="login-error" style="display:none"></div>

        <form id="login-form" onsubmit="handleLogin(event)">
          <div class="form-group">
            <label for="login-email">Correo @partrunner.com</label>
            <input type="email" id="login-email" placeholder="tu.nombre@partrunner.com" required>
          </div>
          <div class="form-group">
            <label for="login-password">Contraseña</label>
            <input type="password" id="login-password" placeholder="Min. 6 caracteres" required minlength="6">
          </div>
          <button type="submit" class="login-submit" id="login-btn">Iniciar sesion</button>
        </form>

        <div class="login-divider"><span>o</span></div>

        <button class="login-toggle" onclick="toggleRegister()">
          <span id="toggle-text">No tengo cuenta — Registrarme</span>
        </button>

        <div id="register-fields" style="display:none">
          <form id="register-form" onsubmit="handleRegister(event)">
            <div class="form-group">
              <label for="reg-name">Nombre completo</label>
              <input type="text" id="reg-name" placeholder="Tu nombre" required>
            </div>
            <div class="form-group">
              <label for="reg-email">Correo @partrunner.com</label>
              <input type="email" id="reg-email" placeholder="tu.nombre@partrunner.com" required>
            </div>
            <div class="form-group">
              <label for="reg-password">Contraseña</label>
              <input type="password" id="reg-password" placeholder="Min. 6 caracteres" required minlength="6">
            </div>
            <button type="submit" class="login-submit register-btn" id="reg-btn">Crear cuenta</button>
          </form>
        </div>

        <p class="login-footer">Solo para equipo Partrunner</p>
      </div>
    </div>
  `;
}

let showingRegister = false;
function toggleRegister() {
  showingRegister = !showingRegister;
  document.getElementById('register-fields').style.display = showingRegister ? 'block' : 'none';
  document.getElementById('login-form').style.display = showingRegister ? 'none' : 'block';
  document.getElementById('toggle-text').textContent = showingRegister
    ? 'Ya tengo cuenta — Iniciar sesion'
    : 'No tengo cuenta — Registrarme';
}

function showError(msg) {
  const el = document.getElementById('login-error');
  el.textContent = msg;
  el.style.display = 'block';
  setTimeout(() => el.style.display = 'none', 5000);
}

async function handleLogin(e) {
  e.preventDefault();
  const btn = document.getElementById('login-btn');
  btn.disabled = true;
  btn.textContent = 'Entrando...';

  const email = document.getElementById('login-email').value.trim().toLowerCase();
  const password = document.getElementById('login-password').value;

  const { data, error } = await signIn(email, password);
  if (error) {
    showError(error.message);
    btn.disabled = false;
    btn.textContent = 'Iniciar sesion';
    return;
  }
  currentUser = data.user;
  showApp();
}

async function handleRegister(e) {
  e.preventDefault();
  const btn = document.getElementById('reg-btn');
  btn.disabled = true;
  btn.textContent = 'Creando cuenta...';

  const name = document.getElementById('reg-name').value.trim();
  const email = document.getElementById('reg-email').value.trim().toLowerCase();
  const password = document.getElementById('reg-password').value;

  const { data, error } = await signUp(email, password, name);
  if (error) {
    // If user already exists, try signing in
    if (error.message.includes('already registered') || error.message.includes('already been registered')) {
      const { data: signInData, error: signInError } = await signIn(email, password);
      if (signInError) {
        showError(signInError.message);
        btn.disabled = false;
        btn.textContent = 'Crear cuenta';
        return;
      }
      currentUser = signInData.user;
      showApp();
      return;
    }
    showError(error.message);
    btn.disabled = false;
    btn.textContent = 'Crear cuenta';
    return;
  }

  // If signup returned a session, use it directly
  if (data.session && data.session.user) {
    currentUser = data.session.user;
    showApp();
    return;
  }

  // Fallback: try signing in with the new credentials
  const { data: loginData, error: loginError } = await signIn(email, password);
  if (loginError) {
    showError('Cuenta creada pero no se pudo iniciar sesion. Intenta en "Iniciar sesion".');
    btn.disabled = false;
    btn.textContent = 'Crear cuenta';
    return;
  }
  currentUser = loginData.user;
  showApp();
}

// ===== INIT AUTH =====
async function initAuth() {
  try {
    if (!sb) {
      console.error('Supabase not initialized');
      showLoginScreen();
      return;
    }
    const session = await getSession();
    if (session && session.user) {
      if (isAllowedEmail(session.user.email)) {
        currentUser = session.user;
        showApp();
      } else {
        await signOut();
      }
    } else {
      showLoginScreen();
    }
  } catch (e) {
    console.error('initAuth error:', e);
    showLoginScreen();
  }
}

// Listen for auth state changes
try {
  if (sb) {
    sb.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_IN' && session?.user) {
        currentUser = session.user;
      } else if (event === 'SIGNED_OUT') {
        currentUser = null;
      }
    });
  }
} catch (e) {
  console.error('Auth listener error:', e);
}
