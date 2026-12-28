import { HeaderSearch } from './HeaderSearch';

export default function Header() {
  return (
    <header
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: '1px solid #ddd',
        padding: '12px 24px',
      }}
    >
      <HeaderSearch />
      <span>👤 Mohamad</span>
    </header>
  );
}
