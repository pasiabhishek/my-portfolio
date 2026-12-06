const portraits = [
  ["master-aazam-birthday-celebration-portrait.jpg", "Pasi Abhishek celebrates his birthday with a chocolate cake at a restaurant.", "Pasi Abhishek sits with a birthday cake beneath the lights of a shopping and entertainment venue.", "Pasi Abhishek poses in a dark shirt with a chocolate birthday cake in a brightly lit restaurant interior.", "portrait"],
  ["master-aazam-birthday-cake-portrait.jpg", "Pasi Abhishek smiles beside a birthday cake in a restaurant.", "Pasi Abhishek celebrates at a table with a decorated cake and party lighting behind him.", "Pasi Abhishek sits beside a chocolate birthday cake in a warm restaurant setting.", "portrait"],
  ["pasi-abhishek-outdoor-portrait.jpeg", "Pasi Abhishek stands outdoors in a pale patterned shirt with his arms folded, with greenery behind him.", "Pasi Abhishek poses outdoors in a pale patterned shirt, with foliage and a softly blurred background behind him.", "Pasi Abhishek stands with folded arms in a pale patterned shirt against a leafy, softly blurred outdoor background.", "portrait"],
  ["pasi-abhishek-professional-headshot.jpeg", "Pasi Abhishek smiles at the camera in a blue jacket against a light background.", "A close headshot shows Pasi Abhishek smiling in a blue jacket against a softly lit light background.", "Pasi Abhishek looks toward the camera in a close headshot, wearing a blue jacket against a pale background.", "portrait"],
  ["pasi-abhishek-outdoor-professional-portrait.jpeg", "Pasi Abhishek stands beside a patterned outdoor railing in a pale shirt.", "Pasi Abhishek poses beside a patterned railing outdoors, with buildings and greenery in the distance.", "Pasi Abhishek stands by a geometric railing in a pale shirt, with an outdoor terrace visible behind him.", "portrait"],
  ["pasi-abhishek-black-and-white-portrait.jpeg", "Pasi Abhishek appears in a dark, high-contrast black-and-white portrait.", "A vertical monochrome portrait shows Pasi Abhishek in a dark shirt against a shadowed background.", "Pasi Abhishek faces the camera in a high-contrast black-and-white portrait with a dark background.", "portrait"],
  ["pasi-abhishek-monochrome-headshot.jpeg", "Pasi Abhishek faces the camera in a black-and-white headshot against a dark background.", "This monochrome headshot frames Pasi Abhishek from the shoulders up, with light on his face and a dark background.", "A close black-and-white headshot shows Pasi Abhishek facing forward against a nearly black backdrop.", "portrait"],
];

const stage = [
  ["pasi-abhishek-master-aazam-live-speaking-microphone-closeup.jpeg", "Pasi Abhishek speaks into a microphone on a dark stage.", "Pasi Abhishek holds a handheld microphone during a live speaking event.", "A close stage photograph shows Pasi Abhishek speaking into a microphone against a dark curtain.", "stage"],
  ["pasi-abhishek-master-aazam-live-speaking-microphone-portrait.jpeg", "Pasi Abhishek speaks into a microphone in front of dark curtains.", "Pasi Abhishek holds a microphone and speaks on a dark stage.", "Pasi Abhishek stands before dark curtains, holding a microphone near his face.", "stage"],
  ["pasi-abhishek-master-aazam-live-speaking-open-hand-gesture.jpeg", "Pasi Abhishek speaks into a microphone and gestures with an open hand.", "Pasi Abhishek addresses an audience with an open-hand gesture during a live speaking event.", "A stage photograph shows Pasi Abhishek speaking into a microphone and extending one open hand.", "stage"],
  ["pasi-abhishek-master-aazam-live-speaking-arm-gesture.jpeg", "Pasi Abhishek speaks into a microphone while gesturing across the stage.", "Pasi Abhishek extends one arm while speaking at a live event.", "Pasi Abhishek speaks into a microphone and gestures with an outstretched arm against a dark curtain.", "stage"],
  ["pasi-abhishek-master-aazam-live-speaking-stage-portrait.jpeg", "Pasi Abhishek holds a microphone during a live speaking event.", "Pasi Abhishek speaks into a handheld microphone on a dark stage.", "A stage portrait shows Pasi Abhishek holding a microphone against a dark curtain.", "stage"],
  ["master-aazam-poetry-stage-portrait.jpg", "Pasi Abhishek recites poetry with a handheld microphone on a dark stage.", "Poet Pasi Abhishek recites his poetry into a microphone on a blue-lit stage.", "Pasi Abhishek holds a microphone near his mouth while presenting poetry from a dark performance stage.", "stage"],
  ["master-aazam-poetry-open-hand.jpg", "Pasi Abhishek recites poetry on stage and extends his open hand.", "Poet Pasi Abhishek gestures toward the audience while reciting poetry into a microphone.", "Pasi Abhishek stands on a dark stage, reciting poetry and extending one open hand toward the audience.", "stage"],
  ["master-aazam-poetry-microphone.jpg", "Pasi Abhishek recites poetry closely into a microphone during a live performance.", "Pasi Abhishek looks downward while holding a handheld microphone during a live poetry performance.", "Pasi Abhishek performs poetry in a dark shirt beneath stage lighting, with a microphone held close to his mouth.", "stage"],
  ["master-aazam-poetry-stage-closeup.jpg", "Pasi Abhishek recites poetry in a close stage portrait.", "Pasi Abhishek holds a microphone and gestures during an intimate live poetry recital.", "A close stage photograph shows poet Pasi Abhishek reciting poetry and raising a hand beneath blue lighting.", "stage"],
  ["pasi-abhishek-stage-speaker-portrait.jpeg", "Pasi Abhishek holds an open book and speaks at a microphone on a dimly lit stage.", "Pasi Abhishek stands at a microphone with an open book in hand, framed by dark wood paneling and a seated audience member.", "On a dim stage, Pasi Abhishek reads from an open book while speaking into a microphone.", "stage"],
  ["pasi-abhishek-live-speaking-event.jpeg", "Pasi Abhishek speaks while holding a book beside a circular wall feature.", "Pasi Abhishek addresses a seated audience, holding a book beside a large circular feature on the wall.", "Pasi Abhishek speaks to an audience with a book in hand in a wood-paneled room.", "stage"],
  ["pasi-abhishek-microphone-presentation.jpeg", "Pasi Abhishek gestures with one hand while speaking into a microphone on stage.", "Pasi Abhishek presents at a microphone, raising one hand in front of a patterned wall.", "A vertical photograph shows Pasi Abhishek speaking at a microphone and gesturing toward the audience.", "stage"],
  ["pasi-abhishek-creative-event-speaker.jpeg", "Pasi Abhishek speaks at a microphone in front of a circular black event backdrop.", "Pasi Abhishek raises one hand while speaking at a microphone in front of a black circular backdrop.", "Pasi Abhishek addresses an audience at a microphone, with a circular sign behind him.", "stage"],
  ["pasi-abhishek-live-event-host.jpeg", "Pasi Abhishek stands at a microphone in a white shirt before a dark curtain.", "Pasi Abhishek speaks at a floor microphone in a white shirt, with a black curtain and circular sign behind him.", "A vertical stage photo shows Pasi Abhishek standing at a microphone in front of a dark curtain.", "stage"],
  ["pasi-abhishek-public-speaking-stage.jpeg", "Pasi Abhishek speaks into a handheld microphone against a dark stage background.", "Pasi Abhishek holds a microphone near his mouth on a dim stage, with a blue-black curtain behind him.", "Pasi Abhishek speaks into a handheld microphone beneath stage lighting against a dark backdrop.", "stage"],
  ["pasi-abhishek-stage-performance-01.jpeg", "Pasi Abhishek speaks at a standing microphone in a white shirt on stage.", "Pasi Abhishek stands at a microphone in a white shirt with a circular sign and dark curtains behind him.", "Pasi Abhishek faces the audience at a standing microphone on a curtained stage.", "stage"],
  ["pasi-abhishek-stage-performance-02.jpeg", "Pasi Abhishek extends one hand while speaking at a standing microphone.", "Pasi Abhishek gestures with an outstretched arm beside a microphone on a dark-curtained stage.", "Pasi Abhishek speaks into a standing microphone while extending one arm toward the audience.", "stage"],
  ["pasi-abhishek-stage-performance-03.jpeg", "Pasi Abhishek speaks at a microphone with one arm extended across the stage.", "Pasi Abhishek gestures broadly while speaking into a microphone in front of a dark curtain.", "Pasi Abhishek stands at a microphone and reaches one arm outward during a stage address.", "stage"],
  ["pasi-abhishek-stage-performance-04.jpeg", "Pasi Abhishek holds a microphone at a stage stand in a white shirt.", "Pasi Abhishek stands behind a microphone stand in a white shirt, with a circular sign behind him.", "A vertical stage view shows Pasi Abhishek holding a microphone beside its stand.", "stage"],
  ["pasi-abhishek-studio-speaking-photo.jpeg", "Pasi Abhishek reads from an open book at a microphone in a wood-paneled room.", "Pasi Abhishek looks down at an open book while speaking at a microphone in a wood-paneled interior.", "Pasi Abhishek reads from a book at a microphone, with a circular wall feature behind him.", "stage"],
  ["pasi-abhishek-live-speaking-portrait.jpeg", "Pasi Abhishek speaks into a microphone in a close vertical stage portrait.", "A close vertical image shows Pasi Abhishek holding a microphone, with a patterned backdrop behind him.", "Pasi Abhishek holds a microphone near his face in a tightly framed stage portrait.", "stage"],
  ["pasi-abhishek-microphone-event-photo.jpeg", "Pasi Abhishek holds a microphone in a pale shirt before patterned curtains.", "Pasi Abhishek speaks into a microphone in a pale shirt, with gold-patterned curtains behind him.", "A vertical photograph frames Pasi Abhishek at a microphone against ornate patterned curtains.", "stage"],
  ["pasi-abhishek-event-presentation-photo.jpeg", "Pasi Abhishek presents at a microphone with a circular wall feature behind him.", "Pasi Abhishek addresses an audience at a microphone in a wood-paneled room.", "Pasi Abhishek speaks at a standing microphone with a round architectural feature on the wall behind him.", "stage"],
];

const community = [
  ["pasi-abhishek-master-aazam-event-group-selfie.jpeg", "Pasi Abhishek poses with a group at an indoor event.", "Pasi Abhishek takes a group selfie with four other people at an indoor gathering.", "A group selfie shows Pasi Abhishek with four people in a brightly lit event venue.", "community"],
  ["pasi-abhishek-master-aazam-devfest-mumbai-selfie.jpeg", "Pasi Abhishek takes a selfie at DevFest Mumbai.", "Pasi Abhishek poses in front of a DevFest Mumbai event display.", "A portrait selfie of Pasi Abhishek in front of a DevFest Mumbai display.", "community"],
  ["pasi-abhishek-master-aazam-devfest-mumbai-event-portrait.jpeg", "Pasi Abhishek stands in front of the DevFest Mumbai event display.", "Pasi Abhishek poses at DevFest Mumbai with the event display behind him.", "A full-length event photograph shows Pasi Abhishek standing in front of a DevFest Mumbai display.", "community"],
  ["master-aazam-village-community-workshop.jpg", "Pasi Abhishek presents an educational workshop to village children.", "Pasi Abhishek stands in a rural classroom and speaks to a group of seated children.", "Pasi Abhishek gives a community education presentation to village students in a simple classroom.", "community"],
  ["master-aazam-rural-school-presentation.jpg", "Pasi Abhishek teaches students in a rural classroom and answers questions.", "Pasi Abhishek stands before village students while presenting to the seated class.", "Pasi Abhishek speaks to children in a rural school classroom beneath a row of learning charts.", "community"],
  ["master-aazam-with-rahul-ailani-actor.jpg", "Pasi Abhishek poses with actor Rahul Ailani indoors.", "Pasi Abhishek and actor Rahul Ailani smile together for a selfie in a building corridor.", "Pasi Abhishek stands beside Rahul Ailani in glasses for a close indoor portrait.", "community"],
  ["pasi-abhishek-community-event-group-photo.jpeg", "Pasi Abhishek stands with a group of people in front of a colorful display.", "Pasi Abhishek stands in a line with a group of people in a room with patterned curtains and a colorful display.", "Pasi Abhishek joins a group portrait in front of a colorful display at an indoor gathering.", "community"],
  ["pasi-abhishek-event-attendee-photo.jpeg", "Pasi Abhishek poses beside another attendee in a patterned shirt indoors.", "Pasi Abhishek stands beside another person in a patterned shirt against a decorative indoor wall.", "Pasi Abhishek poses with another attendee in front of a patterned wall.", "community"],
  ["pasi-abhishek-event-group-photo.jpeg", "Pasi Abhishek stands with a small group gathered around a table indoors.", "Pasi Abhishek and several people pose behind a table in a dimly lit room.", "Pasi Abhishek stands with a group in a dark room, with a table in front of them.", "community"],
  ["pasi-abhishek-friends-group-photo.jpeg", "Pasi Abhishek poses with three friends outdoors among leafy trees.", "Pasi Abhishek stands with three other people outdoors, surrounded by greenery.", "Pasi Abhishek joins three friends for an outdoor group photo with trees behind them.", "community"],
  ["pasi-abhishek-interview-photo.jpeg", "Pasi Abhishek appears in a close selfie with a patterned event wall behind him.", "A close selfie shows Pasi Abhishek in front of a wall covered with colorful square graphics.", "Pasi Abhishek looks into the camera in a close-up, with a grid of colorful graphics behind him.", "community"],
  ["pasi-abhishek-with-creative-mentor.jpeg", "Pasi Abhishek stands beside an older man in glasses at an indoor gathering.", "Pasi Abhishek poses beside a man with glasses in a bright room with framed artwork on the wall.", "Pasi Abhishek stands beside another man in a bright indoor space with artwork behind them.", "community"],
  ["pasi-abhishek-with-event-guest.jpeg", "Pasi Abhishek poses beside a man wearing glasses in front of a patterned wall.", "Pasi Abhishek stands with a man wearing glasses in front of a gold-patterned wall.", "A portrait shows Pasi Abhishek beside another attendee against a decorative patterned backdrop.", "community"],
];

const identity = "Pasi Abhishek (Master Aazam)";
const withIdentity = (text) => text.includes("Pasi Abhishek")
  ? text.replaceAll("Pasi Abhishek", identity)
  : `${identity}: ${text}`;
const dualNameFilename = (file) => {
  if (file.startsWith("pasi-abhishek-master-aazam-")) return file;
  if (file.startsWith("pasi-abhishek-")) return `pasi-abhishek-master-aazam-${file.slice("pasi-abhishek-".length)}`;
  if (file.startsWith("master-aazam-")) return `pasi-abhishek-master-aazam-${file.slice("master-aazam-".length)}`;
  return file;
};

const allPhotos = [...portraits, ...stage, ...community].map(([file, alt, caption, description, group]) => ({
  src: `/images/gallery/${dualNameFilename(file)}`,
  alt: withIdentity(alt),
  caption: withIdentity(caption),
  description: withIdentity(description),
  group,
}));

export const galleryPhotos = allPhotos.map((photo) => {
  // Dimensions describe the actual source files and are filled from their image headers below.
  const dimensions = {
    "pasi-abhishek-master-aazam-event-group-selfie.jpeg": [1024, 768],
    "pasi-abhishek-master-aazam-devfest-mumbai-selfie.jpeg": [1600, 1200],
    "pasi-abhishek-master-aazam-devfest-mumbai-event-portrait.jpeg": [800, 378],
    "pasi-abhishek-master-aazam-live-speaking-microphone-closeup.jpeg": [586, 293],
    "pasi-abhishek-master-aazam-live-speaking-microphone-portrait.jpeg": [604, 302],
    "pasi-abhishek-master-aazam-live-speaking-open-hand-gesture.jpeg": [574, 287],
    "pasi-abhishek-master-aazam-live-speaking-arm-gesture.jpeg": [578, 289],
    "pasi-abhishek-master-aazam-live-speaking-stage-portrait.jpeg": [606, 303],
    "master-aazam-birthday-celebration-portrait.jpg": [800, 800],
    "master-aazam-birthday-cake-portrait.jpg": [720, 525],
    "master-aazam-poetry-stage-portrait.jpg": [606, 303],
    "master-aazam-poetry-open-hand.jpg": [574, 287],
    "master-aazam-poetry-microphone.jpg": [592, 305],
    "master-aazam-poetry-stage-closeup.jpg": [592, 305],
    "master-aazam-village-community-workshop.jpg": [1068, 509],
    "master-aazam-rural-school-presentation.jpg": [720, 315],
    "master-aazam-with-rahul-ailani-actor.jpg": [660, 524],
    "pasi-abhishek-outdoor-portrait.jpeg": [1600, 1600],
    "pasi-abhishek-professional-headshot.jpeg": [800, 801],
    "pasi-abhishek-outdoor-professional-portrait.jpeg": [708, 877],
    "pasi-abhishek-black-and-white-portrait.jpeg": [720, 1612],
    "pasi-abhishek-monochrome-headshot.jpeg": [708, 814],
    "pasi-abhishek-stage-speaker-portrait.jpeg": [1280, 720],
    "pasi-abhishek-live-speaking-event.jpeg": [1280, 720],
    "pasi-abhishek-microphone-presentation.jpeg": [720, 1280],
    "pasi-abhishek-creative-event-speaker.jpeg": [1031, 1280],
    "pasi-abhishek-live-event-host.jpeg": [660, 710],
    "pasi-abhishek-public-speaking-stage.jpeg": [587, 301],
    "pasi-abhishek-stage-performance-01.jpeg": [1594, 698],
    "pasi-abhishek-stage-performance-02.jpeg": [708, 430],
    "pasi-abhishek-stage-performance-03.jpeg": [709, 446],
    "pasi-abhishek-stage-performance-04.jpeg": [330, 355],
    "pasi-abhishek-studio-speaking-photo.jpeg": [714, 1599],
    "pasi-abhishek-live-speaking-portrait.jpeg": [699, 865],
    "pasi-abhishek-microphone-event-photo.jpeg": [714, 1599],
    "pasi-abhishek-event-presentation-photo.jpeg": [709, 479],
    "pasi-abhishek-community-event-group-photo.jpeg": [1080, 532],
    "pasi-abhishek-event-attendee-photo.jpeg": [720, 1280],
    "pasi-abhishek-event-group-photo.jpeg": [1280, 720],
    "pasi-abhishek-friends-group-photo.jpeg": [704, 307],
    "pasi-abhishek-interview-photo.jpeg": [1599, 714],
    "pasi-abhishek-with-creative-mentor.jpeg": [702, 426],
    "pasi-abhishek-with-event-guest.jpeg": [677, 509],
  };
  const filename = photo.src.split("/").at(-1);
  const dimensionsEntry = Object.entries(dimensions).find(([key]) => dualNameFilename(key) === filename);
  const dimensionsForPhoto = dimensionsEntry?.[1];
  return { ...photo, width: dimensionsForPhoto[0], height: dimensionsForPhoto[1] };
});

export const galleryGroups = [
  { id: "portraits", title: "Portraits", intro: "Portraits show Pasi Abhishek in both outdoor settings and close studio-style framing.", photos: galleryPhotos.filter((photo) => photo.group === "portrait") },
  { id: "stage", title: "Stage and speaking", intro: "These photographs show Pasi Abhishek reading, presenting, or speaking at a microphone.", photos: galleryPhotos.filter((photo) => photo.group === "stage") },
  { id: "community", title: "Events and community", intro: "Group and candid photographs place Pasi Abhishek alongside other people in indoor and outdoor settings.", photos: galleryPhotos.filter((photo) => photo.group === "community") },
];
