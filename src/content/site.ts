// All site copy and configurable links live here for easy author updates.
export const site = {
  author: "Ming C. Scott",
  title: "Men in the Wild West",
  // Set to the official store URL once confirmed; empty shows "Coming soon".
  purchaseUrl: "",
  // Set once confirmed; empty hides the email line.
  contactEmail: "",
  // Add real profiles only, e.g. { label: "Instagram", url: "https://..." }
  social: [] as { label: string; url: string }[],
  bookInfo: [
    ["Author", "Ming C. Scott"],
    ["Title", "Men in the Wild West"],
    ["Genre", "Historical Fiction"],
    ["Copyright", "2026"],
    ["Chapters", "31"],
    ["Publisher", "Collingwood Press"],
  ],
};

export const nav = [
  { label: "Home", href: "#home" },
  { label: "About the Author", href: "#author" },
  { label: "The Book", href: "#book" },
  { label: "The Story", href: "#journey" },
  { label: "Excerpt", href: "#excerpt" },
  { label: "Contact", href: "#contact" },
];

export const journey = [
  { n: "01", place: "Guangdong, China", year: "1864", text: "The beginning of an extraordinary journey. Under the Qing Dynasty, young farmers of the southern coast hear of a far-off “Gold Mountain.”" },
  { n: "02", place: "Across the Pacific", year: "The Crossing", text: "Leaving home behind in pursuit of a new life — a perilous voyage toward a land none of them has seen." },
  { n: "03", place: "The Golden Mountain", year: "California", text: "Arriving in California and confronting an unfamiliar world of new customs, new languages, and open contempt." },
  { n: "04", place: "The Transcontinental Railroad", year: "Sierra Nevada", text: "Chinese and Irish immigrants face adversity side by side, carving a historic railroad through the most dangerous mountains of the West." },
];

export const characters = [
  { name: "Tiger Li", role: "The Protagonist", text: "A courageous young Chinese immigrant whose determination and resilience carry him across cultures and through the challenges of the American frontier." },
  { name: "Thomas", role: "The Engineer", text: "A Civil War veteran and engineering assistant whose journey becomes intertwined with Tiger Li’s." },
  { name: "Big John", role: "The Irishman", text: "A burly Irishman whose story reflects the experiences of Irish immigrants in the American West." },
];

export const themes = [
  { title: "East Meets West", text: "Two ancient traditions collide on a new frontier." },
  { title: "Courage and Survival", text: "Bare hands, ingenuity and endurance against the mountains." },
  { title: "Brotherhood Beyond Borders", text: "Rivals become allies when the work is life or death." },
  { title: "The Immigrant Experience", text: "From rejection and contempt to acceptance and respect." },
  { title: "Cultural Identity", text: "Holding on to who you are in a land that asks you to change." },
  { title: "A Forgotten Legacy", text: "Bringing overlooked railroad pioneers back into history." },
];

// Short manuscript excerpt — edit freely after author approval.
export const excerpt = {
  chapter: "Chapter 1",
  title: "Always A Way Out",
  paragraphs: [
    "It was the year 1864 under the Qing Dynasty, in Guangdong, south of China.",
    "Since summer began, this was the hottest day. As the fiery sun gradually sank below the horizon, the scorched earth finally caught its breath. A young man walked along a rural path outside the village. He wore a worn-out bamboo hat pulled low over his face, a blue Chinese collared tunic, and black trousers rolled up to his calves. A blue cloth bundle hung from his shoulder, and dust-covered straw sandals covered his feet. His weary appearance spoke volumes about the long, rough journey he had endured.",
    "Now, the setting sun cast his shadow across the rice paddies bordering the path. The silent shadow moved swiftly, keeping pace with his hurried steps.",
    "After a day of labor, the villagers returned from the fields. Carrying farming tools on their shoulders and herding water buffalo, they walked beneath the fading sunset. Their curious eyes fell upon the unfamiliar silhouette of this young man, wondering which relative or friend had come to seek refuge here. Yet this youth did not seem like a stranger newly arrived to stay with kin. He didn’t look around, instead taking shortcuts with practiced ease, leaping over the narrow rice paddy paths.",
    "In the blink of an eye, he entered the village and headed straight for one of the wealthier households. He charged up the stone steps of the mansion in long strides, raised both hands high, and banged forcefully on the two tall, sturdy vermilion doors: thud! thud! thud! This prominent family was Doctor Li’s, a famous herbal doctor in the coastal areas of Guangdong.",
  ],
};
