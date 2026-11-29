import Shortener from "./Shortener";

export default function Hero() {
  return (
    <div className="first">
      <div className="introduction-box">
        <img src="/image13.png" className="black-friday-image" alt="Black Friday sale" />
        <p className="black-friday-text">
          Get 40% off the first year of any TinyURL annual plans, and gain
          access to powerful link analytics, branded domains, and efficient
          link management.
        </p>
        <a href="https://tinyurl.com/app/pricing" className="view-plans">View Plans</a>
        <a href="https://tinyurl.com/app/register" className="create-account">Create Free Account</a>
      </div>
      <Shortener />
    </div>
  );
}
