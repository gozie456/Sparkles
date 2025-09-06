import { useState, useEffect } from "react";
import "./first-page.css";

function First() {
    const images = [
        "https://i.pinimg.com/1200x/0a/79/c1/0a79c1ef113c1746b3a9c7e62711ac72.jpg",
        "https://i.pinimg.com/1200x/33/3f/9e/333f9e567ab73d96da36ef2ac149eac1.jpg",
        "https://i.pinimg.com/1200x/8f/ce/3e/8fce3e6684d8251a23d2b0c1a055cd49.jpg",
        "https://i.pinimg.com/1200x/af/3c/b5/af3cb50cec2b80f41ac063b5b33f651e.jpg",
        "https://i.pinimg.com/736x/33/e1/9c/33e19c12bc6a166477e1216c50d25a8c.jpg",
        "https://i.pinimg.com/736x/00/3f/59/003f5944b37de0f00e9d936424e06d1a.jpg",
        "https://img.pikbest.com/wp/202413/aroma-men-s-perfume-plant-leaves-promotional-web-banner_9087731.jpg!w700wp"
    ];

    const [currentIndex, setCurrentIndex] = useState(0);

    // 🔥 Auto-slide (looping)
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % images.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    // Manual controls (do NOT loop)
    const nextSlide = () => {
        setCurrentIndex((prev) =>
            prev < images.length - 1 ? prev + 1 : prev
        );
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev > 0 ? prev - 1 : prev));
    };

    const goToSlide = (index) => {
        setCurrentIndex(index);
    };

    return (
        <div>
          <section className="navbar">
              <div>
                <div className="sparkes">
                    <div className="im"></div>

                    <div className="try">
                        <div className="try1">
                            <i className="bi-search"></i>
                            <input type="text" />
                        </div>
                        <button>Search</button>
                    </div>

                    <div className="try2">
                        <p>
                            <i className="bi-person"></i>Account{" "}
                            <i className="bi-chevron-down"></i>
                        </p>
                        <p>
                            <i className="bi-question-circle"></i>Help{" "}
                            <i className="bi-chevron-down"></i>
                        </p>
                        <p>
                            <i className="bi-cart"></i>Cart
                        </p>
                    </div>
                </div>
            </div>

            <div>
                <div className="wewe">
                    <p>Woman Fragrance</p>
                    <p>Men Fragrance</p>
                    <p>Brands</p>
                    <p>Children Fragrance</p>
                    <p>Offer</p>
                    <p>Unisex</p>
                </div>
            </div>
          </section>

            {/* Slider Section */}
            <div className="video-slider">
                <button
                    className="arrow left"
                    onClick={prevSlide}
                    disabled={currentIndex === 0}
                >
                    &#10094;
                </button>

                <img
                    src={images[currentIndex]}
                    alt="perfume banner"
                    className="slider-image"
                />

                <button
                    className="arrow right"
                    onClick={nextSlide}
                    disabled={currentIndex === images.length - 1}
                >
                    &#10095;
                </button>

                <div className="dots">
                    {images.map((_, index) => (
                        <span
                            key={index}
                            className={index === currentIndex ? "dot active" : "dot"}
                            onClick={() => goToSlide(index)}
                        ></span>
                    ))}
                </div>
            </div>
            <section className="next">
                <h1>Welcome to <img src="sparkles.png" alt="" /></h1>
            </section>
        </div>
    );
}

export default First;
