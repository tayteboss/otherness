import { useEffect, useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { redesignScope } from '../../styles/redesign';
import { useCookieConsent } from './CookieConsent';

const appear = keyframes`
	from { opacity: 0; transform: translateY(6px); }
	to { opacity: 1; transform: translateY(0); }
`;

const Notice = styled.section`
	${redesignScope}
	background: var(--redesign-paper);
	position: fixed;
	left: 24px;
	bottom: max(24px, env(safe-area-inset-bottom));
	z-index: 1001;
	width: min(272px, 100% - 48px);
	padding: 12px;
	max-height: calc(100dvh - 48px);
	overflow: auto;
	border: 1px solid rgba(26, 23, 21, 0.16);
	animation: ${appear} 300ms ease-out;

	p,
	a {
		font-size: 12px;
		line-height: 16px;
		font-weight: 400;
		color: inherit;
	}
	a {
		text-decoration: underline;
		text-underline-offset: 2px;
	}
	.actions {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 8px;
		margin-top: 10px;
	}
	.button-primary {
		--button-background: var(--redesign-ink);
		--button-hover-background: var(--redesign-taupe);
		color: var(--redesign-white);
		justify-content: center;
		position: relative;
		padding: 7px 10px;
		min-height: 26px;
		font-size: 10px;
	}
	.button-primary:focus-visible {
		outline: 2px solid var(--redesign-ink);
		outline-offset: 2px;
	}
	@media (max-width: 768px), (pointer: coarse) {
		/* Extend each tap target to 44px without enlarging the dark fill. */
		.actions {
			margin-top: 12px;
		}
		.button-primary::after {
			content: '';
			position: absolute;
			inset: -9px 0;
		}
	}

	/* Keep the intro, mobile menu and booking modal clear. */
	[data-page-route]:has([data-home-intro], #site-menu[open]) &,
	#__next[inert] & {
		display: none;
	}
	[data-page-route='/contact'] & {
		bottom: 124px;
	}
	@media (max-width: 1120px) {
		left: 50%;
		translate: -50% 0;
		/* Leave the booking link and the compact footer reachable on short screens. */
		[data-page-route='/contact'] & {
			position: relative;
			inset: auto;
			translate: none;
			margin: -72px auto 24px;
		}
		header[data-landing-nav] ~ &,
		[data-page-route]:has(.footer-strip[data-revealed='true']) & {
			top: max(24px, env(safe-area-inset-top));
			bottom: auto;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		animation: none;
		.button-primary {
			transition: none;
		}
	}
`;

export default function CookieBanner() {
	const { choice, choose } = useCookieConsent();
	const [loaded, setLoaded] = useState(false);
	useEffect(() => {
		const ready = () => setLoaded(true);
		if (document.readyState === 'complete') ready();
		else window.addEventListener('load', ready);
		return () => window.removeEventListener('load', ready);
	}, []);

	if (!loaded || choice !== null) return null;

	return (
		<Notice aria-label="Privacy choices" data-lenis-prevent>
			<p>
				Cookies and analytics help us understand how you use our site.
				Opt out anytime in <a href="/privacy#cookies">Privacy</a>.
			</p>
			<div className="actions">
				<button
					type="button"
					className="button-primary"
					onClick={() => choose(false)}
				>
					Decline
				</button>
				<button
					type="button"
					className="button-primary"
					onClick={() => choose(true)}
				>
					Accept
				</button>
			</div>
		</Notice>
	);
}
