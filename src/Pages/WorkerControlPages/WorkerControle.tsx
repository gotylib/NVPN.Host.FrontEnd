import { Col, Row, Card } from 'antd';
import { CheckCircleOutlined } from '@ant-design/icons';
import WorkerCard from './WorkerCard';
export default function WorkerControlPage() {
    return (
      <>
          <Row gutter={16}>
              <Col span={8}>
                  <WorkerCard ip="127.0.0.1" isOnline={true} />
                 
              </Col>
          </Row>
      </>
      
    );
}