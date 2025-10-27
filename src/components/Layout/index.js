import React from 'react';
import { Layout, Menu, Button } from 'antd';
import { useNavigate, useLocation } from 'react-router-dom';
import * as S from './styled';

const { Header, Content, Footer } = Layout;

const LayoutComponent = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const topMenuItems = [
    {
      key: '/',
      label: '首页',
    },
    {
      key: '/about',
      label: '关于我们',
    },
    {
      key: '/contact',
      label: '联系我们',
    },
  ];

  const mainMenuItems = [
    {
      key: '/',
      label: '首页',
    },
    {
      key: '/competition-settings',
      label: '赛项设置',
    },
    {
      key: '/award-settings',
      label: '奖项设置',
    },
    {
      key: '/competition-areas',
      label: '赛区分布',
    },
    {
      key: '/registration',
      label: '参赛报名',
    },
    {
      key: '/competition-dynamics',
      label: '大赛动态',
    },
    {
      key: '/about',
      label: '关于大赛',
    },
    {
      key: '/award-inquiry',
      label: '获奖查询',
    },
    {
      key: '/contact',
      label: '联系我们',
    },
  ];

  const handleMenuClick = ({ key }) => {
    navigate(key);
  };

  return (
    <S.StyledLayout>
      {/* 顶部导航栏 */}
      <S.TopNavBar>
        <S.TopNavContent>
          <S.TopMenu
            mode="horizontal"
            items={topMenuItems}
            selectedKeys={[location.pathname]}
            onClick={handleMenuClick}
          />
          <S.TopButton 
            type="primary"
            onClick={() => navigate('/login')}
          >
            登录/注册
          </S.TopButton>
        </S.TopNavContent>
      </S.TopNavBar>

      {/* 主导航栏 */}
      <S.StyledHeader>
        <S.HeaderContent>
          <S.LogoContainer>
            <S.LogoIcon>AIGCNYACC</S.LogoIcon>
          </S.LogoContainer>
          
          <S.StyledMenu
            mode="horizontal"
            items={mainMenuItems}
            selectedKeys={[location.pathname]}
            onClick={handleMenuClick}
          />
        </S.HeaderContent>
      </S.StyledHeader>
      
      <S.StyledContent>
        {children}
      </S.StyledContent>
      
      <S.StyledFooter>
        <S.FooterContent>
          <S.FooterLeft>
            <S.FooterTitle>AIGCNYACC</S.FooterTitle>
            <S.FooterSubtitle>全国青少年人工智能辅助生成数字艺术创作者大赛</S.FooterSubtitle>
            <S.FooterLinks>
              <S.FooterLink href="/about">关于我们</S.FooterLink>
              <S.FooterLink href="/contact">联系我们</S.FooterLink>
              <S.FooterLink href="/regulations">大赛章程</S.FooterLink>
              <S.FooterLink href="/faq">常见问题</S.FooterLink>
            </S.FooterLinks>
          </S.FooterLeft>
          <S.FooterRight>
            <S.PartnerLogos>
              <S.PartnerLogo>图片加载中</S.PartnerLogo>
              <S.PartnerLogo>图片加载中</S.PartnerLogo>
              <S.PartnerLogo>图片加载中</S.PartnerLogo>
              <S.PartnerLogo>图片加载中</S.PartnerLogo>
            </S.PartnerLogos>
          </S.FooterRight>
        </S.FooterContent>
        <S.Copyright>
          Copyright © 2020 AIGCNYACC All Rights Reserved.
        </S.Copyright>
      </S.StyledFooter>
    </S.StyledLayout>
  );
};

export default LayoutComponent;
