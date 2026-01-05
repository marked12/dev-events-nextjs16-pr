// lib/constants.ts

export type EventData = {
    title: string;
    image: string;
    slug: string;
    location: string;
    date: string;
    time: string;
};

export const events: EventData[] = [
    {
        title: "Google I/O 2026",
        image: "/images/event1.png",
        slug: "google-io-2026",
        location: "Mountain View, CA",
        date: "May 13, 2026",
        time: "10:00 AM – 5:00 PM",
    },
    {
        title: "Apple WWDC 2026",
        image: "/images/event2.png",
        slug: "apple-wwdc-2026",
        location: "Cupertino, CA",
        date: "June 9, 2026",
        time: "9:00 AM – 6:00 PM",
    },
    {
        title: "React Conf 2026",
        image: "/images/event3.png",
        slug: "react-conf-2026",
        location: "Las Vegas, NV",
        date: "October 21, 2026",
        time: "9:30 AM – 4:30 PM",
    },
    {
        title: "Web Summit 2026",
        image: "/images/event4.png",
        slug: "web-summit-2026",
        location: "Lisbon, Portugal",
        date: "November 2, 2026",
        time: "9:00 AM – 6:00 PM",
    },
    {
        title: "ETHGlobal Berlin Hackathon",
        image: "/images/event5.png",
        slug: "ethglobal-berlin-2026",
        location: "Berlin, Germany",
        date: "March 20, 2026",
        time: "10:00 AM – 48 Hours",
    },
    {
        title: "NYC JavaScript Meetup",
        image: "/images/event6.png",
        slug: "nyc-javascript-meetup",
        location: "New York, NY",
        date: "February 12, 2026",
        time: "6:30 PM – 8:30 PM",
    },
];
