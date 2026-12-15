import { getRedesignShellProps } from '../lib/redesign/shell';
import { PrivacyPage, withUpdatedPolicy } from '../lib/redesign/privacy';
import styled from 'styled-components';
import { NextSeo } from 'next-seo';
import { TransitionsType } from '../shared/types/types';
import { motion } from 'framer-motion';
import client from '../client';
import { privacyQueryString } from '../lib/sanityQueries';
import PageHeader from '../components/blocks/PageHeader';
import { PortableText, PortableTextComponents } from '@portabletext/react';
import { useCookieConsent } from '../components/redesign/CookieConsent';
import LayoutGrid from '../components/common/LayoutGrid';
import LayoutWrapper from '../components/common/LayoutWrapper';
import OthernessPageBuilder from '../components/common/OthernessPageBuilder';
import { redesignTokens } from '../styles/redesign';
import pxToRem from '../utils/pxToRem';

const PageWrapper = styled(motion.div)`
	min-height: 100vh;
	padding-top: var(--header-h);

	.rich-text {
		--font-classic-grotesque-regular: ${redesignTokens.fonts.sans};
		grid-column: 10 / -2;
		max-width: ${pxToRem(700)};
		margin: ${pxToRem(40)} 0 ${pxToRem(80)};
		overflow-wrap: anywhere;

		@media ${({ theme }) => theme.mediaBreakpoints.tabletMedium} {
			grid-column: 3 / -3;
		}
		@media ${({ theme }) => theme.mediaBreakpoints.tabletPortrait} {
			grid-column: 1 / -1;
		}

		p + h3 {
			margin-top: ${pxToRem(40)};
		}
		#cookies {
			scroll-margin-top: calc(var(--header-h) + 96px);
		}
		button {
			font: inherit;
			letter-spacing: inherit;
			text-decoration: underline;
			text-underline-offset: 2px;
		}
		:focus-visible {
			outline: 2px solid currentColor;
			outline-offset: 2px;
		}
	}
`;

function CookieChoices() {
	const { choice, choose } = useCookieConsent();
	return (
		<p id="cookies">
			You can{' '}
			<button type="button" onClick={() => choose(true)}>
				accept
			</button>{' '}
			or{' '}
			<button type="button" onClick={() => choose(false)}>
				decline
			</button>{' '}
			analytics at any time.{' '}
			<span role="status">
				{choice ? 'Analytics are on.' : 'Analytics are off.'}
			</span>
		</p>
	);
}

const components: PortableTextComponents = {
	types: { cookieChoices: CookieChoices }
};

type Props = {
	data: ReturnType<typeof withUpdatedPolicy>;
	pageTransitionVariants: TransitionsType;
};

const Page = (props: Props) => {
	const { data, pageTransitionVariants } = props;

	return (
		<PageWrapper
			variants={pageTransitionVariants}
			initial="hidden"
			animate="visible"
			exit="hidden"
		>
			<NextSeo
				title={data?.seoTitle || 'Otherness'}
				description={data?.seoDescription || ''}
			/>
			<PageHeader data={data?.heroTitle} />
			{data.pageBuilder.length > 0 && (
				<OthernessPageBuilder data={data.pageBuilder} useType />
			)}
			<LayoutWrapper>
				<LayoutGrid>
					<article className="rich-text rich-text--large-p">
						<PortableText
							value={data.policy}
							components={components}
						/>
					</article>
				</LayoutGrid>
			</LayoutWrapper>
		</PageWrapper>
	);
};

export async function getStaticProps() {
	const [page] = await client.fetch<PrivacyPage[]>(privacyQueryString);

	return {
		props: {
			...(await getRedesignShellProps()),
			data: withUpdatedPolicy(page)
		}
	};
}

export default Page;
