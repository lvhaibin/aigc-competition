import styled from 'styled-components';
import { Card, Typography } from 'antd';

const { Title, Paragraph } = Typography;

// Styled Components
export const PageContainer = styled.div`
  padding: 24px;
  max-width: 1200px;
  margin: 0 auto;
`;

export const PageHeader = styled.div`
  margin-bottom: 32px;
`;

export const PageTitle = styled(Title)`
  margin-bottom: 8px !important;
`;

export const PageSubtitle = styled(Paragraph)`
  margin-bottom: 0 !important;
  color: #666;
`;

export const SearchCard = styled(Card)`
  margin-bottom: 24px;
`;

export const CompetitionsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 24px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const CompetitionCard = styled(Card)`
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0,0,0,0.15);
  }
`;

export const CardCover = styled.div`
  position: relative;
`;

export const StatusBadge = styled.div`
  position: absolute;
  top: 12px;
  right: 12px;
`;

export const CardMeta = styled(Card.Meta)`
  .ant-card-meta-title {
    margin-bottom: 12px;
  }
`;

export const CardTitle = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const CardDescription = styled.div`
  /* Card description styles */
`;

export const TagsContainer = styled.div`
  margin-bottom: 12px;
`;

export const StatsRow = styled.div`
  margin-bottom: 12px;
`;

export const InfoRow = styled.div`
  margin-bottom: 12px;
`;

export const ProgressContainer = styled.div`
  margin-bottom: 12px;
`;
