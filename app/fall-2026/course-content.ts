export const course = {
  term: "Fall 2026",
  time: "Mon 9–12",
  credits: "4 Credits",
  instructor: { name: "shuang cai", href: "https://shuangcai.cargo.site/" },
  ga: "Jisoo Kim",
  syllabusHref: "https://docs.google.com/document/d/1hI8jLldc1hYKk_lHXp42A9DLrX_FZLUBdjsx1WyKek0/edit?usp=sharing",
  scheduleSummary: "The course will be 1 time per week for 3 hours for a total of 14 weeks.",
};

export const courseDescription = [
  "This class is for students interested in making, displaying, and installing art for interactive media art exhibitions. This class will prepare you to apply for and develop work for open calls and everything else that happens after you are selected. The class will have an opportunity to exhibit a group show in a real NYC gallery towards the end of the semester. The students will collaborate to title, describe, and document the works in the show. They will also have an opportunity to do a public talk back about their work, organize a reception, and add a piece to their portfolio.",
];

export const originalCourseDeveloper = {
  text: "Original Course Development by",
  name: "Blair Simmons",
  href: "https://blairsimmons.com/",
  affiliation: "NYU Tisch School of the Arts",
};

export const presentations = [
  {
    title: "Reading Presentation / Discussion Leader",
    timing: "20 mins presentation, 20 mins discussion",
    paragraphs: [
      "For five weeks of the semester, three students will be responsible for leading the class’s engagement with the assigned readings. Each student will sign up for one reading week.",
      "The team may decide how to organize the presentation portion. You may work together on one integrated presentation, or divide the readings, concepts, or perspectives among yourselves and present separately. There is no required format as long as the presentation collectively gives the class useful ways into the week’s material.",
      "A successful reading presentation should leave the class with something to think with (~20mins).",
      "After presenting, you (and your co-presenters) will collaborate to lead the class on a discussion of the reading (~20 mins). Your discussion should build from the readings but does not need to remain confined to them.",
    ],
    bullets: [],
  },
  {
    title: "Media Object Presentation / Discussion Leader",
    timing: "20 mins",
    paragraphs: [
      "All students will sign up to present on a media object, reading, event, or phenomenon related to the concepts we are exploring—either something referenced (but not developed) that speaks to its themes.",
    ],
    bullets: [
      "Summarize",
      "Perhaps an intriguing intro / a hook (optional)",
      "Who wrote it/made it and when (include the historical context)",
      "List questions you have (and maybe your speculative answers)",
      "What resonated? What did you take issue with/disagree with?",
      "Terms that need to be defined",
      "Images with citation (if relevant)",
      "Relevant methodologies or processes (if relevant)",
      "Consider leading a short group activity (optional but encouraged)",
      "Fun theme and transitional animations (optional)",
    ],
  },
];
export const showPhotoCredit = "Photography by Jayda Wang, Audrey Oh, and Jisoo Kim.";
const showPhotoNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15, 16];
export const showPhotos = showPhotoNumbers.map((number) => ({
  src: `/images/show-documentation/photo-${number}.webp`,
  alt: `Would You Like the Usual? exhibition documentation, photo ${number}`,
}));
