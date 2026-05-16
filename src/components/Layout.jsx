import './Layout.css';

export default function Layout({ children }) {
  return (
    <main className="layout">
      <h1 className="layout__title">
        <span className="layout__title-emoji">🐱</span>
        댄싱 캣
        <span className="layout__title-emoji">🎵</span>
      </h1>
      <p className="layout__subtitle">고양이가 춤을 춥니다!</p>
      <div className="layout__content">{children}</div>
    </main>
  );
}
