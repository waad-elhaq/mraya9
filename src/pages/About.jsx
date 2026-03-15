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

			<section style={{ width: '100%', marginTop: 34 }}>
				<h3 style={{ color: '#562F00', marginBottom: 16 }}>Vous pouvez nous trouver ici !</h3>
				<iframe
					title="Emplacement Mraya9"
					src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1233.7365455135725!2d10.13338304764092!3d36.80951013727528!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12fd3339886d4765%3A0x15530be2e4a95a67!2sMus%C3%A9e%20national%20du%20Bardo!5e0!3m2!1sfr!2stn!4v1773529228511!5m2!1sfr!2stn"
					width="80%"
					height="450"
					style={{ border: 0, borderRadius: 16, maxWidth: 'min(94vw, 900px)', boxShadow: '0 12px 30px rgba(86, 47, 0, 0.14)' }}
					allowFullScreen
					loading="lazy"
					referrerPolicy="no-referrer-when-downgrade"
				/>
			</section>
		</section>
	);
}
