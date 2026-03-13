import { Button, Space, Typography } from 'antd';
import { isRouteErrorResponse, useNavigate, useRouteError } from 'react-router-dom';

const { Title, Paragraph } = Typography;

export default function RouteErrorPage() {
  const error = useRouteError();
  const navigate = useNavigate();

  let status = 500;
  let title = 'Unexpected Error';
  let message = 'Something went wrong while loading this page.';

  if (isRouteErrorResponse(error)) {
    status = error.status;
    title = error.status === 404 ? 'Page Not Found' : error.statusText || title;
    message = error.data || message;
  } else if (error instanceof Error) {
    message = error.message || message;
  }

  return (
    <section style={{ minHeight: '60vh', display: 'grid', placeItems: 'center', textAlign: 'center', padding: 24 }}>
      <div style={{ maxWidth: 560 }}>
        <Title level={2} style={{ color: '#562F00', marginBottom: 8 }}>
          {status} - {title}
        </Title>
        <Paragraph>{message}</Paragraph>
        <Space>
          <Button type="default" onClick={() => navigate(-1)}>
            Go Back
          </Button>
          <Button type="primary" onClick={() => navigate('/')}>
            Go Home
          </Button>
        </Space>
      </div>
    </section>
  );
}
