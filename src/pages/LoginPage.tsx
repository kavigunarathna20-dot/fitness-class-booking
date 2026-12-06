import { useState, type ChangeEvent, type FocusEvent, type FormEvent } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import FormField from '../components/FormField';
import { useIsAuthenticated } from '../hooks/useIsAuthenticated';
import { useAuthStore } from '../store/authStore';
import type { LoginValues } from '../types/auth';
import { validateLogin } from '../utils/validateLogin';

type RedirectState = { from?: { pathname: string } } | null;

export default function LoginPage() {
    const navigate = useNavigate();
    const location = useLocation();
    const signIn = useAuthStore((state) => state.signIn);
    const isAuthenticated = useIsAuthenticated();

    const [values, setValues] = useState<LoginValues>({ username: '', password: '' });
    const [touched, setTouched] = useState<Partial<Record<keyof LoginValues, boolean>>>({});
    const [submitting, setSubmitting] = useState(false);
    const [loginError, setLoginError] = useState<string | null>(null);

    const redirectTo = (location.state as RedirectState)?.from?.pathname ?? '/classes';
    const errors = validateLogin(values);
    const isValid = Object.keys(errors).length === 0;

    if (isAuthenticated) {
        return <Navigate to={redirectTo} replace />;
    }

    function handleChange(e: ChangeEvent<HTMLInputElement>) {
        const { name, value } = e.target;
        setValues((prev) => ({ ...prev, [name]: value }));
    }

    function handleBlur(e: FocusEvent<HTMLInputElement>) {
        const { name } = e.target;
        setTouched((prev) => ({ ...prev, [name]: true }));
    }

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (!isValid) {
            setTouched({ username: true, password: true });
            return;
        }
        setSubmitting(true);
        setLoginError(null);
        try {
            await signIn(values);
            navigate(redirectTo, { replace: true });
        } catch (err) {
            setLoginError(err instanceof Error ? err.message : 'Login failed.');
            setSubmitting(false);
        }
    }

    return (
        <section>
            <h1>Login</h1>
            <p>
                Demo account: username <strong>member</strong>, password <strong>fitness123</strong>.
                This is a simulated login; no real account is used.
            </p>
            <form onSubmit={handleSubmit} noValidate>
                <FormField id="username" label="Username" error={touched.username ? errors.username : undefined}>
                    <input
                        id="username"
                        name="username"
                        autoComplete="username"
                        value={values.username}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={touched.username && errors.username ? true : undefined}
                        aria-describedby={touched.username && errors.username ? 'username-error' : undefined}
                    />
                </FormField>

                <FormField id="password" label="Password" error={touched.password ? errors.password : undefined}>
                    <input
                        id="password"
                        name="password"
                        type="password"
                        autoComplete="current-password"
                        value={values.password}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={touched.password && errors.password ? true : undefined}
                        aria-describedby={touched.password && errors.password ? 'password-error' : undefined}
                    />
                </FormField>

                {loginError && (
                    <p role="alert" className="field-error">
                        {loginError}
                    </p>
                )}

                <button type="submit" disabled={!isValid || submitting}>
                    {submitting ? 'Logging in...' : 'Log in'}
                </button>
            </form>
        </section>
    );
}