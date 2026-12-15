import {
	createContext,
	ReactNode,
	useContext,
	useEffect,
	useRef,
	useState
} from 'react';
import Script from 'next/script';
import Cookies from 'js-cookie';

const KEY = 'otherness:analytics:v1';
const LIFETIME = 180 * 24 * 60 * 60;
const GA_ID = 'G-5TXD8TLXKY';
const production = process.env.NEXT_PUBLIC_ENVIRONMENT === 'production';

type Preference = { allowed: boolean; expires: number };
const Consent = createContext<{
	choice: boolean | null | undefined;
	choose: (allowed: boolean) => void;
}>({ choice: undefined, choose: () => undefined });

export const useCookieConsent = () => useContext(Consent);
export function useAnalyticsAllowed() {
	const { choice } = useCookieConsent();
	return production && choice === true;
}

function readPreference(): Preference | null {
	try {
		const value = localStorage.getItem(KEY);
		if (!value) return null;
		const saved = JSON.parse(value);
		if (
			typeof saved?.allowed === 'boolean' &&
			Number.isFinite(saved.expires) &&
			saved.expires > Date.now()
		) {
			return saved;
		}
		localStorage.removeItem(KEY);
	} catch {
		// Missing, blocked or malformed storage never grants consent.
	}
	return null;
}

function clearAnalyticsCookies() {
	try {
		for (const name of ['_ga', '_ga_' + GA_ID.slice(2), 'muxData']) {
			Cookies.remove(name);
			if (location.hostname.endsWith('.otherness.design')) {
				Cookies.remove(name, { domain: 'otherness.design' });
			}
		}
	} catch {
		// Browsers can block cookie access independently of local storage.
	}
}

export function CookieConsentProvider({ children }: { children: ReactNode }) {
	// undefined during SSR/hydration, null when a decision is needed.
	const [saved, setSaved] = useState<Preference | null>();
	const choice = saved === null ? null : saved?.allowed;
	const tracking = useRef(false);

	useEffect(() => {
		const refresh = () => setSaved(readPreference());
		const onStorage = (event: StorageEvent) => {
			if (event.key === KEY || event.key === null) refresh();
		};
		refresh();
		window.addEventListener('storage', onStorage);
		window.addEventListener('pageshow', refresh);
		return () => {
			window.removeEventListener('storage', onStorage);
			window.removeEventListener('pageshow', refresh);
		};
	}, []);

	useEffect(() => {
		if (!saved) return;
		// A single 180-day timeout would overflow the browser's timer range.
		const timer = window.setTimeout(
			() => setSaved(readPreference()),
			Math.min(saved.expires - Date.now(), 2147483647)
		);
		return () => window.clearTimeout(timer);
	}, [saved]);

	useEffect(() => {
		if (!production || choice === undefined) return;
		if (choice) {
			tracking.current = true;
			return;
		}
		clearAnalyticsCookies();
		if (tracking.current) {
			// Unmounting a script doesn't stop an already running tag or video monitor.
			Object.assign(window, { ['ga-disable-' + GA_ID]: true });
			window.location.reload();
		}
	}, [choice]);

	function choose(allowed: boolean) {
		const preference = { allowed, expires: Date.now() + LIFETIME * 1000 };
		try {
			localStorage.setItem(KEY, JSON.stringify(preference));
		} catch {
			// Keep the choice for this page if persistence is disabled.
			if (!allowed) {
				try {
					localStorage.removeItem(KEY);
				} catch {
					// Storage is inaccessible.
				}
			}
		}
		setSaved(preference);
	}

	return (
		<Consent.Provider value={{ choice, choose }}>
			{production && choice && (
				<>
					<Script id="otherness-analytics">{`
						window.dataLayer = window.dataLayer || [];
						function gtag(){ window.dataLayer.push(arguments); }
						gtag('consent', 'default', {
							analytics_storage: 'granted',
							ad_storage: 'denied',
							ad_user_data: 'denied',
							ad_personalization: 'denied'
						});
						gtag('js', new Date());
						gtag('config', '${GA_ID}', {
							allow_google_signals: false,
							allow_ad_personalization_signals: false,
							cookie_domain: 'none',
							cookie_expires: ${LIFETIME},
							cookie_update: false
						});
					`}</Script>
					<Script
						src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
					/>
				</>
			)}
			{children}
		</Consent.Provider>
	);
}
