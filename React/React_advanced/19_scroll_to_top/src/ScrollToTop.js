import React from 'react'
import './ScrollToTop.css'
import { useState, useEffect } from 'react'


export default function ScrollToTop() {

    const [ visible, setVisible ] = useState(false);

    // Show button after scrolling down
    const toggleVisibility = () => {
        if(window.pageYOffset > 300){
            setVisible(true);
        } else {
            setVisible(false);
        }
    };

    // Scroll to top smoothly
    const scrollToTop = () => {
        window.scrollTo({
            top : 0,
            behavior : "smooth",
        });
    };

    useEffect(() => {
        window.addEventListener("scroll",toggleVisibility);
        return () => window.removeEventListener("scroll",toggleVisibility);
    }, []);


  return (
    <div
        className={`scroll-to-top ${visible ? "show" : "" }`}
        onClick={scrollToTop}
    >
       <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 11l-5-5-5 5M17 18l-5-5-5 5"/>
    </svg>
    </div>
  );
}
