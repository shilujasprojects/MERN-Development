import React from "react";
import "./App.css";

function App() {
  // const [showButton, setShowButton] = useState(false);

  // useEffect(() => {
  //   const handleScroll = () => {
  //     setShowButton(window.scrollY > 300);
  //   };
  //   window.addEventListener("scroll", handleScroll);
  //   return () => window.removeEventListener("scroll", handleScroll);
  // }, []);

  // const scrollToTop = () => {
  //   window.scrollTo({
  //     top: 0,
  //     behavior: "smooth",
  //   });
  // };

  return (
    <div className="App">
      <header className="header">
        <h1>My eCommerce Platform</h1>
      </header>

      <section id="home" className="section home">
        <h2>Home</h2>
        <p>Welcome to our eCommerce platform. Scroll down to explore!</p>
      </section>

      <section id="products" className="section products">
        <h2>Products</h2>
        <p>
          Explore our wide range of tech gadgets, accessories, and exclusive deals.
        </p>
      </section>

      <section id="about" className="section about">
        <h2>About Us</h2>
        <p>
          We are a customer-focused online store providing high-quality tech products
          at affordable prices.
        </p>
      </section>

      <section id="services" className="section services">
        <h2>Services</h2>
        <p>
          Fast delivery, secure payments, and 24/7 customer support are our top
          priorities.
        </p>
      </section>

      <section id="contact" className="section contact">
        <h2>Contact Us</h2>
        <p>
          Email: support@shopdemo.com <br />
          Phone: +91 98765 43210
        </p>
      </section>

      {/* {showButton && (
        <button className="scrollToTop" onClick={scrollToTop}>
          ↑
        </button>
      )} */}
    </div>
  );
}

export default App;