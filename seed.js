const axios = require('axios');

const verticals = [
    {
        slug: "startup",
        name: "FoundersConnect",
        config: {
            primaryColor: "#007AFF",
            terminology: {
                match: "Connect"
            }
        },
        schema: {
            role: { type: "text", label: "Role", options: ["Founder", "CTO", "Investor"] },
            stage: { type: "select", label: "Stage", options: ["Idea", "MVP", "Revenue"] },
            bio: { type: "textarea", label: "Bio" }
        }
    },
    {
        slug: "tennis",
        name: "RallyPoint",
        config: {
            primaryColor: "#28cd41",
            terminology: {
                match: "Rally"
            }
        },
        schema: {
            ntrp: { type: "slider", label: "NTRP Level", min: 1.0, max: 7.0, step: 0.5 },
            hand: { type: "select", label: "Playing Hand", options: ["Right", "Left"] },
            availability: { type: "multiselect", label: "Availability", options: ["Weekdays", "Weekends"] }
        }
    }
];

async function seed() {
    for (const v of verticals) {
        try {
            await axios.post('http://localhost:3000/verticals', v);
            console.log(`Seeded ${v.name}`);
        } catch (e) {
            if (e.response && e.response.status === 409) {
                console.log(`${v.name} already exists`);
            } else {
                console.error(`Failed to seed ${v.name}:`, e.message);
            }
        }
    }
}

seed();
