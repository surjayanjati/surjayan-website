export default function Loading() {
  return (
    <main className="pageLoader" aria-live="polite" aria-busy="true">
      <div className="pageLoaderInner">
        <div className="pageLoaderMark">
          <span />
          <span />
          <span />
        </div>
        <div className="pageLoaderCopy">
          <strong>Loading content</strong>
          <p>Preparing sections, project details, and the latest portfolio data.</p>
        </div>
      </div>
    </main>
  );
}
