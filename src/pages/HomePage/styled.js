import styled from 'styled-components';
import { Typography, Layout } from 'antd';

const { Title, Paragraph } = Typography;
const { Content } = Layout;

// Styled Components
export const PageContainer = styled.div`
  background: #fff;
`;

export const HeroSection = styled.div`
  background: linear-gradient(135deg, #1890ff 0%, #096dd9 100%);
  color: white;
  padding: 120px 0 80px 0;
  position: relative;
  overflow: hidden;
`;

export const DiagonalPattern = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(45deg, transparent 48%, rgba(255,255,255,0.1) 49%, rgba(255,255,255,0.1) 51%, transparent 52%),
              linear-gradient(-45deg, transparent 48%, rgba(255,255,255,0.1) 49%, rgba(255,255,255,0.1) 51%, transparent 52%);
  background-size: 20px 20px;
`;

export const HeroContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
  position: relative;
  z-index: 1;
`;

export const HeroInner = styled.div`
  text-align: center;
`;

export const EnglishAcronym = styled.div`
  font-size: 48px;
  font-weight: bold;
  letter-spacing: 4px;
  margin-bottom: 20px;
  font-family: Arial, sans-serif;
`;

export const MainTitle = styled(Title)`
  color: white !important;
  font-size: 48px !important;
  font-weight: bold !important;
  margin-bottom: 20px !important;
  line-height: 1.2 !important;
`;

export const EnglishSubtitle = styled.div`
  font-size: 24px;
  font-weight: normal;
  margin-bottom: 40px;
  opacity: 0.9;
  font-family: Arial, sans-serif;
`;

export const RegistrationTime = styled.div`
  font-size: 18px;
  background: rgba(255,255,255,0.2);
  padding: 12px 24px;
  border-radius: 6px;
  display: inline-block;
  backdrop-filter: blur(10px);
`;

export const MainContent = styled(Content)`
  padding: 0;
  background: #fff;
`;

export const ContentWrapper = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 24px;
`;

export const LeftNavigation = styled.div`
  background: #1890ff;
  border-radius: 8px;
  padding: 20px;
  color: white;
`;

export const NavButton = styled.div`
  background: ${props => props.active ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.1)'};
  padding: 12px 20px;
  border-radius: 6px;
  margin-bottom: 12px;
  font-weight: bold;
  font-size: 16px;
  cursor: pointer;
  transition: background-color 0.3s ease;
  
  &:hover {
    background: rgba(255,255,255,0.2);
  }
  
  &:last-child {
    margin-bottom: 0;
  }
`;

export const RightContent = styled.div`
  padding: 0 20px;
`;

export const ContentParagraph = styled(Paragraph)`
  font-size: 16px;
  line-height: 1.8;
  margin-bottom: 24px;
  text-align: justify;
`;

// 时间线区域
export const TimelineSection = styled.div`
  background: #f8f9fa;
  padding: 60px 0;
`;

export const SectionTitle = styled.div`
  text-align: center;
  font-size: 24px;
  font-weight: bold;
  color: #333;
  margin-bottom: 40px;
`;

export const TimelineContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
`;

// 流程图区域
export const FlowchartSection = styled.div`
  background: #fff;
  padding: 60px 0;
`;

export const ArrowIcon = styled.div`
  text-align: center;
  margin-bottom: 30px;
  color: #1890ff;
  font-size: 24px;
`;

export const FlowchartContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
`;

export const FlowchartNode = styled.div`
  padding: 20px;
  border-radius: 8px;
  text-align: center;
  font-weight: bold;
  color: white;
  background: ${props => {
    switch (props.type) {
      case 'start': return '#ff8c00';
      case 'process': return '#1890ff';
      case 'decision': return '#ff4d4f';
      case 'special': return '#722ed1';
      default: return '#1890ff';
    }
  }};
  border: 2px solid ${props => {
    switch (props.type) {
      case 'start': return '#ff8c00';
      case 'process': return '#1890ff';
      case 'decision': return '#ff4d4f';
      case 'special': return '#722ed1';
      default: return '#1890ff';
    }
  }};
`;

// 地图区域
export const MapSection = styled.div`
  background: #f8f9fa;
  padding: 60px 0;
`;

export const MapContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
  position: relative;
`;

export const ChinaMap = styled.div`
  width: 100%;
  height: 500px;
  background: #1890ff;
  border-radius: 8px;
  position: relative;
  background-image: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M20,20 L80,20 L80,80 L20,80 Z" fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="0.5"/></svg>');
`;

export const MapPin = styled.div`
  position: absolute;
  width: 12px;
  height: 12px;
  background: #ff4d4f;
  border-radius: 50%;
  transform: translate(-50%, -50%);
`;

export const MapTooltip = styled.div`
  position: absolute;
  top: 20px;
  right: 20px;
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
  min-width: 200px;
`;

export const TooltipTitle = styled.div`
  font-weight: bold;
  margin-bottom: 10px;
  color: #333;
`;

export const TooltipContent = styled.div`
  font-size: 14px;
  color: #666;
  margin-bottom: 5px;
`;

// 合作单位区域
export const PartnersSection = styled.div`
  background: #fff;
  padding: 60px 0;
`;

export const PartnersGrid = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 20px;
  
  @media (max-width: 768px) {
    grid-template-columns: repeat(3, 1fr);
  }
  
  @media (max-width: 480px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

export const PartnerCard = styled.div`
  border: 1px dashed #ddd;
  padding: 30px 20px;
  text-align: center;
  background: #fff;
  border-radius: 8px;
  min-height: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const PartnerText = styled.div`
  color: #999;
  font-size: 14px;
`;
