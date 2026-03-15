import { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useOutletContext } from 'react-router-dom';
import { Alert, Button, Card, Carousel, ConfigProvider, Flex, FloatButton, Space } from 'antd';
import { createStyles } from 'antd-style';

const useStyle = createStyles(({ prefixCls, css }) => ({
	linearGradientButton: css`
		&.${prefixCls}-btn-primary:not([disabled]):not(.${prefixCls}-btn-dangerous) {
			> span {
				position: relative;
			}

			&::before {
				content: '';
				background: linear-gradient(135deg, #562f00 0%, #ff9644 55%, #ff6644 100%);
				background-size: 200% 200%;
				background-position: 0% 50%;
				position: absolute;
				inset: -1px;
				opacity: 1;
				transition: background-position 0.55s ease 0.08s, filter 0.55s ease 0.08s, transform 0.55s ease 0.08s;
				border-radius: inherit;
			}

			&:hover::before {
				background-position: 100% 50%;
				filter: saturate(1.08) brightness(1.03);
				transform: scale(1.01);
			}
		}
	`,
}));

const contentStyle = {
	fontSize: '20px',
	margin: 0,
	color: '#562F00',
	textAlign: 'center',
};

function LazyCard({ style, children }) {
	const ref = useRef(null);
	const [visible, setVisible] = useState(false);

	useEffect(() => {
		const el = ref.current;
		if (!el) {
			return;
		}

		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					setVisible(true);
					observer.disconnect();
				}
			},
			{ rootMargin: '150px' }
		);

		observer.observe(el);
		return () => observer.disconnect();
	}, []);

	return (
		<div
			ref={ref}
			style={{
				...style,
				opacity: visible ? 1 : 0,
				transform: visible ? 'translateY(0)' : 'translateY(24px)',
				transition: visible ? 'opacity 0.45s ease, transform 0.45s ease' : 'none',
			}}
		>
			{children}
		</div>
	);
}

export default function Home() {
	const { styles } = useStyle();
	const navigate = useNavigate();
	const { addToCart } = useOutletContext();
	const [loading, setLoading] = useState(true);
	const [bestSellers, setBestSellers] = useState([]);
	const [loadError, setLoadError] = useState('');
	const [isTouchDevice, setIsTouchDevice] = useState(false);
	const [isFloatOpen, setIsFloatOpen] = useState(false);

	useEffect(() => {
		const controller = new AbortController();

		const loadBestSellers = async () => {
			try {
				setLoading(true);
				setLoadError('');

				const response = await fetch('/bestSellers.json', { signal: controller.signal });
				if (!response.ok) {
					throw new Error(`Request failed: ${response.status}`);
				}

				const data = await response.json();
				if (!Array.isArray(data)) {
					throw new Error('Invalid data format');
				}

				setBestSellers(data);
			} catch (error) {
				if (error.name !== 'AbortError') {
					setLoadError('Impossible de charger les best sellers pour le moment.');
				}
			} finally {
				setLoading(false);
			}
		};

		loadBestSellers();
		return () => controller.abort();
	}, []);

	useEffect(() => {
		const mediaQuery = window.matchMedia('(hover: none), (pointer: coarse)');

		const updateTouchMode = (event) => {
			setIsTouchDevice(event.matches);
			if (!event.matches) {
				setIsFloatOpen(false);
			}
		};

		setIsTouchDevice(mediaQuery.matches);
		mediaQuery.addEventListener('change', updateTouchMode);

		return () => mediaQuery.removeEventListener('change', updateTouchMode);
	}, []);

	const openProductDetail = (productId) => {
		navigate(`/products/${productId}`);
	};

	const buyProduct = (product) => {
		addToCart(product);
		navigate('/purchase', { state: { product } });
	};

	const handleWhatsappClick = () => {
		window.open('https://wa.me/25027984', '_blank');
		if (isTouchDevice) {
			setIsFloatOpen(false);
		}
	};

	const handlePhoneClick = () => {
		window.location.href = 'tel:25027984';
		if (isTouchDevice) {
			setIsFloatOpen(false);
		}
	};

	return (
		<div style={{ minHeight: 280, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
			<img src="/mrayakLogoCrop.png" alt="mrayak logo" id="mrayakLogoBody" />

			<Carousel className="home-carousel" autoplay={{ dotDuration: true }} autoplaySpeed={2000}>
				<div className="home-carousel-slide home-carousel-slide--image">
					<img src="/welcome.jpg" alt="carousel" className="home-carousel-img" loading="lazy" />
				</div>
                <div className="home-carousel-slide">
					<h3 className="home-carousel-title" style={contentStyle}>Offres exclusives</h3>
				</div>
				<div className="home-carousel-slide home-carousel-slide--image">
					<img src="/caramel.jpg" alt="carousel" className="home-carousel-img" loading="lazy" />
				</div>
			</Carousel>

			<center className="bestSellersTitle">Nos Best Sellers</center>

			<Flex gap={50} justify="center" align="stretch" wrap style={{ width: '100%' }}>
				{loadError && (
					<Alert message={loadError} type="error" showIcon style={{ width: '100%', maxWidth: 500 }} />
				)}

				{(loading ? [{ id: 's1' }, { id: 's2' }] : bestSellers).map((item) => (
					<LazyCard key={item.id} style={{ flex: '1 1 min(86vw, 320px)', maxWidth: 'min(86vw, 320px)' }}>
						<Card
							className="product-card"
							loading={loading}
							style={{ width: '100%', cursor: loading ? 'default' : 'pointer' }}
							onClick={() => {
								if (!loading) {
									openProductDetail(item.id);
								}
							}}
							actions={[
								<Button
									key="show"
									type="text"
									disabled={loading}
									icon={<img src="https://cdn-icons-png.flaticon.com/128/709/709612.png" alt="show" width="22" height="22" />}
									onClick={(event) => {
										event.stopPropagation();
										openProductDetail(item.id);
									}}
								>
									Voir
								</Button>,
								<Button
									key="buy"
									type="text"
									disabled={loading}
									icon={<img src="https://cdn-icons-png.flaticon.com/128/2420/2420157.png" alt="buy" width="22" height="22" />}
									onClick={(event) => {
										event.stopPropagation();
										buyProduct(item);
									}}
								>
									Acheter
								</Button>,
							]}
							cover={
								!loading && (
									<img
										className="product-card-image"
										src={item.image || item.avatar}
										alt={item.title}
										loading="lazy"
									/>
								)
							}
						>
							<Card.Meta
								title={loading ? 'Chargement...' : item.title}
								description={
									loading ? 'Chargement du produit...' : <span style={{ color: '#1f9d55', fontSize: '30px' }}>{item.price}</span>
								}
							/>
						</Card>
					</LazyCard>
				))}

				{!loading && !loadError && bestSellers.length === 0 && (
					<Alert
						message="Aucun produit best seller disponible."
						type="info"
						showIcon
						style={{ width: '100%', maxWidth: 500 }}
					/>
				)}
			</Flex>

			<div style={{ display: 'flex', justifyContent: 'center', margin: '40px 0' }}>
				<ConfigProvider
					button={{
						className: styles.linearGradientButton,
					}}
				>
					<Space>
						<Button
							type="primary"
							icon={<img src="https://cdn-icons-png.flaticon.com/128/11519/11519985.png" alt="discover" style={{ marginRight: '10px', width: '23px' }} />}
							style={{ minWidth: '40vw' }}
							onClick={() => navigate('/products')}
						>
							Decouvrez nos produits
						</Button>
					</Space>
				</ConfigProvider>
			</div>

			<FloatButton.Group
				trigger={isTouchDevice ? 'click' : 'hover'}
				type="primary"
				open={isTouchDevice ? isFloatOpen : undefined}
				onOpenChange={isTouchDevice ? setIsFloatOpen : undefined}
				icon={<img src="https://cdn-icons-png.flaticon.com/512/3674/3674572.png" alt="contact" width="70%" />}
			>
				<FloatButton
					icon={<img src="https://cdn-icons-png.flaticon.com/128/4423/4423697.png" alt="whatsapp" width="70%" />}
					onClick={handleWhatsappClick}
				/>
				<FloatButton
					icon={<img src="https://cdn-icons-png.flaticon.com/128/15474/15474140.png" alt="phone" width="70%" />}
					onClick={handlePhoneClick}
				/>
			</FloatButton.Group>
		</div>
	);
}
