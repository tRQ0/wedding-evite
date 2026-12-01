/**
 * Every name, time, and address on the site comes from here.
 */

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
    grandparentsLabel: string
    grandparents: string
  }
  home: {
    lines: readonly string[]
    phones: readonly string[]
    mapQuery: string
  }
  banquet: {
    name: string
    lines: readonly string[]
    landmark: string
    phones: readonly string[]
    email: string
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
  phones: readonly string[]
  blessing: { line: string; meaning: string }
}

export const wedding: Wedding = {
  groom: {
    first: "Tushar",
    last: "Sharma",
    parents: "Pradeep Sharma & Beena Sharma",
    grandparents: "Omwati & Late Shri Omprakash",
    brothers: [
      "Rakesh Sharma",
      "Nares Sharma",
      "Suresh Sharma",
      "Brijesh Sharma",
      "Subash Sharma",
      "Sanjay Sharma",
      "Sushil Sharma",
      "Sudhi Sharma",
    ],
  },
  bride: {
    first: "Satakshi",
    parents: "Mr. Brajendra & Mrs. Mamta",
    addressLines: ["1009A, Rawatpur", "Kanpur"],
    grandparentsLabel: "Dada & Dadi",
    grandparents: "Late G.P. Singh & Smt. Darshan Rani",
  },
  home: {
    lines: [
      "Pradeep Sharma",
      "House No. 2471/190, second floor",
      "Totaram Bazar, Tri Nagar",
      "Delhi-110035",
    ],
    phones: ["8219265881", "9736907366"],
    mapQuery: "House No. 2471/190 Totaram Bazar Tri Nagar Delhi 110035",
  },
  banquet: {
    name: "Dreamland Banquet",
    lines: ["Sector-121, Gadhi Chukhandi Noida"],
    landmark: "Near Tikona Park Parthla Bridge",
    phones: ["7303100780", "7303100782"],
    email: "sagunbanquet2707@gmail.com",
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
  phones: ["8219265881", "9736907366"],
  blessing: {
    line: "शुभ विवाह",
    meaning: "A blessed wedding.",
  },
}

export const couple = `${wedding.groom.first} & ${wedding.bride.first}`
