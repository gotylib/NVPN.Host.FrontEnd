import { Card, Typography, Space, Statistic, Tag } from 'antd';
import { CheckCircleOutlined, CloseCircleOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

interface WorkerCardProps {
    ip: string;
    isOnline: boolean;
    cpuLoad?: number;
    memoryLoad?: number;
    networkLoad?: number;
}

export default function WorkerCard({ 
    ip, 
    isOnline, 
    cpuLoad = 0, 
    memoryLoad = 0, 
    networkLoad = 0 
}: WorkerCardProps) {
    return (
        <Card 
            title={
                <Space>
                    <Text strong>Сервер</Text>
                    {isOnline ? (
                        <CheckCircleOutlined style={{ fontSize: '18px', color: '#52c41a' }} />
                    ) : (
                        <CloseCircleOutlined style={{ fontSize: '18px', color: '#ff4d4f' }} />
                    )}
                    <Tag color={isOnline ? 'success' : 'error'}>
                        {isOnline ? 'Работает' : 'Не работает'}
                    </Tag>
                </Space>
            }
            variant="borderless"
        >
            <Space direction="vertical" size="middle" style={{ width: '100%' }}>
                <div>
                    <Text type="secondary">IP адрес:</Text>
                    <Title level={5} style={{ margin: '4px 0' }}>{ip}</Title>
                </div>
                
                <Space size="large" wrap>
                    <Statistic 
                        title="CPU" 
                        value={cpuLoad} 
                        suffix="%" 
                        valueStyle={{ color: cpuLoad > 80 ? '#ff4d4f' : '#3f8600' }}
                    />
                    <Statistic 
                        title="Память" 
                        value={memoryLoad} 
                        suffix="%" 
                        valueStyle={{ color: memoryLoad > 80 ? '#ff4d4f' : '#3f8600' }}
                    />
                    <Statistic 
                        title="Сеть" 
                        value={networkLoad} 
                        suffix="%" 
                        valueStyle={{ color: networkLoad > 80 ? '#ff4d4f' : '#3f8600' }}
                    />
                </Space>
            </Space>
        </Card>
    );
}