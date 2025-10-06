import { Spin } from 'antd';

export function Loader() {
  return (
    <div
      style={{
        minHeight: '60vh',
        minWidth: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Spin />
    </div>
  );
}
