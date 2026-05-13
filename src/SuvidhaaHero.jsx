import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import {
    Phone,
    Mail,
    Clock3,
    Menu,
    X
} from "lucide-react";

const statsData = [
    { value: 72000, label: "Active Users", suffix: "+" },
    { value: 45000, label: "Daily Transactions", suffix: "+" },
    { value: 99, label: "Security Guaranteed", suffix: "%" },
    { value: 500, label: "Integrated Merchants", suffix: "+" },
];

export default function SuvidhaaHero() {

    const navigate = useNavigate();
    const [activeButton, setActiveButton] = useState("Home");
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isAboutHovered, setIsAboutHovered] = useState(false);

    const scrollRef = useRef(null);

    const navItems = [
        "Home",
        "About",
        "Services",
        "Features",
        "Partner With Us",
        "Contact Us",
    ];

    // SERVICES DATA
    const services = [
        {
            title: "AEPS",
            desc: "Settle water bills seamlessly.",
            icon: "/aeps-icon-gmJYfW3g.jpg",
        },
        {
            title: "MATM",
            desc: "Pay your electricity bills quickly and securely.",
            icon: "/matm-CObbV__7.webp",
        },
        {
            title: "Insurance",
            desc: "Hassle-free insurance payments.",
            icon: "/insurance-VGaZFfgQ.webp",
        },
        {
            title: "Travel",
            desc: "Quick and easy travel bookings.",
            icon: "/aeroplane-XZqrAIwr.webp",
        },
        {
            title: "DTH",
            desc: "Instant and secure DTH payments.",
            icon: "/dth-6jleoDav.webp",
        },
        {
            title: "Electricity",
            desc: "Pay electricity bills securely.",
            icon: "/electricity-Cm_IBBTs.png",
        },
        {
            title: "Gas",
            desc: "Effortiess gas bill paymrnts.",
            icon: "/gas-CoVaGfpP.png",
        },
        {
            title: "Water",
            desc: "Settle water bills seamlessly.",
            icon: "/water-DF6aKPPT.webp",
        },
        {
            title: "Landline",
            desc: "Quick and secure landline payments.",
            icon: "/landline-Bm73NZiF.png",
        },
        {
            title: "Hospital",
            desc: "Pay hospital expenses effortlessly.",
            icon: "/hospital-CuM7a0Az.png",
        },
        {
            title: "Credit Card",
            desc: "Quick, rellable, and secure credit card bill settlement",
            icon: "/credit-card-XPUg_l86.png",
        },
        {
            title: "IRCTC",
            desc: "Book train tickets online easily and securely via IRCTC.",
            icon: "/insurance-VGaZFfgQ.webp",
        },
    ];


    // SMART PAYMENT FLOW DATA
    const abhiservices = [
        {
            icon: "/payment-solution-BbAZYy4C.jpg",
            title: "Payment Solution",
            desc: "We offer secure, fast, and fully integrated payment gateway solutions tailored to your business needs.",
        },
        {
            icon: "/growth-DUfHoGDO.png",
            title: "Growth Business",
            desc: "We are a tech-driven company delivering scalable digital solutions.",
        },
        {
            icon: "/team-DMPs13Ar.png",
            title: "Connected People",
            desc: "We bring people closer through seamless and secure digital connections.",
        },
    ];

    // grow data
    const growData = [
        {
            icon: "https://cdn-icons-png.flaticon.com/512/3081/3081559.png",
            title: "Retailer",
            desc: "Becoming an ABHI SUVIDHA distributor is a once-in-a-lifetime opportunity that comes with financial freedom. Your earning can increase from 10 to 100 with our A SUVIDHA distributor business.",
        },
        {
            icon: "https://cdn-icons-png.flaticon.com/512/921/921347.png",
            title: "Master Distributor",
            desc: "As a Master Distributor, you gain access to higher commission rates, priority onboarding support, and real-time tools to manage your network.",
        },
        {
            icon: "https://cdn-icons-png.flaticon.com/512/921/921347.png",
            title: "Distributors",
            desc: "Join our distributor network to unlock growth, exclusive tools, and dedicated support from the ABHI SUVIDHA team.",
        },
        {
            icon: "https://cdn-icons-png.flaticon.com/512/4290/4290854.png",
            title: "API Partner",
            desc: "Integrate with ABHI SUVIDHA’s APIs to offer seamless services on your own platform and expand your digital reach.",
        },
    ];

    // CONTACT DATA
    const contactData = [
        {
            icon: <Phone className="w-6 h-6 md:w-9 md:h-9 text-white" />,
            title: "Contact No.",
            details: [
                "Mob: +91 9024761395",
                "Landline No.: 90247-61395",
            ],
        },
        {
            icon: <Mail className="w-6 h-6 md:w-9 md:h-9 text-white" />,
            title: "Email",
            details: [
                "infoabhisuvidha@gmail.com",
                "support@abhisuvidha.com",
            ],
        },
        {
            icon: <Clock3 className="w-6 h-6 md:w-9 md:h-9 text-white" />,
            title: "Working Hours",
            details: [
                "Monday - Sunday",
                "24 × 7",
            ],
        },
    ];

    // LOOP SERVICES
    const loopServices = [...services, ...services];

    // AUTO SCROLL
    useEffect(() => {

        const container = scrollRef.current;

        let scrollAmount = 0;

        const autoScroll = setInterval(() => {

            if (container) {

                scrollAmount += 1;

                container.scrollLeft = scrollAmount;

                if (scrollAmount >= container.scrollWidth / 2) {
                    scrollAmount = 0;
                }

            }

        }, 20);

        return () => clearInterval(autoScroll);

    }, []);

    // COUNTER
    const [counts, setCounts] = useState(statsData.map(() => 0));

    useEffect(() => {

        const intervals = statsData.map((item, index) => {

            let start = 0;

            const end = item.value;

            const duration = 2000;

            const increment = end / (duration / 30);

            return setInterval(() => {

                start += increment;

                setCounts((prev) => {

                    const updated = [...prev];

                    updated[index] =
                        start >= end ? end : Math.floor(start);

                    return updated;

                });

            }, 30);

        });

        return () => intervals.forEach(clearInterval);

    }, []);

    // NUMBER FORMAT
    const formatNumber = (num) => {

        if (num >= 1000) {
            return `${Math.floor(num / 1000)}K`;
        }

        return num;
    };

    return (

        <div className="w-full bg-white font-sans overflow-hidden">

            {/* HEADER */}
            <header className="w-full bg-white shadow-md fixed top-0 left-0 z-50 border-b border-gray-200">

                {/* Navbar Container */}
                <div className="max-w-7xl mx-auto px-4 md:px-8 h-[75px] flex items-center justify-between">

                    {/* Left Side Logo */}
                    <div className="flex items-center">

                        <img
                            src="public/ABHI-SUVIDHA-LOGO.png"
                            alt="logo"
                            className="w-[110px] md:w-[80px] object-contain"
                        />
                    </div>

                    {/* Desktop Navbar */}
                    <nav className="hidden md:flex items-center gap-2">

                        {navItems.map((item, index) => (

                            <button
                                key={index}

                                onClick={() => {

                                    setActiveButton(item);

                                    const sectionId = item
                                        .toLowerCase()
                                        .replace(/\s+/g, "");

                                    const section =
                                        document.getElementById(sectionId);

                                    if (section) {

                                        section.scrollIntoView({
                                            behavior: "smooth",
                                            block: "start",
                                        });
                                    }
                                }}

                                className={`
                        px-5
                        py-2.5
                        rounded-lg
                        text-[16px]
                        font-semibold
                        transition-all
                        duration-300

                        ${activeButton === item
                                        ? "bg-blue-600 text-white shadow-md"
                                        : "text-gray-700 hover:bg-blue-100 hover:text-blue-600"
                                    }
                    `}
                            >
                                {item}
                            </button>
                        ))}
                    </nav>

                    {/* Right Side */}
                    <div className="flex items-center gap-4">

                        {/* Login Button */}
                        <button
                            onClick={() => navigate("/login")}
                            className="
                    bg-blue-500
                    hover:bg-blue-600
                    text-white
                    px-5
                    md:px-7
                    py-2
                    rounded-full
                    text-sm
                    md:text-[16px]
                    font-semibold
                    shadow-md
                    transition-all
                    duration-300
                "
                        >
                            LOGIN
                        </button>

                        {/* Mobile Menu Button */}
                        <button
                            className="md:hidden text-gray-800"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                        >
                            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Sidebar */}
                <div
                    className={`
            fixed
            top-0
            left-0
            h-full
            w-[260px]
            bg-white
            shadow-2xl
            transform
            transition-transform
            duration-300
            z-[60]
            md:hidden

            ${isMenuOpen
                            ? "translate-x-0"
                            : "-translate-x-full"
                        }
        `}
                >

                    {/* Sidebar Content */}
                    <div className="p-6">

                        {/* Sidebar Logo */}
                        <img
                            src="/images/logo.png"
                            alt="logo"
                            className="w-32 mb-8"
                        />

                        {/* Mobile Nav */}
                        <nav className="flex flex-col gap-3">

                            {navItems.map((item, index) => (

                                <button
                                    key={index}

                                    onClick={() => {

                                        const sectionId = item
                                            .toLowerCase()
                                            .replace(/\s+/g, "");

                                        const section =
                                            document.getElementById(sectionId);

                                        if (section) {

                                            section.scrollIntoView({
                                                behavior: "smooth",
                                                block: "start",
                                            });
                                        }

                                        setIsMenuOpen(false);
                                        setActiveButton(item);
                                    }}

                                    className={`
                            text-left
                            px-4
                            py-3
                            rounded-lg
                            text-[16px]
                            font-medium
                            transition-all
                            duration-300

                            ${activeButton === item
                                            ? "bg-blue-500 text-white"
                                            : "text-gray-700 hover:bg-blue-100"
                                        }
                        `}
                                >
                                    {item}
                                </button>
                            ))}
                        </nav>
                    </div>
                </div>

                {/* Overlay */}
                {isMenuOpen && (

                    <div
                        className="
                fixed
                inset-0
                bg-black/40
                backdrop-blur-sm
                md:hidden
                z-40
            "
                        onClick={() => setIsMenuOpen(false)}
                    ></div>
                )}
            </header>

            {/* MAIN CONTENT WRAPPER */}
            <main className="w-full pt-16 md:pt-20">

                {/* HOME */}
                <section
                    id="home"
                    className="scroll-mt-28 w-full h-[250px] sm:h-[400px] md:h-[500px] lg:h-[600px] xl:h-[700px] bg-gray-50"
                >
                    <div className="max-w-7xl mx-auto px-4 md:px-6 w-full h-full">

                        <Swiper
                            modules={[Navigation, Pagination, Autoplay]}
                            slidesPerView={1}
                            navigation
                            pagination={{ clickable: true }}
                            autoplay={{
                                delay: 2500,
                                disableOnInteraction: false,
                            }}
                            speed={1000}
                            loop={true}
                            className="rounded-3xl overflow-hidden w-full h-full"
                        >

                            <SwiperSlide className="w-full h-full">
                                <div>
                                    <img
                                        src="/ALL IN ONE SOLUTION  ABHI SUVIDHA.png"
                                        alt="slide1"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </SwiperSlide>

                            <SwiperSlide className="w-full h-full">
                                <div>
                                    <img
                                        src="/ABHI SUVIDHA.png"
                                        alt="slide2"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </SwiperSlide>

                            <SwiperSlide className="w-full h-full">
                                <div>
                                    <img
                                        src="/banner-sTIQR1Ua (1).gif"
                                        alt="slide3"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </SwiperSlide>

                        </Swiper>

                    </div>
                </section >

                {/* ABOUT */}
                <section
                    id="about"
                    className="w-full bg-white py-16 md:py-24 scroll-mt-28"
                >

                    <div className="text-center mb-16">

                        <h2 className="text-2xl md:text-5xl font-bold text-black">
                            About Us
                        </h2>

                    </div>

                    <div
                        onMouseEnter={() => setIsAboutHovered(true)}
                        onMouseLeave={() => setIsAboutHovered(false)}
                        className={`
                        max-w-6xl mx-4 md:mx-auto rounded-[20px] md:rounded-[30px]
                        bg-[#fdf9f9]
                        shadow-xl
                        px-6 md:px-12
                        py-8 md:py-16
                        transition-all
                        duration-300
                        ${isAboutHovered
                                ? "border-4 border-blue-600"
                                : "border-4 border-transparent"
                            }
                    `}
                    >
                        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
                            <img
                                src="/growth-DUfHoGDO.png"
                                alt="icon"
                                className="w-20 h-20 md:w-28 md:h-28 object-contain"
                            />

                            <div className="text-center md:text-left">
                                <h3 className="text-2xl md:text-4xl font-bold text-blue-600 mb-4">
                                    B2B Service Platform
                                </h3>
                                <p className="text-sm md:text-lg leading-relaxed text-gray-700">
                                    ABHI Suvidha is Rajasthan’s first fintech company and a pioneer in delivering digital payment and travel booking services to agents and merchants worldwide. As a multinational financial technology company, it provides seamless e-payment solutions and comprehensive financial services for businesses. Today, it is one of India’s largest platforms for integrated payment systems.
                                </p>
                            </div>
                        </div>

                    </div>

                </section >

                {/* SERVICES */}
                <section
                    id="services"
                    className="bg-blue-50 py-16 md:py-24 scroll-mt-28 overflow-hidden"
                >

                    <h2 className="text-2xl md:text-5xl font-bold text-center mb-16">
                        Our Services
                    </h2>

                    <div
                        ref={scrollRef}
                        className="flex gap-6 md:gap-8 overflow-x-hidden px-6"
                    >

                        {loopServices.map((service, index) => (

                            <div
                                key={index}
                                className="
                                min-w-[250px] md:min-w-[280px]
                                bg-white
                                rounded-2xl md:rounded-3xl
                                shadow-lg
                                p-6 md:p-8
                                text-center
                            "
                            >

                                <img
                                    src={service.icon}
                                    alt={service.title}
                                    className="w-12 h-12 md:w-[60px] md:h-[60px] mx-auto mb-6"
                                />

                                <h3 className="text-xl md:text-3xl font-medium mb-4">
                                    {service.title}
                                </h3>

                                <p className="text-gray-600">
                                    {service.desc}
                                </p>

                            </div>

                        ))}

                    </div>

                </section >

                {/* FEATURES */}
                <section
                    id="features"
                    className="bg-white py-16 md:py-24 px-6 scroll-mt-28"
                >

                    <h2 className="text-2xl md:text-5xl font-bold text-center mb-16">
                        Smart Payment Flow
                    </h2>

                    <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-10">

                        {abhiservices.map((service, index) => (

                            <div
                                key={index}
                                className="bg-blue-600 rounded-2xl md:rounded-[40px] shadow-lg p-8 md:p-12 text-center transform hover:scale-105 transition-transform duration-300"
                            >

                                <img
                                    src={service.icon}
                                    alt={service.title}
                                    className="w-16 h-16 md:w-20 md:h-20 mx-auto mb-6"
                                />

                                <h3 className="text-xl md:text-3xl text-white font-bold mb-4">
                                    {service.title}
                                </h3>

                                <p className="text-gray-600">
                                    {service.desc}
                                </p>

                            </div>

                        ))}

                    </div>

                </section >

                {/* PARTNER */}
                <section
                    id="partnerwithus"
                    className="bg-gray-50 py-16 md:py-24 px-6 scroll-mt-28"
                >

                    {/* Heading */}
                    <h2 className="text-2xl md:text-5xl font-bold text-center text-black mb-24">
                        Our Partners
                    </h2 >

                    {/* Cards */}
                    < div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16 md:gap-12 pt-8" >

                        {
                            growData.map((item, index) => (
                                <div
                                    key={index}
                                    className="
              relative
              bg-blue-600
              rounded-[20px] md:rounded-[24px]
              pt-16
              px-6
              pb-8
              text-center
              shadow-md
              hover:shadow-xl
              hover:-translate-y-2
              transition-all
              duration-300
            "
                                >

                                    {/* Floating Icon */}
                                    <div className="absolute -top-10 left-1/2 -translate-x-1/2">

                                        <div className="w-20 h-20 rounded-full bg-white shadow-lg flex items-center justify-center">

                                            <img
                                                src={item.icon}
                                                alt={item.title}
                                                className="w-14 h-14 object-contain"
                                            />

                                        </div>

                                    </div>

                                    {/* Title */}
                                    <h3 className="text-xl md:text-3xl font-bold text-white mb-6">
                                        {item.title}
                                    </h3>

                                    {/* Description */}
                                    <p className="text-black text-sm md:text-lg leading-relaxed">
                                        {item.desc}
                                    </p>

                                </div>
                            ))
                        }

                    </div >

                </section >

                {/* CONTACT */}
                <section
                    id="contactus"
                    className="w-full bg-blue-600 py-16 md:py-24 px-6 scroll-mt-28"
                >

                    <h2 className="text-2xl md:text-5xl font-bold text-center text-white mb-16">
                        Contact Us
                    </h2>

                    <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">

                        {contactData.map((item, index) => (

                            <div
                                key={index}
                                className="bg-[#efefef] rounded-2xl md:rounded-3xl p-6 md:p-8"
                            >

                                <div className="flex items-center gap-4 mb-6">

                                    <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-blue-400 flex items-center justify-center">
                                        {item.icon}
                                    </div>

                                    <h3 className="text-xl md:text-3xl font-bold">
                                        {item.title}
                                    </h3>

                                </div>

                                {item.details.map((detail, i) => (

                                    <p
                                        key={i}
                                        className="text-sm md:text-lg text-gray-700 mb-2"
                                    >
                                        {detail}
                                    </p>

                                ))}

                            </div>

                        ))}

                    </div>

                </section >

            </main>

            <footer className="w-full bg-[#1f1a1a] text-white py-12 px-6">

                {/* Main Grid */}
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

                    {/* Head Office */}
                    <div>

                        <h2 className="text-xl md:text-2xl font-bold mb-4">
                            Head Office :
                        </h2>

                        <p className="text-sm md:text-lg leading-relaxed md:leading-8 text-gray-200">
                            Abhi One Pay Suvidha Pvt. Ltd.
                            <br />
                            Kesar Nagar Rampura Road Muhana Mandi Road , Sanganer
                            <br />
                            Distt:- Jaipur
                            <br />
                            Pin Code : 302029
                            <br />
                            Rajasthan
                        </p>

                    </div>

                    {/* Corporate Office */}
                    <div>

                        <h2 className="text-xl md:text-2xl font-bold mb-4">
                            Corporate Office :
                        </h2>

                        <p className="text-sm md:text-lg leading-relaxed md:leading-8 text-gray-200">
                            Abhi One Pay Suvidha Pvt. Ltd.
                            <br />
                            Muhana Mandi Gate No. 1 , Muhana Road , sanganer
                            <br />
                            Dist :- Jaipur
                            <br />
                            Pin Code : 302029
                            <br />
                            Rajasthan
                        </p>

                    </div>

                    {/* Policies */}
                    <div>

                        <h2 className="text-xl md:text-2xl font-bold mb-4">
                            Policies:
                        </h2>

                        <ul className="space-y-3 text-sm md:text-lg text-gray-200">

                            <li className="hover:text-blue-400 cursor-pointer transition">
                                Privacy Policy
                            </li>

                            <li className="hover:text-blue-400 cursor-pointer transition">
                                Refund Policy
                            </li>

                            <li className="hover:text-blue-400 cursor-pointer transition">
                                Terms & Conditions
                            </li>

                            <li className="hover:text-blue-400 cursor-pointer transition">
                                Shipping Policy
                            </li>

                            <li className="hover:text-blue-400 cursor-pointer transition">
                                Grievance Redressal Policy
                            </li>

                        </ul>

                    </div>

                    {/* Compliance */}
                    <div>

                        <h2 className="text-xl md:text-2xl font-bold mb-4">
                            Compliance:
                        </h2>

                        <ul className="space-y-3 text-sm md:text-lg text-gray-200">

                            <li className="hover:text-blue-400 cursor-pointer transition">
                                AML & Compliance Policy
                            </li>

                            <li className="hover:text-blue-400 cursor-pointer transition">
                                BC Agent Oversight Policy
                            </li>

                            <li className="hover:text-blue-400 cursor-pointer transition">
                                Information Security Policy
                            </li>

                        </ul>

                    </div>

                </div>

                {/* Bottom */}
                <div className="mt-10 pt-6 text-center border-t border-gray-700">

                    <p className="text-base text-gray-400">
                        Copyright © 2026 AbhiSuvidhaa. All rights reserved.
                    </p>

                </div>

            </footer>

        </div >
    );
}