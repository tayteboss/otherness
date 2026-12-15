import type { PortableTextBlock } from '@portabletext/types';

export type PrivacyPage = {
	_rev: string;
	heroTitle: string;
	seoTitle?: string;
	seoDescription?: string;
	pageBuilder: { _type: string; content?: PortableTextBlock[] }[];
};

// Keep the review copy in the same Portable Text format as Sanity's pbRichText.
type Link = { text: string; href: string };

function block(
	style: 'normal' | 'h3',
	...parts: (string | Link)[]
): PortableTextBlock {
	const markDefs: { _key: string; _type: string; href: string }[] = [];
	const children = parts.map((part, index) => {
		const key = String(index);
		const marks: string[] = [];
		if (typeof part !== 'string') {
			markDefs.push({ _key: key, _type: 'link', href: part.href });
			marks.push(key);
		}
		return {
			_key: key,
			_type: 'span' as const,
			marks,
			text: typeof part === 'string' ? part : part.text
		};
	});
	return { _type: 'block', style, children, markDefs };
}

const contact = {
	text: 'questions@otherness.design',
	href: 'mailto:questions@otherness.design'
};

const choices = { _type: 'cookieChoices', _key: 'cookieChoices' };

const policy = [
	block('normal', 'Last updated 16 December 2026'),
	block(
		'normal',
		'Studio Otherness is responsible for your personal data when you visit otherness.design, get in touch or work with us. If you have a question or want to exercise your rights, email ',
		contact,
		'.'
	),
	block(
		'normal',
		'Studio Otherness\nNoorderhavenkade 80\n3038 XM Rotterdam, the Netherlands\nKVK 87669935'
	),

	block('h3', 'When you visit'),
	block(
		'normal',
		'Vercel hosts our website, Sanity delivers content and images, and Mux streams our videos. When your browser requests a page, image or video, the service delivering it receives technical details such as your IP address, browser type, the file requested and the time of the request.'
	),
	block(
		'normal',
		'We rely on our legitimate interest in keeping the site working and secure to deliver this content, diagnose errors and prevent abuse. These requests still happen if you decline analytics.'
	),

	block('h3', 'Cookies and analytics'),
	choices,
	block(
		'normal',
		'We only measure visits and video views with your consent. You can browse the site, watch videos and book a call either way.'
	),
	block(
		'normal',
		{
			text: 'Google Analytics',
			href: 'https://policies.google.com/technologies/partner-sites?hl=en'
		},
		' helps us understand which pages people visit and how they find us. Google receives page addresses, referring sites, device and browser details, and cookie identifiers. The cookies _ga and _ga_5TXD8TLXKY distinguish visitors and sessions. We set them to expire after 180 days. We disable Google signals and ad personalisation.'
	),
	block(
		'normal',
		'Mux helps us see which videos people watch and where playback stalls. With your consent it measures views, playback quality and device details, and estimates your region from your IP address. We keep Mux cookies disabled.'
	),
	block(
		'normal',
		'To withdraw consent, choose “decline” in this section. This stops future analytics in this browser and clears our Google Analytics cookies. It does not erase data already collected or affect the lawfulness of earlier processing.'
	),

	block('h3', 'What your browser remembers'),
	block(
		'normal',
		'We use local storage to remember either choice for 180 days. We check the expiry when you return. If you clear site data or switch browsers, we’ll ask again. If storage is blocked, your choice may only last until you reload the page.'
	),
	block(
		'normal',
		'Session storage keeps the homepage introduction from repeating in the same tab. The video player may also remember settings such as volume and captions in local storage until you clear them. These preferences work independently of analytics.'
	),

	block('h3', 'Enquiries and bookings'),
	block(
		'normal',
		'When you contact us, we use your name, contact details and message to reply. We rely on our legitimate interest in answering enquiries, arranging calls and managing business relationships. We need your contact details to reply or confirm a booking.'
	),
	block(
		'normal',
		'Our booking tool comes from ',
		{ text: 'Cal.com', href: 'https://cal.com/privacy' },
		'. Cal.com receives your IP address and browser details when the tool loads, even before you open the calendar. When you open it, Cal.com may also receive parameters from the page address. If you book, we use your name, email, chosen time and answers to arrange the call. You can also contact us by email.'
	),
	block(
		'normal',
		'If you ask for a proposal or hire us, we use your contact, project and billing details as needed to prepare or carry out our contract with you. We also keep financial records to meet our legal obligations.'
	),

	block('h3', 'Who receives your data'),
	block(
		'normal',
		'We limit access to people who need your information for their work. In addition to the services above, our email, calendar and accounting providers handle the information needed for their tasks. We may share records with public authorities when the law requires it. If you follow a link to another site, its own privacy policy applies there.'
	),
	block(
		'normal',
		'Some providers process data outside the European Economic Area, including in the United States. Depending on the provider, transfers may be covered by a European Commission adequacy decision or safeguards such as standard contractual clauses. You can ask us which arrangements apply and request a copy of the safeguards at ',
		contact,
		'.'
	),

	block('h3', 'How long we keep data'),
	block(
		'normal',
		'We keep correspondence and booking details while we handle your enquiry and any follow-up. We keep project records for the duration of our work and as long as needed to resolve disputes or meet legal obligations. Dutch tax rules generally require us to keep basic financial records for at least seven years.'
	),
	block(
		'normal',
		'The 180-day period applies to your browser. ',
		{
			text: 'Mux',
			href: 'https://www.mux.com/docs/guides/ensure-data-privacy-compliance'
		},
		' keeps pseudonymised video view data for up to 100 days. For Google Analytics, the ',
		{
			text: 'retention settings',
			href: 'https://support.google.com/analytics/answer/7667196?hl=en'
		},
		' on our account determine how long individual visitor and event records are kept. Reports that combine many visits may remain available for longer.'
	),

	block('h3', 'Your rights'),
	block(
		'normal',
		'Under the General Data Protection Regulation (GDPR), you can ask to see or correct your data. In certain cases you can also ask us to erase it, restrict its use or provide it in a format you can transfer to another organisation.'
	),
	block(
		'normal',
		'You can object to processing based on our legitimate interests for reasons related to your situation. You can always object to direct marketing.'
	),
	block(
		'normal',
		'Email ',
		contact,
		' to make a request. We may need to verify your identity. We respond within one month. If the number or complexity of requests means we need up to two extra months, we’ll explain why within the first month.'
	),
	block(
		'normal',
		'You can lodge a complaint with the ',
		{
			text: 'Dutch Data Protection Authority',
			href: 'https://autoriteitpersoonsgegevens.nl/nl/zelf-doen/privacyrechten/klacht-over-gebruik-persoonsgegevens'
		},
		' or your local data protection authority.'
	),

	block('h3', 'Visitors under 18'),
	block(
		'normal',
		'Our site is intended for adults. If you are under 18, please ask a parent or guardian for permission before using it. If you believe a child has shared personal information with us by mistake, please contact us.'
	)
].map((entry, index) => ({ ...entry, _key: 'privacy' + index }));

export function withUpdatedPolicy(page: PrivacyPage) {
	// Only replace the 2024 revision. A subsequent Sanity publication takes priority.
	if (page._rev !== 'GMjffObzC4nN11AePBrRbA')
		return { ...page, policy: [choices] };

	return {
		...page,
		pageBuilder: [],
		policy
	};
}
