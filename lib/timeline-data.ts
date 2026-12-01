/**
 * Exhibit content lives here. Edit text, dates, images, videos, and sources
 * without touching any component.
 *
 * Advertisement images: place files in /public/ads/ and set `advertisement.src`
 * (e.g. "/ads/1920s-model-t.jpg"). Leave `src` empty to show an upload slot.
 *
 * Videos: set `video.youtubeId` to the ID from a YouTube URL
 * (https://www.youtube.com/watch?v=THIS_PART). Leave empty to show a slot.
 *
 * Slogans: `status: "documented"` marks widely documented slogans; still confirm
 * each against the primary advertisement you cite. Use `status: "verify"` for
 * anything not yet confirmed, or set `slogan: null` when none is attributed.
 */

export const FILTER_BRANDS = ["Ford", "Chevrolet", "Volkswagen", "Toyota"] as const
export type Brand = (typeof FILTER_BRANDS)[number]

export type EraStyle = "vintage" | "midcentury" | "modern"

export interface Slogan {
  text: string
  attribution: string
  status: "documented" | "verify"
}

export interface SourceRef {
  label: string
  url?: string
}

export interface Era {
  id: string
  label: string
  navLabel: string
  title: string
  manufacturers: string[]
  brands: Brand[]
  campaign: string
  slogan: Slogan | null
  summary: string
  background: string
  strategy: string
  culture: string
  claimsVsReality: string
  targetAudience: string
  imagery: string
  coreMessage: string
  style: EraStyle
  illustration: { src: string; alt: string }
  advertisement: {
    src: string
    alt: string
    suggestion: string
    credit: string
  }
  video: { youtubeId: string; title: string } | null
  videoNote?: string
  sources: SourceRef[]
}

const ILLUSTRATION = {
  vintage: {
    src: "/images/era-early.png",
    alt: "Illustration of an early open touring car on a country road",
  },
  midcentury: {
    src: "/images/era-midcentury.png",
    alt: "Illustration of a mid-century two-tone sedan with tailfins outside a suburban house",
  },
  modern: {
    src: "/images/era-modern.png",
    alt: "Photograph-style image of an unbranded electric crossover at a charging station",
  },
} as const

export const ERAS: Era[] = [
  {
    id: "1920s",
    label: "1920s",
    navLabel: "1920s",
    title: "The Model T and Mass Automobile Ownership",
    manufacturers: ["Ford"],
    brands: ["Ford"],
    campaign: "Ford Model T print advertising",
    slogan: null,
    summary:
      "Ford sold the automobile as an everyday tool: affordable, durable, and within reach of ordinary working families.",
    background:
      "Introduced in 1908, the Model T became the first car many American households owned. Ford's moving assembly line, adopted at the Highland Park plant in 1913, steadily cut production costs, and Ford lowered the car's price repeatedly over the following decade. By the time production ended in 1927, more than fifteen million Model Ts had been built.",
    strategy:
      "Model T advertising leaned on utility rather than glamour. Ads emphasized low price, economy of operation, ease of repair, and the car's ability to handle rough rural roads. The product itself was the argument: one standardized car, made cheaper every year, for the widest possible market.",
    culture:
      "The Model T linked automobile ownership to independence for farmers and small-town families, connecting isolated communities to markets, schools, and towns. Its advertising helped define the car as a practical necessity rather than a luxury for the wealthy.",
    claimsVsReality:
      "The practical message matched a deliberately simple product: few options and, from 1914 to 1925, only black paint, which dried fastest on the line. As the decade went on, rivals such as Chevrolet offered more colors, more comfort, annual styling changes, and installment financing. Ford's utility-first message lost ground, and the Model T was replaced by the Model A in 1927.",
    targetAudience: "Farmers, rural families, and first-time working-class buyers",
    imagery: "The car shown at work: on country roads, on farms, and in everyday family use",
    coreMessage: "Affordability, reliability, and practical transportation",
    style: "vintage",
    illustration: ILLUSTRATION.vintage,
    advertisement: {
      src: "",
      alt: "Original Ford Model T advertisement",
      suggestion: "Add an original 1920s Ford Model T print advertisement.",
      credit: "",
    },
    video: null,
    videoNote: "Pre-television era: advertising appeared in print, on billboards, and in dealer materials.",
    sources: [
      { label: "The Henry Ford — Digital Collections", url: "https://www.thehenryford.org" },
      { label: "Duke University Libraries — Ad*Access", url: "https://repository.duke.edu/dc/adaccess" },
      { label: "Flink, The Automobile Age (MIT Press, 1988)" },
    ],
  },
  {
    id: "1930s",
    label: "1930s",
    navLabel: "1930s",
    title: "Advertising Through the Great Depression",
    manufacturers: ["Ford", "Chevrolet", "Plymouth"],
    brands: ["Ford", "Chevrolet"],
    campaign: "Value and durability messaging; Ford V-8 (1932)",
    slogan: null,
    summary:
      "With incomes collapsing, automakers sold value: durability, economy, and more car for the money.",
    background:
      "After the 1929 stock market crash, new-car sales fell sharply as unemployment rose. Manufacturers competed fiercely for the buyers who remained. In 1932 Ford introduced a V-8 engine in a low-priced car, while Chevrolet competed on price, features, and styling and outsold Ford for much of the decade.",
    strategy:
      "Ads shifted toward rational justification: fuel economy, lower operating costs, durability, and engineering features presented as proof of value. Brands encouraged comparison shopping, inviting buyers to weigh features side by side before spending scarce money.",
    culture:
      "Depression-era advertising had to reassure as much as persuade. A car purchase was framed as a sound, careful investment for a family rather than an indulgence, reflecting widespread anxiety about money and the future.",
    claimsVsReality:
      "While ads stressed thrift, the industry continued annual model changes and invested in styling. General Motors' design studio, established in 1927 under Harley Earl, made appearance a selling point, and streamlining became a visual promise of modernity. Not every innovation sold: Chrysler's aerodynamic Airflow (1934) was a commercial disappointment despite its engineering.",
    targetAudience: "Cautious middle-class families making a major, carefully weighed purchase",
    imagery: "Engineering details, cutaway diagrams, and steady, dependable family use",
    coreMessage: "Value, durability, and economy in hard times",
    style: "vintage",
    illustration: ILLUSTRATION.vintage,
    advertisement: {
      src: "",
      alt: "1930s automobile advertisement",
      suggestion: "Add a 1930s Ford V-8 or Chevrolet advertisement emphasizing value or economy.",
      credit: "",
    },
    video: null,
    videoNote: "Advertising appeared mainly in magazines, newspapers, and on radio.",
    sources: [
      { label: "Duke University Libraries — Ad*Access", url: "https://repository.duke.edu/dc/adaccess" },
      { label: "Marchand, Advertising the American Dream (University of California Press, 1985)" },
      { label: "Gartman, Auto Opium (Routledge, 1994)" },
    ],
  },
  {
    id: "1940s",
    label: "1940s",
    navLabel: "1940s",
    title: "World War II and the Arsenal of Democracy",
    manufacturers: ["Ford", "General Motors", "Chrysler"],
    brands: ["Ford", "Chevrolet"],
    campaign: "Wartime institutional advertising",
    slogan: {
      text: "There's a Ford in Your Future",
      attribution: "Ford, mid-1940s",
      status: "documented",
    },
    summary:
      "With no new cars to sell, automakers advertised their patriotism, their war work, and a promised postwar future.",
    background:
      "Civilian automobile production in the United States was halted in early 1942 as Detroit converted to military production. Ford built B-24 bombers at its Willow Run plant; GM and Chrysler produced tanks, trucks, engines, and munitions. Civilian car production resumed after the war ended in 1945.",
    strategy:
      "Companies kept their names in public view through institutional advertising that showcased war production, honored soldiers and workers, and encouraged conservation and war bonds. Some ads looked ahead to the cars that would return after victory, sustaining brand loyalty during years without product.",
    culture:
      "Wartime ads tied corporate identity to national sacrifice and victory. The automobile became a symbol of the peace and prosperity Americans were fighting for, a reward deferred until the war was won.",
    claimsVsReality:
      "Traditional car ads sold features and style; wartime ads sold the company itself. Promises of an exciting future collided with reality after 1945: early postwar models were largely updated prewar designs, and Ford's first all-new postwar car did not arrive until the 1949 model year.",
    targetAudience: "The entire home-front public: workers, families, and future buyers",
    imagery: "Factories, aircraft, tanks, soldiers, and visions of a peacetime future",
    coreMessage: "Patriotism, sacrifice, and the promise of a better future",
    style: "vintage",
    illustration: ILLUSTRATION.vintage,
    advertisement: {
      src: "",
      alt: "World War II era automobile manufacturer advertisement",
      suggestion: "Add a wartime Ford or GM advertisement, ideally beside a prewar car ad for comparison.",
      credit: "",
    },
    video: null,
    videoNote: "Consider linking newsreel footage of wartime auto plant production from a public archive.",
    sources: [
      { label: "National Archives — Powers of Persuasion", url: "https://www.archives.gov/exhibits/powers-of-persuasion" },
      { label: "The Henry Ford — Digital Collections", url: "https://www.thehenryford.org" },
      { label: "Duke University Libraries — Ad*Access", url: "https://repository.duke.edu/dc/adaccess" },
    ],
  },
  {
    id: "1950s",
    label: "1950s",
    navLabel: "1950s",
    title: "Chrome, Tailfins, and the American Dream",
    manufacturers: ["Chevrolet", "Cadillac", "Ford"],
    brands: ["Chevrolet", "Ford"],
    campaign: "Chevrolet's television sponsorships and mid-century styling ads",
    slogan: {
      text: "See the USA in Your Chevrolet",
      attribution: "Chevrolet, 1950s television jingle",
      status: "documented",
    },
    summary:
      "Postwar prosperity turned the car into a status symbol of suburban success, sold through color, chrome, horsepower, and television.",
    background:
      "Rising incomes, suburban growth, and the Federal-Aid Highway Act of 1956 put the automobile at the center of American life. Cadillac popularized tailfins, Chevrolet introduced its small-block V-8 in 1955, and Ford launched the Thunderbird the same year. Television brought car advertising into living rooms.",
    strategy:
      "Ads sold aspiration: lavish color illustration, glamorous settings, smiling families, and annual model changes that made last year's car look dated. Television sponsorships linked brands to popular entertainers and musical jingles that viewers could remember and repeat.",
    culture:
      "The car became evidence of having 'made it' in postwar America, tied to suburban homes, family road trips, and consumer abundance. The brand of car in the driveway signaled social standing.",
    claimsVsReality:
      "Ads stressed style and power more than practicality. Growing size, chrome, and horsepower raised fuel consumption, and safety was rarely the headline. Ford's 1956 safety-focused marketing is often cited as gaining less traction than competitors' messages about style and performance.",
    targetAudience: "Growing suburban families and upwardly mobile middle-class buyers",
    imagery: "Glamorous color illustration, suburban homes, open highways, and stylish families",
    coreMessage: "Prosperity, style, luxury, and the open road",
    style: "midcentury",
    illustration: ILLUSTRATION.midcentury,
    advertisement: {
      src: "",
      alt: "1950s Chevrolet, Cadillac, or Ford advertisement",
      suggestion: "Add a 1950s Chevrolet, Cadillac, or Ford color advertisement.",
      credit: "",
    },
    video: { youtubeId: "", title: "1950s Chevrolet television commercial" },
    sources: [
      { label: "Duke University Libraries — Ad*Access", url: "https://repository.duke.edu/dc/adaccess" },
      { label: "Smithsonian NMAH — America on the Move", url: "https://americanhistory.si.edu/america-on-the-move" },
      { label: "Jackson, Crabgrass Frontier (Oxford University Press, 1985)" },
    ],
  },
  {
    id: "1959",
    label: "1959",
    navLabel: "1959",
    title: "Volkswagen's \u201CThink Small\u201D",
    manufacturers: ["Volkswagen"],
    brands: ["Volkswagen"],
    campaign: "\u201CThink Small\u201D by Doyle Dane Bernbach",
    slogan: {
      text: "Think small.",
      attribution: "Volkswagen / Doyle Dane Bernbach, 1959",
      status: "documented",
    },
    summary:
      "A tiny car floating in white space and a two-word headline challenged everything Detroit's advertising stood for.",
    background:
      "Volkswagen hired the agency Doyle Dane Bernbach to introduce the Beetle to American buyers. The campaign, credited to copywriter Julian Koenig and art director Helmut Krone, debuted in 1959 and was followed by ads such as \u201CLemon.\u201D In 1999, Advertising Age ranked it the top advertising campaign of the twentieth century.",
    strategy:
      "The ad used a small photograph of the Beetle surrounded by empty space, a short headline, and candid, witty copy. Instead of hiding the car's modest size, the campaign made it the selling point and treated readers as intelligent people who could see through hype.",
    culture:
      "Think Small appealed to buyers skeptical of conformity and conspicuous consumption, anticipating the countercultural mood of the 1960s. Owning a Beetle became a statement of practicality and independent thinking.",
    claimsVsReality:
      "The ads' honest claims largely matched the car: small, economical, air-cooled, and modest in power. What the campaign did not address was the car's origin in 1930s Germany; the advertising helped give the Beetle a new, friendly identity in postwar America.",
    targetAudience: "Educated, practical, and nonconformist buyers wary of Detroit's excess",
    imagery: "A single small photograph of the car surrounded by white space",
    coreMessage: "Honesty, economy, and smart nonconformity",
    style: "midcentury",
    illustration: ILLUSTRATION.midcentury,
    advertisement: {
      src: "",
      alt: "Volkswagen Think Small advertisement, 1959",
      suggestion: "Add the original Volkswagen \u201CThink Small\u201D print advertisement.",
      credit: "",
    },
    video: { youtubeId: "", title: "1960s Volkswagen Beetle television commercial" },
    sources: [
      {
        label: "Advertising Age — The Advertising Century: Top 100 Campaigns",
        url: "https://adage.com/article/special-report-the-advertising-century/ad-age-advertising-century-top-100-campaigns/140150",
      },
      { label: "Frank, The Conquest of Cool (University of Chicago Press, 1997)" },
      { label: "Fox, The Mirror Makers (William Morrow, 1984)" },
    ],
  },
  {
    id: "1964",
    label: "1964",
    navLabel: "1964",
    title: "The Ford Mustang and Youth Marketing",
    manufacturers: ["Ford"],
    brands: ["Ford"],
    campaign: "Ford Mustang launch campaign",
    slogan: null,
    summary:
      "Ford aimed the Mustang squarely at the baby boom generation, selling excitement, freedom, and self-expression at an accessible price.",
    background:
      "Developed under Ford executive Lee Iacocca, the Mustang debuted in April 1964 at the New York World's Fair. Ford coordinated a large launch with television and print advertising and simultaneous coverage in national news magazines. The car sold more than 400,000 units in its first year.",
    strategy:
      "Ads presented the Mustang as fun, sporty, and personal. A low base price combined with a long options list allowed buyers to customize the car, turning one model into a statement of individual identity.",
    culture:
      "The Mustang reflected the rising economic and cultural influence of young Americans. The car represented youth, freedom, and independence, and it created a new market segment later known as the 'pony car.'",
    claimsVsReality:
      "Advertising highlighted sportiness, but the Mustang was built on components shared with the economical Ford Falcon, and the base model used a six-cylinder engine. Strong performance came through optional V-8 engines and packages, so the sporty image and the base product were not always the same car.",
    targetAudience: "Young baby-boom buyers, plus older buyers who wanted to feel young",
    imagery: "Young drivers, motion, open roads, and active, carefree lifestyles",
    coreMessage: "Excitement, freedom, individuality, and youth",
    style: "midcentury",
    illustration: ILLUSTRATION.midcentury,
    advertisement: {
      src: "",
      alt: "Original 1964 Ford Mustang advertisement",
      suggestion: "Add an original 1964 Ford Mustang launch advertisement.",
      credit: "",
    },
    video: { youtubeId: "", title: "1964 Ford Mustang television commercial" },
    sources: [
      { label: "The Henry Ford — Digital Collections", url: "https://www.thehenryford.org" },
      { label: "Ingrassia, Engines of Change (Simon & Schuster, 2012)" },
    ],
  },
  {
    id: "1973",
    label: "1973",
    navLabel: "1973",
    title: "The Oil Crisis and Fuel Efficiency",
    manufacturers: ["Ford", "Chevrolet", "Toyota", "Volkswagen", "Honda"],
    brands: ["Ford", "Chevrolet", "Toyota", "Volkswagen"],
    campaign: "Fuel-economy and small-car advertising",
    slogan: null,
    summary:
      "Gas lines and soaring prices pushed advertisers to sell miles per gallon, compact size, and affordability.",
    background:
      "In October 1973, Arab members of OPEC imposed an oil embargo on the United States, and oil prices rose dramatically. Americans faced shortages and long lines at gas stations. Congress set a national 55 mph speed limit in 1974 and established Corporate Average Fuel Economy (CAFE) standards in 1975.",
    strategy:
      "Fuel economy moved to the headline. Ads cited mileage figures, compared operating costs, and promoted compact models such as the Ford Pinto, Chevrolet Vega, Toyota Corolla, Honda Civic, and Volkswagen Rabbit. Efficiency was presented as both personal savings and responsible citizenship.",
    culture:
      "The crisis challenged the postwar assumption of cheap, unlimited fuel and the 'bigger is better' ideal. Small, efficient imports gained credibility with American buyers, opening the door for Japanese automakers.",
    claimsVsReality:
      "Mileage claims were tied to standardized test estimates that could differ from real-world driving. Some domestic small cars faced well-publicized quality and safety problems, such as the Vega's engine durability issues and the Pinto's fuel-tank controversy, while several imports built reputations for reliability.",
    targetAudience: "Cost-conscious drivers facing high fuel prices and shortages",
    imagery: "Gas pumps, mileage figures, compact cars, and side-by-side cost comparisons",
    coreMessage: "Fuel efficiency, savings, and practicality",
    style: "midcentury",
    illustration: ILLUSTRATION.midcentury,
    advertisement: {
      src: "",
      alt: "1970s fuel-economy automobile advertisement",
      suggestion: "Add a 1970s advertisement that features a mileage figure or fuel-economy claim.",
      credit: "",
    },
    video: { youtubeId: "", title: "1970s fuel-economy car commercial" },
    sources: [
      { label: "U.S. Office of the Historian — Oil Embargo, 1973–1974", url: "https://history.state.gov/milestones/1969-1976/oil-embargo" },
      { label: "U.S. DOE & EPA — FuelEconomy.gov", url: "https://www.fueleconomy.gov" },
      { label: "Flink, The Automobile Age (MIT Press, 1988)" },
    ],
  },
  {
    id: "1980s",
    label: "1980s",
    navLabel: "1980s",
    title: "Japanese Automakers in America",
    manufacturers: ["Toyota", "Honda", "Ford", "Chevrolet"],
    brands: ["Toyota", "Ford", "Chevrolet"],
    campaign: "Reliability and quality advertising",
    slogan: {
      text: "Oh, What a Feeling!",
      attribution: "Toyota, U.S. advertising",
      status: "documented",
    },
    summary:
      "Toyota and Honda built a reputation for quality and reliability, and Detroit answered with quality messaging and patriotic appeals.",
    background:
      "Japanese automakers expanded rapidly in the U.S. market. Under trade pressure, Japan agreed to voluntary export restraints in 1981, and automakers began building cars in America: Honda started Accord production in Marysville, Ohio, in 1982, and Toyota and GM formed the NUMMI joint venture in California in 1984.",
    strategy:
      "Japanese brands emphasized reliability, efficiency, quality, and value, often supported by owner satisfaction and dependability ratings. Domestic brands responded with quality campaigns of their own and with appeals to American identity and heritage.",
    culture:
      "The competition raised questions about American industrial strength and national pride. 'Buy American' sentiment coexisted with growing consumer trust in imports, and quality became the central battleground in car advertising.",
    claimsVsReality:
      "Japanese reliability claims were broadly supported by consumer reliability surveys of the era. American automakers' quality campaigns coincided with real improvements in manufacturing, but closing the reputation gap took years.",
    targetAudience: "Practical commuters and families who valued long-term reliability",
    imagery: "Satisfied owners, durability tests, and celebratory, emotional moments",
    coreMessage: "Reliability, quality, and efficiency",
    style: "modern",
    illustration: ILLUSTRATION.modern,
    advertisement: {
      src: "",
      alt: "1980s Toyota or Honda advertisement",
      suggestion: "Add a 1980s Toyota or Honda advertisement, and optionally a Ford or Chevrolet response ad.",
      credit: "",
    },
    video: { youtubeId: "", title: "1980s Toyota television commercial" },
    sources: [
      { label: "Ingrassia, Engines of Change (Simon & Schuster, 2012)" },
      { label: "Smithsonian NMAH — America on the Move", url: "https://americanhistory.si.edu/america-on-the-move" },
    ],
  },
  {
    id: "1990s",
    label: "1990s",
    navLabel: "1990s",
    title: "Brand Identity and Customer Loyalty",
    manufacturers: ["Chevrolet", "Volkswagen", "Ford", "Toyota", "Saturn"],
    brands: ["Chevrolet", "Volkswagen", "Ford", "Toyota"],
    campaign: "Emotional, music-driven brand campaigns",
    slogan: {
      text: "Like a Rock",
      attribution: "Chevrolet trucks, 1990s\u20132000s",
      status: "documented",
    },
    summary:
      "Automakers increasingly sold a brand personality, using memorable slogans, music, and emotion to build lasting loyalty.",
    background:
      "With vehicles across brands becoming more similar in quality and features, manufacturers invested in brand identity. Chevrolet paired its trucks with Bob Seger's song \u201CLike a Rock,\u201D Volkswagen launched \u201CDrivers Wanted\u201D in the mid-1990s, and GM's new Saturn brand promoted a customer-friendly, no-haggle buying experience.",
    strategy:
      "Ads relied on emotional storytelling, popular music, and consistent taglines repeated across years of campaigns. The goal was to make a brand feel like part of the buyer's identity so that customers would return for their next vehicle.",
    culture:
      "Brand loyalty became personal and generational. Trucks were tied to hard work and heartland values, while other brands positioned themselves as youthful, independent, or community-minded.",
    claimsVsReality:
      "Emotional campaigns often said little about specific vehicle features. Their success depended on whether the ownership experience matched the brand promise, a test made more visible as consumer reviews and reliability data became widely available.",
    targetAudience: "Repeat buyers and brand loyalists across distinct lifestyle segments",
    imagery: "Working trucks, landscapes, music-driven montages, and personal stories",
    coreMessage: "Identity, loyalty, and emotional connection",
    style: "modern",
    illustration: ILLUSTRATION.modern,
    advertisement: {
      src: "",
      alt: "1990s brand-identity automobile advertisement",
      suggestion: "Add a 1990s Chevrolet \u201CLike a Rock\u201D or Volkswagen \u201CDrivers Wanted\u201D advertisement.",
      credit: "",
    },
    video: { youtubeId: "", title: "Chevrolet \u201CLike a Rock\u201D truck commercial" },
    sources: [
      { label: "Seiler, Republic of Drivers (University of Chicago Press, 2008)" },
      { label: "Duke University Libraries — Hartman Center for Sales, Advertising & Marketing History", url: "https://library.duke.edu/rubenstein/hartman" },
    ],
  },
  {
    id: "2000s",
    label: "2000s",
    navLabel: "2000s",
    title: "SUVs, Trucks, and Lifestyle Marketing",
    manufacturers: ["Ford", "Chevrolet", "Toyota"],
    brands: ["Ford", "Chevrolet", "Toyota"],
    campaign: "Truck and SUV lifestyle advertising",
    slogan: {
      text: "Built Ford Tough",
      attribution: "Ford trucks",
      status: "documented",
    },
    summary:
      "Trucks and SUVs were sold as expressions of adventure, toughness, family security, and personal identity.",
    background:
      "SUVs and pickups dominated U.S. sales in the early 2000s, and Ford's F-Series remained the country's best-selling vehicle line. Rising fuel prices in 2008, the financial crisis, and the 2009 bankruptcies of GM and Chrysler abruptly shifted the market, while hybrids such as the Toyota Prius gained visibility.",
    strategy:
      "Ads showed vehicles conquering mountains, hauling heavy loads, and protecting families. Patriotic and heartland imagery reinforced trucks as American icons, while SUVs promised both adventure and suburban practicality.",
    culture:
      "Vehicles became lifestyle statements, signaling ruggedness, self-reliance, and family responsibility. After 2008, economic anxiety and environmental concern began to complicate the appeal of big vehicles.",
    claimsVsReality:
      "Advertising showed off-road adventure and heavy hauling, but many SUVs and trucks spent most of their lives on paved suburban roads. Classification as light trucks also allowed these vehicles to meet less stringent fuel-economy standards than passenger cars.",
    targetAudience: "Suburban families, tradespeople, and buyers seeking a rugged self-image",
    imagery: "Rugged terrain, heavy loads, small towns, and protected families",
    coreMessage: "Toughness, adventure, family security, and identity",
    style: "modern",
    illustration: ILLUSTRATION.modern,
    advertisement: {
      src: "",
      alt: "2000s Ford or Chevrolet truck or SUV advertisement",
      suggestion: "Add a 2000s Ford F-Series or Chevrolet Silverado advertisement.",
      credit: "",
    },
    video: { youtubeId: "", title: "2000s Ford or Chevrolet truck commercial" },
    sources: [
      { label: "U.S. DOE & EPA — FuelEconomy.gov", url: "https://www.fueleconomy.gov" },
      { label: "Ingrassia, Engines of Change (Simon & Schuster, 2012)" },
    ],
  },
  {
    id: "2010s",
    label: "2010s",
    navLabel: "2010s",
    title: "Technology, Connectivity, and Safety",
    manufacturers: ["Ford", "Chevrolet", "Toyota", "Volkswagen"],
    brands: ["Ford", "Chevrolet", "Toyota", "Volkswagen"],
    campaign: "Tech-forward and safety-centered campaigns",
    slogan: {
      text: "Find New Roads",
      attribution: "Chevrolet, 2010s",
      status: "documented",
    },
    summary:
      "Touchscreens, connectivity, and driver-assistance features became central advertising themes as cars turned into connected devices.",
    background:
      "Infotainment systems, smartphone integration, and driver-assistance features spread across vehicle lineups. Federal rules required rearview cameras in new light vehicles from May 2018, and most automakers committed to making automatic emergency braking standard. In 2015, Volkswagen's diesel emissions scandal revealed that 'clean diesel' vehicles used software to cheat emissions tests.",
    strategy:
      "Ads demonstrated features in action: a car braking on its own, lane-keeping assistance, voice commands, and connected apps. Safety ratings and technology packages were presented as protection for families and as proof of innovation.",
    culture:
      "Consumers increasingly expected cars to work like their phones. Safety, convenience, and connectivity became markers of a modern, responsible purchase, especially for families.",
    claimsVsReality:
      "Driver-assistance systems were marketed as major advances, but they required an attentive driver and had real limitations. The Volkswagen emissions case became a landmark example of advertising claims contradicting actual performance, leading to federal enforcement, including deceptive-advertising action by the Federal Trade Commission.",
    targetAudience: "Tech-savvy buyers and safety-focused families",
    imagery: "Dashboards, sensors, on-screen graphics, and near-miss safety scenarios",
    coreMessage: "Innovation, connectivity, and safety",
    style: "modern",
    illustration: ILLUSTRATION.modern,
    advertisement: {
      src: "",
      alt: "2010s automobile technology or safety advertisement",
      suggestion: "Add a 2010s advertisement featuring driver-assistance or connectivity technology.",
      credit: "",
    },
    video: { youtubeId: "", title: "2010s vehicle safety technology commercial" },
    sources: [
      { label: "National Highway Traffic Safety Administration", url: "https://www.nhtsa.gov" },
      { label: "Federal Trade Commission — News and Press Releases", url: "https://www.ftc.gov/news-events" },
    ],
  },
  {
    id: "2020s",
    label: "2020s",
    navLabel: "2020s",
    title: "Electric Vehicles and Modern Advertising",
    manufacturers: ["Tesla", "Ford", "Chevrolet / GM", "Volkswagen", "Toyota"],
    brands: ["Ford", "Chevrolet", "Volkswagen", "Toyota"],
    campaign: "Electric-vehicle launches and sustainability campaigns",
    slogan: {
      text: "Everybody In",
      attribution: "General Motors EV campaign, 2021",
      status: "documented",
    },
    summary:
      "Electric vehicles are marketed around innovation, performance, sustainability, and a vision of the future, across TV, streaming, and social media.",
    background:
      "Tesla built its brand largely without traditional advertising, relying on media attention and word of mouth. Legacy automakers launched major EV campaigns: GM introduced \u201CEverybody In\u201D in 2021, Ford electrified icons with the Mustang Mach-E and F-150 Lightning, and Volkswagen promoted its ID. family. Toyota emphasized a mix of hybrids and EVs.",
    strategy:
      "Ads emphasize instant acceleration, advanced software, and sustainability, often casting electric versions of familiar nameplates as proof that the future can feel familiar. Campaigns run across Super Bowl spots, streaming platforms, and social media, often using humor and celebrities.",
    culture:
      "EV advertising connects car buying to climate concerns, technological optimism, and personal values. Political debate over energy, incentives, and charging infrastructure shapes how these messages are received.",
    claimsVsReality:
      "Advertised range figures are standardized estimates; real-world range can vary with weather, speed, and use. 'Zero emissions' typically refers to the tailpipe, while lifecycle impact depends on battery production and electricity sources. Charging access remains uneven across the country.",
    targetAudience: "Early adopters, environmentally conscious buyers, and technology enthusiasts",
    imagery: "Clean studio shots, charging stations, nature, and futuristic interfaces",
    coreMessage: "Innovation, sustainability, and performance",
    style: "modern",
    illustration: ILLUSTRATION.modern,
    advertisement: {
      src: "",
      alt: "2020s electric vehicle advertisement",
      suggestion: "Add a 2020s EV advertisement from GM, Ford, Volkswagen, Toyota, or Tesla.",
      credit: "",
    },
    video: { youtubeId: "", title: "2020s electric vehicle commercial" },
    sources: [
      { label: "U.S. DOE & EPA — FuelEconomy.gov (EV range and efficiency)", url: "https://www.fueleconomy.gov" },
      { label: "U.S. Department of Energy — Alternative Fuels Data Center", url: "https://afdc.energy.gov" },
    ],
  },
]

export interface BibliographyEntry {
  citation: string
  url?: string
  type: "archive" | "book" | "government" | "industry"
}

export const BIBLIOGRAPHY: BibliographyEntry[] = [
  { type: "archive", citation: "Duke University Libraries. Ad*Access digital collection.", url: "https://repository.duke.edu/dc/adaccess" },
  { type: "archive", citation: "Duke University Libraries. John W. Hartman Center for Sales, Advertising & Marketing History.", url: "https://library.duke.edu/rubenstein/hartman" },
  { type: "archive", citation: "The Henry Ford. Digital Collections.", url: "https://www.thehenryford.org" },
  { type: "archive", citation: "Library of Congress. Prints & Photographs Online Catalog.", url: "https://www.loc.gov/pictures/" },
  { type: "archive", citation: "National Archives. Powers of Persuasion: Poster Art from World War II.", url: "https://www.archives.gov/exhibits/powers-of-persuasion" },
  { type: "archive", citation: "Smithsonian National Museum of American History. America on the Move.", url: "https://americanhistory.si.edu/america-on-the-move" },
  { type: "industry", citation: "Advertising Age. \u201CThe Advertising Century: Top 100 Campaigns.\u201D 1999.", url: "https://adage.com/article/special-report-the-advertising-century/ad-age-advertising-century-top-100-campaigns/140150" },
  { type: "government", citation: "U.S. Department of State, Office of the Historian. \u201COil Embargo, 1973\u20131974.\u201D", url: "https://history.state.gov/milestones/1969-1976/oil-embargo" },
  { type: "government", citation: "U.S. Department of Energy and U.S. Environmental Protection Agency. FuelEconomy.gov.", url: "https://www.fueleconomy.gov" },
  { type: "government", citation: "National Highway Traffic Safety Administration.", url: "https://www.nhtsa.gov" },
  { type: "book", citation: "Flink, James J. The Automobile Age. Cambridge, MA: MIT Press, 1988." },
  { type: "book", citation: "Fox, Stephen. The Mirror Makers: A History of American Advertising and Its Creators. New York: William Morrow, 1984." },
  { type: "book", citation: "Frank, Thomas. The Conquest of Cool: Business Culture, Counterculture, and the Rise of Hip Consumerism. Chicago: University of Chicago Press, 1997." },
  { type: "book", citation: "Gartman, David. Auto Opium: A Social History of American Automobile Design. London: Routledge, 1994." },
  { type: "book", citation: "Ingrassia, Paul. Engines of Change: A History of the American Dream in Fifteen Cars. New York: Simon & Schuster, 2012." },
  { type: "book", citation: "Jackson, Kenneth T. Crabgrass Frontier: The Suburbanization of the United States. New York: Oxford University Press, 1985." },
  { type: "book", citation: "Marchand, Roland. Advertising the American Dream: Making Way for Modernity, 1920\u20131940. Berkeley: University of California Press, 1985." },
  { type: "book", citation: "Seiler, Cotten. Republic of Drivers: A Cultural History of Automobility in America. Chicago: University of Chicago Press, 2008." },
]
