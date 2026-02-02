"use client";

import { useState } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Filter, Calendar, Download, X, ZoomIn, ZoomOut, Maximize } from "lucide-react";

// --- Data Structure ---
// In a real app, this would likely come from a database or CMS.
const galleryData = [
    {
        id: "gew",
        title: "Global Entrepreneurship Week (GEW)",
        hasYears: true,
        years: ["2025", "2023", "2022"],
        images: {
            "2025": [
                { src: "/assets/Global Entreprenurship Wekk/2025/Global Entrepreneurship Week.jpg", alt: "GEW 2025 - 1" },
                { src: "/assets/Global Entreprenurship Wekk/2025/Global Entrepreneurship Week2.jpg", alt: "GEW 2025 - 2" },
                { src: "/assets/Global Entreprenurship Wekk/2025/Global Entrepreneurship Week3.jpg", alt: "GEW 2025 - 3" },
                { src: "/assets/Global Entreprenurship Wekk/2025/Global Entrepreneurship Week4.jpg", alt: "GEW 2025 - 4" },
                { src: "/assets/Global Entreprenurship Wekk/2025/Global Entrepreneurship Week5.jpg", alt: "GEW 2025 - 5" },
                { src: "/assets/Global Entreprenurship Wekk/2025/Global Entrepreneurship Week6.jpg", alt: "GEW 2025 - 6" },
                { src: "/assets/Global Entreprenurship Wekk/2025/Global Entrepreneurship Week7.jpg", alt: "GEW 2025 - 7" },
                { src: "/assets/Global Entreprenurship Wekk/2025/Global Entrepreneurship Week8.jpg", alt: "GEW 2025 - 8" },
            ],
            "2023": [
                { src: "/assets/Global Entreprenurship Wekk/2023/Global Entrepreneurs Week 20231.jpg", alt: "GEW 2023 - 1" },
                { src: "/assets/Global Entreprenurship Wekk/2023/Global Entrepreneurs Week 20232.jpg", alt: "GEW 2023 - 2" },
                { src: "/assets/Global Entreprenurship Wekk/2023/Global Entrepreneurs Week 20233.jpg", alt: "GEW 2023 - 3" },
                { src: "/assets/Global Entreprenurship Wekk/2023/Global Entrepreneurs Week 20234.jpg", alt: "GEW 2023 - 4" },
                { src: "/assets/Global Entreprenurship Wekk/2023/Global Entrepreneurs Week 20235.jpg", alt: "GEW 2023 - 5" },
                { src: "/assets/Global Entreprenurship Wekk/2023/Global Entrepreneurs Week 20236.jpg", alt: "GEW 2023 - 6" },
                { src: "/assets/Global Entreprenurship Wekk/2023/Global Entrepreneurs Week 20237.jpg", alt: "GEW 2023 - 7" },
                { src: "/assets/Global Entreprenurship Wekk/2023/Global Entrepreneurs Week 20238.jpg", alt: "GEW 2023 - 8" },
                { src: "/assets/Global Entreprenurship Wekk/2023/Global Entrepreneurs Week 20239.jpg", alt: "GEW 2023 - 9" },
                { src: "/assets/Global Entreprenurship Wekk/2023/Global Entrepreneurs Week 202310.jpg", alt: "GEW 2023 - 10" },
            ],
            "2022": [
                { src: "/assets/Global Entreprenurship Wekk/2022/Global Entreprenurship Week.jpg", alt: "GEW 2022 - 1" },
                { src: "/assets/Global Entreprenurship Wekk/2022/Global Entreprenurship Week2.jpg", alt: "GEW 2022 - 2" },
                { src: "/assets/Global Entreprenurship Wekk/2022/Global Entreprenurship Week3.jpg", alt: "GEW 2022 - 3" },
                { src: "/assets/Global Entreprenurship Wekk/2022/Global Entreprenurship Week4.jpg", alt: "GEW 2022 - 4" },
                { src: "/assets/Global Entreprenurship Wekk/2022/Global Entreprenurship Week7.jpg", alt: "GEW 2022 - 5" },
                { src: "/assets/Global Entreprenurship Wekk/2022/Global Entreprenurship Week9.jpg", alt: "GEW 2022 - 6" },
                { src: "/assets/Global Entreprenurship Wekk/2022/Global Entreprenurship Week11.jpg", alt: "GEW 2022 - 7" },
                { src: "/assets/Global Entreprenurship Wekk/2022/Global Entreprenurship Week14.jpg", alt: "GEW 2022 - 8" },
                { src: "/assets/Global Entreprenurship Wekk/2022/Global Entreprenurship Week21.jpg", alt: "GEW 2022 - 9" },
                { src: "/assets/Global Entreprenurship Wekk/2022/Global Entreprenurship Week23.jpg", alt: "GEW 2022 - 10" },
                { src: "/assets/Global Entreprenurship Wekk/2022/Global Entreprenurship Week214.jpg", alt: "GEW 2022 - 11" },
                { src: "/assets/Global Entreprenurship Wekk/2022/Global Entreprenurship Week24.jpg", alt: "GEW 2022 - 12" },
                { src: "/assets/Global Entreprenurship Wekk/2022/Global Entreprenurship Week242.jpg", alt: "GEW 2022 - 13" },
                { src: "/assets/Global Entreprenurship Wekk/2022/Global Entreprenurship Week244.jpg", alt: "GEW 2022 - 14" },
                { src: "/assets/Global Entreprenurship Wekk/2022/Global Entreprenurship Week247.jpg", alt: "GEW 2022 - 15" },
                { src: "/assets/Global Entreprenurship Wekk/2022/Global Entreprenurship Week274.jpg", alt: "GEW 2022 - 16" },
                { src: "/assets/Global Entreprenurship Wekk/2022/Global Entreprenurship Week45.jpg", alt: "GEW 2022 - 17" },
            ]
        }
    },
    {
        id: "gala",
        title: "Entrepreneurs' Gala Night",
        images: [
            { src: "/assets/𝐆𝐚𝐥𝐚 𝐍𝐢𝐠𝐡𝐭/𝐀 𝐆𝐥𝐢𝐦𝐩𝐬𝐞 𝐨𝐟 𝐄𝐧𝐭𝐫𝐞𝐩𝐫𝐞𝐧𝐞𝐮𝐫𝐬’ 𝐆𝐚𝐥𝐚 𝐍𝐢𝐠𝐡𝐭 𝟐𝟎𝟐𝟓.jpg", alt: "Gala Night Highlights" },
            { src: "/assets/𝐆𝐚𝐥𝐚 𝐍𝐢𝐠𝐡𝐭/𝐀 𝐆𝐥𝐢𝐦𝐩𝐬𝐞 𝐨𝐟 𝐄𝐧𝐭𝐫𝐞𝐩𝐫𝐞𝐧𝐞𝐮𝐫𝐬’ 𝐆𝐚𝐥𝐚 𝐍𝐢𝐠𝐡𝐭 𝟐𝟎𝟐𝟓1.jpg", alt: "Gala Night 1" },
            { src: "/assets/𝐆𝐚𝐥𝐚 𝐍𝐢𝐠𝐡𝐭/𝐀 𝐆𝐥𝐢𝐦𝐩𝐬𝐞 𝐨𝐟 𝐄𝐧𝐭𝐫𝐞𝐩𝐫𝐞𝐧𝐞𝐮𝐫𝐬’ 𝐆𝐚𝐥𝐚 𝐍𝐢𝐠𝐡𝐭 𝟐𝟎𝟐𝟓2.jpg", alt: "Gala Night 2" },
            { src: "/assets/𝐆𝐚𝐥𝐚 𝐍𝐢𝐠𝐡𝐭/𝐀 𝐆𝐥𝐢𝐦𝐩𝐬𝐞 𝐨𝐟 𝐄𝐧𝐭𝐫𝐞𝐩𝐫𝐞𝐧𝐞𝐮𝐫𝐬’ 𝐆𝐚𝐥𝐚 𝐍𝐢𝐠𝐡𝐭 𝟐𝟎𝟐𝟓3.jpg", alt: "Gala Night 3" },
            { src: "/assets/𝐆𝐚𝐥𝐚 𝐍𝐢𝐠𝐡𝐭/𝐀 𝐆𝐥𝐢𝐦𝐩𝐬𝐞 𝐨𝐟 𝐄𝐧𝐭𝐫𝐞𝐩𝐫𝐞𝐧𝐞𝐮𝐫𝐬’ 𝐆𝐚𝐥𝐚 𝐍𝐢𝐠𝐡𝐭 𝟐𝟎𝟐𝟓4.jpg", alt: "Gala Night 4" },
            { src: "/assets/𝐆𝐚𝐥𝐚 𝐍𝐢𝐠𝐡𝐭/𝐀 𝐆𝐥𝐢𝐦𝐩𝐬𝐞 𝐨𝐟 𝐄𝐧𝐭𝐫𝐞𝐩𝐫𝐞𝐧𝐞𝐮𝐫𝐬’ 𝐆𝐚𝐥𝐚 𝐍𝐢𝐠𝐡𝐭 𝟐𝟎𝟐𝟓5.jpg", alt: "Gala Night 5" },
            { src: "/assets/𝐆𝐚𝐥𝐚 𝐍𝐢𝐠𝐡𝐭/𝐀 𝐆𝐥𝐢𝐦𝐩𝐬𝐞 𝐨𝐟 𝐄𝐧𝐭𝐫𝐞𝐩𝐫𝐞𝐧𝐞𝐮𝐫𝐬’ 𝐆𝐚𝐥𝐚 𝐍𝐢𝐠𝐡𝐭 𝟐𝟎𝟐𝟓56.jpg", alt: "Gala Night 6" },
            { src: "/assets/𝐆𝐚𝐥𝐚 𝐍𝐢𝐠𝐡𝐭/𝐀 𝐆𝐥𝐢𝐦𝐩𝐬𝐞 𝐨𝐟 𝐄𝐧𝐭𝐫𝐞𝐩𝐫𝐞𝐧𝐞𝐮𝐫𝐬’ 𝐆𝐚𝐥𝐚 𝐍𝐢𝐠𝐡𝐭 𝟐𝟎𝟐𝟓7.jpg", alt: "Gala Night 7" },
            { src: "/assets/𝐆𝐚𝐥𝐚 𝐍𝐢𝐠𝐡𝐭/𝐀 𝐆𝐥𝐢𝐦𝐩𝐬𝐞 𝐨𝐟 𝐄𝐧𝐭𝐫𝐞𝐩𝐫𝐞𝐧𝐞𝐮𝐫𝐬’ 𝐆𝐚𝐥𝐚 𝐍𝐢𝐠𝐡𝐭 𝟐𝟎𝟐𝟓77.jpg", alt: "Gala Night 8" },
            { src: "/assets/𝐆𝐚𝐥𝐚 𝐍𝐢𝐠𝐡𝐭/𝐀 𝐆𝐥𝐢𝐦𝐩𝐬𝐞 𝐨𝐟 𝐄𝐧𝐭𝐫𝐞𝐩𝐫𝐞𝐧𝐞𝐮𝐫𝐬’ 𝐆𝐚𝐥𝐚 𝐍𝐢𝐠𝐡𝐭 𝟐𝟎𝟐𝟓777.jpg", alt: "Gala Night 9" },
            { src: "/assets/𝐆𝐚𝐥𝐚 𝐍𝐢𝐠𝐡𝐭/𝐀 𝐆𝐥𝐢𝐦𝐩𝐬𝐞 𝐨𝐟 𝐄𝐧𝐭𝐫𝐞𝐩𝐫𝐞𝐧𝐞𝐮𝐫𝐬’ 𝐆𝐚𝐥𝐚 𝐍𝐢𝐠𝐡𝐭 𝟐𝟎𝟐𝟓8.jpg", alt: "Gala Night 10" },
            { src: "/assets/𝐆𝐚𝐥𝐚 𝐍𝐢𝐠𝐡𝐭/𝐀 𝐆𝐥𝐢𝐦𝐩𝐬𝐞 𝐨𝐟 𝐄𝐧𝐭𝐫𝐞𝐩𝐫𝐞𝐧𝐞𝐮𝐫𝐬’ 𝐆𝐚𝐥𝐚 𝐍𝐢𝐠𝐡𝐭 𝟐𝟎𝟐𝟓9.jpg", alt: "Gala Night 11" },
            { src: "/assets/𝐆𝐚𝐥𝐚 𝐍𝐢𝐠𝐡𝐭/𝐀 𝐆𝐥𝐢𝐦𝐩𝐬𝐞 𝐨𝐟 𝐄𝐧𝐭𝐫𝐞𝐩𝐫𝐞𝐧𝐞𝐮𝐫𝐬’ 𝐆𝐚𝐥𝐚 𝐍𝐢𝐠𝐡𝐭 𝟐𝟎𝟐𝟓98.jpg", alt: "Gala Night 12" },
            { src: "/assets/𝐆𝐚𝐥𝐚 𝐍𝐢𝐠𝐡𝐭/𝐀 𝐆𝐥𝐢𝐦𝐩𝐬𝐞 𝐨𝐟 𝐄𝐧𝐭𝐫𝐞𝐩𝐫𝐞𝐧𝐞𝐮𝐫𝐬’ 𝐆𝐚𝐥𝐚 𝐍𝐢𝐠𝐡𝐭 𝟐𝟎𝟐𝟓11.jpg", alt: "Gala Night 13" },
            { src: "/assets/𝐆𝐚𝐥𝐚 𝐍𝐢𝐠𝐡𝐭/𝐀 𝐆𝐥𝐢𝐦𝐩𝐬𝐞 𝐨𝐟 𝐄𝐧𝐭𝐫𝐞𝐩𝐫𝐞𝐧𝐞𝐮𝐫𝐬’ 𝐆𝐚𝐥𝐚 𝐍𝐢𝐠𝐡𝐭 𝟐𝟎𝟐𝟓12.jpg", alt: "Gala Night 14" },
            { src: "/assets/𝐆𝐚𝐥𝐚 𝐍𝐢𝐠𝐡𝐭/𝐀 𝐆𝐥𝐢𝐦𝐩𝐬𝐞 𝐨𝐟 𝐄𝐧𝐭𝐫𝐞𝐩𝐫𝐞𝐧𝐞𝐮𝐫𝐬’ 𝐆𝐚𝐥𝐚 𝐍𝐢𝐠𝐡𝐭 𝟐𝟎𝟐𝟓13.jpg", alt: "Gala Night 15" },
            { src: "/assets/𝐆𝐚𝐥𝐚 𝐍𝐢𝐠𝐡𝐭/𝐀 𝐆𝐥𝐢𝐦𝐩𝐬𝐞 𝐨𝐟 𝐄𝐧𝐭𝐫𝐞𝐩𝐫𝐞𝐧𝐞𝐮𝐫𝐬’ 𝐆𝐚𝐥𝐚 𝐍𝐢𝐠𝐡𝐭 𝟐𝟎𝟐𝟓16.jpg", alt: "Gala Night 16" },
            { src: "/assets/𝐆𝐚𝐥𝐚 𝐍𝐢𝐠𝐡𝐭/𝐀 𝐆𝐥𝐢𝐦𝐩𝐬𝐞 𝐨𝐟 𝐄𝐧𝐭𝐫𝐞𝐩𝐫𝐞𝐧𝐞𝐮𝐫𝐬’ 𝐆𝐚𝐥𝐚 𝐍𝐢𝐠𝐡𝐭 𝟐𝟎𝟐𝟓18.jpg", alt: "Gala Night 17" },
            { src: "/assets/𝐆𝐚𝐥𝐚 𝐍𝐢𝐠𝐡𝐭/𝐀 𝐆𝐥𝐢𝐦𝐩𝐬𝐞 𝐨𝐟 𝐄𝐧𝐭𝐫𝐞𝐩𝐫𝐞𝐧𝐞𝐮𝐫𝐬’ 𝐆𝐚𝐥𝐚 𝐍𝐢𝐠𝐡𝐭 𝟐𝟎𝟐𝟓188.jpg", alt: "Gala Night 18" },
        ],
    },
    {
        id: "oitijjer-haat",
        title: "ঐতিহ্যের হাট (Oitijjer Haat)",
        hasYears: true,
        years: ["2022"],
        yearInfo: {
            "2022": {
                title: "2022 #ঐতিহ্যের_হাট_ব্রান্ডিং_বাংলাদেশ",
                content: [
                    "🔸প্রতিটি জেলার বিখ্যাত সব পণ্যের পসরা সাজিয়ে বসেছিল \"ঐতিহ্যের হাট\"।",
                    "🔸এ ধরনের আয়োজন শিক্ষার্থীদের শুধু দেশপ্রেমে উদ্বুদ্ধ করে না, উদ্যোক্তা হতেও অনুপ্রাণিক করে।"
                ]
            }
        },
        images: {
            "2022": [
                { src: "/assets/Oitijjer_Haat_2022/oh_22_1.jpg", alt: "Oitijjer Haat 22 - 1" },
                { src: "/assets/Oitijjer_Haat_2022/oh_22_2.jpg", alt: "Oitijjer Haat 22 - 2" },
                { src: "/assets/Oitijjer_Haat_2022/oh_22_3.jpg", alt: "Oitijjer Haat 22 - 3" },
                { src: "/assets/Oitijjer_Haat_2022/oh_22_4.jpg", alt: "Oitijjer Haat 22 - 4" },
                { src: "/assets/Oitijjer_Haat_2022/oh_22_5.jpg", alt: "Oitijjer Haat 22 - 5" },
                { src: "/assets/Oitijjer_Haat_2022/oh_22_6.jpg", alt: "Oitijjer Haat 22 - 6" },
                { src: "/assets/Oitijjer_Haat_2022/oh_22_7.jpg", alt: "Oitijjer Haat 22 - 7" },
                { src: "/assets/Oitijjer_Haat_2022/oh_22_8.jpg", alt: "Oitijjer Haat 22 - 8" },
                { src: "/assets/Oitijjer_Haat_2022/oh_22_9.jpg", alt: "Oitijjer Haat 22 - 9" },
            ],
        },
    },
    {
        id: "events",
        title: "Training & Workshops",
        images: [
            { src: "/assets/Investment Rising 101/Investment Rising 1011.jpg", alt: "Investment Rising 101 - 1" },
            { src: "/assets/Investment Rising 101/Investment Rising 1012.jpg", alt: "Investment Rising 101 - 2" },
            { src: "/assets/Investment Rising 101/Investment Rising 1013.jpg", alt: "Investment Rising 101 - 3" },
            { src: "/assets/Investment Rising 101/Investment Rising 1014.jpg", alt: "Investment Rising 101 - 4" },
            { src: "/assets/Investment Rising 101/Investment Rising 1015.jpg", alt: "Investment Rising 101 - 5" },
            { src: "/assets/Investment Rising 101/Investment Rising 1016.jpg", alt: "Investment Rising 101 - 6" },
            { src: "/assets/Investment Rising 101/Investment Rising 1017.jpg", alt: "Investment Rising 101 - 7" },
            { src: "/assets/Investment Rising 101/Investment Rising 1018.jpg", alt: "Investment Rising 101 - 8" },
            { src: "/assets/Investment Rising 101/Investment Rising 1019.jpg", alt: "Investment Rising 101 - 9" },
            { src: "/assets/Youth Mental Health & Family Wellbein/Youth Mental Health & Family Wellbein.jpg", alt: "Mental Health - 1" },
            { src: "/assets/Youth Mental Health & Family Wellbein/Youth Mental Health & Family Wellbein1.jpg", alt: "Mental Health - 2" },
            { src: "/assets/Youth Mental Health & Family Wellbein/Youth Mental Health & Family Wellbein4.jpg", alt: "Mental Health - 3" },
            { src: "/assets/Youth Mental Health & Family Wellbein/Youth Mental Health & Family Wellbeina.jpg", alt: "Mental Health - 4" },
            { src: "/assets/Youth Mental Health & Family Wellbein/Youth Mental Health & Family Wellbeinaaa.jpg", alt: "Mental Health - 5" },
            { src: "/assets/Breakfast Fair 2022 and Metup/Breakfast Fair1.jpg", alt: "Breakfast Fair - 1" },
            { src: "/assets/Breakfast Fair 2022 and Metup/Breakfast Fair2.jpg", alt: "Breakfast Fair - 2" },
            { src: "/assets/Breakfast Fair 2022 and Metup/Breakfast Fair3.jpg", alt: "Breakfast Fair - 3" },
            { src: "/assets/Breakfast Fair 2022 and Metup/Breakfast Fair5.jpg", alt: "Breakfast Fair - 4" },
            { src: "/assets/Breakfast Fair 2022 and Metup/Breakfast Fair6.jpg", alt: "Breakfast Fair - 5" },
            { src: "/assets/Breakfast Fair 2022 and Metup/Breakfast Fair7.jpg", alt: "Breakfast Fair - 6" },
            { src: "/assets/Breakfast Fair 2022 and Metup/Breakfast Fair8.jpg", alt: "Breakfast Fair - 7" },
            { src: "/assets/Breakfast Fair 2022 and Metup/Breakfast Fair 8.jpg", alt: "Breakfast Fair - 8" },
            { src: "/assets/metup/metup1.jpg", alt: "Member Meetup - 1" },
            { src: "/assets/metup/metup2.jpg", alt: "Member Meetup - 2" },
            { src: "/assets/metup/metup3.jpg", alt: "Member Meetup - 3" },
            { src: "/assets/metup/metup4.jpg", alt: "Member Meetup - 4" },
            { src: "/assets/metup/metup5.jpg", alt: "Member Meetup - 5" },
        ]
    }
];

export default function GalleryPage() {
    const [activeCategory, setActiveCategory] = useState(galleryData[0].id);
    const [activeYear, setActiveYear] = useState("2025");
    const [selectedImage, setSelectedImage] = useState(null);
    const [zoomLevel, setZoomLevel] = useState(1);

    // Get current category object
    const currentCategory = galleryData.find(c => c.id === activeCategory);

    // Get images to display
    const displayImages = currentCategory.hasYears
        ? currentCategory.images[activeYear] || []
        : currentCategory.images;

    // Get info to display
    const currentInfo = currentCategory.hasYears
        ? currentCategory.yearInfo?.[activeYear]
        : currentCategory.info;

    const handleDownload = (e, img) => {
        e.stopPropagation();
        const link = document.createElement('a');
        link.href = img.src;
        link.download = img.alt || 'downloaded-image';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleZoomIn = (e) => {
        e.stopPropagation();
        setZoomLevel(prev => Math.min(prev + 0.5, 3));
    };

    const handleZoomOut = (e) => {
        e.stopPropagation();
        setZoomLevel(prev => Math.max(prev - 0.5, 1));
    };

    return (
        <PageLayout>
            <div className="min-h-screen bg-white">
                {/* Hero Section with Video Background */}
                <div className="relative h-[65vh] w-full overflow-hidden flex items-center justify-center">
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="absolute inset-0 w-full h-full object-cover scale-105" // Slight scale to avoid edge artifacts
                    >
                        <source src="/assets/gs.mp4" type="video/mp4" />
                    </video>

                    {/* Multi-layered Overlay for Depth */}
                    <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-white/10"></div>
                    <div className="absolute inset-0 bg-black/20"></div>

                    {/* Bottom Smooth Fade to White */}
                    <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent"></div>

                    {/* Header Content */}
                    <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 1 }}
                            className="inline-block px-4 py-1.5 rounded-full border border-white/20 bg-white/10 backdrop-blur-md text-white/90 text-sm font-medium mb-6"
                        >
                            Visual Journey of DEC
                        </motion.div>
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="text-5xl md:text-8xl font-black text-white mb-6 tracking-tight drop-shadow-2xl"
                        >
                            Club <span className="text-primary italic">Gallery</span>
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2, duration: 0.8 }}
                            className="text-lg md:text-2xl text-slate-100 max-w-2xl mx-auto leading-relaxed font-light drop-shadow-lg"
                        >
                            Explore the vibrant moments, workshops, and grand events that define the <span className="font-semibold text-white underline decoration-primary/50 underline-offset-8">Daffodil Entrepreneurs Club</span> journey.
                        </motion.p>
                    </div>
                </div>

                <div className="container mx-auto px-4 py-16">

                    {/* Category Filter Tabs */}
                    <div className="flex flex-wrap justify-center gap-4 mb-10">
                        {galleryData.map((category) => (
                            <button
                                key={category.id}
                                onClick={() => setActiveCategory(category.id)}
                                className={`
                                    px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 flex items-center gap-2
                                    ${activeCategory === category.id
                                        ? "bg-primary text-white shadow-lg shadow-orange-500/20 scale-105"
                                        : "bg-white text-slate-600 hover:bg-white/80 hover:shadow-md border border-slate-200"}
                                `}
                            >
                                {activeCategory === category.id && <Filter className="w-4 h-4" />}
                                {category.title}
                            </button>
                        ))}
                    </div>

                    {/* Year Filter (Only if active category has years) */}
                    <AnimatePresence mode="wait">
                        {currentCategory.hasYears && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                className="flex justify-center flex-wrap gap-2 mb-12"
                            >
                                {currentCategory.years.map((year) => (
                                    <button
                                        key={year}
                                        onClick={() => setActiveYear(year)}
                                        className={`
                                            px-4 py-1.5 rounded-lg text-sm font-medium transition-colors border flex items-center gap-1.5
                                            ${activeYear === year
                                                ? "bg-slate-800 text-white border-slate-800"
                                                : "bg-white text-slate-500 border-slate-200 hover:border-slate-300"}
                                        `}
                                    >
                                        <Calendar className="w-3 h-3" />
                                        {year}
                                    </button>
                                ))}
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Scrolling Headline / News Ticker */}
                    <AnimatePresence mode="wait">
                        {currentInfo && (
                            <motion.div
                                key={`${activeCategory}-${activeYear}-ticker`}
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                className="w-full bg-slate-900 border-y border-slate-800 mb-12 overflow-hidden py-3 rounded-lg shadow-md"
                            >
                                <div className="flex whitespace-nowrap">
                                    {/* Duplicate content to create seamless loop effect */}
                                    <motion.div
                                        className="flex gap-12 items-center text-white"
                                        animate={{ x: [0, -1000] }}
                                        transition={{
                                            repeat: Infinity,
                                            duration: 25,
                                            ease: "linear"
                                        }}
                                    >
                                        {[...Array(2)].map((_, i) => (
                                            <div key={i} className="flex items-center gap-12">
                                                <span className="font-bold text-orange-400 text-lg uppercase tracking-wider px-4 border-l-4 border-orange-500">
                                                    {currentInfo.title}
                                                </span>
                                                {currentInfo.content.map((text, idx) => (
                                                    <span key={idx} className="text-slate-300 text-base font-medium flex items-center gap-2">
                                                        <span className="w-1.5 h-1.5 rounded-full bg-orange-500/50"></span>
                                                        {text}
                                                    </span>
                                                ))}
                                            </div>
                                        ))}
                                    </motion.div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Gallery Grid */}
                    <motion.div
                        key={`${activeCategory}-${activeYear}`} // Force re-render on change
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
                    >
                        {displayImages.length > 0 ? (
                            displayImages.map((img, i) => (
                                <div
                                    key={i}
                                    onClick={() => { setSelectedImage(img); setZoomLevel(1); }}
                                    className="group relative aspect-square bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-slate-100 cursor-pointer"
                                >
                                    <Image
                                        src={img.src}
                                        alt={img.alt}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    {/* Hover Overlay */}
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                                        <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 flex justify-between items-end w-full">
                                            <p className="text-white font-medium text-sm truncate max-w-[80%]">
                                                {img.alt}
                                            </p>
                                            <button
                                                onClick={(e) => handleDownload(e, img)}
                                                className="bg-white/20 hover:bg-white/40 text-white p-2 rounded-full backdrop-blur-sm transition-colors"
                                            >
                                                <Download className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="col-span-full py-20 text-center text-slate-400">
                                <div className="text-5xl mb-4">📷</div>
                                <p>No images found for this category yet.</p>
                            </div>
                        )}
                    </motion.div>
                </div>

                {/* Lightbox / Zoom Modal */}
                <AnimatePresence>
                    {selectedImage && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedImage(null)}
                            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm p-4"
                        >
                            {/* Toolbar */}
                            <div
                                onClick={(e) => e.stopPropagation()}
                                className="absolute top-4 right-4 flex items-center gap-3 z-50"
                            >
                                <button
                                    onClick={(e) => handleZoomOut(e)}
                                    className="bg-white/10 hover:bg-white/20 text-white p-3 rounded-full backdrop-blur-md transition-colors"
                                    title="Zoom Out"
                                >
                                    <ZoomOut className="w-5 h-5" />
                                </button>
                                <button
                                    onClick={(e) => handleZoomIn(e)}
                                    className="bg-white/10 hover:bg-white/20 text-white p-3 rounded-full backdrop-blur-md transition-colors"
                                    title="Zoom In"
                                >
                                    <ZoomIn className="w-5 h-5" />
                                </button>
                                <button
                                    onClick={(e) => handleDownload(e, selectedImage)}
                                    className="bg-white/10 hover:bg-white/20 text-white p-3 rounded-full backdrop-blur-md transition-colors"
                                    title="Download"
                                >
                                    <Download className="w-5 h-5" />
                                </button>
                                <button
                                    onClick={() => setSelectedImage(null)}
                                    className="bg-white/10 hover:bg-red-500/80 text-white p-3 rounded-full backdrop-blur-md transition-colors"
                                    title="Close"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            {/* Image Container */}
                            <div
                                className="relative w-full h-full flex items-center justify-center overflow-hidden"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <motion.div
                                    animate={{ scale: zoomLevel }}
                                    drag
                                    dragConstraints={{ left: -500, right: 500, top: -500, bottom: 500 }}
                                    className="relative w-full h-full max-w-[90vw] max-h-[90vh] flex items-center justify-center cursor-grab active:cursor-grabbing"
                                >
                                    {/* Using standard img for easier direct sizing/zoom behavior than next/image in this context */}
                                    <img
                                        src={selectedImage.src}
                                        alt={selectedImage.alt}
                                        className="max-h-full max-w-full object-contain rounded-lg shadow-2xl"
                                        draggable="false"
                                    />
                                </motion.div>
                            </div>

                            {/* Caption */}
                            <div className="absolute bottom-6 left-0 right-0 text-center pointer-events-none">
                                <p className="text-white/80 text-lg font-medium px-4">{selectedImage.alt}</p>
                            </div>

                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </PageLayout>
    );
}
