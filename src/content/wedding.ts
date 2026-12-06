/**
 * Every name, time, and address on the site comes from here.
 */

export type Phone = {
  number: string
  name: string
}

export type Wedding = {
  groom: {
    first: string
    last: string
    parents: string
    grandparents: string
    brothers: readonly string[]
  }
  bride: {
    first: string
    parents: string
    addressLines: readonly string[]
    grandparents: string
    phones: readonly Phone[]
  }
  home: {
    lines: readonly string[]
    phones: readonly Phone[]
    mapQuery: string
  }
  banquet: {
    name: string
    lines: readonly string[]
    landmark: string
    mapQuery: string
  }
  when: {
    weekday: string
    dateLine: string
    dinner: string
    countdownTo: string
  }
  hosts: string
  invitationLine: string
  phones: readonly Phone[]
  blessing: { line: string; meaning: string }
  music: { youtubeId: string; title: string }
}

const groomPhones = [
  { number: "8219265881", name: "Pradeep Sharma" },
  { number: "9736907366", name: "Tushar Sharma" },
] as const satisfies readonly Phone[]

const bridePhones = [
  { number: "9336361716", name: "Brajendra" },
  { number: "7991488459", name: "Mamta" },
] as const satisfies readonly Phone[]

export const wedding: Wedding = {
  groom: {
    first: "Tushar",
    last: "Sharma",
    parents: "Mr. Pradeep Sharma & Mrs. Beena Sharma",
    grandparents: "Late Shri Om Prakash & Smt. Omwati",
    brothers: [
      "Mr. Rakesh Sharma",
      "Mr. Naresh Sharma",
      "Mr. Suresh Sharma",
      "Mr. Brijesh Sharma",
      "Mr. Subash Sharma",
      "Mr. Sanjay Sharma",
      "Mr. Sushil Sharma",
      "Mr. Sudhi Sharma",
    ],
  },
  bride: {
    first: "Satakshi",
    parents: "Mr. Brajendra & Mrs. Mamta",
    addressLines: ["Gyan Darshan Bhawan", "Plot No. 1009", "Ramlala Road, Rawatpur", "Kanpur-208019"],
    grandparents: "Late Shri Gyan Prakash & Smt. Darshan Rani",
    phones: bridePhones,
  },
  home: {
    lines: [
      "Pradeep Sharma",
      "House No. 2471/190, second floor",
      "Totaram Bazar, Tri Nagar",
      "Delhi-110035",
    ],
    phones: groomPhones,
    mapQuery: "House No. 2471/190 Totaram Bazar Tri Nagar Delhi 110035",
  },
  banquet: {
    name: "Dreamland Banquet",
    lines: ["Sector-121, Gadhi Chukhandi Noida"],
    landmark: "Near Tikona Park Parthla Bridge",
    mapQuery: "Dreamland Banquet Sector-121 Gadhi Chukhandi Noida",
  },
  when: {
    weekday: "Sunday",
    dateLine: "14 February 2027",
    dinner: "Dinner from 8pm",
    countdownTo: "2027-02-14T20:00:00+05:30",
  },
  hosts: "Pradeep Sharma & Beena Sharma",
  invitationLine: "request the honour of your presence at the wedding of their son",
  phones: [...groomPhones, ...bridePhones],
  blessing: {
    line: "शुभ विवाह",
    meaning: "A blessed wedding.",
  },
  music: {
    youtubeId: "SxlfcwqPSU4",
    title: "Jashn-e-Bahaara",
  },
}

export const couple = `${wedding.groom.first} & ${wedding.bride.first}`
