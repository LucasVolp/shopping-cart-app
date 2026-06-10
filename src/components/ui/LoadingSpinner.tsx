import { Spin } from 'antd';

export default function LoadingSpinner() {
  return (
    <div className="flex justify-center items-center py-20">
      <Spin size="large" />
    </div>
  );
}
