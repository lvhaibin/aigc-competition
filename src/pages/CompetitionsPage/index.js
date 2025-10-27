import React, { useState } from 'react';
import { 
  Row, 
  Col, 
  Card, 
  Button, 
  Typography, 
  Space,
  Tag,
  Avatar,
  Progress,
  Input,
  Select,
  Tabs,
  Badge,
  Tooltip
} from 'antd';
import { 
  SearchOutlined,
  FilterOutlined,
  CalendarOutlined,
  TrophyOutlined,
  TeamOutlined,
  ClockCircleOutlined,
  EyeOutlined,
  HeartOutlined,
  ShareAltOutlined
} from '@ant-design/icons';
import * as S from './styled';

const { Title, Paragraph, Text } = Typography;
const { Search } = Input;
const { Option } = Select;
const { TabPane } = Tabs;

const CompetitionsPage = () => {
  const [activeTab, setActiveTab] = useState('all');

  const competitions = [
    {
      id: 1,
      title: 'AI绘画创作大赛',
      description: '使用AI工具创作独特的数字艺术作品，展现你的创意才华',
      image: 'https://via.placeholder.com/300x200/667eea/ffffff?text=AI绘画',
      category: '艺术创作',
      status: '进行中',
      participants: 1250,
      prize: '¥50,000',
      deadline: '2024-03-15',
      organizer: 'AI艺术工作室',
      tags: ['AI绘画', '数字艺术', '创意设计'],
      difficulty: '中等',
      progress: 65
    },
    {
      id: 2,
      title: '智能文案生成挑战',
      description: '运用AI技术生成高质量的营销文案，提升品牌传播效果',
      image: 'https://via.placeholder.com/300x200/764ba2/ffffff?text=文案生成',
      category: '内容创作',
      status: '即将开始',
      participants: 890,
      prize: '¥30,000',
      deadline: '2024-03-20',
      organizer: '营销科技公司',
      tags: ['文案创作', '营销', 'AI写作'],
      difficulty: '简单',
      progress: 0
    },
    {
      id: 3,
      title: 'AI音乐制作竞赛',
      description: '利用人工智能技术创作原创音乐作品，探索音乐与AI的融合',
      image: 'https://via.placeholder.com/300x200/ff6b6b/ffffff?text=AI音乐',
      category: '音乐创作',
      status: '进行中',
      participants: 2100,
      prize: '¥80,000',
      deadline: '2024-04-01',
      organizer: '音乐科技联盟',
      tags: ['音乐创作', 'AI作曲', '原创音乐'],
      difficulty: '困难',
      progress: 45
    },
    {
      id: 4,
      title: '智能视频剪辑大赛',
      description: '使用AI工具进行视频剪辑和特效制作，创造视觉盛宴',
      image: 'https://via.placeholder.com/300x200/ee5a24/ffffff?text=视频剪辑',
      category: '视频制作',
      status: '已结束',
      participants: 1800,
      prize: '¥60,000',
      deadline: '2024-02-28',
      organizer: '视频制作协会',
      tags: ['视频剪辑', '特效制作', 'AI视频'],
      difficulty: '中等',
      progress: 100
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case '进行中': return 'processing';
      case '即将开始': return 'warning';
      case '已结束': return 'default';
      default: return 'default';
    }
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case '简单': return 'green';
      case '中等': return 'orange';
      case '困难': return 'red';
      default: return 'default';
    }
  };

  return (
    <S.PageContainer>
      {/* 页面标题 */}
      <S.PageHeader>
        <S.PageTitle level={2}>竞赛中心</S.PageTitle>
        <S.PageSubtitle>发现并参与各种AIGC竞赛，展示你的创意才华</S.PageSubtitle>
      </S.PageHeader>

      {/* 搜索和筛选 */}
      <S.SearchCard>
        <Row gutter={[16, 16]} align="middle">
          <Col xs={24} sm={12} md={8}>
            <Search
              placeholder="搜索竞赛..."
              allowClear
              enterButton={<SearchOutlined />}
              size="large"
            />
          </Col>
          <Col xs={24} sm={12} md={4}>
            <Select placeholder="分类" style={{ width: '100%' }} size="large">
              <Option value="all">全部分类</Option>
              <Option value="art">艺术创作</Option>
              <Option value="content">内容创作</Option>
              <Option value="music">音乐创作</Option>
              <Option value="video">视频制作</Option>
            </Select>
          </Col>
          <Col xs={24} sm={12} md={4}>
            <Select placeholder="难度" style={{ width: '100%' }} size="large">
              <Option value="all">全部难度</Option>
              <Option value="easy">简单</Option>
              <Option value="medium">中等</Option>
              <Option value="hard">困难</Option>
            </Select>
          </Col>
          <Col xs={24} sm={12} md={4}>
            <Select placeholder="状态" style={{ width: '100%' }} size="large">
              <Option value="all">全部状态</Option>
              <Option value="ongoing">进行中</Option>
              <Option value="upcoming">即将开始</Option>
              <Option value="ended">已结束</Option>
            </Select>
          </Col>
          <Col xs={24} sm={12} md={4}>
            <Button icon={<FilterOutlined />} size="large" style={{ width: '100%' }}>
              筛选
            </Button>
          </Col>
        </Row>
      </S.SearchCard>

      {/* 标签页 */}
      <Tabs activeKey={activeTab} onChange={setActiveTab}>
        <TabPane tab="全部竞赛" key="all">
          <S.CompetitionsGrid>
            {competitions.map(competition => (
              <S.CompetitionCard
                key={competition.id}
                hoverable
                cover={
                  <S.CardCover>
                    <img
                      alt={competition.title}
                      src={competition.image}
                      style={{ height: '200px', objectFit: 'cover' }}
                    />
                    <S.StatusBadge>
                      <Badge 
                        status={getStatusColor(competition.status)} 
                        text={competition.status}
                      />
                    </S.StatusBadge>
                  </S.CardCover>
                }
                actions={[
                  <Tooltip title="查看详情">
                    <EyeOutlined key="view" />
                  </Tooltip>,
                  <Tooltip title="收藏">
                    <HeartOutlined key="heart" />
                  </Tooltip>,
                  <Tooltip title="分享">
                    <ShareAltOutlined key="share" />
                  </Tooltip>
                ]}
              >
                <S.CardMeta
                  title={
                    <S.CardTitle>
                      <Title level={4} style={{ margin: 0 }}>{competition.title}</Title>
                      <Tag color={getDifficultyColor(competition.difficulty)}>
                        {competition.difficulty}
                      </Tag>
                    </S.CardTitle>
                  }
                  description={
                    <S.CardDescription>
                      <Paragraph ellipsis={{ rows: 2 }} style={{ marginBottom: '12px' }}>
                        {competition.description}
                      </Paragraph>
                      
                      <S.TagsContainer>
                        <Space wrap>
                          {competition.tags.map(tag => (
                            <Tag key={tag} color="blue">{tag}</Tag>
                          ))}
                        </Space>
                      </S.TagsContainer>

                      <S.StatsRow>
                        <Col span={12}>
                          <Space>
                            <TeamOutlined />
                            <Text>{competition.participants} 人参与</Text>
                          </Space>
                        </Col>
                        <Col span={12}>
                          <Space>
                            <TrophyOutlined />
                            <Text strong style={{ color: '#ff6b6b' }}>
                              {competition.prize}
                            </Text>
                          </Space>
                        </Col>
                      </S.StatsRow>

                      <S.InfoRow>
                        <Col span={12}>
                          <Space>
                            <CalendarOutlined />
                            <Text>截止: {competition.deadline}</Text>
                          </Space>
                        </Col>
                        <Col span={12}>
                          <Space>
                            <ClockCircleOutlined />
                            <Text>{competition.organizer}</Text>
                          </Space>
                        </Col>
                      </S.InfoRow>

                      {competition.status === '进行中' && (
                        <S.ProgressContainer>
                          <Text type="secondary">进度: </Text>
                          <Progress 
                            percent={competition.progress} 
                            size="small" 
                            status="active"
                          />
                        </S.ProgressContainer>
                      )}

                      <Button 
                        type="primary" 
                        block 
                        disabled={competition.status === '已结束'}
                      >
                        {competition.status === '已结束' ? '竞赛已结束' : '立即参与'}
                      </Button>
                    </S.CardDescription>
                  }
                />
              </S.CompetitionCard>
            ))}
          </S.CompetitionsGrid>
        </TabPane>
        
        <TabPane tab="进行中" key="ongoing">
          <S.CompetitionsGrid>
            {competitions.filter(c => c.status === '进行中').map(competition => (
              <S.CompetitionCard
                key={competition.id}
                hoverable
                cover={
                  <S.CardCover>
                    <img
                      alt={competition.title}
                      src={competition.image}
                      style={{ height: '200px', objectFit: 'cover' }}
                    />
                    <S.StatusBadge>
                      <Badge 
                        status={getStatusColor(competition.status)} 
                        text={competition.status}
                      />
                    </S.StatusBadge>
                  </S.CardCover>
                }
              >
                <S.CardMeta
                  title={competition.title}
                  description={
                    <S.CardDescription>
                      <Paragraph ellipsis={{ rows: 2 }}>
                        {competition.description}
                      </Paragraph>
                      <Button type="primary" block>
                        立即参与
                      </Button>
                    </S.CardDescription>
                  }
                />
              </S.CompetitionCard>
            ))}
          </S.CompetitionsGrid>
        </TabPane>

        <TabPane tab="即将开始" key="upcoming">
          <S.CompetitionsGrid>
            {competitions.filter(c => c.status === '即将开始').map(competition => (
              <S.CompetitionCard
                key={competition.id}
                hoverable
                cover={
                  <S.CardCover>
                    <img
                      alt={competition.title}
                      src={competition.image}
                      style={{ height: '200px', objectFit: 'cover' }}
                    />
                    <S.StatusBadge>
                      <Badge 
                        status={getStatusColor(competition.status)} 
                        text={competition.status}
                      />
                    </S.StatusBadge>
                  </S.CardCover>
                }
              >
                <S.CardMeta
                  title={competition.title}
                  description={
                    <S.CardDescription>
                      <Paragraph ellipsis={{ rows: 2 }}>
                        {competition.description}
                      </Paragraph>
                      <Button type="primary" block disabled>
                        即将开始
                      </Button>
                    </S.CardDescription>
                  }
                />
              </S.CompetitionCard>
            ))}
          </S.CompetitionsGrid>
        </TabPane>
      </Tabs>
    </S.PageContainer>
  );
};

export default CompetitionsPage;
