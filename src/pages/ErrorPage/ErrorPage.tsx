import "./ErrorPage.css"

export function ErrorPage() {
  return (
    <div className="error-page-container">
      <div>404</div>
      <div className="error-not-found-text">Page not found</div>
      <div className="error-princess-text">
        Your princess is in another castle
      </div>
    </div>
  )
}