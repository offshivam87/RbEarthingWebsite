// ─── Office / Branch Locations ──────────────────────────────────────────────
// Shown in the "Our Offices" section of the contact page.
//
// Fields:
//   id          unique key
//   city        short label for the map switcher
//   type        short tag shown on the card (e.g. "Head Office", "Branch")
//   name        card title
//   address     array of address lines
//   phones      array of phone numbers (display format; tel: link is derived)
//   emails      array of email addresses
//   hours       business hours text (optional)
//   mapQuery    text Google Maps searches for (name + address works best)
//   mapEmbed    optional exact Google Maps embed URL (Share → Embed a map).
//               If set, it is used instead of mapQuery for the iframe.
//
// TODO: replace the placeholder branches below with the real details.

export const locations = [
    {
        id: "ludhiana",
        city: "Ludhiana",
        type: "Head Office",
        name: "Head Office – Ludhiana",
        address: ["RB Earthing Company", "Ludhiana, Punjab – 141003", "India"],
        phones: ["+91 91400 73153"],
        emails: ["rbearthingcompany@gmail.com"],
        hours: "Mon – Sat: 9:00 AM – 6:00 PM",
        mapQuery: "RB Earthing Company, Ludhiana, Punjab",
        mapEmbed:
            "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3423.6227319486443!2d75.87027957619819!3d30.897213277663795!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391a837e721e76e1%3A0xfb3a05538dc5548d!2sRB%20Earthing%20Company!5e0!3m2!1sen!2sin!4v1792170926439!5m2!1sen!2sin",
    },
    // ── Placeholders: replace address / phone / email with real details ──
    {
        id: "gorakhpur",
        city: "Gorakhpur",
        type: "Branch Office",
        name: "Branch Office – Gorakhpur",
        address: ["Saraya, Chhapiya", "Gorakhpur - 273016, Uttar Pradesh", "India"],
        phones: ["+91 91980 02532"],
        emails: ["rbearthingcompany005@gmail.com"],
        hours: "Mon – Sat: 9:00 AM – 6:00 PM",
        mapQuery: "RB Earthing Company,Gorakhpur, Uttar Pradesh",
        mapEmbed: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3563.500499707676!2d83.3035!3d26.7284!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3991412df18f2e6d%3A0xf41db1b0d0345788!2s%2C%20Saraya%2C%20Chhapiya%2C%20Uttar%20Pradesh%20273016!5e0!3m2!1sen!2sin!4v1796109549567!5m2!1sen!2sin"
    },
    {
        id: "dehradun",
        city: "Dehradun",
        type: "Branch Office",
        name: "Branch Office – Dehradun",
        address: ["Inderpur,badri Kedar Enclave Lane no.6 ,badripur Near Defence colony ", "Dehradun, Uttarakhand", "India"],
        phones: ["+91 91400 73153"],
        emails: ["rbearthingcompany@gmail.com"],
        hours: "Mon – Sat: 9:00 AM – 6:00 PM",
        mapQuery: "Dehradun, Uttarakhand, India",
        mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d55133.64236539989!2d78.00387314194155!3d30.26977937963766!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3909290a2a847703%3A0x321e7d4a7bc9e569!2sRB%20Earthing%20company!5e0!3m2!1sen!2sin!4v1796109805413!5m2!1sen!2sin"
    },
];

export function getMapEmbedUrl(location) {
    if (location.mapEmbed) return location.mapEmbed;
    return `https://maps.google.com/maps?q=${encodeURIComponent(
        location.mapQuery
    )}&z=15&output=embed`;
}

export function getDirectionsUrl(location) {
    return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
        location.mapQuery
    )}`;
}
