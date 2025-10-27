import styled from 'styled-components';
import { Typography } from 'antd';

const { Title } = Typography;

export const PageContainer = styled.div`
  padding: 24px;
  max-width: 1200px;
  margin: 0 auto;
`;

export const PageTitle = styled(Title)`
  margin-bottom: 24px !important;
`;

export const PageContent = styled.div`
  background: #fff;
  padding: 24px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
`;
