export default function ErrorPage() {
  return (
    <div className="error-page">
      <h1>404 - Page Not Found</h1>
      <img
        src="https://static.vecteezy.com/system/resources/previews/006/549/647/non_2x/404-landing-page-free-vector.jpg"
        alt="404 Page Not Found"
      />
      <p>Oops! The page you’re looking for doesn’t exist.</p>
      <a href="/" className="back-home">Go Back Home</a>
    </div>
  );
}
