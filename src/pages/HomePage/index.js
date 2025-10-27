import React from 'react';
import { Row, Col, Typography, Layout, Timeline, Card } from 'antd';
import { CalendarOutlined, DownOutlined } from '@ant-design/icons';
import * as S from './styled';

const { Title, Paragraph } = Typography;
const { Content } = Layout;

const HomePage = () => {
  const timelineItems = [
    {
      children: '报名启动',
      label: '2020/10/18',
      color: '#1890ff',
    },
    {
      children: '作品提交',
      label: '2020/11/01',
      color: '#d9d9d9',
    },
    {
      children: '初评阶段',
      label: '2020/11/15',
      color: '#d9d9d9',
    },
    {
      children: '复评阶段',
      label: '2020/11/25',
      color: '#d9d9d9',
    },
    {
      children: '结果公布',
      label: '2020/12/01',
      color: '#d9d9d9',
    },
  ];

  return (
    <S.PageContainer>
      {/* Hero Section */}
      <S.HeroSection>
        <S.DiagonalPattern />
        
        <S.HeroContent>
          <S.HeroInner>
            <S.EnglishAcronym>
              AIGCNYACC
            </S.EnglishAcronym>
            
            <S.MainTitle level={1}>
              第一届全国青少年人工智能辅助生成<br />
              数字艺术创作者大赛
            </S.MainTitle>
            
            <S.EnglishSubtitle>
              AIGC National Youth Generative Digital Art Creator Competition
            </S.EnglishSubtitle>
            
            <S.RegistrationTime>
              <CalendarOutlined style={{ marginRight: '8px' }} />
              报名时间: 2020.10.20 - 2020.11.20
            </S.RegistrationTime>
          </S.HeroInner>
        </S.HeroContent>
      </S.HeroSection>

      {/* 主要内容区域 */}
      <S.MainContent>
        <S.ContentWrapper>
          <Row gutter={[40, 40]}>
            {/* 左侧导航 */}
            <Col xs={24} lg={6}>
              <S.LeftNavigation>
                <S.NavButton active>大赛简介</S.NavButton>
                <S.NavButton>大赛章程</S.NavButton>
                <S.NavButton>大赛资料</S.NavButton>
              </S.LeftNavigation>
            </Col>
            
            {/* 右侧内容 */}
            <Col xs={24} lg={18}>
              <S.RightContent>
                <S.ContentParagraph>
                  "全国青少年人工智能辅助生成数字艺术创作者大赛"(以下简称大赛), 是指根据《教育部办公厅等四部门关于规范面向中小学生的全国性竞赛活动的管理办法》(教基厅函〔2022〕4号)精神，经审核、公示、复核等程序后，由教育部认定的面向全国中小学生的全国性竞赛活动。
                </S.ContentParagraph>
                
                <S.ContentParagraph>
                  大赛由文化和旅游部艺术发展中心主办。是一项面向全国中小学生开展的"人工智能+艺术"(普及性的人工智能技术辅助艺术创作和制作)教育实践活动，每年举办一届。
                </S.ContentParagraph>
              </S.RightContent>
            </Col>
          </Row>
        </S.ContentWrapper>
      </S.MainContent>

      {/* 赛事进度时间线 */}
      <S.TimelineSection>
        <S.SectionTitle>赛事进度 (第一届)</S.SectionTitle>
        <S.TimelineContainer>
          <Timeline
            mode="horizontal"
            items={timelineItems}
          />
        </S.TimelineContainer>
      </S.TimelineSection>

      {/* 报名流程图 */}
      <S.FlowchartSection>
        <S.SectionTitle>参赛者请浏览报名流程图</S.SectionTitle>
        <S.ArrowIcon>
          <DownOutlined />
        </S.ArrowIcon>
        <S.FlowchartContainer>
          <S.FlowchartNode type="start">个人参赛</S.FlowchartNode>
          <S.FlowchartNode type="start">团队参赛</S.FlowchartNode>
          <S.FlowchartNode type="process">填写报名信息</S.FlowchartNode>
          <S.FlowchartNode type="process">作品提交</S.FlowchartNode>
          <S.FlowchartNode type="decision">审核通过</S.FlowchartNode>
          <S.FlowchartNode type="decision">审核不通过</S.FlowchartNode>
          <S.FlowchartNode type="process">作品修改</S.FlowchartNode>
          <S.FlowchartNode type="process">作品上传</S.FlowchartNode>
          <S.FlowchartNode type="process">个人信息</S.FlowchartNode>
          <S.FlowchartNode type="process">团队信息</S.FlowchartNode>
          <S.FlowchartNode type="process">作品信息</S.FlowchartNode>
          <S.FlowchartNode type="process">作品展示</S.FlowchartNode>
          <S.FlowchartNode type="process">作品评选</S.FlowchartNode>
          <S.FlowchartNode type="special">作品上传-提交作品</S.FlowchartNode>
        </S.FlowchartContainer>
      </S.FlowchartSection>

      {/* 赛区分布地图 */}
      <S.MapSection>
        <S.SectionTitle>赛区分布</S.SectionTitle>
        <S.MapContainer>
          <S.ChinaMap>
            <S.MapPin style={{ top: '20%', left: '30%' }} />
            <S.MapPin style={{ top: '25%', left: '50%' }} />
            <S.MapPin style={{ top: '40%', left: '45%' }} />
            <S.MapPin style={{ top: '50%', left: '60%' }} />
            <S.MapPin style={{ top: '60%', left: '40%' }} />
            <S.MapPin style={{ top: '70%', left: '55%' }} />
            <S.MapPin style={{ top: '80%', left: '50%' }} />
            <S.MapPin style={{ top: '30%', left: '70%' }} />
            <S.MapPin style={{ top: '45%', left: '75%' }} />
            <S.MapPin style={{ top: '65%', left: '75%' }} />
            <S.MapPin style={{ top: '35%', left: '20%' }} />
            <S.MapPin style={{ top: '55%', left: '25%' }} />
            <S.MapPin style={{ top: '75%', left: '30%' }} />
            <S.MapPin style={{ top: '25%', left: '40%' }} />
            <S.MapPin style={{ top: '85%', left: '60%' }} />
          </S.ChinaMap>
          <S.MapTooltip>
            <S.TooltipTitle>赛区名称</S.TooltipTitle>
            <S.TooltipContent>报名时间: 2020.10.20 - 2020.11.20</S.TooltipContent>
            <S.TooltipContent>联系方式: 400-123-4567</S.TooltipContent>
            <S.TooltipContent>赛区地址: 北京市海淀区中关村</S.TooltipContent>
          </S.MapTooltip>
        </S.MapContainer>
      </S.MapSection>

      {/* 合作单位 */}
      <S.PartnersSection>
        <S.SectionTitle>大赛合作单位</S.SectionTitle>
        <S.PartnersGrid>
          {Array.from({ length: 15 }, (_, i) => (
            <S.PartnerCard key={i}>
              <S.PartnerText>图片加载中</S.PartnerText>
            </S.PartnerCard>
          ))}
        </S.PartnersGrid>
      </S.PartnersSection>
    </S.PageContainer>
  );
};

export default HomePage;
