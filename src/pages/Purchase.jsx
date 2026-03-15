import { useMemo, useState } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';
import { Button } from 'antd';

export default function Purchase() {
	const navigate = useNavigate();
	const { cartItems, cartCount, cartTotal, updateCartItemQuantity, removeFromCart } = useOutletContext();
	const [customerName, setCustomerName] = useState('');
	const [customerPhone, setCustomerPhone] = useState('');

	const whatsappLink = useMemo(() => {
		const lines = ['Bonjour, je souhaite confirmer ma commande.'];

		if (customerName.trim()) {
			lines.push(`Nom: ${customerName.trim()}`);
		}

		if (customerPhone.trim()) {
			lines.push(`Telephone: ${customerPhone.trim()}`);
		}

		if (cartItems.length > 0) {
			lines.push('Articles:');
			cartItems.forEach((item) => {
				const quantity = item.quantity ?? 1;
				lines.push(`- ${item.title} x${quantity} (${item.price})`);
			});
			lines.push(`Total: ${cartTotal.toFixed(2)} TND`);
		} else {
			lines.push('Mon panier est vide pour le moment.');
		}

		return `https://wa.me/25027984?text=${encodeURIComponent(lines.join('\n'))}`;
	}, [cartItems, cartTotal, customerName, customerPhone]);

	return (
		<section className="purchase-page">
			<h1 className="purchase-title">Panier</h1>

			<div className="purchase-top-grid">
				<div className="purchase-panel purchase-panel-cart">
					{cartItems.length === 0 ? (
						<p className="purchase-empty-text">Votre panier est vide</p>
					) : (
						<ul className="purchase-cart-list">
							{cartItems.map((item) => (
								<li key={String(item.id ?? item.title)} className="purchase-cart-item">
									<div className="purchase-item-main">
										<img
											className="purchase-item-image"
											src={item.image || item.avatar}
											alt={item.title}
											loading="lazy"
										/>
										<span className="purchase-item-title">{item.title}</span>
										<input
											type="number"
											min="1"
											className="purchase-quantity-input"
											value={item.quantity ?? 1}
											onChange={(event) => {
												const nextValue = Number(event.target.value);
												updateCartItemQuantity(item.id ?? item.title, Number.isNaN(nextValue) ? 1 : nextValue);
											}}
											style={{fontFamily: 'arial'}}
										/>
									</div>
									<button
										type="button"
										className="purchase-remove-button"
										onClick={() => removeFromCart(item.id ?? item.title)}
										aria-label={`Supprimer ${item.title} du panier`}
										style={{fontFamily: 'arial'}}
									>
										x
									</button>
								</li>
							))}
						</ul>
					)}
				</div>

				<div className="purchase-panel purchase-panel-summary">
					<div className="purchase-summary-row">
						<span>Nombre d'articles</span>
						<span style={{fontFamily: 'arial', color: 'rgb(30, 125, 166)', fontWeight: 'bold'}}>{cartCount}</span>
					</div>
					<div className="purchase-summary-row purchase-summary-row-total">
						<span>Total TTC</span>
						<strong style={{color: 'green', fontFamily: 'arial'}}>{cartTotal.toFixed(0)} DT</strong>
					</div>
					<div className="purchase-summary-row">
						<span>Paiement cache localement</span>
					</div>
				</div>
			</div>

			<div className="purchase-panel purchase-client-panel">
				<h2 className="purchase-client-title">Informations Client</h2>

				<label className="purchase-label" htmlFor="client-name">
					Nom Complet<span className="purchase-required">*</span>
				</label>
				<input
					id="client-name"
					type="text"
					className="purchase-input"
					placeholder="Votre nom"
					value={customerName}
					onChange={(event) => setCustomerName(event.target.value)}
				/>

				<label className="purchase-label" htmlFor="client-phone">
					Telephone<span className="purchase-required">*</span>
				</label>
				<input
					id="client-phone"
					type="tel"
					className="purchase-input"
					placeholder="Numero de telephone"
					value={customerPhone}
					onChange={(event) => setCustomerPhone(event.target.value)}
				/>
			</div>

			<Button
				type="default"
				className="purchase-confirm-button"
				disabled={cartItems.length === 0}
				onClick={() => window.open(whatsappLink, '_blank')}
			>
				Confirmer
			</Button>

			<button type="button" className="purchase-continue-link" onClick={() => navigate('/products')}>
				CONTINUER MES ACHATS
			</button>
		</section>
	);
}
