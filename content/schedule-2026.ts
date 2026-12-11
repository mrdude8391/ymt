// One stop on the schedule. Stops with no public address (private bookings,
// TV appearances) carry a `note` to show instead of a map link.
export type Performance = {
  time: string;
  location: string;
  address?: string;
  note?: string;
};

export type ScheduleDay = {
  date: Date;
  performances: Performance[];
};

export const SCHEDULE_2026: ScheduleDay[] = [
  {
    date: new Date("Sunday, February 1, 2026"),
    performances: [
      {
        time: "2:00 PM",
        location: "Ching Kwok Temple",
        address: "300 Bathurst St, Toronto",
      },
    ],
  },
  {
    date: new Date("Saturday, February 7, 2026"),
    performances: [
      {
        time: "12:00 PM",
        location: "Upper Canada Mall",
        address: "17600 Yonge St, Newmarket",
      },
      {
        time: "2:00 PM",
        location: "Raptors 905",
        address: "Paramount Fine Foods Center 5500 Rose Cherry Pl, Mississauga",
      },
      {
        time: "2:45 PM",
        location: "Hillcrest Mall",
        address: "Hillcrest Mall, 9350 Yonge St, Richmond Hill",
      },
    ],
  },
  {
    date: new Date("Tuesday, February 10, 2026"),
    performances: [
      {
        time: "12:15 PM",
        location: "Waterpark Place",
        address: "Waterpark Place, 20 Bay St, Toronto",
      },
      {
        time: "7:15 PM",
        location: "Quintessentially Canada",
        note: "Private Corporate Dinner",
      },
    ],
  },
  {
    date: new Date("Wednesday, February 11, 2026"),
    performances: [
      {
        time: "6:00 PM",
        location: "Lion Dance Workshop at The Well",
        address: "The Well, 486 Front St W, Toronto",
      },
    ],
  },
  {
    date: new Date("Thursday, February 12, 2026"),
    performances: [
      {
        time: "10:00 AM",
        location: "Private College",
        note: "Private Performance",
      },
      {
        time: "4:00 PM",
        location: "Google",
        note: "Private Performance",
      },
      {
        time: "6:00 PM",
        location: "Kung Fu Workshop at The Well",
        address: "The Well, 486 Front St W, Toronto",
      },
    ],
  },
  {
    date: new Date("Friday, February 13, 2026"),
    performances: [
      {
        time: "7:30 PM",
        location: "Sugar Cafe & Lounge",
        address:
          "Sugar Cafe & Lounge, 550 York Regional Rd 7, Building E, Floor 2, Unit 281, Richmond Hill",
      },
      {
        time: "8:00 PM",
        location: "ROM After Dark",
        address: "ROM, 100 Queens Park, Toronto",
      },
    ],
  },
  {
    date: new Date("Saturday, February 14, 2026"),
    performances: [
      {
        time: "11:00 AM",
        location: "Hashim No Frills",
        address: "681 Silver Star Blvd, Scarborough",
      },
      {
        time: "2:30 PM",
        location: "Royal Ontario Museum",
        address: "ROM, 100 Queens Park, Toronto",
      },
      {
        time: "3:30 PM",
        location: "Royal Ontario Museum",
        address: "ROM, 100 Queens Park, Toronto",
      },
    ],
  },
  {
    date: new Date("Sunday, February 15, 2026"),
    performances: [
      {
        time: "12:30 PM",
        location: "Chinese Cultural Center",
        address: "5183 Sheppard Ave E, Scarborough",
      },
      {
        time: "12:30 PM",
        location: "The Well",
        address: "The Well, 486 Front St W, Toronto",
      },
      {
        time: "2:30 PM",
        location: "Royal Ontario Museum",
        address: "ROM, 100 Queens Park, Toronto",
      },
      {
        time: "3:00 PM",
        location: "Upper Canada Mall",
        address: "Upper Canada Mall, 17600 Yonge St, Newmarket",
      },
      {
        time: "3:30 PM",
        location: "Royal Ontario Museum",
        address: "ROM, 100 Queens Park, Toronto",
      },
      {
        time: "11:30 PM",
        location: "AMPM",
        address: "AMPM, 1566 Queen St W, Toronto",
      },
    ],
  },
  {
    date: new Date("Monday, February 16, 2026"),
    performances: [
      {
        time: "2:30 PM",
        location: "Royal Ontario Museum",
        address: "ROM, 100 Queens Park, Toronto",
      },
      {
        time: "3:30 PM",
        location: "Royal Ontario Museum",
        address: "ROM, 100 Queens Park, Toronto",
      },
      {
        time: "11:00 PM",
        location: "Ching Kwok Temple",
        address: "300 Bathurst St, Toronto",
      },
    ],
  },
  {
    date: new Date("Tuesday, February 17, 2026"),
    performances: [
      {
        time: "11:00 AM",
        location: "Joyous Chinese Cuisine",
        address: "5505 Leslie St, North York",
      },
      {
        time: "11:30 AM",
        location: "The Moon Restaurant",
        address: "165 York Blvd, Richmond Hill",
      },
      {
        time: "12:30 PM",
        location: "Purple Orchid",
        address: "280 West Beaver Creek Rd, Richmond Hill",
      },
      {
        time: "2:00 PM",
        location: "Times Square Parade",
        address: "550 HWY 7, Richmond Hill",
      },
      {
        time: "2:00 PM",
        location: "Ching Kwok Temple",
        address: "300 Bathurst St, Toronto",
      },
    ],
  },
  {
    date: new Date("Wednesday, February 18, 2026"),
    performances: [
      {
        time: "9:00 AM",
        location: "Private Institution",
        note: "Private Performance",
      },
      {
        time: "11:00 AM",
        location: "Orient Bistro",
        address: "8601 Warden Ave, Unit 4-6, Unionville",
      },
      {
        time: "12:00 PM",
        location: "Asian Dragon Buffet",
        address: "2900 Warden Ave, Unit 202A, Scarborough",
      },
      {
        time: "12:30 PM",
        location: "Orient Bistro",
        address: "8601 Warden Ave, Unit 4-6, Unionville",
      },
      {
        time: "1:30 PM",
        location: "Golden Plaza Mall",
        address: "330 York Regional Rd 7 #328, Richmond Hill",
      },
      {
        time: "2:00 PM",
        location: "Gerrard Square",
        address: "1000 Gerrard St E, Toronto",
      },
      {
        time: "6:00 PM",
        location: "The Dunfield",
        note: "Private Performance",
      },
      {
        time: "7:00 PM",
        location: "TDSB Public School",
        note: "Private Performance",
      },
    ],
  },
  {
    date: new Date("Thursday, February 19, 2026"),
    performances: [
      {
        time: "9:00 AM",
        location: "UofT OISE - Private School",
        note: "Private Performance",
      },
      {
        time: "12:15 PM",
        location: "Oxford Richmond Adelaide",
        address: "100 Adelaide St W, Toronto",
      },
      {
        time: "5:00 PM",
        location: "DDSB School",
        note: "Private Performance",
      },
    ],
  },
  {
    date: new Date("Friday, February 20, 2026"),
    performances: [
      {
        time: "6:30 AM",
        location: "CP24",
        note: "Live on TV",
      },
      {
        time: "12:00 PM",
        location: "Cafe Hollywood",
        address: "7240 Kennedy Rd, Markham",
      },
      {
        time: "2:30 PM",
        location: "Shoppes of the Parkway",
        address: "670 HWY 7, Richmond Hill",
      },
      {
        time: "7:00 PM",
        location: "Casa Deluz",
        address: "1571 Sandhurst Cir, Scarborough",
      },
    ],
  },
  {
    date: new Date("Saturday, February 21, 2026"),
    performances: [
      {
        time: "10:30 AM",
        location: "Vi's No Frills",
        address: "360 McLevin Ave, Toronto",
      },
      {
        time: "12:00 PM",
        location: "Chinatown Center",
        address: "222 Spadina Ave, Toronto",
      },
      {
        time: "12:30 PM",
        location: "Purple Orchid",
        address: "280 West Beaver Creek Rd, Richmond Hill",
      },
      {
        time: "1:00 PM",
        location: "Dragon City Mall",
        address: "280 Spadina Ave, Toronto",
      },
      {
        time: "1:45 PM",
        location: "Asian Dragon Buffet",
        address: "2900 Warden Ave, Unit 202A, Scarborough",
      },
      {
        time: "2:30 PM",
        location: "Times Square",
        address: "550 HWY 7, Richmond Hill",
      },
      {
        time: "3:00 PM",
        location: "Chinatown Center",
        address: "222 Spadina Ave, Toronto",
      },
      {
        time: "7:00 PM",
        location: "Casino Rama Gaming House - Mississauga",
        address: "2295 Battleford Rd, Mississauga",
      },
      {
        time: "11:59 PM",
        location: "JSTDRMN",
        address: "25 Commercial Rd Unit 9, East York",
      },
    ],
  },
  {
    date: new Date("Sunday, February 22, 2026"),
    performances: [
      {
        time: "12:00 PM",
        location: "Mississauga Chinatown",
        address: "888 Dundas St E, Mississauga",
      },
      {
        time: "12:30 PM",
        location: "Purple Orchid",
        address: "280 West Beaver Creek Rd, Richmond Hill",
      },
      {
        time: "4:00 PM",
        location: "Casino Rama Gaming House - Scarborough",
        address: "991 Kennedy Rd, Scarborough",
      },
      {
        time: "5:00 PM",
        location: "Yorkdale Shopping Center",
        address: "3401 Dufferin St, North York",
      },
      {
        time: "7:30 PM",
        location: "Asian Dragon Buffet",
        address: "222 Spadina Ave, Toronto",
      },
    ],
  },
  {
    date: new Date("Wednesday, February 25, 2026"),
    performances: [
      {
        time: "6:15 PM",
        location: "Ascend Canada",
        note: "Private Performance",
      },
    ],
  },
  {
    date: new Date("Thursday, February 26, 2026"),
    performances: [
      {
        time: "12:00 PM",
        location: "Salesforce",
        note: "Private Performance",
      },
      {
        time: "2:00 PM",
        location: "Retirement Home",
        note: "Private Performance",
      },
    ],
  },
  {
    date: new Date("Saturday, February 28, 2026"),
    performances: [
      {
        time: "12:00 PM",
        location: "King Square Shopping Center",
        address: "9390 Woodbine Ave, Markham",
      },
    ],
  },
];
