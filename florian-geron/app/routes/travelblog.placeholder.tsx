import type { MetaFunction } from "@remix-run/node";
import { ogImage, pageMeta } from "~/lib/meta";
import { useState, useEffect } from "react";
import { Link } from "@remix-run/react";

import { MapIcon, MapPinIcon, GlobeAltIcon, CurrencyDollarIcon, ClockIcon, CalendarIcon } from "@heroicons/react/24/outline";

import AnimatedWave from "~/components/AnimatedWave";
import Photo from "~/components/Photo";
import PhotoCarousel, { type CarouselPhoto } from "~/components/PhotoCarousel";
import CollapsibleReview from '../components/ui/CollapsibleReview';
import HotelReview from '../components/ui/HotelReview';

/*
 * TEMPLATE FOR A NEW TRAVEL POST
 * 1. Copy this file to travelblog.<trip>.tsx and add the trip to app/data/trips.ts.
 * 2. Convert the photos: put them in originals/travel/<trip>/ and run
 *    python3 scripts/optimize_images.py. Refer to a photo by its path without
 *    extension, e.g. "travel/laos/luangprabang/Phousi1".
 *    Timelapses: put them in the same folder and run python3 scripts/optimize_videos.py.
 * 3. Set the link preview below, then run python3 scripts/make_og_images.py.
 */

// Title, description and the preview shown when the link is shared (WhatsApp, LinkedIn, ...).
// For a real post, reuse the text from trips.ts:
//   description: trips.find((t) => t.id === "<trip>")!.content,
export const meta: MetaFunction = (args) =>
  pageMeta(args, {
    title: "Destination Travel Blog",
    description: "Travel blog about destination.",
    image: ogImage("travel/laos/Laos"),
  });

// One list per carousel. `caption` is shown under the photo and used as its
// description; `full` (optional) opens a different photo when clicked.
const destination1Photos: CarouselPhoto[] = [
    { src: "travel/laos/luangprabang/Phousi1", caption: "Caption for photo 1" },
    { src: "travel/laos/luangprabang/Phousi2", caption: "Caption for photo 2" },
    { src: "travel/laos/luangprabang/Phousi3", caption: "Caption for photo 3" },
    { src: "travel/laos/luangprabang/LPTemple1", caption: "Caption for photo 4" },
];

// Cards: a cropped photo with a title and a short text, e.g. the people on the trip.
const crewPhotos: CarouselPhoto[] = [
    { src: "travel/laos/luangprabang/KuangSi1", title: "Person 1", text: "One line about this person." },
    { src: "travel/laos/luangprabang/KuangSi2", title: "Person 2", text: "One line about this person." },
    { src: "travel/laos/vangvieng/Doggo1", title: "Person 3", text: "One line about this person." },
];

export default function Destination() {
    // configurable font size class for paragraph content (Tailwind)
    // Start with the default so the server and browser render the same HTML,
    // then apply the saved size after hydration.
    const [fontSizeClass, setFontSizeClass] = useState<string>('text-base');
    useEffect(() => {
        try {
            const saved = localStorage.getItem('travelblog-font-size');
            if (saved) setFontSizeClass(saved);
        } catch (e) {
            // ignore
        }
    }, []);
    useEffect(() => {
        try {
            localStorage.setItem('travelblog-font-size', fontSizeClass);
        } catch (e) {
            // ignore
        }
    }, [fontSizeClass]);

    // Smooth scroll to relevant section when clicking TOC links, and update URL hash without adding history entry
    function handleTocClick(e: React.MouseEvent<HTMLAnchorElement>, id: string) {
        e.preventDefault();
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            // update the hash without adding history entry
            history.replaceState(null, '', `#${id}`);
        }
    }

    return (
        <div className="min-h-screen bg-white">
            <style>{`
                details.group summary {
                    list-style: none;
                }
                details.group summary::-webkit-details-marker {
                    display: none;
                }
                details.group .chev {
                    transition: transform 250ms ease;
                    transform-origin: center;
                }
                details.group[open] .chev {
                    transform: rotate(180deg);
                }
                details.group .collapsible-body {
                    max-height: 0;
                    overflow: hidden;
                    transition: max-height 1000ms ease, opacity 200ms ease;
                    opacity: 0;
                }
                details.group[open] .collapsible-body {
                    max-height: 2000px;
                    opacity: 1;
                }
                /* Ensure images inside the article scale on narrow screens */
                main img {
                    max-width: 100%;
                    height: auto;
                }
                /* Prevent long words or code blocks from causing horizontal overflow */
                main {
                    overflow-wrap: anywhere;
                    word-break: break-word;
                }
                /* Make tables, iframes, svgs and videos responsive */
                main table, main iframe, main svg, main video {
                    max-width: 100%;
                    width: 100%;
                    height: auto;
                    table-layout: auto;
                }
                /* Preserve pre/code formatting but allow wrapping on narrow screens */
                main pre, main code {
                    white-space: pre-wrap;
                    word-break: break-word;
                    max-width: 100%;
                }
            `}</style>

            {/* Title Card */}
            <div className="relative h-[350px] sm:h-[450px] md:h-[700px] w-full overflow-hidden">
                <Photo priority sizes="100vw"
                    src="travel/laos/Laos"
                    alt="Laos"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                    <div className="text-center text-white">
                        <h1 className="text-6xl font-bold mb-4">Destination</h1>
                        <p className="text-2xl">Sunsets and Adventure in Destination</p>
                    </div>
                </div>
                
                {/* Wave Divider */}
                <div className="absolute bottom-0 left-0 w-[120%]">
                    <AnimatedWave />
                </div>

            </div>

            {/* Page-only Map button (left of the global Home button) */}
            <Link
                to="/travelblog"
                title="Back to travel blogs overview"
                className="fixed top-4 right-16 bg-gray-300 text-gray-600 p-3 rounded-full shadow-md hover:bg-gray-400 transition duration-300 z-20 flex items-center justify-center"
                aria-label="Travel Blog"
            >
                <MapIcon className="w-5 h-5" />
            </Link>
            <div className="max-w-7xl mx-auto py-12 px-4">

                {/* Key Info Icons (constrained) */}
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-16">
                        <div className="text-center">
                            <MapPinIcon className="h-12 w-12 mx-auto text-gray-600 mb-2" />
                            <h3 className="font-semibold text-gray-900">City of Arrival</h3>
                            <p className="text-gray-600">Destination</p>
                        </div>
                        <div className="text-center">
                            <GlobeAltIcon className="h-12 w-12 mx-auto text-gray-600 mb-2" />
                            <h3 className="font-semibold text-gray-900">Language</h3>
                            <p className="text-gray-600">Destination</p>
                        </div>
                        <div className="text-center">
                            <CurrencyDollarIcon className="h-12 w-12 mx-auto text-gray-600 mb-2" />
                            <h3 className="font-semibold text-gray-900">Currency</h3>
                            <p className="text-gray-600">Destination</p>
                        </div>
                        <div className="text-center">
                            <ClockIcon className="h-12 w-12 mx-auto text-gray-600 mb-2" />
                            <h3 className="font-semibold text-gray-900">Travel Duration</h3>
                            <p className="text-gray-600">Destination</p>
                        </div>
                        <div className="text-center">
                            <CalendarIcon className="h-12 w-12 mx-auto text-gray-600 mb-2" />
                            <h3 className="font-semibold text-gray-900">Time of Year</h3>
                            <p className="text-gray-600">Destination</p>
                        </div>
                    </div>
                </div>

                {/* Blog Content with right-side TOC */}
                <div className="grid md:grid-cols-4 gap-8">
                    <main className={`md:col-span-3 text-gray-800 ${fontSizeClass} max-w-[min(100%,65ch)] mx-auto md:max-w-none md:mx-0 px-4`}>

                        {/* Our Journey */}
                        <h2 id="our-journey" className="text-4xl font-bold mb-4">Our Journey</h2>
                        <h3 id="background" className="text-2xl font-bold mb-4">Background</h3>
                        Why we went, and with whom.<br/><br/>

                        {/* One photo. `lightbox` lets readers click it to enlarge; arrow keys then step through all enlargeable photos on the page. */}
                        <figure className="flex flex-col items-center">
                            <Photo
                                src="travel/laos/LaosRoute"
                                alt="Route we travelled"
                                className="w-full rounded-lg shadow-lg my-6 cursor-pointer hover:scale-105 transition-transform duration-300"
                                lightbox
                            />
                            <figcaption className="text-center text-sm text-gray-600">Route we travelled</figcaption>
                        </figure>
                        <br/>

                        <h3 id="what-we-did" className="text-2xl font-bold mb-4">What we did</h3>
                        The highlights of the trip.<br/><br/>
                        <h3 id="what-we-skipped" className="text-2xl font-bold mb-4">What we skipped</h3>
                        What we would do with more time.<br/><br/>

                        {/* Destination 1 */}
                        <h2 id="destination-1" className="text-4xl font-bold mb-4">Destination 1</h2>
                        <h3 id="destination-1-sights" className="text-2xl font-bold mb-4">Sights</h3>
                        Text about this place.<br/><br/>

                        {/* Two photos side by side, with one caption. Use <div>, not <p>, around photos and lists. */}
                        <div className="grid md:grid-cols-2 gap-2">
                            <figure className="md:col-span-1">
                                <Photo sizes="(min-width: 768px) 35vw, 100vw"
                                    src="travel/laos/luangprabang/Mekong1"
                                    alt="The Mekong river"
                                    className="w-full shadow-lg my-6 cursor-pointer hover:scale-105 transition-transform duration-300"
                                    lightbox
                                />
                            </figure>
                            <figure className="md:col-span-1">
                                <Photo sizes="(min-width: 768px) 35vw, 100vw"
                                    src="travel/laos/luangprabang/Mekong2"
                                    alt="The Mekong river"
                                    className="w-full shadow-lg my-6 cursor-pointer hover:scale-105 transition-transform duration-300"
                                    lightbox
                                />
                            </figure>
                        </div>
                        <figcaption className="text-center text-sm text-gray-600">Caption for both photos</figcaption>
                        <br/>

                        {/* A row of photos with captions (list at the top of this file). */}
                        <PhotoCarousel images={destination1Photos} />

                        {/* A timelapse or short clip, shown like a photo that moves (see "Timelapses" in the README):
                            convert it with python3 scripts/optimize_videos.py, import AnimatedPhoto from
                            "~/components/AnimatedPhoto", then:
                        <AnimatedPhoto src="travel/<trip>/<place>/<clip>" alt="What the clip shows" className="w-full h-auto rounded-lg my-6" />
                        */}
                        <br/>

                        <h3 id="destination-1-food-drinks" className="text-2xl font-bold mb-4">Food & Drinks Reviews</h3>
                        {/* scale: 'star' | 'coffee' | 'hotdog' | 'food' | 'drink' */}
                        <CollapsibleReview title="Restaurant name" rating={4} scale="food">
                            What we ate and what we thought of it.
                            <br />
                            Find it <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">here</a>.
                        </CollapsibleReview>
                        <br/>

                        {/* Destination 2 */}
                        <h2 id="destination-2" className="text-4xl font-bold mb-4">Destination 2</h2>
                        <h3 id="the-crew" className="text-2xl font-bold mb-4">The crew</h3>
                        {/* Cards with a title and text (list at the top of this file). */}
                        <PhotoCarousel images={crewPhotos} variant="cards" />
                        <br/>

                        {/* Hotel Reviews */}
                        <h2 id="hotel-reviews" className="text-4xl font-bold mb-4">Hotel Reviews</h2>
                        {/* Ratings out of 10; overallRating in stars (halves allowed); null hides a category's score. */}
                        <HotelReview
                            headingId="hotel-1"
                            title="Destination 1: Hotel name"
                            overallRating={4}
                            categories={[
                                { title: 'Staff', rating: 8 },
                                { title: 'Facilities', rating: 7 },
                                { title: 'Cleanliness', rating: 8 },
                                { title: 'Comfort', rating: 8 },
                                { title: 'Location', rating: 9 },
                                { title: 'Value for Money', rating: 8 },
                            ]}
                        >
                            What the stay was like.
                            <div className="grid md:grid-cols-2 gap-2">
                                <figure className="md:col-span-1">
                                    <Photo sizes="(min-width: 768px) 35vw, 100vw"
                                        src="travel/laos/luangprabang/LPHotel1"
                                        alt="Hotel name"
                                        className="w-full shadow-lg my-6 cursor-pointer hover:scale-105 transition-transform duration-300"
                                        lightbox
                                    />
                                </figure>
                                <figure className="md:col-span-1">
                                    <Photo sizes="(min-width: 768px) 35vw, 100vw"
                                        src="travel/laos/luangprabang/LPHotel2"
                                        alt="Hotel name"
                                        className="w-full shadow-lg my-6 cursor-pointer hover:scale-105 transition-transform duration-300"
                                        lightbox
                                    />
                                </figure>
                            </div>
                            Find it <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">here</a>.
                            <br />
                        </HotelReview>

                    </main>

                    {/* Sidebar with TOC and font size selector */}
                    <aside className="hidden md:block md:col-span-1">
                        {/* One sticky block: the text-size picker always sits right under the contents, however long they get. */}
                        <div className="sticky top-8">
                        <nav aria-label="Table of contents" className="bg-white/90 dark:bg-gray-900/80 text-right p-4 hover:scale-105 transition-transform duration-300 overflow-auto">
                            <h3 className="text-lg font-semibold mb-3">Contents</h3>
                            <ul className="space-y-2 text-sm text-gray-700">
                                <li>
                                    <a href="#our-journey" onClick={(e) => handleTocClick(e, 'our-journey')} className="block w-full text-left pl-20 font-bold hover:underline">Our Journey</a>
                                </li>
                                <li>
                                    <a href="#destination-1" onClick={(e) => handleTocClick(e, 'destination-1')} className="block w-full text-left pl-20 font-bold hover:underline">Destination 1</a>
                                </li>
                                    <li>
                                        <a href="#destination-1-sights" onClick={(e) => handleTocClick(e, 'destination-1-sights')} className="block w-full text-right hover:underline">Sights</a>
                                    </li>
                                    <li>
                                        <a href="#destination-1-food-drinks" onClick={(e) => handleTocClick(e, 'destination-1-food-drinks')} className="block w-full text-right hover:underline">Food & Drinks Reviews</a>
                                    </li>
                                <li>
                                    <a href="#destination-2" onClick={(e) => handleTocClick(e, 'destination-2')} className="block w-full text-left pl-20 font-bold hover:underline">Destination 2</a>
                                </li>
                                    <li>
                                        <a href="#the-crew" onClick={(e) => handleTocClick(e, 'the-crew')} className="block w-full text-right hover:underline">The crew</a>
                                    </li>
                                <li>
                                    <a href="#hotel-reviews" onClick={(e) => handleTocClick(e, 'hotel-reviews')} className="block w-full text-left pl-20 font-bold hover:underline">Hotel Reviews</a>
                                </li>
                            </ul>
                        </nav>

                        <div className="flex items-center justify-end mb-4 hover:scale-105 transition-transform duration-300">
                            <label htmlFor="font-size-select" className="mr-2 text-sm text-gray-600">Text size</label>
                            <select
                                id="font-size-select"
                                value={fontSizeClass}
                                onChange={(e) => setFontSizeClass(e.target.value)}
                                className="border rounded px-2 py-1 text-sm"
                            >
                                <option value="text-base">Normal</option>
                                <option value="text-lg">Large</option>
                                <option value="text-xl">Larger</option>
                                <option value="text-2xl">Huge</option>
                            </select>
                        </div>
                        </div>
                    </aside>

                </div>

            </div>


        </div>
    )
}