import { ERA_CAMPAIGN_RESEARCH } from "./era-campaigns"
import { ARCHIVAL_RESEARCH } from "./archival-campaigns"
import { ADDITIONAL_CAMPAIGN_RESEARCH } from "./additional-campaign-research"
import type { SourceRef } from "./timeline-data"

export interface SuppliedResearch {
  analysis: string
  themes: string
  background: string
  rhetoric: string
  imagery: string
  audience: string
  strategy: string
  evidence: string
  significance: string
  limitations: string
  artifact: SourceRef
  scholarship: SourceRef[]
  additionalSources?: (SourceRef & { kind: string })[]
  sourceNote?: string
}

export const SUPPLIED_CAMPAIGN_RESEARCH: Partial<Record<string, SuppliedResearch>> = {
    ...ADDITIONAL_CAMPAIGN_RESEARCH,
    ...ARCHIVAL_RESEARCH,
    ...ERA_CAMPAIGN_RESEARCH,
    "ford-universal":  {
                           "analysis":  "Ford\u0027s use of the word “universal” emphasized the idea that automobile ownership should be accessible to the average American rather than limited to wealthy individuals. During the early twentieth century, Ford\u0027s mass production methods helped reduce manufacturing costs and made automobile ownership more affordable. This allowed the company to establish a brand identity centered around accessibility and practicality.\n\nWhat I find particularly interesting about this advertisement is that Ford was able to communicate its overall business strategy through such a short phrase. Rather than emphasizing luxury or performance, the slogan presents Ford as a vehicle suitable for nearly everyone. However, the advertisement also appeared during a period when competing manufacturers were gaining ground and offering consumers more options in terms of styling and vehicle features.\n\nFord\u0027s advertising therefore served two purposes. It reinforced the company\u0027s established reputation for affordability while attempting to maintain consumer interest in an aging product.",
                           "themes":  "Affordability, accessibility, mass production, competition.",
                           "background":  "During the 1920s, automobile ownership was becoming increasingly common in the United States. Automobiles provided greater personal mobility and changed how Americans traveled, worked, and spent their leisure time. Ford\u0027s advertising reflected this transition by presenting automobile ownership as something within reach of ordinary households.",
                           "rhetoric":  "The word “universal” suggests broad accessibility, while the use of the definite article “the” positions Ford as the standard choice rather than simply another option. The slogan\u0027s simplicity makes it easy to remember and allows Ford to communicate its brand identity without relying on technical language.",
                           "imagery":  "The advertisement\u0027s emphasis on explanatory text rather than a large vehicle illustration suggests that Ford wanted consumers to understand the improvements being made to an already familiar product. This approach reinforces the company\u0027s practical advertising strategy.",
                           "audience":  "The advertisement appears to target working and middle-class American households seeking affordable and dependable transportation. Its broad language avoids limiting the product to a particular occupation or lifestyle.",
                           "strategy":  "Ford relied heavily on standardized production, affordability, and widespread brand recognition. As competitors introduced additional styling and product choices, Ford needed to maintain its reputation for practical transportation while demonstrating that its vehicles were continuing to improve.",
                           "evidence":  "By 1922, approximately 47% of automobiles on American roads were Model Ts, according to historical economic research by Eli, Hausman, and Rhode. This demonstrates Ford\u0027s strong market position leading into the advertisement\u0027s publication.",
                           "significance":  "The advertisement reflects the democratization of automobile ownership in America. It demonstrates how the automobile was transitioning from a luxury product into a more accessible form of transportation that influenced everyday life.",
                           "limitations":  "Ford\u0027s widespread market presence supports the relevance of its accessibility-focused brand identity. However, the market figure predates the advertisement and cannot demonstrate the effectiveness of this specific campaign. Manufacturing efficiency, pricing, and distribution also contributed to Ford\u0027s success.",
                           "artifact":  {
                                            "url":  "https://www.thehenryford.org/collections/explore/articles/advertising-the-model-t",
                                            "label":  "The Henry Ford"
                                        },
                           "scholarship":  [
                                               {
                                                   "url":  "https://doi.org/10.1017/S0022050725000014",
                                                   "label":  "Eli, Hausman, and Rhode – The Model T (2025)"
                                               }
                                           ]
                       },
    "ford-thrill":  {
                        "analysis":  "Ford\u0027s 1932 advertisement represents a shift from focusing primarily on affordability to emphasizing the experience of driving. The word “thrill” creates a sense of excitement, while “new” suggests technological advancement and improvement.\n\nConsidering that the advertisement was released during the Great Depression, Ford was attempting to make automobile ownership appealing during a period of economic uncertainty. Rather than relying entirely on its established reputation for affordable transportation, the company introduced a new reason for consumers to consider purchasing a Ford.\n\nThe introduction of the V8 engine also gave Ford a measurable technological improvement to promote. Consumers were being encouraged to view driving as an enjoyable experience rather than simply a means of transportation. This advertisement demonstrates how Ford began incorporating performance into its brand identity while maintaining its connection to the average American consumer.",
                        "themes":  "Performance, excitement, innovation, affordability.",
                        "background":  "The Great Depression significantly affected consumer spending and purchasing decisions. Automobile manufacturers faced the challenge of convincing financially cautious consumers to purchase new vehicles. Ford\u0027s introduction of improved engine technology provided an opportunity to differentiate its products during difficult economic conditions.",
                        "rhetoric":  "The phrase “new thrill” combines technological advancement with emotional excitement. Rather than describing engine specifications within the slogan, Ford communicates how those improvements could make the consumer feel. The word “motoring” also places emphasis on the activity of driving.",
                        "imagery":  "The advertisement promotes the new automobile alongside its performance-related improvements. Its visual and written presentation connects the appearance of the vehicle with the technological changes Ford wanted consumers to recognize.",
                        "audience":  "Ford appears to target consumers who wanted improved vehicle performance but were not necessarily interested in purchasing an expensive luxury automobile.",
                        "strategy":  "By introducing V8 performance into a relatively accessible vehicle, Ford attempted to differentiate itself from competing manufacturers. The company was expanding its competitive strategy beyond low-cost transportation.",
                        "evidence":  "Ford\u0027s new V8 engine produced 65 horsepower compared with the previous Model A\u0027s 40 horsepower. This represented a 62.5% increase in horsepower, providing measurable support for the advertisement\u0027s performance-oriented message.",
                        "significance":  "The advertisement demonstrates that technological innovation remained an important competitive factor even during periods of economic hardship. Automobile manufacturers were beginning to sell the experience of driving alongside the practical benefits of ownership.",
                        "limitations":  "The improvement in horsepower supports Ford\u0027s advertising claims about performance. However, engine specifications do not measure consumer response. Additional vehicle sales and consumer research would be needed to determine the campaign\u0027s commercial effectiveness.",
                        "artifact":  {
                                         "url":  "https://www.thehenryford.org/collections/explore/artifact/366661",
                                         "label":  "The Henry Ford"
                                     },
                        "scholarship":  [

                                        ]
                    },
    "ford-future":  {
                        "analysis":  "This advertisement reflects the optimism surrounding the end of World War II. The word “future” is particularly significant because many Americans were looking forward to returning to their normal lives after years of wartime restrictions and uncertainty.\n\nFord positioned automobile ownership as something consumers could look forward to as the country transitioned back to civilian production. Rather than focusing heavily on specific vehicle features, the company associated its products with the opportunities that would become available after the war.\n\nThe slogan also directly addresses the consumer through the word “your,” creating a more personal connection. Ford was not simply advertising a vehicle that consumers could purchase immediately. It was encouraging them to imagine automobile ownership as part of their future.\n\nThis represents a shift toward selling aspirations and expectations rather than focusing entirely on the physical characteristics of the automobile.",
                        "themes":  "Postwar optimism, prosperity, anticipation, personal aspirations.",
                        "background":  "During World War II, American automobile manufacturers redirected their production capabilities toward military equipment. The transition back to civilian manufacturing created opportunities to address accumulated consumer demand for new automobiles.",
                        "rhetoric":  "The phrase “your future” directly involves the consumer in the advertisement. Its confident wording presents future Ford ownership as an expectation rather than simply a possibility. The slogan also creates anticipation without relying on detailed product information.",
                        "imagery":  "The advertisement\u0027s future-oriented message encourages consumers to associate Ford with the return of civilian life. Its overall presentation should be understood in relation to the transition from wartime restrictions to renewed consumer opportunities.",
                        "audience":  "The campaign broadly appealed to American households anticipating the availability of new vehicles following the war, including individuals who had postponed major purchases during wartime.",
                        "strategy":  "Ford attempted to maintain brand recognition and establish consumer interest before automobile production returned to normal levels. Building anticipation could help the company remain relevant as manufacturers resumed civilian production.",
                        "evidence":  "The interruption of civilian automobile production provides important historical evidence for understanding the campaign. Consumers had fewer opportunities to purchase new vehicles during the war, creating accumulated demand when production resumed.",
                        "significance":  "The advertisement demonstrates how automobile ownership became associated with postwar recovery and the expectation of improved living standards.",
                        "limitations":  "Postwar increases in automobile sales would reflect accumulated demand and the recovery of manufacturing capacity as well as advertising. Consequently, production and sales growth cannot be attributed solely to Ford\u0027s campaign.",
                        "artifact":  {
                                         "url":  "https://www.thehenryford.org/collections/explore/artifact/367973",
                                         "label":  "The Henry Ford"
                                     },
                        "scholarship":  [

                                        ]
                    },
    "ford-enchantment":  {
                             "analysis":  "Ford\u0027s Thunderbird advertisement reflects a change in what Americans wanted from their automobiles during the 1950s. As postwar prosperity increased, consumers began placing greater importance on vehicle appearance, comfort, and social status.\n\nThe word “enchantment” creates an emotional appeal by associating the vehicle with excitement and personal enjoyment. Meanwhile, “unlimited” suggests that the possibilities associated with ownership extend beyond transportation.\n\nCompared to Ford\u0027s earlier advertisements, this campaign shows how the company was expanding its brand to appeal to consumers who wanted a vehicle that represented their personality and lifestyle. Ford was no longer solely focused on making automobiles accessible but was also creating products that consumers could aspire to own.\n\nThe Thunderbird demonstrates how manufacturers could use different products to appeal to consumers with different expectations while maintaining an established company identity.",
                             "themes":  "Personal luxury, lifestyle, emotional appeal, aspiration.",
                             "background":  "The postwar period was associated with expanding consumer spending, suburban development, and increased automobile dependence. For many consumers, purchasing an automobile became an opportunity to express personal preferences rather than simply meet transportation needs.",
                             "rhetoric":  "“Enchantment” creates a sense of fascination and emotional attraction. The word “unlimited” functions as an exaggeration that encourages consumers to associate the Thunderbird with possibilities and enjoyment rather than measurable vehicle specifications.",
                             "imagery":  "The Thunderbird\u0027s appearance is central to the advertisement\u0027s lifestyle-oriented message. Its design helps communicate the personal appeal that Ford was attempting to establish through the slogan.",
                             "audience":  "The advertisement appears to target consumers with greater discretionary income who valued vehicle styling, comfort, and individuality alongside transportation.",
                             "strategy":  "Ford used the Thunderbird to expand into the personal luxury segment and compete for consumers interested in more distinctive vehicles. This differentiated the Thunderbird from Ford\u0027s more conventional transportation products.",
                             "evidence":  "Thunderbird model sales and introductory pricing would be more relevant to this advertisement than Ford\u0027s overall company sales because the campaign promoted a specific product category. Comparable figures have not yet been established in this analysis.",
                             "significance":  "The advertisement reflects the growing association between automobile ownership, consumer identity, and postwar prosperity.",
                             "limitations":  "The advertisement demonstrates a clear attempt to establish an emotional connection with consumers. However, the success of that approach cannot be measured through the advertisement itself.",
                             "artifact":  {
                                              "url":  "https://www.thehenryford.org/collections/explore/artifact/345988",
                                              "label":  "The Henry Ford"
                                          },
                             "scholarship":  [

                                             ]
                         },
    "ford-proportions":  {
                             "analysis":  "By the late 1950s, Ford\u0027s advertising had shifted toward placing a greater emphasis on vehicle design. The use of the phrase “the world\u0027s most” suggests superiority over competing manufacturers, while “beautifully proportioned” encourages consumers to view the automobile as a piece of design rather than just a functional product.\n\nUnlike Ford\u0027s earlier advertisements that focused on affordability, this slogan appealed to consumers who placed greater value on appearance and social status. Ford was attempting to differentiate itself through the visual characteristics of its vehicles rather than relying solely on their practical capabilities.\n\nWhat makes this advertisement interesting is the contrast between its message and Ford\u0027s earlier “Universal Car” slogan. While the earlier campaign focused on making transportation accessible, this advertisement suggests that consumers should also consider how their vehicles look and what their appearance communicates.",
                             "themes":  "Design, styling, individuality, competitive differentiation.",
                             "background":  "Automobile styling became an important part of American consumer culture during the 1950s. Manufacturers introduced frequent design changes, encouraging consumers to consider appearance alongside performance and practicality.",
                             "rhetoric":  "The phrase “the world\u0027s most” is a superlative that positions Ford above competing manufacturers. “Beautifully proportioned” uses aesthetic language that would normally be associated with art or design, giving the automobile a value beyond transportation.",
                             "imagery":  "The slogan encourages viewers to evaluate the vehicle\u0027s proportions and overall appearance. The relationship between the written claim and the vehicle\u0027s visual presentation is central to the advertisement\u0027s message.",
                             "audience":  "The advertisement appears to target consumers who viewed automobile styling as an important purchasing consideration and wanted their vehicles to reflect contemporary design preferences.",
                             "strategy":  "Ford attempted to differentiate its products through appearance during a period when American manufacturers competed heavily through vehicle styling and annual model changes.",
                             "evidence":  "Historical Ford sales surrounding the 1959 model year would provide useful commercial context. However, the slogan\u0027s claim of superior beauty is subjective and cannot be established through sales figures alone.",
                             "significance":  "The advertisement reflects the growing importance of aesthetics and consumer identity within American automobile culture.",
                             "limitations":  "Sales figures could demonstrate consumer acceptance of Ford\u0027s products during this period, but additional consumer research would be necessary to determine whether styling was a primary reason for purchasing them.",
                             "artifact":  {
                                              "url":  "https://www.emmitsburgchronicles.com/wp-content/uploads/2018/09/CR_19590716.pdf#page=3",
                                              "label":  "The Carroll Record, July 16, 1959, p. 3"
                                          },
                             "scholarship":  [

                                             ]
                         },
    "ford-unexpected":  {
                            "analysis":  "Ford\u0027s introduction of the Mustang reflected a growing demand for vehicles that were sporty, stylish, and affordable. The word “unexpected” creates curiosity and encourages consumers to reconsider what they could expect from Ford.\n\nWith an introductory price of $2,368, Ford was able to appeal to consumers who wanted a sporty vehicle without necessarily paying a luxury price. The Mustang combined several characteristics that had appeared separately throughout Ford\u0027s earlier advertising, including accessibility, performance, and personal enjoyment.\n\nWhat makes this campaign particularly interesting is that Ford was able to introduce a distinctive product without abandoning its established reputation for affordability. Rather than limiting sporty automobiles to consumers with higher incomes, Ford attempted to make this type of vehicle accessible to a broader audience.\n\nThe Mustang\u0027s strong first-year sales demonstrate the commercial relevance of this combination, although the success cannot be attributed entirely to the advertisement.",
                            "themes":  "Individuality, affordability, performance, freedom.",
                            "background":  "During the 1960s, younger consumers were becoming an increasingly important part of the automobile market. Personal expression, independence, and recreational driving created opportunities for manufacturers to develop products that appealed to these preferences.",
                            "rhetoric":  "“The unexpected” creates curiosity without immediately explaining what makes the vehicle different. The ellipsis encourages the reader to continue examining the advertisement. Ford uses anticipation as a way to introduce a product that challenges existing consumer expectations.",
                            "imagery":  "The red Mustang convertible reinforces the campaign\u0027s emphasis on excitement and individuality. Its sporty appearance helps communicate the differences between the Mustang and more conventional passenger vehicles.",
                            "audience":  "The Mustang appealed to younger consumers and individuals who wanted an affordable vehicle with sporty styling and greater opportunities for personal expression.",
                            "strategy":  "Ford combined competitive pricing with distinctive styling and performance-oriented features. This allowed the company to appeal to consumers who wanted characteristics associated with sports cars without necessarily purchasing an expensive specialty vehicle.",
                            "evidence":  "According to Duke University Libraries, Ford introduced the Mustang at $2,368 and sold more than 400,000 vehicles during its first year. These figures demonstrate the strong consumer response to the product.",
                            "significance":  "The Mustang illustrates how American automobile manufacturers increasingly marketed vehicles as extensions of consumer identity and lifestyle.",
                            "limitations":  "The Mustang\u0027s commercial success supports the relevance of Ford\u0027s overall product positioning. However, its price, design, available options, distribution, and broader promotional strategy also contributed to consumer demand.",
                            "artifact":  {
                                             "url":  "https://library.duke.edu/sites/default/files/rubenstein/hartman/pdf/frontandcenter/fc_v20_n2.pdf#page=3",
                                             "label":  "Duke University Libraries, p. 3"
                                         },
                            "scholarship":  [

                                            ]
                        },
    "ford-quality":  {
                         "analysis":  "Ford\u0027s slogan reflects how increasing competition from international manufacturers was changing the American automobile industry. Rather than focusing entirely on vehicle appearance or performance, Ford placed a greater emphasis on manufacturing quality and customer satisfaction.\n\nThe use of “Job 1” suggests that quality was the company\u0027s highest priority. This was particularly relevant as Japanese manufacturers were gaining a larger share of the American automobile market and establishing reputations for reliability.\n\nIn the 1985 Mustang brochure, Ford connects quality to the design, engineering, and ownership experience of its vehicles. This demonstrates how Ford attempted to rebuild consumer confidence by connecting its advertising message to its manufacturing processes.\n\nUnlike slogans that emphasize excitement or personal aspirations, “Quality is Job 1” communicates an organizational commitment. Ford was encouraging consumers to evaluate the company based on how its products were manufactured and how they would perform over time.",
                         "themes":  "Quality, reliability, manufacturing, consumer confidence.",
                         "background":  "During the 1970s and 1980s, Japanese manufacturers became increasingly competitive in the American automobile market. Their growing presence placed pressure on domestic manufacturers to improve product quality, manufacturing efficiency, and customer satisfaction.",
                         "rhetoric":  "The slogan is a direct statement rather than an emotional description. The numerical reference “1” communicates priority, while “job” connects the message to the work performed by the company and its employees.",
                         "imagery":  "The Mustang brochure provides a setting in which Ford can connect vehicle characteristics with its broader commitment to manufacturing quality. The written message reinforces the company\u0027s attempt to communicate reliability.",
                         "audience":  "The campaign appears to target consumers who were concerned about vehicle reliability, long-term ownership costs, and the quality of American-manufactured automobiles.",
                         "strategy":  "Ford attempted to address increasing international competition by making quality a central part of its brand positioning. This represented an effort to compete through manufacturing improvements rather than relying entirely on styling or brand loyalty.",
                         "evidence":  "Historical market share data and scholarly research document the growing presence of Japanese manufacturers in the United States. Research by Lin, Chiou, and Liu also examines the relationship between product quality, gasoline prices, and Japanese automobile market share.",
                         "significance":  "The slogan demonstrates how changes in manufacturing and international competition influenced the language used in American automobile advertising.",
                         "limitations":  "The campaign communicates Ford\u0027s commitment to quality, but the slogan itself does not establish that vehicle reliability improved. Warranty claims, defect rates, customer satisfaction surveys, and independent reliability studies would provide stronger evidence.",
                         "artifact":  {
                                          "url":  "https://ponynsnake.com/wp-content/uploads/2023/07/access-1985_Ford_Mustang_brochure_AR_96_212010_18080.pdf#page=2",
                                          "label":  "1985 Ford Mustang Brochure, p. 2"
                                      },
                         "scholarship":  [
                                             {
                                                 "url":  "https://ijb.cyut.edu.tw/var/file/10/1010/img/843/V22-3.pdf",
                                                 "label":  "Product Quality, Gasoline Prices, and Japanese Shares of the U.S. Automobile Market"
                                             }
                                         ]
                     },
    "ford-lightning":  {
                           "analysis":  "Ford\u0027s introduction of the F-150 Lightning demonstrates how an established brand can adapt to technological changes without completely changing its identity. The transition to an electric powertrain represented a significant change for a company traditionally associated with gasoline-powered trucks.\n\nHowever, Ford continued to associate the F-150 with strength, durability, and capability. Rather than presenting the Lightning as an entirely different type of automobile, Ford positioned electric technology as an improvement to a product consumers already recognized.\n\nThe launch also emphasized American manufacturing and the truck\u0027s ability to provide electrical power. These features demonstrate how Ford attempted to introduce new benefits while maintaining the practical characteristics associated with pickup trucks.\n\nWhat makes this campaign interesting is that Ford was attempting to change the technology behind its products without changing the expectations consumers associated with its truck brand.",
                           "themes":  "Electrification, durability, innovation, American manufacturing.",
                           "background":  "The early 2020s were characterized by increasing investment in electric vehicle technology. Traditional manufacturers faced pressure to introduce electric products while maintaining relationships with consumers who were familiar with gasoline-powered vehicles.",
                           "rhetoric":  "“Built Ford Tough” uses short, direct language to associate the company with strength and durability. The word “built” also connects the slogan to manufacturing, reinforcing the idea that toughness is intentionally incorporated into the product.",
                           "imagery":  "The launch film emphasizes the truck\u0027s practical capabilities and manufacturing identity. Its presentation connects electric technology with familiar characteristics associated with the F-150.",
                           "audience":  "The campaign appears to target existing pickup truck owners, commercial customers, and consumers interested in electric vehicles who remain concerned about practicality and capability.",
                           "strategy":  "Ford used the recognition of the F-150 name to introduce electric technology into an established product category. This approach could reduce consumer uncertainty by connecting unfamiliar technology with a familiar brand.",
                           "evidence":  "Relevant measurements include F-150 Lightning sales, electric pickup truck market share, towing capabilities, and electrical power output. These metrics would help evaluate the commercial and technical relevance of Ford\u0027s positioning.",
                           "significance":  "The campaign reflects the challenge traditional automobile manufacturers face when introducing new technology while maintaining established brand identities.",
                           "limitations":  "Electric vehicle sales are influenced by pricing, charging infrastructure, production capacity, incentives, and consumer preferences. Sales performance cannot independently establish whether the advertising campaign successfully changed consumer perceptions.",
                           "artifact":  {
                                            "url":  "https://www.youtube.com/watch?v=Lz6NFGm0oA8",
                                            "label":  "Ford F-150 Lightning Launch Film"
                                        },
                           "scholarship":  [

                                           ],
                           "sourceNote":  "Distinguish the linked film\u0027s “Built Ford Proud” title from Ford\u0027s established “Built Ford Tough” truck slogan."
                       }
}

export const FORD_OVERVIEW = "Looking at Ford\u0027s advertisements over time, there is a noticeable shift from making automobile ownership accessible to emphasizing performance, quality, and innovation. During the company\u0027s early years, its advertising primarily focused on providing affordable transportation to the average American. As consumer preferences changed, Ford began emphasizing vehicle design, individuality, and manufacturing quality.\n\nIncreasing international competition also encouraged Ford to place greater importance on reliability and customer satisfaction. More recently, Ford has attempted to balance its established reputation for durability with technological advancements such as electrification.\n\nAlthough the company\u0027s advertising strategies have evolved, accessibility and practical value have remained important parts of its identity. Ford\u0027s advertisements demonstrate how an established manufacturer can respond to changing consumer expectations without completely abandoning the characteristics that originally contributed to its success."
