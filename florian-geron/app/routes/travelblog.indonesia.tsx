import type { MetaFunction } from "@remix-run/node";
import { ogImage, pageMeta } from "~/lib/meta";
import { trips } from "~/data/trips";
import { useState, useEffect } from "react";
import { Link } from "@remix-run/react";

import { MapIcon, MapPinIcon, GlobeAltIcon, CurrencyDollarIcon, ClockIcon, CalendarIcon } from "@heroicons/react/24/outline";


import AnimatedWave from "~/components/AnimatedWave";
import Photo from "~/components/Photo";
import AnimatedPhoto from "~/components/AnimatedPhoto";
import PhotoCarousel, { type CarouselPhoto } from "~/components/PhotoCarousel";
import CollapsibleReview from '../components/ui/CollapsibleReview';
import HotelReview from '../components/ui/HotelReview';

export const meta: MetaFunction = (args) =>
  pageMeta(args, {
    title: "Indonesia Travel Blog",
    description: trips.find((t) => t.id === "indonesia")!.content,
    image: ogImage("travel/indonesia/Padar"),
  });

const seminyakSunset: CarouselPhoto[] = [
    { src: "travel/indonesia/seminyak/SeminyakSunset1", caption: "Sunset on Seminyak Beach" },
    { src: "travel/indonesia/seminyak/SeminyakSunset2", caption: "Sunset on Seminyak Beach" },
    { src: "travel/indonesia/seminyak/SeminyakSunset3", caption: "Sunset on Seminyak Beach" },
    { src: "travel/indonesia/seminyak/SeminyakSunset4", caption: "Sunset on Seminyak Beach" },
];

const pinkCocoBeach: CarouselPhoto[] = [
    { src: "travel/indonesia/gili/PinkCocoBeach1", caption: "Beach at PinkCoco, Gili Trawangan" },
    { src: "travel/indonesia/gili/PinkCocoBeach2", caption: "Beach at PinkCoco, Gili Trawangan" },
    { src: "travel/indonesia/gili/PinkCocoBeach3", caption: "Beach at PinkCoco, Gili Trawangan" },
    { src: "travel/indonesia/gili/PinkCocoBeach4", caption: "Beach at PinkCoco, Gili Trawangan" },
    { src: "travel/indonesia/gili/PinkCocoBeach5", caption: "Beach at PinkCoco, Gili Trawangan" },
    { src: "travel/indonesia/gili/PinkCocoBeach6", caption: "Beach at PinkCoco, Gili Trawangan" },
];

const lumiDinnerImages: CarouselPhoto[] = [
    { src: "travel/indonesia/gili/Lumi2", caption: "Lumi, Gili Trawangan" },
    { src: "travel/indonesia/gili/Lumi3", caption: "Lumi, Gili Trawangan" },
    { src: "travel/indonesia/gili/Lumi4", caption: "Lumi, Gili Trawangan" },
    { src: "travel/indonesia/gili/Lumi5", caption: "Lumi, Gili Trawangan" },
    { src: "travel/indonesia/gili/Lumi6", caption: "Lumi, Gili Trawangan" },
    { src: "travel/indonesia/gili/Lumi7", caption: "Lumi, Gili Trawangan" },
];

const bukitMureseImages: CarouselPhoto[] = [
    { src: "travel/indonesia/lombok/Bukit1", caption: "Bukit Murese, Lombok" },
    { src: "travel/indonesia/lombok/Bukit2", caption: "Bukit Murese, Lombok" },
    { src: "travel/indonesia/lombok/Bukit3", caption: "Bukit Murese, Lombok" },
    { src: "travel/indonesia/lombok/Bukit4", caption: "Bukit Murese, Lombok" },
    { src: "travel/indonesia/lombok/Bukit5", caption: "Bukit Murese, Lombok" },
    { src: "travel/indonesia/lombok/Bukit6", caption: "Bukit Murese, Lombok" },
    { src: "travel/indonesia/lombok/Bukit7", caption: "Bukit Murese, Lombok" },
    { src: "travel/indonesia/lombok/Bukit8", caption: "Bukit Murese, Lombok" },
    { src: "travel/indonesia/lombok/Bukit9", caption: "Bukit Murese, Lombok" },
];

export default function Indonesia() {
    // configurable font size class for paragraph content (Tailwind)
    // Start at the default so server and browser render the same HTML, then apply the saved choice.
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
                    src="travel/indonesia/Padar"
                    alt="Padar"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                    <div className="text-center text-white">
                        <h1 className="text-6xl font-bold mb-4">Indonesia</h1>
                        <p className="text-2xl">Exploring Bali, Lombok, and Komodo National Park</p>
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
                            <p className="text-gray-600">Bali Denpasar</p>
                        </div>
                        <div className="text-center">
                            <GlobeAltIcon className="h-12 w-12 mx-auto text-gray-600 mb-2" />
                            <h3 className="font-semibold text-gray-900">Language</h3>
                            <p className="text-gray-600">Bahasa Indonesia</p>
                        </div>
                        <div className="text-center">
                            <CurrencyDollarIcon className="h-12 w-12 mx-auto text-gray-600 mb-2" />
                            <h3 className="font-semibold text-gray-900">Currency</h3>
                            <p className="text-gray-600">Indonesian Rupiah (IDR)</p>
                        </div>
                        <div className="text-center">
                            <ClockIcon className="h-12 w-12 mx-auto text-gray-600 mb-2" />
                            <h3 className="font-semibold text-gray-900">Travel Duration</h3>
                            <p className="text-gray-600">3 weeks</p>
                        </div>
                        <div className="text-center">
                            <CalendarIcon className="h-12 w-12 mx-auto text-gray-600 mb-2" />
                            <h3 className="font-semibold text-gray-900">Time of Year</h3>
                            <p className="text-gray-600">October 2026</p>
                        </div>
                    </div>
                </div>

                {/* Blog Content with right-side TOC */}
                <div className="grid md:grid-cols-4 gap-8">
                    <main className={`md:col-span-3 text-gray-800 ${fontSizeClass} max-w-[min(100%,65ch)] mx-auto md:max-w-none md:mx-0 px-4`}>

                        {/* Our Journey */}
                        <h2 id="our-journey" className="text-4xl font-bold mb-4">Our Journey</h2>
                        <h3 id="background" className="text-2xl font-bold mb-4">Background</h3>
                        Indonesia has always been an infinitely fascinating country to me. Part of its allure lies in the fact that is spread over thousands of island, each with their own unique culture, making the country incredibly diverse. I learned a lot about this diversity during this trip:<br/>
                        <ul className="list-disc pl-5 space-y-1">
                            <li>
                                Each island has its own indigenous language, with Bahase Indonesia used as the common lingua franca. This language was chosen as the national language upon its independence in 1945. Interestingly, they did not choose to elevate the largest local language, Javanese, to this status. Rather, they imported a Malay dialect and adapted it as the national language, as it was already widely used in the region for trading purposes. The founding government believed this would help unify the diverse archipelago, by not privileging any single local language.
                            </li>
                            <li>
                                Indonesia is a predominantly Muslim country (it is in fact the country with the largest Muslim population in the world), which you'll notice on islands like Lombok thanks to the many mosques, though some islands have other majority religions. For example, Hinduism is predominant in Bali and Catholicism is the majority religion in Flores.
                            </li>
                        </ul>
                        <br/>
                        However, there are some things that remain consistent across the country, such as their love for nasi goreng, mi goreng, and other local dishes.<br/>
                        <br/>
                        <h3 id="tourist-information" className="text-2xl font-bold mb-4">Tourist information</h3>
                        Here are a couple of tips for visiting the country:
                        <ul className="list-disc pl-5 space-y-1">
                            <li>
                                <strong>Currency: </strong>Indonesia's currency is the Indonesian Rupiah (IDR). We did not carry any cash when flying into the country, which doesn't really cause an issue as we were able to pay for the things we needed upon arrival (Grab, e-SIM, etc.) with our credit cards. I would strongly recommend getting a <strong>Revolut</strong> card or similar, as this made paying in Rupiah very easy. After arriving in the city center, we got some cash out of the ATMs for small purchases at restaurants and local markets.<br/>
                                We recommend avoiding the Mandiri Bank's ATMs, as they charge 50,000 IDR (2.50 EUR) per withdrawal and have a withdrawal limit of 1,250,000 IDR (62.50 EUR). We used other ATMs when possible, like Maybank, which did not charge any fees and have a withdrawal limit of 3,000,000 IDR (150 EUR).
                            </li>
                            <li>
                                <strong>Logistics: </strong>Like in the rest of Southeast Asia, <strong>Grab</strong> is king when it comes to getting around short distances. Grab also offers other services like food delivery. Next to cars, Grab also offers motorbike taxis, which are a fast and exhilarating way to get around. In Indonesia, there is also <strong>GoJek</strong> for similar services.<br/>
                                For longer distances with ferries, trains, and flights, <strong>12GoAsia</strong> is the go-to platform for booking tickets.
                            </li>
                            <li>
                                <strong>Accommodation: </strong>We booked all of our accommodation in advance via <strong>Booking.com</strong>. Other platforms for booking accommodation in Southeast Asia include <strong>Agoda</strong> and <strong>Airbnb</strong>. <br/>
                                When booking accommodation in Southeast Asia, ensure that you're not only reading the reviews on the booking platform but also checking other sources like Google Reviews. After our past experiences in Southeast Asia, we decided to steer clear of any hotels with even a single review mentioning moldy smell.
                            </li>
                            <li>
                                <strong>e-SIM: </strong>Getting an e-SIM has never been easier thanks to apps like Saily, Nomad, and Revolut. We installed the e-SIM before arriving and can highly recommend doing this as it's a convenient way to stay connected while traveling.
                            </li>
                            <li>
                                <strong>Weather: </strong>The best time to visit is during the dry season, from May to October. We went in October and had great weather throughout the trip.
                            </li>
                            <li>
                                <strong>Vaccinations: </strong>Make sure to check the latest vaccination recommendations for Indonesia, as they can change over time. When we went, it was recommended to have vaccinations for Hepatitis A and B, Typhoid, and Tetanus.
                            </li>
                        </ul>
                        <br /><br />
                        <h3 id="the-crew" className="text-2xl font-bold mb-4">The crew</h3>
                        <h3 id="what-we-did" className="text-2xl font-bold mb-4">What we did</h3>
                        We found affordable flight tickets from Brussels to Bali, so we started our journey in Bali. After seeing some of our friends exploring the Komodo National Park, we decided this would be the centerpoint of our journey. With three weeks at our disposal, we decided to fill up the remaining time by visiting Lombok, the Gili Islands, and Nusa Penida.
                        <figure>
                            <Photo
                                src="travel/indonesia/IndonesiaRoute"
                                alt="Route we traveled — Bali to Lombok to Komodo"
                                className="w-full rounded-lg shadow-lg my-6 cursor-pointer hover:scale-105 transition-transform duration-300"
                                lightbox
                            />
                            <figcaption className="text-center text-sm text-gray-600">Route we traveled — Bali to Lombok to Komodo</figcaption>
                        </figure><br/>
                        <h3 id="what-we-skipped" className="text-2xl font-bold mb-4">What we skipped</h3>
                        Indonesia is a huge country with thousands of islands, making it impossible to see everything in a three week trip. Rather than explaining why we did not visit the other regions of the country, like Sumatra, Java, Bornea, Sulawesi, or Papua, we will describe some of the trade-offs we made when visiting the islands we did see:<br/>
                        <ul className="list-disc pl-5 space-y-1">
                            <li>
                                <strong>Bali: </strong><br/>
                                We decided to spend little time in Bali, mainly using it as a starting point for our journey. We had heard that the island can be very crowded and touristy, so we preferred to explore the less-visited islands. This means we stayed around the beach areas in the south close to the airport, and did not venture further inland to spots like Ubud, Sedimen or Mount Batur.
                            </li>
                            <li>
                                <strong>Gili Islands: </strong>Which island to stay on?<br/>
                                The Gili islands are three small islands off the northwest coast of Lombok. They are known as laid-back beach getaways where you can relax, snorkel, and enjoy the island lifestyle. Gili Trawangan is the most popular and lively, Gili Meno is quieter and more romantic, and Gili Air offers a balance between the two.<br/>
                                As the Gilis were our first stop after Bali, we wanted to experience the vibrant atmosphere of Gili Trawangan while still having the option to relax and take it slow. We decided to stay on a quiter part of the island as this would allow us to relax while still being able to enjoy the party scene.
                            </li>
                            <li>
                                <strong>Lombok: </strong>What to visit on the island?<br/>
                                Lombok has many beautiful places to visit. We stayed on Kuta Lombok and did a day trip to Tetebatu, but we didn't spend much more time in the lush interior of the country. Concretely, there are three popular areas in the interior of the island to explore: Northern Lombok with its waterfalls and rice terraces, Central Lombok with Mount Rinjani and surrounding villages, and the area south of Rinjani, centered on Tetebatu.<br/>
                                The multi-day hike up Mount Rinjani is a popular activity for adventurous travelers. However, after hearing it can be quite challenging, both physically and mentally, we decided we didn't want to spend several days of our holiday on this trek. That being said, most people who've undertaken this challenge speak highly of the experience and the breathtaking views from the summit.
                            </li>
                            <li>
                                <strong>Nusa Lembongan vs Nusa Penida: </strong>Beach getaway vs adventurous island exploration<br/>
                                As we were flying out of Bali, but didn't want to stay on Bali proper for our last days, we decided to spend our last days on one of the nearby islands, either Nusa Lembongan or Nusa Penida. Nusa Lembongan is known for its relaxed beach vibe, while Nusa Penida offers more adventurous exploration with dramatic cliffs and scenic viewpoints. We knew we wanted to visit the scenic viewpoints on Nusa Penida, like Kelingking Beach and Angel's Billabong, so the question was whether we wanted to visit these sites as day trips from Nusa Lembongang or stay on Nusa Penida itself. Nusa Penida is less developed and has less going on than on the backpacker-friendly beach getaway Nusa Lembongan, but it allows you to fully experience the island's natural beauty without the need for long day trips. More importantly, it allows you to visit the scenic viewpoints early in the morning and late in the afternoon, when the day tourist aren't there. As we had already had the backpacker party island experience on Gili Trawangan, we decided to go for Nusa Penida in this case.
                            </li>
                        </ul>
                        <br/><br/>
                        

                        {/* Bali */}
                        <h2 id="bali" className="text-4xl font-bold mb-4">Bali</h2>
                        Bali is an amazing destination, offering vibrant hindu culture, lush landscapes, spiritual experiences, and world-class nightlife. Honestly, Bali could be a three-week trip on its own, with so much to see and do. However, Bali has the downside of being heavily touristic and westernized, which is why we decided not to spend too much time on the island. We decided to stay there two nights upon arriving in Indonesia to find our bearings, and one night before leaving the country as a buffer in case anything unexpected came up.<br/><br/>

                        <h3 id="bali-canggu" className="text-2xl font-bold mb-4">Canggu</h3>
                        Canggu is known as a laid-back surf town, attracting many digital nomads. Although we found the overall vibe to be very welcoming, we didn't find it a particularly relaxing place to stay, due to the busy streets and constant traffic noise, as well as the large number of nightlife venues. We would recommend staying in quieter areas if relaxation is a priority. That being said, we had booked a nice and quiet hotel where we could retreat to. <br/>

                        <figure className="flex flex-col items-center">
                            <Photo
                                src="travel/indonesia/canggu/SurfLodgeHor"
                                alt="Surf Lodge, Canggu"
                                className="w-full md:w-[75%] rounded-lg shadow-lg my-6 cursor-pointer hover:scale-105 transition-transform duration-300"
                                lightbox
                            />
                        </figure>
                        <figcaption className="text-center text-sm text-gray-600">Surf Lodge, Canggu</figcaption>
                        <br/>

                        We had one full day to spend in Canggu before heading to the Gili Islands. We spent our day getting a massage at the hotel (for a <b>very</b> reasonable price), and then exploring the area, visiting the nearby shops and boutiques, before ending up at the beach.<br/>

                        <figure className="flex flex-col items-center">
                            <Photo
                                src="travel/indonesia/canggu/Bazaar"
                                alt="Local Bazaar, Canggu"
                                className="w-full md:w-[50%] rounded-lg shadow-lg my-6 cursor-pointer hover:scale-105 transition-transform duration-300"
                                lightbox
                            />
                        </figure>
                        <figcaption className="text-center text-sm text-gray-600">A local bazaar in Canggu</figcaption>
                        <br/>

                        This day was also Francesca's birthday. We decided to celebrate by seeing the sunset at the beach, going to <a href="#pizza-fabbrica-review" onClick={(e) => handleTocClick(e, 'pizza-fabbrica-review')} className="text-blue-600 hover:underline">Pizza Fabbrica</a> for dinner, where Francesca had the best negroni of her life, followed by <a href="#la-brisa-review" onClick={(e) => handleTocClick(e, 'la-brisa-review')} className="text-blue-600 hover:underline">La Brisa</a> for drinks afterwards. We were joined by two friends who were also in Bali at the time.<br/>

                        <div className="grid md:grid-cols-3 gap-2">
                            <figure className="md:col-span-1">
                                <Photo
                                    src="travel/indonesia/canggu/Beach1"
                                    alt="Canggu beach"
                                    className="w-full shadow-lg my-6 cursor-pointer hover:scale-105 transition-transform duration-300"
                                    lightbox
                                />
                            </figure>
                            <figure className="md:col-span-1">
                                <Photo
                                    src="travel/indonesia/canggu/Beach2"
                                    alt="Canggu beach"
                                    className="w-full shadow-lg my-6 cursor-pointer hover:scale-105 transition-transform duration-300"
                                    lightbox
                                />
                            </figure>
                            <figure className="md:col-span-1">
                                <Photo
                                    src="travel/indonesia/canggu/Beach3"
                                    alt="Canggu beach"
                                    className="w-full shadow-lg my-6 cursor-pointer hover:scale-105 transition-transform duration-300"
                                    lightbox
                                />
                            </figure>
                        </div>
                        <figcaption className="text-center text-sm text-gray-600">Sunset at the beach in Canggu</figcaption>
                        <br/><br/>

                        The next morning, we booked a taxi to Padangbai harbor, where we got on a boat that would take us to Gili Trawangan.<br/><br/>

                        <h3 id="bali-seminyak" className="text-2xl font-bold mb-4">Seminyak</h3>

                        On our way back home, we stayed one night in Seminyak, Bali, as a buffer for any logistical issues that might arise. In the end, we didn't need the buffer as all boats and planes we took were on time. However, we had one little surprise upon arriving back in Bali. We had taken a ferry from Nusa Penida to Sanur harbor and, upon arriving in Sanur, we found it impossible to book any Grab to Seminyak. What had happened? The night before, the petrol tanker providing Bali with its fuel had failed to make it to Bali. Due to the fuel shortage as a result of the conflict in Iran, Bali does not have any reserves left. This means that, if the boat doesn't arrive, there is no fuel on the island. We saw lines of hours and hours of people trying to get some fuel from the few stations that still had some. We were lucky to find a driver who was willing to take us to Seminyak, although he charged us four times the normal price. We were happy to pay it though, as we were worried we might not be able to get to Seminyak at all.<br/><br/>
                        
                        Seminyak is famous for its nightlife and beach clubs, although we didn't visit any of these places while we were there. We stayed at a nice and quiet hotel, and spent our time in Seminyak exploring the shops and seeing the sunset at the beach. <br/><br/>

                        <PhotoCarousel images={seminyakSunset} itemClassName="basis-[90%] pl-1 lg:basis-[40%]" /><br/>
                        
                        We liked Seminyak a bit better than Canggu, as we weren't as overwhelmed by the crowds, traffic, and the touristy vibe here. The beach was also cleaner, more developed, and livelier than the one in Canggu.<br/><br/>




                        <h3 id="bali-food-drinks" className="text-2xl font-bold mb-4">Food & Drinks Reviews</h3>
                        
                        <CollapsibleReview title="Canggu - My Happy Place" rating={4.5} scale="food">
                            We had lunch at this place and really enjoyed the vibe there, as well as the food and drinks. We ordered a small bite and some coffees, which were particularly good. We assume this place is owned by a European expat, or at least they cater heavily to the Europeans, as some menu items were quite niche, such as Austrian Kaisarschmarrn (so good).<br/>
                            We can recommend this place for anyone who wants a low-key bite or coffee. They also have board and card games to use while you're there!
                            <br />
                            Find it <a href="https://maps.app.goo.gl/xAvzMPLj9SfeqYqf6" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">here</a>.
                            <figure className="flex flex-col items-center">
                                <Photo
                                    src="travel/indonesia/canggu/HappyPlace"
                                    alt="Two smiles at Happy Place"
                                    className="w-full md:w-[50%] rounded-lg shadow-lg my-6 cursor-pointer hover:scale-105 transition-transform duration-300"
                                    lightbox
                                />
                            </figure>
                            <figcaption className="text-center text-sm text-gray-600">Two smiles at Happy Place</figcaption>
                            <br/>
                        </CollapsibleReview>

                        <CollapsibleReview title="Canggu - Aunty Ji's" rating={5} scale="food">
                            For our first dinner out in Indonesia, we decided to hit up some Indian food. We were very happy with our choice, as we had some excellent food and cocktails here. The flavors were rich and authentic, and the service was friendly and attentive.<br/>
                            Upon taking place, some other guests were just leaving and, passing our table, they gave us a discount voucher for this restaurant. This was an unexpected and pleasant surprise that gave us a good first impression of the spirit of conviviality in Bali and Indonesia.
                            <br />
                            Find it <a href="https://maps.app.goo.gl/BPxWRemvNmctEfwu8" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">here</a>.
                        </CollapsibleReview>

                        <CollapsibleReview id="pizza-fabbrica-review" title="Canggu - Pizza Fabbrica" rating={4.5} scale="food">
                            As it was Francesca's birthday and her favorite food is Italian, we decided to go to this pizza place for dinner on our second night in Bali. We were joined by William and Vincent, two friends who also happened to be in Bali at the time. The food was excellent and the negroni was particularly good, made with prosecco instead of gin. The service was friendly, and they offered us complementary limoncello shots for Francesca's birthday.
                            <br />
                            Find it <a href="https://maps.app.goo.gl/wXdjYTQ8VWVgwHxn9" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">here</a>.
                        </CollapsibleReview>

                        <CollapsibleReview id="la-brisa-review" title="Canggu - La Brisa" rating={4} scale="drink">
                            After dinner, we went to La Brisa for a drink and some live music. We had heard La Brisa was a center of nightlife in Canggy, so we were somewhat surprised to find it nearly empty. We suspect this is because we visited on a Sunday evening. Nevertheless, the staff were very welcoming though and the limited number of people still had a good vibe to it, with nice music playing. We were seated on a comfortable couch and enjoyed some drinks. Overall it's a cool place to hang out.
                            <br />
                            Find it <a href="https://maps.app.goo.gl/8PDG75nUruedTvEy8" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">here</a>.<br/>
                            <div className="grid md:grid-cols-2 gap-2">
                                <figure className="md:col-span-1">
                                    <Photo
                                        src="travel/indonesia/canggu/LaBrisa1"
                                        alt="La Brisa, Canggu"
                                        className="w-full shadow-lg my-6 cursor-pointer hover:scale-105 transition-transform duration-300"
                                        lightbox
                                    />
                                </figure>
                                <figure className="md:col-span-1">
                                    <Photo
                                        src="travel/indonesia/canggu/LaBrisa2"
                                        alt="La Brisa, Canggu"
                                        className="w-full shadow-lg my-6 cursor-pointer hover:scale-105 transition-transform duration-300"
                                        lightbox
                                    />
                                </figure>
                            </div>
                            <figcaption className="text-center text-sm text-gray-600">La Brisa, Canggu</figcaption>
                            <br/>
                        </CollapsibleReview>

                        <CollapsibleReview title="Padangbai - D'Steel" rating={3.5} scale="food">
                            We arrived at Padangbai with an hour to spare before our boat departure, so we decided to have lunch here. The food was good, the service was friendly, and the place was clean. We had a good time here and would recommend it for anyone looking for a quick bite before catching a boat to the Gili Islands.<br/>
                            The restaurant is decorated with some rather nonsensical and explicitly sexual descriptions of the zodiac signs. They were filled with typos which added to the humor of the experience.
                            <br />
                            Find it <a href="https://maps.app.goo.gl/VvDYpL9af5LKmJsU7" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">here</a>.
                        </CollapsibleReview>

                        <CollapsibleReview title="Sanur - Coco Bistro" rating={5} scale="food">
                            We found this restaurant in Sanur when departing to Nusa Penida, and it was a great find. In fact, we liked it so much, we had lunch here again on our way back from Nusa Penida. The food was excellent and the service was extraordinarily friendly. We would recommend it to anyone looking for a good meal while waiting for their boat in Sanur.
                            <br />
                            Find it <a href="https://maps.app.goo.gl/S3skihaxGgBJFZB68" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">here</a>.
                            <div className="grid md:grid-cols-2 gap-2">
                                <figure className="md:col-span-1">
                                    <Photo
                                        src="travel/indonesia/seminyak/CocoBistro1"
                                        alt="Coco Bistro, Sanur"
                                        className="w-full shadow-lg my-6 cursor-pointer hover:scale-105 transition-transform duration-300"
                                        lightbox
                                    />
                                </figure>
                                <figure className="md:col-span-1">
                                    <Photo
                                        src="travel/indonesia/seminyak/CocoBistro2"
                                        alt="Coco Bistro, Sanur"
                                        className="w-full shadow-lg my-6 cursor-pointer hover:scale-105 transition-transform duration-300"
                                        lightbox
                                    />
                                </figure>
                            </div>
                            <figcaption className="text-center text-sm text-gray-600">Food and drinks at Coco Bistro</figcaption>
                            <br/>
                        </CollapsibleReview>

                        <CollapsibleReview title="Seminyak - Nakama Warung" rating={4} scale="drink">
                            We had a drink at this beach bar on Seminyak beach. The service was friendly, the drinks were good, and the vibe & view was excellent. A nice place to hang out and enjoy the sunset in a bean bag.
                            <br />
                            Find it <a href="https://maps.app.goo.gl/PidosFDeUxZZ9Axv7" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">here</a>.
                            <div className="grid md:grid-cols-2 gap-2">
                                <figure className="md:col-span-1">
                                    <Photo
                                        src="travel/indonesia/seminyak/Nakama1"
                                        alt="Nakama Warung, Seminyak"
                                        className="w-full shadow-lg my-6 cursor-pointer hover:scale-105 transition-transform duration-300"
                                        lightbox
                                    />
                                </figure>
                                <figure className="md:col-span-1">
                                    <Photo
                                        src="travel/indonesia/seminyak/Nakama2"
                                        alt="Nakama Warung, Seminyak"
                                        className="w-full shadow-lg my-6 cursor-pointer hover:scale-105 transition-transform duration-300"
                                        lightbox
                                    />
                                </figure>
                            </div>
                            <figcaption className="text-center text-sm text-gray-600">Drinks at Nakama Warung on Seminyak Beach</figcaption>
                            <br/>
                        </CollapsibleReview>

                        <CollapsibleReview title="Seminyak - Bangkok Kitchen" rating={4} scale="food">
                            As we were sick of the usual Indonesian nasi or mie dishes, we decided to get some Thai food (our favorite) instead. This Thai place was very peaceful and the food was good, though it didn't hit the same spot as we expected from Thai food.
                            <br />
                            Find it <a href="https://maps.app.goo.gl/Gd4wtVL43psiHq1y9" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">here</a>.
                        </CollapsibleReview>

                        <CollapsibleReview title="Seminyak - Papa Sam" rating={3} scale="food">
                            We had a quick lunch at Papa Sam before catching our flight back home. The service was friendly, but the food was just average. In fact, we had a decidedly weird food experience at Papa Sam. Francesca ordered a Thai red curry, but she received a dish with a sauce that tasted primarily like tomato. Very unexpected.<br/>
                            We didn't make a deal out of it, as we were just looking for a quick lunch. Upon paying, they asked if everything was good, and I said we didn't expect there to be tomato sauce in the red curry. They seemed surprised, but I don't know if that is because they didn't understand me, if they put it in by accident, or if they believe it is a core part of the Thai red curry.
                            <br />
                            Find it <a href="https://maps.app.goo.gl/NeCAg37AMrvxdo2y7" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">here</a>.
                            <div className="grid md:grid-cols-2 gap-2">
                                <figure className="md:col-span-1">
                                    <Photo
                                        src="travel/indonesia/seminyak/PapaSam1"
                                        alt="Papa Sam, Seminyak"
                                        className="w-full shadow-lg my-6 cursor-pointer hover:scale-105 transition-transform duration-300"
                                        lightbox
                                    />
                                </figure>
                                <figure className="md:col-span-1">
                                    <Photo
                                        src="travel/indonesia/seminyak/PapaSam2"
                                        alt="Papa Sam, Seminyak"
                                        className="w-full shadow-lg my-6 cursor-pointer hover:scale-105 transition-transform duration-300"
                                        lightbox
                                    />
                                </figure>
                            </div>
                            <figcaption className="text-center text-sm text-gray-600">Papa Sam, Seminyak</figcaption>
                            <br/>
                        </CollapsibleReview>

                        {/* Gili Islands */}
                        <h2 id="gili-islands" className="text-4xl font-bold mb-4">Gili Islands</h2>

                        After a smooth boat ride from Padangbai, we arrived at Gili Trawangan. The boat ride was exactly one Shrek long: The movie Shrek was shown on the boat's TV screens. We took the ferry by Ekajaya and can highly recommend them. The boat was clean, the organization was smooth, and Shrek is always a good decision.<br/><br/>

                        We decided to stay at PinkCoco for our time on Gili Trawangan. We booked this hotel as it sits inbetween the liverly party scene on the East of the island and the calmer West side of the island. We were very happy with our choice, as we could enjoy the party scene when we wanted to, but also retreat to a quiet and relaxing hotel when we wanted to. The only downside was that the beach area at the hotel is not swimmable.<br/><br/>

                        PinkCoco is a bit of a concept hotel, with a focus on design and aesthetics. We had a comfortable stay there (more information <a href="#hotel-3" onClick={(e) => handleTocClick(e, 'hotel-3')} className="text-blue-600 hover:underline">below</a>). Upon arrival, we found that the staff had decorated our room with an anniversary cake and some decorations to celebrate our anniversary.<br/><br/>

                        <div className="grid md:grid-cols-2 gap-2">
                            <figure className="md:col-span-1">
                                <Photo
                                    src="travel/indonesia/gili/PinkCocoAnniversary1"
                                    alt="Anniversary cake at PinkCoco, Gili Trawangan"
                                    sizes="(min-width: 768px) 35vw, 100vw"
                                    lightbox
                                    className="w-full shadow-lg my-6 cursor-pointer hover:scale-105 transition-transform duration-300"
                                />
                            </figure>
                            <figure className="md:col-span-1">
                                <Photo
                                    src="travel/indonesia/gili/PinkCocoAnniversary2"
                                    alt="Anniversary decorations at PinkCoco, Gili Trawangan"
                                    sizes="(min-width: 768px) 35vw, 100vw"
                                    lightbox
                                    className="w-full shadow-lg my-6 cursor-pointer hover:scale-105 transition-transform duration-300"
                                />
                            </figure>
                        </div>
                        <figcaption className="text-center text-sm text-gray-600">Anniversary celebration at PinkCoco, Gili Trawangan</figcaption>
                        <br/>

                        On Friday, Satuday, and Sunday evenings, PinkCoco organizes a show with a saxophone performance, a fire show, fireworks, and a DJ set. The hotel reserved some front row seats for us. The saxophone performance was particularly fun. We didn't go every night, as the show is always the same. It attracts a lot of people every evening it is held.<br/><br/>

                        <div className="grid md:grid-cols-2 gap-2">
                            <figure className="md:col-span-1">
                                <Photo
                                    src="travel/indonesia/gili/PinkCocoShow1"
                                    alt="Evening show at PinkCoco, Gili Trawangan"
                                    sizes="(min-width: 768px) 35vw, 100vw"
                                    lightbox
                                    className="w-full shadow-lg my-6 cursor-pointer hover:scale-105 transition-transform duration-300"
                                />
                            </figure>
                            <figure className="md:col-span-1">
                                <Photo
                                    src="travel/indonesia/gili/PinkCocoShow2"
                                    alt="Evening show at PinkCoco, Gili Trawangan"
                                    sizes="(min-width: 768px) 35vw, 100vw"
                                    lightbox
                                    className="w-full shadow-lg my-6 cursor-pointer hover:scale-105 transition-transform duration-300"
                                />
                            </figure>
                        </div>
                        <figcaption className="text-center text-sm text-gray-600">Evening show at PinkCoco, Gili Trawangan</figcaption>
                        <br/>

                        The beach area in front of PinkCoco is not swimmable, but it still has some nice beach chairs and a serviced bar with bean bags. We spent some time here relaxing over our six nights on Gili Trawangan.<br/><br/>

                        <PhotoCarousel images={pinkCocoBeach} itemClassName="basis-[90%] pl-1 lg:basis-[40%]" /><br/>

                        We spent our first day on Gili Trawangan enjoying the hotel and the beach area, followed by a cycle tour around the island. The island is only ~7km in circumference, so it is a fun and easy ride around the island. We stopped at a few places along the way to enjoy the views and the beach.<br/><br/>

                        <div className="grid md:grid-cols-2 gap-2">
                            <figure className="md:col-span-1">
                                <Photo
                                    src="travel/indonesia/gili/BeachDay1"
                                    alt="The beach, Gili Trawangan"
                                    sizes="(min-width: 768px) 35vw, 100vw"
                                    lightbox
                                    className="w-full shadow-lg my-6 cursor-pointer hover:scale-105 transition-transform duration-300"
                                />
                            </figure>
                            <figure className="md:col-span-1">
                                <Photo
                                    src="travel/indonesia/gili/BeachDay2"
                                    alt="The beach, Gili Trawangan"
                                    sizes="(min-width: 768px) 35vw, 100vw"
                                    lightbox
                                    className="w-full shadow-lg my-6 cursor-pointer hover:scale-105 transition-transform duration-300"
                                />
                            </figure>
                        </div>
                        <figcaption className="text-center text-sm text-gray-600">The beach, Gili Trawangan</figcaption>
                        <br/>

                        We ended our first day with a romantic dinner on the beach, which has become a yearly tradition for us. We had booked a special arrangement at Lumi Resort, which included a private table on the beach and a three-course meal. The food was excellent, and the sunset on the beach made for a beautiful setting. Find more information about our dinner at Lumi <a href="#lumi-dinner" onClick={(e) => handleTocClick(e, 'lumi-dinner')} className="text-blue-600 hover:underline">below</a>.<br/><br/>

                        <AnimatedPhoto src="travel/indonesia/gili/Timelapse" alt="Timelapse of the sunset" className="w-full h-auto rounded-lg" /><br/>

                        We spent our second day doing a snorkling trip around the Gili islands. We booked a tour with a local operator, which took us to three snorkling spots around the islands, as well as a stop on Gili Meno for lunch. The first stop of the tour was the "underwater sculptures" spot off the coast of Gili Meno. It's one of the most popular snorkling spots, but we really did not enjoy it due to the amount of people there. Next, we headed to two less busy spots, where we saw a lot of marine life, including a couple of sea turtles. As this was our first time snorkling in Indonesia, we were very excited about seeing these creatures. Little did we know that these would be the first of many turtles on our trip!<br/>
                        We had lunch on the East side of Gili Meno. The tour operator dropped us off at a small restaurant, but after a quick google search, we discovered this was a tourist trap and that there was <a href="#zaya" onClick={(e) => handleTocClick(e, 'zaya')} className="text-blue-600 hover:underline">a better option</a> nearby. We had learned in Cambodia not to trust tour operators' recommendations, as they often lead to overpriced and subpar experiences, where they get commissions by bringing in tourists.<br/><br/>

                        <div className="grid md:grid-cols-2 gap-2">
                            <figure className="md:col-span-1">
                                <Photo
                                    src="travel/indonesia/gili/GiliSnorkle1"
                                    alt="Snorkling, Gili Trawangan"
                                    sizes="(min-width: 768px) 35vw, 100vw"
                                    lightbox
                                    className="w-full shadow-lg my-1 cursor-pointer hover:scale-105 transition-transform duration-300"
                                />
                            </figure>
                            <figure className="md:col-span-1">
                                <Photo
                                    src="travel/indonesia/gili/GiliSnorkle2"
                                    alt="Spotting a turtle, Gili Trawangan"
                                    sizes="(min-width: 768px) 35vw, 100vw"
                                    lightbox
                                    className="w-full shadow-lg my-1 cursor-pointer hover:scale-105 transition-transform duration-300"
                                />
                            </figure>
                        </div>
                        <div className="grid md:grid-cols-2 gap-2">
                            <figure className="md:col-span-1">
                                <Photo
                                    src="travel/indonesia/gili/GiliSnorkle3"
                                    alt="Snorkling, Gili Trawangan"
                                    sizes="(min-width: 768px) 35vw, 100vw"
                                    lightbox
                                    className="w-full shadow-lg my-1 cursor-pointer hover:scale-105 transition-transform duration-300"
                                />
                            </figure>
                            <figure className="md:col-span-1">
                                <Photo
                                    src="travel/indonesia/gili/GiliSnorkle4"
                                    alt="Snorkling, Gili Trawangan"
                                    sizes="(min-width: 768px) 35vw, 100vw"
                                    lightbox
                                    className="w-full shadow-lg my-1 cursor-pointer hover:scale-105 transition-transform duration-300"
                                />
                            </figure>
                        </div>
                        <figcaption className="text-center text-sm text-gray-600">Snorkling, Gili Trawangan</figcaption>
                        <br/><br/>

                        After this snorkling trip, we decided to see for ourselves how easy it would be to spot turtles on our own. We rented some snorkling gear and went to the East side of Gili Trawangan. We were very happy to find that we could easily spot turtles who were grazing on the coral just off the coastline. We didn't bring our action camera with us for this, so you will have to take our word for it.<br/><br/>

                        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 my-6">
                            <figure className="md:col-span-3">
                                <Photo
                                    src="travel/indonesia/gili/GiliBeach1"
                                    alt="The beach, Gili Trawangan"
                                    sizes="(min-width: 768px) 47vw, 100vw"
                                    lightbox
                                    className="w-full md:h-full md:object-cover shadow-lg cursor-pointer hover:scale-105 transition-transform duration-300"
                                />
                            </figure>
                            <figure className="md:col-span-2">
                                <Photo
                                    src="travel/indonesia/gili/GiliBeach2"
                                    alt="The beach, Gili Trawangan"
                                    sizes="(min-width: 768px) 24vw, 100vw"
                                    lightbox
                                    className="w-full md:h-full md:object-cover shadow-lg cursor-pointer hover:scale-105 transition-transform duration-300"
                                />
                            </figure>
                        </div>
                        <figcaption className="text-center text-sm text-gray-600">The beach, Gili Trawangan</figcaption>
                        <br/>

                        For our next side quest, we decided to take a <a href="https://maps.app.goo.gl/vdee2qN3iofGLJQy6" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">cooking class</a>. We prepared six separate dishes, going from the basic mi goreng and fried tempeh, to more niche dishes like gado-gado, yellow chicken curry, chicken taliwang, and our favorite of the evening, a dessert called klepon. The cooking class was a lot of fun with very friendly instructors. They didn't spend much time telling us about the culture behind the cuisine, but they helped us prepare tasty dishes and enjoyed both making and eating them.<br/>

                        <div className="grid md:grid-cols-3 gap-2">
                            <figure className="md:col-span-1">
                                <Photo
                                    src="travel/indonesia/gili/GiliCooking1"
                                    alt="Cooking Class, Gili Trawangan"
                                    sizes="(min-width: 768px) 35vw, 100vw"
                                    lightbox
                                    className="w-full shadow-lg my-6 cursor-pointer hover:scale-105 transition-transform duration-300"
                                />
                            </figure>
                            <figure className="md:col-span-1">
                                <Photo
                                    src="travel/indonesia/gili/GiliCooking2"
                                    alt="Cooking Class, Gili Trawangan"
                                    sizes="(min-width: 768px) 35vw, 100vw"
                                    lightbox
                                    className="w-full shadow-lg my-6 cursor-pointer hover:scale-105 transition-transform duration-300"
                                />
                            </figure>
                            <figure className="md:col-span-1">
                                <Photo
                                    src="travel/indonesia/gili/GiliCooking3"
                                    alt="Cooking Class, Gili Trawangan"
                                    sizes="(min-width: 768px) 35vw, 100vw"
                                    lightbox
                                    className="w-full shadow-lg my-6 cursor-pointer hover:scale-105 transition-transform duration-300"
                                />
                            </figure>
                        </div>
                        <figcaption className="text-center text-sm text-gray-600">Cooking Class, Gili Trawangan</figcaption>
                        <br/>

                        Between the three Gili islands, Gili Trawangan is known for its party scene. As we stayed on the South side of the island and usually headed home after dinner, we didn't notice too much of the nightlife. Until one evening, when we stayed out late and discovered things only get going at around 11 PM. The secret seems to be that you need to find the one bar where everyone is hanging out. On our evening out, that was a bar on the beach with tens of beer pong tables. The Gili nightlife scene is very fun and you'll be sure to meet interesting people.<br/><br/>


                        <h3 id="gili-food-drinks" className="text-2xl font-bold mb-4">Food & Drinks Reviews</h3>

                        <CollapsibleReview title="Gili Trawangan - Jali Kitchen" rating={4.5} scale="food">
                            We had our first dinner on the island at Jali Kitchen. The restaurant is located a little off the main street, but it's worth checking out as the food was excellent with a lively vibe.
                            <br />
                            Find it <a href="https://maps.app.goo.gl/zgibFJ1jJ14eJkkS9" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">here</a>.
                            <br />
                            <figure className="flex flex-col items-center">
                                <Photo
                                    src="travel/indonesia/gili/JaliKitchen"
                                    alt="Jali Kitchen, Gili Trawangan"
                                    className="w-full sm:w-[50%] rounded-lg shadow-lg my-6 cursor-pointer hover:scale-105 transition-transform duration-300"
                                    lightbox
                                />
                                <figcaption className="text-center text-sm text-gray-600">Jali Kitchen, Gili Trawangan</figcaption>
                            </figure>
                        </CollapsibleReview>

                        <CollapsibleReview id="lumi-dinner" title="Gili Trawangan - Lumi Resort" rating={4.5} scale="food">
                            We booked a special arrangement at Lumi Resort, consisting of a private table on the beach and a three-course meal during sunset. The food was excellent and the sunset on the beach made for a beautiful setting. Perhaps the most memorable part of the dinner was the service; We were served by a very friendly waiter, who made a point of being rather chummy with us. He took a very informal approach to the service, which made for a very relaxed dinner, albeit a bit unconventional for a romantic dinner on the beach. At the end, he insisted on taking a picture with us and adding us on Instagram.
                            <br />
                            Find it <a href="https://maps.app.goo.gl/TxvVXfJpA2GaHS347" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">here</a>.
                            <PhotoCarousel images={lumiDinnerImages} itemClassName="basis-[90%] pl-1 lg:basis-[40%]" /><br/>
                        </CollapsibleReview>

                        <CollapsibleReview title="Gili Trawangan - Francesco's Pizza" rating={4.5} scale="food">
                            We had dinner here twice during our stay on Gili Trawangan. It is one of the few places serving good Italian food, so we were happy to go twice. The second time, we sat on the first floor overlooking the ground floor, which was a nice experience, as the main hall on the ground floor can be quite loud and lively. We liked the food, and the service was friendly and attentive.
                            <br />
                            Find it <a href="https://maps.app.goo.gl/STMXxhRgyF8qSaQT9" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">here</a>.
                            <br />
                            <figure className="flex flex-col items-center">
                                <Photo
                                    src="travel/indonesia/gili/Francescos"
                                    alt="Francesco's Pizza, Gili Trawangan"
                                    className="w-full sm:w-[50%] rounded-lg shadow-lg my-6 cursor-pointer hover:scale-105 transition-transform duration-300"
                                    lightbox
                                />
                                <figcaption className="text-center text-sm text-gray-600">Francesco's Pizza, Gili Trawangan</figcaption>
                            </figure>
                        </CollapsibleReview>

                        <CollapsibleReview id='zaya' title="Gili Meno - Zaya Warung" rating={4.5} scale="food">
                            We had lunch here on our snorkling trip. We got dropped off at the East coast of Meno but decided to go a little inland to visit this warung, as it has good reviews on Google. It is a little restaurant, but we were happy with our choice, as the food was nice and the service was friendly and laid back.
                            <br />
                            Find it <a href="https://maps.app.goo.gl/2QG8dEg7fXrb7wiT8" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">here</a>.
                        </CollapsibleReview>

                        <CollapsibleReview title="Gili Trawangan - Wajan Warung Sister Cafe" rating={4} scale="food">
                            After visiting some Western places, we wanted to visit a local warung. We were happy with our choice, as the food was good and the service was friendly.
                            <br />
                            Find it <a href="https://maps.app.goo.gl/w6YSgWpCM8ou8A9X9" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">here</a>.
                        </CollapsibleReview>

                        <CollapsibleReview title="Gili Trawangan - Manna Bar & Resto" rating={3.5} scale="food">
                            We had dinner here. The food was good, but quite small portions so we had to order a second dish. The service was friendly and the vibe was good. The restaurant is part of a hotel, which has a nice pool area.
                            <br />
                            Find it <a href="https://maps.app.goo.gl/GfQHsmHWmTMj9Ves8" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">here</a>.
                            <br />
                            <figure className="flex flex-col items-center">
                                <Photo
                                    src="travel/indonesia/gili/Manna"
                                    alt="Manna Bar & Resto, Gili Trawangan"
                                    className="w-full sm:w-[50%] rounded-lg shadow-lg my-6 cursor-pointer hover:scale-105 transition-transform duration-300"
                                    lightbox
                                />
                                <figcaption className="text-center text-sm text-gray-600">Manna Bar & Resto, Gili Trawangan</figcaption>
                            </figure>
                        </CollapsibleReview>

                        <CollapsibleReview title="Gili Trawangan - Pesona Lounge" rating={4} scale="drink">
                            We had a drink at the beach lounge of this bar. The service was friendly, the drinks were good, and the vibe was excellent.
                            <br />
                            Find it <a href="xxx" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">here</a>.
                            <div className="grid md:grid-cols-2 gap-2">
                                <figure className="md:col-span-1">
                                    <Photo
                                        src="travel/indonesia/gili/Pesona1"
                                        alt="Pesona Lounge, Gili Trawangan"
                                        sizes="(min-width: 768px) 35vw, 100vw"
                                        lightbox
                                        className="w-full shadow-lg my-6 cursor-pointer hover:scale-105 transition-transform duration-300"
                                    />
                                </figure>
                                <figure className="md:col-span-1">
                                    <Photo
                                        src="travel/indonesia/gili/Pesona2"
                                        alt="Pesona Lounge, Gili Trawangan"
                                        sizes="(min-width: 768px) 35vw, 100vw"
                                        lightbox
                                        className="w-full shadow-lg my-6 cursor-pointer hover:scale-105 transition-transform duration-300"
                                    />
                                </figure>
                            </div>
                            <figcaption className="text-center text-sm text-gray-600">Pesona Lounge, Gili Trawangan</figcaption>
                            <br/>
                        </CollapsibleReview>

                        {/* Lombok */}
                        <h2 id="lombok" className="text-4xl font-bold mb-4">Lombok</h2>

                        The only way to get to Lombok from Gili Trawangan is by boat. There weren't many options, so we booked a slow boat, which to be honest went smoothly. We got off at Bangsal, where we took a taxi to Kuta Lombok. <br/>
                        We only stayed in Lombok for three nights, only giving us two full days. We spent one day exploring the beaches around Kuta Lombok, and the other day visiting the interior of the island.<br/><br/>

                        <h3 id="lombok-kuta" className="text-2xl font-bold mb-4">Kuta Lombok</h3>

                        As we wanted to explore the beaches around Kuta Lombok, we rented a scooter. It took us some time to find a scooter we were happy with, as initially we wanted a 50cc scooter. We tried three rentals before we realized that no rental stocks 50cc scooters, so we ended up renting a 110cc scooter, the Honda Scoopy. We were happy with this scooter, as it was easy to drive and had enough power to get us up and down the hills around the island.<br/><br/>

                        Our first stop was Mawun beach. This was the least crowded beach of the day, which made it a good spot to relax. We got approached by local children who wanted to sell us stuff. They can be quite persistent, which can be a bit annoying, as you want to help them out, but you also know you shouldn't buy from them, as this encourages their guardians to have them to do this instead of going to school.<br/><br/>

                        <div className="grid md:grid-cols-2 gap-2">
                            <figure className="md:col-span-1">
                                <Photo
                                    src="travel/indonesia/lombok/Mawun1"
                                    alt="Mawun Beach, Lombok"
                                    className="w-full shadow-lg my-1 cursor-pointer hover:scale-105 transition-transform duration-300"
                                    lightbox
                                />
                            </figure>
                            <figure className="md:col-span-1">
                                <Photo
                                    src="travel/indonesia/lombok/Mawun2"
                                    alt="Mawun Beach, Lombok"
                                    className="w-full shadow-lg my-1 cursor-pointer hover:scale-105 transition-transform duration-300"
                                    lightbox
                                />
                            </figure>
                        </div>
                        <figure className="flex flex-col items-center">
                            <Photo
                                src="travel/indonesia/lombok/Mawun3"
                                alt="Mawun Beach, Lombok"
                                className="w-full sm:w-[100%] shadow-lg my-1 cursor-pointer hover:scale-105 transition-transform duration-300"
                                lightbox
                            />
                        </figure>
                        <figcaption className="text-center text-sm text-gray-600">Mawun Beach, Lombok</figcaption>
                        <br/>

                        After a drink and a swim at Mawun beach, we headed to Selong Belanak beach. This beach is known for its long stretch of white sand, making it perfect for learning to surf. The water was filled with tourists learning to surf, which made it a bit crowded. We rented two sunbeds and had lunch at the beach.<br/><br/>

                        <figure className="flex flex-col items-center">
                            <Photo
                                src="travel/indonesia/lombok/Selong"
                                alt="Selong Belanak Beach, Lombok"
                                className="w-full sm:w-[100%] shadow-lg my-1 cursor-pointer hover:scale-105 transition-transform duration-300"
                                lightbox
                            />
                            <figcaption className="text-center text-sm text-gray-600">Selong Belanak Beach, Lombok</figcaption>
                        </figure>
                        <br/>

                        Finally, we headed to Tempah beach. We only stayed here for a short time, as we had plans to watch sunset at a special place.<br/><br/>

                        <figure className="flex flex-col items-center">
                            <Photo
                                src="travel/indonesia/lombok/Tampah"
                                alt="Tampah Beach, Lombok"
                                className="w-full sm:w-[100%] shadow-lg my-1 cursor-pointer hover:scale-105 transition-transform duration-300"
                                lightbox
                            />
                            <figcaption className="text-center text-sm text-gray-600">Tampah Beach, Lombok</figcaption>
                        </figure>
                        <br/>

                        We had made plans to watch the sunset from Ryan Cafe, which is located on a hill just outside of Kuta Lombok. The cafe has a beautiful view over the surrounding area. We had dinner and some drinks while enjoying the sunset.<br/><br/>

                        <AnimatedPhoto src="travel/indonesia/lombok/RyanTimelapse" alt="Timelapse of the sunset" className="w-full h-auto rounded-lg" />
                        <br/><br/>

                        Kuta Lombok has another great place to watch the sunset: Bukit Murese. This is a hill located just outside of Kuta Lombok, past its F1 racetrack, and it offers a beautiful view of the sun setting over the ocean. We went there on our second day in Kuta Lombok, and we had a beautiful view of the sunset. It gets very crowded here, as this has become a popular spot for tourists to watch the sunset. The area is so big however, that you can easily find a spot to enjoy the sunset without being disturbed by other tourists.<br/><br/>

                        <PhotoCarousel images={bukitMureseImages} itemClassName="basis-[90%] pl-1 lg:basis-[40%]" />
                        <br/><br/>

                        We stayed at Kokoi Villas, which was just up the road from Xeno gym. This gym is very popular with tourists and expats due to its unique architecture. I decided to visit for a quick gym session, but the gym was rather busy with a limited number of machines and space. What's more, the gym is basically an outdoor gym, and I found working out in 30+ degrees Celsius rather challenging, so I wouldn't necessarily recommend going unless if you're used to this kind of heat.<br/><br/>

                        <figure className="flex flex-col items-center">
                            <Photo
                                src="travel/indonesia/lombok/Gym"
                                alt="Xeno Fit, Kuta Lombok"
                                className="w-full sm:w-[50%] shadow-lg my-1 cursor-pointer hover:scale-105 transition-transform duration-300"
                                lightbox
                            />
                            <figcaption className="text-center text-sm text-gray-600">Xeno Fit, Kuta Lombok</figcaption>
                        </figure>
                        <br/>

                        <h3 id="lombok-tetebatu" className="text-2xl font-bold mb-4">Tetebatu</h3>

                        We booked a day trip to Tetebatu, in Lombok's interior, from Kuta Lombok. If we had more time we would've stayed more inland, but given our time constraints we decided to do a day trip instead. This meant a 1.5 hour drive each way, though this was worth experiencing the lush interior of the island.<br/><br/>

                        We booked a walking tour that took us to some of Tetebatu's main highlights, 

                        <h3 id="lombok-food-drinks" className="text-2xl font-bold mb-4">Food & Drinks Reviews</h3>

                        <CollapsibleReview title="Kuta Lombok - Thai Thai Bar and Kitchen" rating={3.5} scale="food">
                            This is the first food we had after being consigned to the limited food options on Gili Trawangan for a week. We decided to go for Thai, as its our favorite cuisine. The food here was good, but not exceptional, and rather expensive for Lombok.
                            <br />
                            Find it <a href="https://maps.app.goo.gl/JS1kpF7X3yztJZoN7" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">here</a>.
                        </CollapsibleReview>
                        
                        <CollapsibleReview title="Kuta Lombok - Cantina Mexicana" rating={3.5} scale="food">
                            As we had some amazing Mexican food in Laos, we wanted to find out if they can make good Mexican food all around Southeast Asia, or if we had just gotten lucky. We visited this restaurant, and we soon found out this was closer to a party place than a restaurant, with loud music and a lively vibe. The food was good, though not tasting particularly authentically Mexican, and the cocktails were great. We would go back for a fun evening with great cocktails and a good vibe, but not for the food per se.
                            <br />
                            Find it <a href="https://maps.app.goo.gl/rZ8PrAeWo8fmwds97" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">here</a>.
                            <figure className="flex flex-col items-center">
                                <Photo
                                    src="travel/indonesia/lombok/CantinaMexicana"
                                    alt="Cantina Mexicana, Kuta Lombok"
                                    className="w-full sm:w-[50%] shadow-lg my-1 cursor-pointer hover:scale-105 transition-transform duration-300"
                                    lightbox
                                />
                                <figcaption className="text-center text-sm text-gray-600">Cantina Mexicana, Kuta Lombok</figcaption>
                            </figure>
                        </CollapsibleReview>

                        <CollapsibleReview title="Mana Eco Retreat" rating={5} scale="food">
                            This eco retreat is located just off the main road in Kuta Lombok and offers accommodation with services like yoga lessons, massages, and other wellness activities. We had breakfast here twice, and we were very happy with the food and the overall relaxing vibe, which was a nice escape from the busy streets of Kuta Lombok. If it wasn't fully booked, we would have stayed here.<br/>
                            The restaurant is one of the few places that offers a vegan menu, which was great for Francesca as she cannot eat eggs. She was able to eat some pastries here, which was amazing for her. We also had coffee with plant milk, which was somewhat rare in Indonesia.
                            <br />
                            Find it <a href="https://maps.app.goo.gl/8wACCeMSc2e75zUJ6" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">here</a>.
                            <figure className="flex flex-col items-center">
                                <Photo
                                    src="travel/indonesia/lombok/Mana"
                                    alt="Mana Eco Retreat, Kuta Lombok"
                                    className="w-full sm:w-[50%] shadow-lg my-1 cursor-pointer hover:scale-105 transition-transform duration-300"
                                    lightbox
                                />
                                <figcaption className="text-center text-sm text-gray-600">Mana Eco Retreat, Kuta Lombok</figcaption>
                            </figure>
                        </CollapsibleReview>

                        <CollapsibleReview title="Kuta Lombok - The Shack" rating={4.5} scale="food">
                            The Shack is a pizza restaurant located in the center of Kuta Lombok. We were very happy with our experience here, as the food was great and the vibe was nice too. We would recommend for anyone who wants a good pizza in Kuta Lombok.
                            <br />
                            Find it <a href="https://maps.app.goo.gl/KnhL9BDpDkQvcTKT9" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">here</a>.
                            <div className="grid md:grid-cols-2 gap-2">
                                <figure className="md:col-span-1">
                                    <Photo
                                        src="travel/indonesia/lombok/TheShack1"
                                        alt="The Shack, Kuta Lombok"
                                        sizes="(min-width: 768px) 35vw, 100vw"
                                        lightbox
                                        className="w-full shadow-lg my-6 cursor-pointer hover:scale-105 transition-transform duration-300"
                                    />
                                </figure>
                                <figure className="md:col-span-1">
                                    <Photo
                                        src="travel/indonesia/lombok/TheShack2"
                                        alt="The Shack, Kuta Lombok"
                                        sizes="(min-width: 768px) 35vw, 100vw"
                                        lightbox
                                        className="w-full shadow-lg my-6 cursor-pointer hover:scale-105 transition-transform duration-300"
                                    />
                                </figure>
                            </div>
                            <figcaption className="text-center text-sm text-gray-600">The Shack, Kuta Lombok</figcaption>
                        </CollapsibleReview>

                        <CollapsibleReview title="Kuta Lombok - Ryan Cafe" rating={4} scale="food">
                            This is Kuta Lombok's go-to place for sunset drinks and dinner. The main selling point is of course the view from the hill which is beautiful. It gets quite busy during sunset, so the service isn't always the best, and to be honest the food isn't anything special. However, the view and the vibe make it worth a visit.
                            <br />
                            Find it <a href="https://maps.app.goo.gl/rNtF6ybakbX9DJv19" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">here</a>.
                            <figure className="flex flex-col items-center">
                                <Photo
                                    src="travel/indonesia/lombok/Ryan1"
                                    alt="Ryan Cafe, Lombok"
                                    className="w-full sm:w-[100%] shadow-lg my-1 cursor-pointer hover:scale-105 transition-transform duration-300"
                                    lightbox
                                />
                                <figcaption className="text-center text-sm text-gray-600">Ryan Cafe, Lombok</figcaption>
                            </figure>
                            <br/>
                        </CollapsibleReview>

                        {/* Komodo National Park */}
                        <h2 id="komodo-national-park" className="text-4xl font-bold mb-4">Komodo National Park</h2>

                        {/* Nusa Penida */}
                        <h2 id="nusa-penida" className="text-4xl font-bold mb-4">Nusa Penida</h2>

                        <h3 id="penida-food-drinks" className="text-2xl font-bold mb-4">Food & Drinks Reviews</h3>

                        {/*field notes */}
                        <h2 id="field-notes" className="text-4xl font-bold mb-4">Field notes</h2>
                        <h3 id="lessons" className="text-2xl font-bold mb-4">What we would do differently</h3>
                        <ol className="list-decimal pl-5 space-y-2 mb-4">
                            <li>We stayed on Gili Trawangan for 6 nights. While we would still spend 6 nights on the Gili islands, looking back we would've preferred spending 3/4 nights on Gili Trawangan, spending the remaining 2/3 nights on Gili Meno or Gili Air.</li>
                            <li>We would spend more time in Lombok, especially in the interior of the island. We also wouldn't mind spending another day in Kuta Lombok.</li>
                            <li>We would book an even more luxurious boat to explore Komodo National Park. We were happy with our boat, but we wouldn't book the same one again (which is a choice based on personal preferences).</li>
                            <li>We would recommend not to rent a scooter on Nusa Penida, unless you're an experienced scooter driver. For Francesca, who had a scooter while growing up as a teenager, driving around on Nusa Penida was feasible. However, for Florian, who only drives a scooter on holidays, this was a bit too ambitious due to the many potholes and unpaved roads on the island.</li>
                        </ol>
                        <h3 id="takeaways" className="text-2xl font-bold mb-4">Other takeaways</h3>
                        A short summary of my main takes from this trip:
                        <ul className="list-disc pl-5 space-y-1">
                            <li>
                                <strong>Budget: </strong><br/>
                                We expected the trip to be relatively affordable, especially after our experiences in other places in Southeast Asia like Thailand, Laos, and Cambodia. We found that Indonesia was generally more expensive than these places. In Thailand, it is easy to find extremely low-cost options in tourist areas, which we found more challenging in Indonesia. To be fair, we also did not have any stomach issues this time around, which might be a result of us going to more expensive restaurants. However, this impression extends beyond just food and includes accommodation and retail costs as well. One thing that remained quite affordable was local transportation, such as taxis and scooters.
                            </li>
                            <li>
                                <strong>Best meal: </strong><br/>
                                Fabriche (esp Negroni with prosecco instead of gin)
                                Beach dinner by Lumi
                            </li>
                            <li>
                                <strong>Biggest surprise: </strong><br/>
                                We were surprised how difficult it was to find authentic Indonesian experiences, including cuisinge and local culture. Most of what we saw was heavily westernized and catered to tourists rather than locals. Most restaurants would sell Western food and play Western music, for example, even in areas that were not heavily touristic.
                            </li>
                        </ul>
                        <br/><br/>

                        {/* Hotels */}
                        <h2 id="hotels" className="text-4xl font-bold mb-4">Hotel Reviews</h2>

                        Having learned from our past trips in Southeast Asia, we were more diligent in our research and selection of hotels for this trip. Concretely, we double checked whether each accommodation has consistently positive reviews across multiple platforms, including Booking.com and Google Reviews. As such, we were happy with all hotels we stayed at, and can recommend each of the places mentioned below. Open each review to read about our experiences there! <br/>

                        <HotelReview
                            headingId="hotel-1"
                            title="Bali: Surf Lodge Canggu"
                            overallRating={4.5}
                            categories={[
                                { title: 'Staff', rating: 8 },
                                { title: 'Facilities', rating: 8 },
                                { title: 'Cleanliness', rating: 9 },
                                { title: 'Comfort', rating: 8 },
                                { title: 'Location', rating: 8 },
                                { title: 'Value for Money', rating: 10 },
                            ]}
                        >
                            On our first two nights in Bali, we stayed at the Surf Lodge in Canggu. As a three-star hotel, it offered a good balance of comfort and affordability. We were happily surprised by the common pool area, the included breakfast, and the general cleanliness of the hotel. The hotel staff helped us organize our taxi from the airport and also allowed us to book a massage via them. Both services were priced competitively. The location was convenient for exploring Canggu's beaches and cafes, but far enough from the main road that we didn't hear any of the traffic at night. We would recommend this place for anyone who's looking for a comfortable stay in Canggu on a limited budget.<br/>
                            Find it <a href="https://maps.app.goo.gl/t1AFxKbLnnXthwUL7" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">here</a>.
                            <br />
                            <div className="grid md:grid-cols-2 gap-2">
                                <figure className="md:col-span-1">
                                    <Photo
                                        src="travel/indonesia/canggu/SurfLodge1"
                                        alt="Surf Lodge, Canggu"
                                        sizes="(min-width: 768px) 35vw, 100vw"
                                        lightbox
                                        className="w-full shadow-lg my-6 cursor-pointer hover:scale-105 transition-transform duration-300"
                                    />
                                </figure>
                                <figure className="md:col-span-1">
                                    <Photo
                                        src="travel/indonesia/canggu/SurfLodge2"
                                        alt="Surf Lodge, Canggu"
                                        sizes="(min-width: 768px) 35vw, 100vw"
                                        lightbox
                                        className="w-full shadow-lg my-6 cursor-pointer hover:scale-105 transition-transform duration-300"
                                    />
                                </figure>
                            </div>
                            <figcaption className="text-center text-sm text-gray-600">Surf Lodge, Canggu</figcaption>
                            <br/>
                        </HotelReview>

                        <HotelReview
                            headingId="hotel-2"
                            title="Bali: Happy Together by Kresna Hospitality"
                            overallRating={4.5}
                            categories={[
                                { title: 'Staff', rating: 8 },
                                { title: 'Facilities', rating: 8 },
                                { title: 'Cleanliness', rating: 9 },
                                { title: 'Comfort', rating: 8 },
                                { title: 'Location', rating: 8 },
                                { title: 'Value for Money', rating: 8 },
                            ]}
                        >
                            We spent our last night of our trip in this hotel in Seminyak, Bali. The hotel was modern and well-maintained, making it a comfortable stay. The staff were friendly and helpful, helping us organize our logistics and allowing for a slightly late checkout. Our room was large, with a little living room area. We were very happy with the massive bath tub in our bathroom. Both of us could fit comfortably, with space left for a third person to squeeze in. We can recommend this hotel for anyone visiting Seminyak for a convenient and comfortable stay.<br/>
                            Find it <a href="https://maps.app.goo.gl/kRziftRcwfVmqzLY6" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">here</a>.
                            <br />
                            <figure className="flex flex-col items-center">
                                <Photo
                                    src="travel/indonesia/seminyak/HappyTogether"
                                    alt="Happy Together by Kresna Hospitality, Seminyak"
                                    className="w-full sm:w-[50%] rounded-lg shadow-lg my-6 cursor-pointer hover:scale-105 transition-transform duration-300"
                                    lightbox
                                />
                                <figcaption className="text-center text-sm text-gray-600">Happy Together by Kresna Hospitality, Seminyak</figcaption>
                            </figure>
                            <br/>
                        </HotelReview>

                        <HotelReview
                            headingId="hotel-3"
                            title="Gili Trawangan: PinkCoco"
                            overallRating={4}
                            categories={[
                                { title: 'Staff', rating: 8 },
                                { title: 'Facilities', rating: 8 },
                                { title: 'Cleanliness', rating: 9 },
                                { title: 'Comfort', rating: 9 },
                                { title: 'Location', rating: 8 },
                                { title: 'Value for Money', rating: 7 },
                            ]}
                        >
                            PinkCoco is a instagram-friendly hotel, with a vibrant decor centering around the color pink. The hotel markets itself as a hotel "for Cool Adults only". I had some reservations about the concept initially, mainly fearing that it would be overrun by the cringe instagram crowd, but it turned out to be a laid-back and calm place to stay when we were there. We would even go so far as to say that it was a bit too quiet while we were there, with no lively atmosphere inside the hotel to speak of, though this didn't bother us as we enjoyed having peace and quiet in the hotel. The rooms are spacious and comfortable, and the hotel goes the extra mile to ensure a memorable experience, for example by providing matching pink pyjamas for the guests. The staff also leaves a little surprise in the room every day, ranging from some snacks to a turtle plushie.<br/>

                            <div className="grid md:grid-cols-3 gap-2">
                                <figure className="md:col-span-1">
                                    <Photo
                                        src="travel/indonesia/gili/PinkCoco1"
                                        alt="PinkCoco, Gili Trawangan"
                                        sizes="(min-width: 768px) 35vw, 100vw"
                                        lightbox
                                        className="w-full shadow-lg my-6 cursor-pointer hover:scale-105 transition-transform duration-300"
                                    />
                                </figure>
                                <figure className="md:col-span-1">
                                    <Photo
                                        src="travel/indonesia/gili/PinkCoco2"
                                        alt="PinkCoco, Gili Trawangan"
                                        sizes="(min-width: 768px) 35vw, 100vw"
                                        lightbox
                                        className="w-full shadow-lg my-6 cursor-pointer hover:scale-105 transition-transform duration-300"
                                    />
                                </figure>
                                <figure className="md:col-span-1">
                                    <Photo
                                        src="travel/indonesia/gili/PinkCoco3"
                                        alt="PinkCoco, Gili Trawangan"
                                        sizes="(min-width: 768px) 35vw, 100vw"
                                        lightbox
                                        className="w-full shadow-lg my-6 cursor-pointer hover:scale-105 transition-transform duration-300"
                                    />
                                </figure>
                            </div>
                            <figcaption className="text-center text-sm text-gray-600">PinkCoco, Gili Trawangan</figcaption>
                            <br/>

                            Every Friday to Monday night, the hotel organizes entertainment on the beach, where a DJ plays music with some live saxophone performances, as well as a fire dance and fireworks. This event attracts visitors from all over the island, as it is the picture perfect spot for sunset on Gili Trawangan.<br/>
                            The hotel is located on the southern coast of Gili Trawangan. We chose this location so that we could enjoy a quieter and more relaxed atmosphere, away from the busier eastern part of the island, while still being close enough the cycle there if we wanted a night out. Overall, this formula worked well for us. The only downside of the location of this hotel is that its beach is not meant for swimming, meaning you have to cycle to other parts of the island if you want to take a dip in the sea. It is one of the only spots of the island where the sea is not easily accessible for a swim.<br/>
                            Overall, PinkCoco offers a unique and memorable experience, but we feel like it's instagrammability inflates the price a bit compared to other hotels on the island. That being said, the hotel provides excellent service.<br/>
                            Find it <a href="https://maps.app.goo.gl/DkP78pCAEowyfUe78" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">here</a>.
                            <br />
                            <div className="grid md:grid-cols-2 gap-2">
                                <figure className="md:col-span-1">
                                    <Photo
                                        src="travel/indonesia/gili/PinkCocoBreakfast"
                                        alt="Breakfast at PinkCoco, Gili Trawangan"
                                        sizes="(min-width: 768px) 35vw, 100vw"
                                        lightbox
                                        className="w-full shadow-lg my-6 cursor-pointer hover:scale-105 transition-transform duration-300"
                                    />
                                <figcaption className="text-center text-sm text-gray-600">Breakfast at PinkCoco, Gili Trawangan</figcaption>
                                </figure>
                                <figure className="md:col-span-1">
                                    <Photo
                                        src="travel/indonesia/gili/PinkCocoPyjama"
                                        alt="Pyjamas found in the rooms at PinkCoco, Gili Trawangan"
                                        sizes="(min-width: 768px) 35vw, 100vw"
                                        lightbox
                                        className="w-full shadow-lg my-6 cursor-pointer hover:scale-105 transition-transform duration-300"
                                    />
                                <figcaption className="text-center text-sm text-gray-600">Pyjamas found in the rooms at PinkCoco, Gili Trawangan</figcaption>
                                </figure>
                            </div>
                            <br/>
                        </HotelReview>

                        <HotelReview
                            headingId="hotel-4"
                            title="Kuta Lombok: Kokoi Villas"
                            overallRating={4.5}
                            categories={[
                                { title: 'Staff', rating: 7 },
                                { title: 'Facilities', rating: 9 },
                                { title: 'Cleanliness', rating: 9 },
                                { title: 'Comfort', rating: 9 },
                                { title: 'Location', rating: 7 },
                                { title: 'Value for Money', rating: 9 },
                            ]}
                        >
                            We stayed at Kokoi Villas for three nights. Overall we were very happy with our stay here, as we had a cute villa all to ourselves, with a small pool area, an outdoor bathroom, and an outdoor living area. The villa was clean and well-maintained, and far enough from the main street so that we did not hear the loud traffic.<br/>
                            The only note is that we had to wait 15 minutes after arriving as there was no staff present when we arrived.<br/>
                            We have a small anecdote about our stay here: On our final night, at about 3 AM, we were woken up by the sound of shaking glass. I was fast asleep with earbuds in, so by the time I had fully woken up, the sounds was already gone. I assumed there had been monkeys on the roof, so I went back to sleep. Luckily, Francesca was a bit smarter, and realized it had actually been the glass of the windows shaking due to an earthquake! I had slept through a magnitude 5 earthquake, but Francesca was wide awake and checking her smartphone every 5 minutes for updates.<br/>
                            Find it <a href="https://maps.app.goo.gl/pBNZ7jJNf6jBUpoW6" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">here</a>.
                            <br />
                            <div className="grid md:grid-cols-3 gap-2">
                                <figure className="md:col-span-1">
                                    <Photo
                                        src="travel/indonesia/lombok/Kokoi1"
                                        alt="Kokoi Villas, Kuta Lombok"
                                        sizes="(min-width: 768px) 35vw, 100vw"
                                        lightbox
                                        className="w-full shadow-lg my-6 cursor-pointer hover:scale-105 transition-transform duration-300"
                                    />
                                </figure>
                                <figure className="md:col-span-1">
                                    <Photo
                                        src="travel/indonesia/lombok/Kokoi2"
                                        alt="Kokoi Villas, Kuta Lombok"
                                        sizes="(min-width: 768px) 35vw, 100vw"
                                        lightbox
                                        className="w-full shadow-lg my-6 cursor-pointer hover:scale-105 transition-transform duration-300"
                                    />
                                </figure>
                                <figure className="md:col-span-1">
                                    <Photo
                                        src="travel/indonesia/lombok/Kokoi3"
                                        alt="Kokoi Villas, Kuta Lombok"
                                        sizes="(min-width: 768px) 35vw, 100vw"
                                        lightbox
                                        className="w-full shadow-lg my-6 cursor-pointer hover:scale-105 transition-transform duration-300"
                                    />
                                </figure>
                            </div>
                            <figcaption className="text-center text-sm text-gray-600">Kokoi Villas, Kuta Lombok</figcaption>
                            <br/>
                        </HotelReview>

                        <HotelReview
                            headingId="hotel-1"
                            title="Labuan Bajo: Seaesta"
                            overallRating={4}
                            categories={[
                                { title: 'Staff', rating: null },
                                { title: 'Facilities', rating: null },
                                { title: 'Cleanliness', rating: null },
                                { title: 'Comfort', rating: null },
                                { title: 'Location', rating: null },
                                { title: 'Value for Money', rating: null },
                            ]}
                        >
                            xxx.<br/>
                            Find it <a href="https://maps.app.goo.gl/X3QSAqsunVMzo5aA9" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">here</a>.
                            <br />
                        </HotelReview>

                        <HotelReview
                            headingId="hotel-1"
                            title="Nusa Penida: Mantra Villa"
                            overallRating={4.5}
                            categories={[
                                { title: 'Staff', rating: null },
                                { title: 'Facilities', rating: null },
                                { title: 'Cleanliness', rating: null },
                                { title: 'Comfort', rating: null },
                                { title: 'Location', rating: null },
                                { title: 'Value for Money', rating: null },
                            ]}
                        >
                            xxx.<br/>
                            Find it <a href="https://maps.app.goo.gl/TrEuBrfNQZYVWT2c6" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">here</a>.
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
                                    <a href="#bali" onClick={(e) => handleTocClick(e, 'bali')} className="block w-full text-left pl-20 font-bold hover:underline">Bali</a>
                                </li>
                                <li>
                                    <a href="#gili-islands" onClick={(e) => handleTocClick(e, 'gili-islands')} className="block w-full text-left pl-20 font-bold hover:underline">Gili Islands</a>
                                </li>
                                <li>
                                    <a href="#lombok" onClick={(e) => handleTocClick(e, 'lombok')} className="block w-full text-left pl-20 font-bold hover:underline">Lombok</a>
                                </li>
                                <li>
                                    <a href="#komodo-national-park" onClick={(e) => handleTocClick(e, 'komodo-national-park')} className="block w-full text-left pl-20 font-bold hover:underline">Komodo National Park</a>
                                </li>
                                <li>
                                    <a href="#nusa-penida" onClick={(e) => handleTocClick(e, 'nusa-penida')} className="block w-full text-left pl-20 font-bold hover:underline">Nusa Penida</a>
                                </li>
                                <li>
                                    <a href="#field-notes" onClick={(e) => handleTocClick(e, 'field-notes')} className="block w-full text-left pl-20 font-bold hover:underline">Field Notes</a>
                                </li>
                                <li>
                                    <a href="#hotels" onClick={(e) => handleTocClick(e, 'hotels')} className="block w-full text-left pl-20 font-bold hover:underline">Hotel Reviews</a>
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