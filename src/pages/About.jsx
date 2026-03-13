import { Card, Flex } from 'antd';

const contactCards = [
	{
		title: 'WhatsApp',
		text: 'Discutez directement avec nous pour vos commandes.',
		href: 'https://wa.me/25027984',
		icon: 'https://cdn-icons-png.flaticon.com/128/4423/4423697.png',
	},
	{
		title: 'Telephone',
		text: 'Appelez-nous pour une reponse immediate.',
		href: 'tel:25027984',
		icon: 'https://cdn-icons-png.flaticon.com/128/15474/15474140.png',
	},
	{
		title: 'Facebook',
		text: 'Suivez nos nouveautes et offres exclusives.',
		href: 'https://www.facebook.com/profile.php?id=61580967344712',
		icon: 'https://cdn-icons-png.flaticon.com/128/5968/5968764.png',
	},
];

export default function About() {
	return (
		<section style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
			<img src="/mrayakLogoCrop.png" alt="mrayak logo" id="mrayakLogoBody"/>

			<p style={{ maxWidth: 760, lineHeight: 1.7, marginInline: 'auto' }}>
				Mraya9 propose des desserts artisanaux inspires des saveurs locales. Chaque creation est preparee avec
				des ingredients frais pour offrir une experience gourmande et authentique.
			</p>

			<Flex gap={18} wrap justify="center" style={{ marginTop: 24, width: '100%' }}>
				{contactCards.map((item) => (
					<a key={item.title} href={item.href} target="_blank" rel="noreferrer" style={{ textDecoration: 'none' }}>
						<Card hoverable style={{ width: 'min(90vw, 260px)' }}>
							<Flex align="center" justify="center" gap={12}>
								<img src={item.icon} alt={item.title} width={30} height={30} />
								<div style={{ textAlign: 'center' }}>
									<strong style={{ color: '#562F00' }}>{item.title}</strong>
									<div style={{ color: '#444', marginTop: 4 }}>{item.text}</div>
								</div>
							</Flex>
						</Card>
					</a>
				))}
			</Flex>
		</section>
	);
}
