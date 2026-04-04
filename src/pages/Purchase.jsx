
import { useState } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';
import { Button, Modal, message as antdMessage } from 'antd';


export default function Purchase() {
	const navigate = useNavigate();
	const { cartItems, cartCount, cartTotal, updateCartItemQuantity, removeFromCart } = useOutletContext();
	const [customerName, setCustomerName] = useState('');
	const [customerPhone, setCustomerPhone] = useState('');
	const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
	const [orderSummary, setOrderSummary] = useState(null);
	/** @type {{ VITE_MANAGER_PHONE?: string; VITE_CALLMEBOT_API_KEY?: string }} */
	const env = import.meta.env;
	const managerPhone = env.VITE_MANAGER_PHONE || '+21693189888';
	const apiKey = env.VITE_CALLMEBOT_API_KEY || '5618056';

	const parsePriceValue = (value) => {
		if (typeof value === 'number') {
			return value;
		}
		if (typeof value !== 'string') {
			return 0;
		}
		const normalized = value.replace(',', '.').replace(/[^\d.\-]/g, '');
		const parsed = Number.parseFloat(normalized);
		return Number.isFinite(parsed) ? parsed : 0;
	};

	const finalizeOrderFlow = () => {
		cartItems.forEach((item) => {
			removeFromCart(item.id ?? item.title);
		});
		setCustomerName('');
		setCustomerPhone('');
		setIsOrderModalOpen(false);
		navigate('/');
	};

		const sendOrderToWhatsApp = async () => {
			if (!customerName.trim() || !customerPhone.trim()) {
				antdMessage.error('Veuillez remplir le nom et le téléphone.');
				return;
			}

			// Format WhatsApp order message
			const orderNumber = Math.floor(Math.random() * 900000 + 100000); // simple random ref
			const formattedItems = cartItems.map(item =>
				`▸ ${item.title}\n${item.quantity ?? 1} (qté) × ${item.price} DT = ${(parsePriceValue(item.price) * (item.quantity ?? 1)).toFixed(2)} DT`
			).join('\n\n');

			const text = `📦 NOUVELLE COMMANDE 📦\n\nRéférence: ${orderNumber}\nClient: ${customerName}\nTéléphone: ${customerPhone}\nDate: ${new Date().toLocaleString('fr-FR')}\nTotal: ${cartTotal.toFixed(2)} DT\n\nDétails:\n${formattedItems}`;

			const url = `/api/callmebot/whatsapp.php?phone=${encodeURIComponent(managerPhone)}&text=${encodeURIComponent(text)}&apikey=${encodeURIComponent(apiKey)}`;

			try {
				const response = await fetch(url);
				if (response.ok) {
					setOrderSummary({
						orderNumber,
						date: new Date().toLocaleString('fr-FR'),
						customerName,
						customerPhone,
						total: cartTotal,
						items: cartItems.map((item) => ({
							id: item.id ?? item.title,
							title: item.title,
							quantity: item.quantity ?? 1,
							priceText: item.price,
							lineTotal: parsePriceValue(item.price) * (item.quantity ?? 1),
						})),
					});
					setIsOrderModalOpen(true);
				} else {
					antdMessage.error("Une erreur est survenue lors de la confirmation de votre commande. Merci de réessayer.");
				}
			} catch (error) {
				antdMessage.error("Une erreur est survenue lors de la confirmation de votre commande. Merci de réessayer.");
			}
		};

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
							onClick={sendOrderToWhatsApp}
						>
							Confirmer
						</Button>

			<Modal
				title="Commande confirmée"
				open={isOrderModalOpen}
				onOk={finalizeOrderFlow}
				onCancel={finalizeOrderFlow}
				okText="Retour à l'accueil"
				cancelButtonProps={{ style: { display: 'none' } }}
			>
				{orderSummary && (
					<div>
						<p><strong>Numéro de commande:</strong> {orderSummary.orderNumber}</p>
						<p><strong>Date:</strong> {orderSummary.date}</p>
						<p><strong>Client:</strong> {orderSummary.customerName}</p>
						<p><strong>Téléphone:</strong> {orderSummary.customerPhone}</p>
						<p><strong>Total:</strong> {orderSummary.total.toFixed(2)} DT</p>
						<div>
							<strong>Détails:</strong>
							<ul>
								{orderSummary.items.map((item) => (
									<li key={String(item.id)}>
										{item.title} x{item.quantity} ({item.priceText}) = {item.lineTotal.toFixed(2)} DT
									</li>
								))}
							</ul>
						</div>
						<p><strong>Veuillez garder votre numéro de commande.</strong></p>
						<p>Si l'administration de Mraya9 ne vous contacte pas après 1 heure, vous pouvez appeler pour une réclamation.</p>
					</div>
				)}
			</Modal>

			<button type="button" className="purchase-continue-link" onClick={() => navigate('/products')}>
				CONTINUER MES ACHATS
			</button>
		</section>
	);
}
