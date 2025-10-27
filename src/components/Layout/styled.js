import styled from 'styled-components';
import { Layout, Menu, Button } from 'antd';

const { Header, Content, Footer } = Layout;

// Styled Components
export const StyledLayout = styled(Layout)`
  min-height: 100vh;
  background-color: #fff;
`;

// 顶部导航栏
export const TopNavBar = styled.div`
  background: #fff;
  border-bottom: 1px solid #f0f0f0;
  padding: 8px 0;
  position: fixed;
  top: 0;
  z-index: 1001;
  width: 100%;
`;

export const TopNavContent = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
`;

export const TopMenu = styled(Menu)`
  border-bottom: none !important;
  background: transparent !important;
  
  .ant-menu-item {
    color: #666 !important;
    font-size: 12px;
    padding: 0 16px;
    
    &:hover {
      color: #1890ff !important;
    }
    
    &.ant-menu-item-selected {
      color: #1890ff !important;
    }
  }
`;

export const TopButton = styled(Button)`
  background: #1890ff;
  border-color: #1890ff;
  border-radius: 4px;
  font-weight: bold;
  font-size: 12px;
  height: 28px;
  padding: 0 12px;
  
  &:hover {
    background: #40a9ff;
    border-color: #40a9ff;
  }
`;

// 主导航栏
export const StyledHeader = styled(Header)`
  display: flex;
  align-items: center;
  background: #1890ff;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  position: fixed;
  top: 40px;
  z-index: 1000;
  width: 100%;
  height: 80px;
`;

export const HeaderContent = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
`;

export const LogoContainer = styled.div`
  display: flex;
  align-items: center;
`;

export const LogoIcon = styled.div`
  color: white;
  font-size: 24px;
  font-weight: bold;
  font-family: Arial, sans-serif;
`;

export const StyledMenu = styled(Menu)`
  flex: 1;
  border-bottom: none !important;
  background: transparent !important;
  
  .ant-menu-item {
    color: white !important;
    font-weight: 500;
    padding: 0 20px;
    
    &:hover {
      color: rgba(255,255,255,0.8) !important;
    }
    
    &.ant-menu-item-selected {
      color: white !important;
      border-bottom: 2px solid white !important;
    }
  }
`;

export const LoginButton = styled(Button)`
  background: #1890ff;
  border-color: #1890ff;
  border-radius: 4px;
  font-weight: bold;
  
  &:hover {
    background: #40a9ff;
    border-color: #40a9ff;
  }
`;

export const StyledContent = styled(Content)`
  margin-top: 120px;
  min-height: calc(100vh - 120px);
`;

// 页脚样式
export const StyledFooter = styled(Footer)`
  background: #f8f9fa;
  border-top: 1px solid #e9ecef;
  padding: 40px 0 20px 0;
`;

export const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
`;

export const FooterLeft = styled.div`
  flex: 1;
`;

export const FooterTitle = styled.div`
  font-size: 18px;
  font-weight: bold;
  color: #333;
  margin-bottom: 8px;
`;

export const FooterSubtitle = styled.div`
  font-size: 14px;
  color: #666;
  margin-bottom: 20px;
`;

export const FooterLinks = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
`;

export const FooterLink = styled.a`
  color: #666;
  text-decoration: none;
  font-size: 14px;
  
  &:hover {
    color: #1890ff;
  }
`;

export const FooterRight = styled.div`
  width: 200px;
`;

export const PartnerLogos = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
`;

export const PartnerLogo = styled.div`
  border: 1px dashed #ddd;
  padding: 20px;
  text-align: center;
  color: #999;
  font-size: 12px;
  background: #fff;
`;

export const Copyright = styled.div`
  max-width: 1200px;
  margin: 20px auto 0;
  padding: 0 24px;
  text-align: center;
  color: #999;
  font-size: 12px;
  border-top: 1px solid #e9ecef;
  padding-top: 20px;
`;
