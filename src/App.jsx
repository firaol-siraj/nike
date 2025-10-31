import React from "react";
import shoe8 from "./assets/images/shoe8.svg";
import shoe4 from "./assets/images/shoe4.svg";
import shoe5 from "./assets/images/shoe5.svg";
import shoe6 from "./assets/images/shoe6.svg";
import shoe7 from "./assets/images/shoe7.svg";
import bigshoe1 from "./assets/images/big-shoe1.png";
import bigshoe2 from "./assets/images/big-shoe2.png";
import bigshoe3 from "./assets/images/big-shoe3.png";
import AutoScrollGallery from "./components/AutoScrollGallery";
import { Twitter, Linkedin, Instagram, Mail } from "lucide-react";
import { IonIcon } from "@ionic/react";
import { menuOutline, closeOutline, moonOutline, sunnyOutline } from "ionicons/icons";
import { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";//aos animate on scroll
function App() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(() => localStorage.getItem("theme") === "dark");
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState("home");
  const [showToast, setShowToast] = useState(false);
  const [formData, setFormData] = useState({name:"",email:"",message:""});
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({show: false,type:"",message:""});

  const handleChange = (e)=>{
    const {name,value} = e.target;
    setFormData({ ...formData,[name]:value});
    setErrors({ ...errors,[name]:""});
  };

  const handleSubmit = (e)=>{
    e.preventDefault();
    const newErrors = {};

    if(!formData.name.trim()) newErrors.name="Name is required";
    if(!formData.email.trim()) newErrors.email="Email is required";
    if(!formData.message.trim()) newErrors.message= "Message cannot be empty";

    if(Object.keys(newErrors).length > 0){
      setErrors(newErrors);
      setToast({show: true,type:"error",message:"Please fill all fields!"});
      setTimeout(()=>setToast({show:false}),2000);
      return;
    }
    setLoading(true);
    setTimeout(()=>{
      setLoading(false);
      setToast({ show: true, type: "success", message: "Message sent successfully!" });
      setFormData({ name: "", email: "", message: "" });
      setTimeout(()=>setToast({show:false}),2000)
    },1500);
  };

  const handleBuy = () => {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000); // hide after 2s
  };

  const scrollToProduct = () => {
    const productSection=document.getElementById("products");
    productSection?.scrollIntoView({ behavior: "smooth"});
  };
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration in ms
      once:true
    });
  }, []);

   const handleScroll = () => {
    const currentScrollY = window.scrollY;
    if (currentScrollY > lastScrollY && currentScrollY > 100) {
      // scrolling down
      setShowNavbar(false);
    } else {
      // scrolling up
      setShowNavbar(true);
    }
    setLastScrollY(currentScrollY);
  };

  useEffect(() => {
    const handleActiveSection = () => {
      const sections=document.querySelectorAll("section[id]");
      let current = "home";

      sections.forEach((section) => {
        const sectionTop=section.offsetTop - 150;
        if(window.scrollY >= sectionTop){
          current = section.getAttribute("id");
        }
      })

      setActiveSection(current);
    };

    window.addEventListener("scroll", handleActiveSection);
    return ()=>window.removeEventListener("scroll", handleActiveSection);
  },[]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

   useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);
  
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-white overflow-hidden">
       <nav
        className={`fixed flex justify-between items-center p-3 md:p-5 md:mb-0 md:mt-3top-0 left-0 w-full z-50 bg-white dark:bg-gray-900 shadow-md transition-transform duration-500 ${
          showNavbar ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="flex justify-between items-center w-full">
          <span>
            <a href="#" className="flex gap-3 md:ms-4">
              <img className="w-10 h-8 z-40" src="/favicon.ico" alt="nike logo" />
              <span className="text-2xl font-bold font-sans z-40 text-rose-400">Nike</span>
            </a>
          </span>
          <div className="flex items-center gap-4">

            <button onClick={() => setDark(!dark)} className="text-2xl text-black dark:text-white hover:text-blue-500 transition-none">
              <IonIcon icon={dark ? sunnyOutline : moonOutline} />
            </button>

            <span className="text-3xl text-black dark:text-white cursor-pointer md:hidden block" onClick={() => setOpen(!open)}><IonIcon icon={open ? closeOutline : menuOutline} /></span>
          </div>
        </div>

        <ul className="hidden md:flex items-center font-medium">
          <li className="mx-4">
            <a href="#home" className ={`text-lg hover:text-blue-500 ${activeSection === "home" ? "text-blue-500 font-bold border-b-2 border-blue-500":"text-gray-500 hover:text-blue-400"}`}>Home</a>
          </li>
          <li className="mx-4">
            <a href="#products" className ={`text-lg hover:text-blue-500 ${activeSection === "products" ? "text-blue-500 font-bold border-b-2 border-blue-500":"text-gray-500 hover:text-blue-400"}`}>Products</a>
          </li>
          <li className="mx-4">
            <a href="#about" className ={`text-lg hover:text-blue-500 ${activeSection === "about" ? "text-blue-500 font-bold border-b-2 border-blue-500":"text-gray-500 hover:text-blue-400"}`}>About</a>
          </li>
          <li className="mx-4">
            <a href="#contact" className ={`text-lg hover:text-blue-500 ${activeSection === "contact" ? "text-blue-500 font-bold border-b-2 border-blue-500":"text-gray-500 hover:text-blue-400"}`}>Contact</a>
          </li>
          <button className="bg-sky-500 text-white font-semibold py-2 px-5 cursor-pointer rounded-lg hover:scale-105 transition-transform whitespace-nowrap" onClick={scrollToProduct}>
            Shop Now
          </button>
        </ul>
      </nav>

      <div
        className={`md:hidden absolute left-0 top-16 w-full overflow-hidden
          bg-white dark:bg-gray-800 border-t dark:border-gray-700
          transition-all duration-300 ease-in-out
          ${open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
      >
        <ul className="flex flex-col items-center py-4 font-medium  transition-all ease-in duration-500">
          <li className="py-2">
            <a href="#home" className="text-lg hover:text-blue-500" onClick={() => setOpen(false)}>Home</a>
          </li>
          <li className="py-2">
            <a href="#products" className="text-lg hover:text-blue-500" onClick={() => setOpen(false)}>Products</a>
          </li>
          <li className="py-2">
            <a href="#about" className="text-lg hover:text-blue-500" onClick={() => setOpen(false)}>About</a>
          </li>
          <li className="py-2">
            <a href="#contact" className="text-lg hover:text-blue-500" onClick={() => setOpen(false)}>Contact</a>
          </li>
          <button className="bg-sky-500 text-white font-semibold py-2 px-6 rounded-full hover:scale-105 transition-transform">
            Shop Now
          </button>
        </ul>
      </div>

      <section id="home" className="h-screen flex flex-col md:flex-row justify-between items-center px-8 gap-3 bg-gray-100 dark:bg-black md:mt-16 mt-24">
        <div className="text-center max-w-xl space-y-6 md:mt-7 mt-20">
          
          <h1 className="font-bold text-4xl font-sans dark:text-white">
            The New <span className="text-pink-500 md:text-6xl">Nike Air Max</span>
          </h1>
          <p className="text-center text-lg font-medium text-gray-400 ">Elevate your performance and comfort with our latest release engineered for modern athletes.</p>
          <button className="bg-sky-500 text-white cursor-pointer font-semibold  py-2 px-6 rounded-full border-black border-solid transition hover:scale-105 mt-8" onClick={scrollToProduct}>Explore Now</button>
        </div>
        <div className="flex items-center justify-center min-h-screen  rounded-4xl mt-0 md:mt-0 transition-all ease-in duration-500">
          <img src={shoe8} alt="Nike Shoe" className="w-116 h-auto" />
        </div>
      </section>

      <section id="products" data-aos="fade-up" className="md:mt-12 mt-80">
        <h2 className="text-center font-extrabold text-3xl md:text-6xl text-teal-500 mb-16 md:mb-28">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 md:space-x-10 space-y-8 md:space-y-12 text-center">
          <div className="md:ms-16">
            <div className="relative group md:mb-7 md:w-fit w-20 ms-16 sm:ms-32 md:ms-0">
              <img className="border-0 rounded-4xl bg-gray-300 shadow-cyan-100 transition-transform duration-300 group-hover:scale-105" src={shoe6} alt="nike dunk" />

              {/* 🌫 Overlay appears on hover */}
              <div className="hidden absolute inset-0 bg-black bg-opacity-50 md:flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-4xl">
                <button className="bg-white text-black cursor-pointer font-bold py-2 px-4 rounded-full hover:bg-gray-200 mb-3">
                  Quick View
                </button>
              </div>
            </div>
            <h3 className="font-semibold md:font-bold text-lg md:text-2xl mt-3">Nike Dunk</h3>
            <p className="text-gray-400 text-lg">$110</p>
            <button className="text-sm rounded-3xl py-2 px-3 md:py-2 md:px-6 mt-2 md:mt-4 text-white font-extrabold bg-fuchsia-500 hover:scale-103 hover:opacity-75 cursor-pointer" onClick={handleBuy}>Buy Now</button>
            {showToast && (
            <div className="absolute top-30 right-3 bg-green-500 text-white text-sm px-3 py-2 rounded-lg shadow-md animate-bounce">
              Added to cart 🛒
            </div>
            )}
          </div>

          <div className="md:ms-16">
            <div className="relative group md:mb-7 md:w-fit w-20 ms-16 sm:ms-32 md:ms-0">
              <img className="border-0 rounded-4xl bg-gray-300 shadow-cyan-100 transition-transform duration-300 group-hover:scale-105" src={shoe4} alt="nike air force" />

              {/* 🌫 Overlay appears on hover */}
              <div className="hidden absolute inset-0 bg-black bg-opacity-50 md:flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-4xl">
                <button className="bg-white text-black cursor-pointer font-bold py-2 px-4 rounded-full hover:bg-gray-200 mb-3">
                  Quick View
                </button>
              </div>
            </div>
            <h3 className="font-semibold md:font-bold text-lg md:text-2xl mt-3">Nike Air Force</h3>
            <p className="text-gray-400 text-lg">$280</p>
            <button className="text-sm rounded-3xl py-2 px-3 md:py-2 md:px-6 mt-2 md:mt-4 text-white font-extrabold bg-fuchsia-500 hover:scale-103 hover:opacity-75 cursor-pointer" onClick={handleBuy}>Buy Now</button>
            {showToast && (
            <div className="absolute top-30 right-3 bg-green-500 text-white text-sm px-3 py-2 rounded-lg shadow-md animate-bounce">
              Added to cart 🛒
            </div>
            )}
          </div>
          
          <div className="md:ms-16">
            <div className="relative group md:mb-7 md:w-fit w-20 ms-16 sm:ms-32 md:ms-0">
              <img className="border-0 rounded-4xl bg-gray-300 shadow-cyan-100 transition-transform duration-300 group-hover:scale-105" src={shoe5} alt="nike sb" />

              {/* 🌫 Overlay appears on hover */}
              <div className="hidden absolute inset-0 bg-black bg-opacity-50 md:flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-4xl">
                <button className="bg-white text-black cursor-pointer font-bold py-2 px-4 rounded-full hover:bg-gray-200 mb-3">
                  Quick View
                </button>
              </div>
            </div>
            <h3 className="font-semibold md:font-bold text-lg md:text-2xl mt-3">Nike SB</h3>
            <p className="text-gray-400 text-lg">$150</p>
            <button className="text-sm rounded-3xl py-2 px-3 md:py-2 md:px-6 mt-2 md:mt-4 text-white font-extrabold bg-fuchsia-500 hover:scale-103 hover:opacity-75 cursor-pointer" onClick={handleBuy}>Buy Now</button>
            {showToast && (
            <div className="absolute top-30 right-3 bg-green-500 text-white text-sm px-3 py-2 rounded-lg shadow-md animate-bounce">
              Added to cart 🛒
            </div>
            )}
          </div>

          <div className="md:ms-7">
            <div className="relative group md:mb-7 md:w-fit w-20 ms-16 sm:ms-32 md:ms-0">
              <img className="border-0 rounded-4xl bg-gray-300 shadow-cyan-100 transition-transform duration-300 group-hover:scale-105" src={bigshoe1} alt="Nike Air Zoom" />

              {/* 🌫 Overlay appears on hover */}
              <div className="hidden absolute inset-0 bg-black bg-opacity-50 md:flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-4xl">
                <button className="bg-white text-black cursor-pointer font-bold py-2 px-4 rounded-full hover:bg-gray-200 mb-3">
                  Quick View
                </button>
              </div>
            </div>
            <h3 className="font-semibold md:font-bold text-lg md:text-2xl mt-3">Nike Air Zoom</h3>
            <p className="text-gray-400 text-lg">$120</p>
            <button className="text-sm rounded-3xl py-2 px-3 md:py-2 md:px-6 mt-2 md:mt-4 text-white font-extrabold bg-fuchsia-500 hover:scale-103 hover:opacity-75 cursor-pointer" onClick={handleBuy}>Buy Now</button>
            {showToast && (
            <div className="absolute top-30 right-3 bg-green-500 text-white text-sm px-3 py-2 rounded-lg shadow-md animate-bounce">
              Added to cart 🛒
            </div>
            )}
          </div>

          <div>
            <div className="relative group md:mb-7 md:w-fit w-20 ms-16 sm:ms-32 md:ms-0">
              <img className="border-0 rounded-4xl bg-gray-300 shadow-cyan-100 transition-transform duration-300 group-hover:scale-105" src={bigshoe2} alt="nike mind 002" />

              {/* 🌫 Overlay appears on hover */}
              <div className="hidden absolute inset-0 bg-black bg-opacity-50 md:flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-4xl">
                <button className="bg-white text-black cursor-pointer font-bold py-2 px-4 rounded-full hover:bg-gray-200 mb-3">
                  Quick View
                </button>
              </div>
            </div>
            <h3 className="font-semibold md:font-bold text-lg md:text-2xl mt-3">Nike Mind 002</h3>
            <p className="text-gray-400 text-lg">$100</p>
            <button className="text-sm rounded-3xl py-2 px-3 md:py-2 md:px-6 mt-2 md:mt-4 text-white font-extrabold bg-fuchsia-500 hover:scale-103 hover:opacity-75 cursor-pointer" onClick={handleBuy}>Buy Now</button>
            {showToast && (
            <div className="absolute top-30 right-3 bg-green-500 text-white text-sm px-3 py-2 rounded-lg shadow-md animate-bounce">
              Added to cart 🛒
            </div>
            )}
          </div>

          <div>
            <div className="relative group md:mb-7 md:w-fit w-20 ms-16 sm:ms-32 md:ms-0">
              <img className="border-0 rounded-4xl bg-gray-300 shadow-cyan-100 transition-transform duration-300 group-hover:scale-105" src={bigshoe3} alt="nike mind 001" />

              {/* 🌫 Overlay appears on hover */}
              <div className="hidden absolute inset-0 bg-black bg-opacity-50 md:flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-4xl">
                <button className="bg-white text-black cursor-pointer font-bold py-2 px-4 rounded-full hover:bg-gray-200 mb-3">
                  Quick View
                </button>
              </div>
            </div>
            <h3 className="font-semibold md:font-bold text-lg md:text-2xl mt-3">Nike Mind 001</h3>
            <p className="text-gray-400 text-lg">$80</p>
            <button className="text-sm rounded-3xl py-2 px-3 md:py-2 md:px-6 mt-2 md:mt-4 text-white font-extrabold bg-fuchsia-500 hover:scale-103 hover:opacity-75 cursor-pointer" onClick={handleBuy}>Buy Now</button>
            {showToast && (
            <div className="absolute top-30 right-3 bg-green-500 text-white text-sm px-3 py-2 rounded-lg shadow-md animate-bounce">
              Added to cart 🛒
            </div>
            )}
          </div>

          <div className="md:ms-10">
              <div className="relative group md:mb-7 md:w-fit w-20 ms-16 sm:ms-32 md:ms-0">
              <img className="border-0 rounded-4xl bg-gray-300 shadow-cyan-100 transition-transform duration-300 group-hover:scale-105" src={shoe7} alt="nike zoom" />

              {/* 🌫 Overlay appears on hover */}
              <div className="hidden absolute inset-0 bg-black bg-opacity-50 md:flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-4xl">
                <button className="bg-white text-black cursor-pointer font-bold py-2 px-4 rounded-full hover:bg-gray-200 mb-3">
                  Quick View
                </button>
              </div>
            </div>
            <h3 className="md:me-14 font-semibold md:font-bold text-lg md:text-2xl mt-3">Nike Zoom</h3>
            <p className="md:me-14 text-gray-400 text-lg">$130</p>
            <button className="md:me-14 text-sm rounded-3xl py-2 px-3 md:py-2 md:px-6 mt-2 md:mt-4 text-white font-extrabold bg-fuchsia-500 hover:scale-103 hover:opacity-75 cursor-pointer" onClick={handleBuy}>Buy Now</button>
            {showToast && (
            <div className="absolute top-30 right-3 bg-green-500 text-white text-sm px-3 py-2 rounded-lg shadow-md animate-bounce">
              Added to cart 🛒
            </div>
            )}
          </div>

        </div>
      </section>

      <section id="about" data-aos="fade-up" className="mt-15 items-center md:inline-flex gap-10 px-10 py-20 bg-gray-900 text-white">
        <div className="flex-1">
          <AutoScrollGallery/>
        </div>

        <div className="flex-1 space-y-6 mt-5">
          <h2 className="text-4xl font-extrabold">
            About <span className="text-yellow-400">Nike</span>
          </h2>
          <p className="text-gray-300 text-lg">
            Nike redefines what’s possible in sports and style. Every product is crafted
      for performance, designed for innovation, and built to inspire movement.
      Our mission is simple — bring inspiration and innovation to every athlete in the world.
          </p>
          <div>
            <div className="flex gap-3 mb-6">
              <h3 className="text-lg font-semibold">25+</h3>
              <p className="text-gray-300">Years of Innovation</p>
            </div>
            <div className="flex gap-3 mb-6">
              <h3 className="text-lg font-semibold">1000+</h3>
              <p className="text-gray-300">Products Worldwide</p>
            </div>
          </div>
          <button className="rounded-full py-2 px-6 mt-4 text-white font-extrabold bg-fuchsia-500 hover:scale-103 hover:opacity-75 cursor-pointer" onClick={scrollToProduct}>Explore More</button>
        </div>
      </section>
      <section data-aos="fade-up" className="py-16 bg-gray-100 dark:bg-black dark:text-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">What Our Customers Say</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 ">
            <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 dark:bg-[#1F1F1F] dark:shadow-gray-900 dark:text-white">
              <div className="flex gap-4 items-center mb-6">
                <img className="w-14 h-14 rounded-full border-2 border-gray-200 object-cover" src="https://randomuser.me/api/portraits/men/85.jpg" alt="customer" />
                <div>
                  <h3 className="text-lg font-semibold">Michael Adams</h3>
                  <p className="text-sm text-gray-500 ">Fitness Trainer</p>
                </div>
              </div>
              <p className="italic text-gray-600 dark:text-gray-300">“These Nike shoes are insanely comfortable. I wear them for running and daily use — they never disappoint.”</p>
              <div className="mt-4 text-yellow-400 flex">⭐⭐⭐⭐⭐</div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 dark:bg-[#1F1F1F] dark:text-white dark:shadow-gray-900">
              <div className="flex gap-4 mb-6 items-center">
                <img className="rounded-full border-2 border-gray-200 w-14 h-14 object-cover" src="https://randomuser.me/api/portraits/women/44.jpg" alt="customer" />
                <div>
                  <h3 className="text-lg font-semibold">Sofia Davis</h3>
                  <p className="text-sm text-gray-500">Designer</p>
                </div>
              </div>
              <p className="italic text-gray-600 dark:text-gray-300">“The new Nike Air sneakers are my favorite! The design is sleek, and they go with every outfit I wear.”</p>
              <div className="text-yellow-400 mt-4 flex">⭐⭐⭐⭐☆</div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 dark:bg-[#1F1F1F] dark:text-white dark:shadow-gray-900">
              <div className="flex gap-4 mb-6 items-center">
                <img className="rounded-full border-2 border-gray-200 w-14 h-14 object-cover" src="https://randomuser.me/api/portraits/men/32.jpg" alt="customer" />
                <div>
                  <h3 className="text-lg font-semibold">Daniel Lee</h3>
                  <p className="text-sm text-gray-500">Athleter</p>
                </div>
              </div>
              <p className="italic text-gray-600 dark:text-gray-300">“Performance and comfort — that’s what Nike delivers. I’ve been using them in every training session.”</p>
              <div className="text-yellow-400 mt-4 flex">⭐⭐⭐⭐⭐</div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" data-aos="fade-up" className="bg-gray-300 py-20 text-black overflow-hidden dark:bg-black dark:text-white">
        <div className="text-center">
          <h2 className="font-extrabold text-2xl py-5">Let’s Work Together 👟</h2>
          <p className="text-black font-light text-lg py-3 px-10 dark:text-gray-400">Have an idea, a project, or just want to say hello?  
      I’d love to connect with you and bring your vision to life.</p>
        </div>

        <div>
           <form onSubmit={handleSubmit} className="mx-20 my-7 flex-col border-2 border-gray-400 px-10 py-8 text-black relative min-w-fit max-w-4xl md:mx-44 rounded-3xl dark:bg-black dark:text-white ">
            <div className="mb-5">
              <label htmlFor="#name" className="block text-sm font-semibold mb-2 py-2">Full Name</label>
              <input name="name" value={formData.name} onChange={handleChange} type="text" id="name" placeholder="Enter your name" className={`w-full p-3 border border-black text-black text-xs md:text-sm py-3 dark:border-gray-200 dark:text-gray-300 ${errors.name ? "border-red-500":"border-gray-300"}`}/>
              {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
            </div>

            <div className="mb-5">
              <label htmlFor="#email" className="block text-sm font-semibold mb-2 py-2">Email Address</label>
              <input name="email" value={formData.email} onChange={handleChange} type="email" id="email" placeholder="Enter your email address" className={`w-full p-3 border border-black text-black text-xs md:text-sm py-3 dark:border-gray-200 dark:text-gray-300 ${errors.email ? "border-red-500":"border-gray-300"}`}/>
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
            </div>

            <div className="mb-5">
              <label htmlFor="#message" className="block text-sm font-semibold mb-2 py-2"> Message</label>
              <textarea name="message" value={formData.message} onChange={handleChange} rows={4} placeholder="Write your message..." className={`w-full border border-black text-black text-xs md:text-sm py-3 px-4 dark:border-gray-200 dark:text-gray-300 ${errors.message ? "border-red-500":"border-gray-300"}`}/>
              {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
            </div>
            
            <button type="submit" disabled={loading} className="bg-pink-500 text-white text-xs md:text-lg font-semibold  md:py-2 md:px-6  py-1 px-3 rounded-full border-black border-solid hover:opacity-90 focus:opacity-10 hover:scale-101 cursor-pointer">
              {loading ? (
                <>
                  <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  Sending....
                </>) : ("Send Message")}
              </button>
           </form>
           {toast.show && (
            <div className={`fixed bottom-6 right-6 px-5 py-3 rounded-lg shadow-lg ${toast.type ==="success" ? "bg-green-500" : "bg-red-500"}`}>
              {toast.message};
            </div>
           )}
           <div className="mt-16 flex flex-col items-center gap-4">
            <p className="text-gray-600 text-sm">Or connect with me on</p>
            <div className="flex-row md:flex gap-6 text-gray-600 ">
              <a href="https://twitter.com/nike"  target="_blank" rel="noopener noreferrer" className="text-black dark:text-gray-300 hover:text-blue-400 transition-transform transform hover:scale-110 flex gap-3 py-4"><Twitter size={28}/>Twitter</a>
              <a href="https://linkedin.com/nike"  target="_blank" rel="noopener noreferrer" className="text-black dark:text-gray-300 hover:text-blue-400 transition-transform transform hover:scale-110 flex gap-3 py-4"><Linkedin size={28}/>LinkedIn</a>
              <a href="https://instagram.com/nike"  target="_blank" rel="noopener noreferrer" className="text-black dark:text-gray-300 hover:text-blue-400 transition-transform transform hover:scale-110 flex gap-3 py-4"><Instagram size={28}/>Instagram</a>
              <a href="mailto:contact@nike.com"  className="text-black dark:text-gray-300 hover:text-yellow-400 transition-transform transform hover:scale-110 flex gap-3 py-4"><Mail size={28} />Email</a>
            </div>
           </div> 

           <div className="text-center text-gray-500 text-sm mt-8">
              © 2025 Firaol Siraj. All rights reserved.
           </div>
        </div>
      </section>
    </div>
  );
}

export default App;
