// Google reviews shown on the website.
//
// HOW TO FILL THIS IN (takes about 10 minutes):
//   1. Open your Google reviews page (BUSINESS.googleReviewsUrl in business.ts).
//   2. Pick up to 10 genuine 5-star reviews you want to show.
//   3. Copy each reviewer's name, how long ago it was posted, and the review text EXACTLY as written.
//   4. Add one entry per review below. Do not edit or invent wording.
//   5. Set GOOGLE_RATING_SUMMARY to your real total number of Google reviews.
//
// While this list is empty the review cards are hidden and only the "Read Google Reviews" button shows.

export interface GoogleReview {
  name: string
  when: string // e.g. '2 months ago'
  text: string
  rating?: 5
}

export const GOOGLE_RATING_SUMMARY: { label: string; rating: string; count: string } | null = {
  label: 'EXCELLENT',
  rating: '4.7',
  count: '4,365',
}

// Copied word for word from the 5-star Google reviews. "when" is relative to Nov 2026, so refresh it now and then.
export const GOOGLE_REVIEWS: GoogleReview[] = [
  { name: "M Rajesh Prabhu", when: "3 months ago", text: "It was very clean overall. The receptionist was incredibly polite and helpful with everything I asked, and the service was excellent. The toilet was also perfectly clean. Highly recommend it for anyone looking for a reliable budget stay near the Central Railway station!" },
  { name: "Ajay Dahibhate", when: "a month ago", text: "Had a wonderful experience. Polite staff, great location, its right near to Chennai central railway station, clean room, great price. Highly recommended." },
  { name: "Bhaskar Rao Pasupuleti", when: "3 months ago", text: "The room was absolutely neat and clean. We are senior citizens and had a comfortable stay for one night. Receptionists Jayasree and Akash were very friendly and supportive. We highly recommend this hotel." },
  { name: "Sahaya Lipton", when: "a week ago", text: "The hotel cleanliness is very good and reseption handling the customer in really polite and nice overall is very nice hotel and budget friendly" },
  { name: "Alex Alex", when: "3 months ago", text: "Rooms are neat and clean my first visit to this hotel.... Good stay and feel comfortable well behavior of staffs very helpful and kind reception managers... Warm welcome of ladies staff in the reception very polite and kindful...." },
  { name: "Ashok More", when: "3 months ago", text: "Rooms are neat and clean... Helping staffs in the reception and good room boys available for all time... Pleasant stay... Special thanks to reception madam very helpful and polite guiding the places to go ...." },
  { name: "Sakthi Vel", when: "3 months ago", text: "Good Hotel. Service is best hotel room and bath room neat clean all room boys and managers are fantastic 24hours room service available every thing good it's look simple and old but neatness and cleanness are very good.... The reception madam is taking care of all needs and make comfortable stay.... Really good👍💯 try this 🤩" },
  { name: "Siddique Al-Akbar", when: "a month ago", text: "Very good experience! Clean room. Very good staff.. definitely booking next time" },
  { name: "Manish Narendra Dave", when: "3 months ago", text: "Good & clean hotel. Excellent room service. Very helpful staff. Good location at reasonable price." },
  { name: "vishal k", when: "a month ago", text: "I'm from Bangalore Karnataka this is 1st time I'm coming to this room bhimas inn chennai room was very very neat and clean no any problem but AC is little no air all are fine no problem👍👍" },
]
