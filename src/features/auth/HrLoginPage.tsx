import { useState, type FormEvent } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useSession } from '../../app/session';
import { signInHr } from '../../data/auth';
import { isBackendConfigured } from '../../data/client';
import { readLocal, rememberLogin } from '../../lib/localPrefs';
import { LoginLayout } from './LoginLayout';

const EMAIL_KEY = 'remember.hrEmail';

export function HrLoginPage() {
  const { t } = useTranslation();
  const { profile, refresh } = useSession();
  const [savedEmail] = useState(() => readLocal(EMAIL_KEY) ?? '');
  const [email, setEmail] = useState(savedEmail);
  const [remember, setRemember] = useState(true);
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (profile) return <Navigate to="/" replace />;

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const address = email.trim();
      const result = await signInHr(address, password);
      if (result === 'ok') {
        rememberLogin(EMAIL_KEY, address, remember);
        await refresh();
      }
      else setError(result === 'invalid' ? 'hrLogin.invalid' : 'login.unavailable');
    } catch {
      setError('login.unavailable');
    } finally {
      setBusy(false);
    }
  }

  return (
    <LoginLayout title={t('hrLogin.title')} subtitle={t('hrLogin.subtitle')}>
      <form onSubmit={(e) => void submit(e)} className="space-y-4">
        <div>
          <label className="label" htmlFor="email">{t('hrLogin.email')}</label>
          <input id="email" className="field" type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div>
          <label className="label" htmlFor="password">{t('hrLogin.password')}</label>
          <input id="password" className="field" type="password" autoComplete="current-password" required autoFocus={savedEmail !== ''} value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <div>
          <label className="flex items-center gap-2 text-sm" htmlFor="rememberEmail">
            <input id="rememberEmail" type="checkbox" className="h-4 w-4" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
            {t('hrLogin.rememberEmail')}
          </label>
          <p className="mt-1 pl-6 text-xs text-muted">{t('hrLogin.rememberHint')}</p>
        </div>
        {error && <p role="alert" className="rounded-card bg-risk-bg px-3 py-2 text-sm text-risk-fg">{t(error)}</p>}
        <button type="submit" className="btn-primary w-full" disabled={busy || !isBackendConfigured}>
          {busy ? t('login.submitting') : t('login.submit')}
        </button>
      </form>
      <p className="mt-4 text-center text-sm">
        <Link className="text-muted underline" to="/login">{t('login.managerLink')}</Link>
      </p>
    </LoginLayout>
  );
}
