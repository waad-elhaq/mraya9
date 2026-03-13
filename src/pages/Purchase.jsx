import { useLocation, useNavigate, useOutletContext } from 'react-router-dom';
import { Button, Card, Space } from 'antd';

export default function Purchase() {
	const { state } = useLocation();
	const navigate = useNavigate();
	const { cartItems, cartCount, cartTotal } = useOutletContext();
	const lastCartProduct = cartItems[cartItems.length - 1];
	const product = state?.product || lastCartProduct;

	const whatsappLink = product
		? `https://wa.me/25027984?text=${encodeURIComponent(`Bonjour, je souhaite commander ${product.title} (${product.price}).`)}`
		: 'https://wa.me/25027984';

	return (
		<section style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
			<h1 style={{ color: '#562F00' }}>Finaliser Votre Achat</h1>
			<p style={{ marginTop: 0, marginBottom: 8, color: '#3f4a60' }}>
				Panier: {cartCount} article(s) - {cartTotal.toFixed(2)} TND
			</p>
			<p style={{ maxWidth: 760 }}>
				Passez commande en quelques secondes via WhatsApp ou par telephone. Nous confirmons avec vous les details
				de livraison apres contact.
			</p>

			{product ? (
				<Card style={{ width: 'min(92vw, 520px)', marginBottom: 24 }}>
					<h3>{product.title}</h3>
					<p>{product.description}</p>
					<strong style={{ color: '#1f9d55' }}>{product.price}</strong>
				</Card>
			) : (
				<Card style={{ width: 'min(92vw, 520px)', marginBottom: 24 }}>
					<p>Aucun produit selectionne. Explorez la boutique pour choisir un article.</p>
					<Button type="link" onClick={() => navigate('/products')}>
						Aller a la boutique
					</Button>
				</Card>
			)}

			<Space size="middle" wrap>
				<Button type="primary" onClick={() => window.open(whatsappLink, '_blank')}>
					Commander sur WhatsApp
				</Button>
				<Button onClick={() => (window.location.href = 'tel:25027984')}>Appeler maintenant</Button>
			</Space>
		</section>
	);
}
