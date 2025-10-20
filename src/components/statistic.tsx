import { Statistic, Card, Progress } from 'antd';
import { DialogIconColor } from '@/themes/color_token';
import {
  FrownOutlined,
  MehOutlined,
  SmileOutlined,
  TagOutlined,
} from '@ant-design/icons';

const PriorityStatistic = ({
  percent,
  priority,
  total,
}: {
  percent: any;
  priority: string;
  total: number;
}) => {
  const getPriorityStyles = (priority: string) => {
    switch (priority) {
      case 'HIGH':
        return { color: DialogIconColor.error };
      case 'MEDIUM':
        return { color: DialogIconColor.yellow };
      case 'LOW':
        return { color: DialogIconColor.blue };
      default:
        return { color: '#000', icon: null };
    }
  };

  const { color } = getPriorityStyles(priority);

  return (
    <Card
      hoverable
      style={{
        borderRadius: '10px',
        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
        textAlign: 'center',
        background: `linear-gradient(135deg, ${color}33, ${color}66)`,
      }}
    >
      <Statistic
        title={`${priority}`}
        value={total}
        valueStyle={{ color, fontWeight: 'bold', fontSize: '24px' }}
        prefix={<TagOutlined />}
        suffix={
          <span style={{ fontSize: 14, color: 'rgba(0, 0, 0, 0.45)' }}>
            {`${percent}%`}
          </span>
        }
      />
    </Card>
  );
};

export default PriorityStatistic;
