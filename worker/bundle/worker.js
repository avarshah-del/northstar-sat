// src/bank.json
var bank_default = [
  {
    id: "rw-iid-01",
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Central Ideas and Details",
    question_type_archetype: "central_idea",
    content_type: "natural_science",
    difficulty: "easy",
    format: "mcq",
    passage_html: "<p>Ecologist Mira Chen spent three summers tracking urban coyotes in Denver. Many residents assumed the animals hunted only at night, but Chen\u2019s collar data showed frequent midday movement along creek corridors. She argues that the corridors function as daytime shelter rather than as hunting routes, because the coyotes rarely paused to stalk prey there and instead used the shaded banks to avoid traffic and heat.</p>",
    prompt_html: "<p>Which choice best states the main idea of the text?</p>",
    table_or_svg_data: null,
    correct_answer: "C",
    overall_explanation: "The passage centers on Chen\u2019s finding that coyotes use creek corridors in daylight as shelter, not primarily as hunting routes. C captures both the observation and her interpretation.",
    hints: [
      "Ask what Chen observed and what she concluded from it.",
      "A main idea has to cover the whole paragraph, not one striking detail.",
      "The collar data show midday movement; Chen interprets the corridors as shelter because the coyotes were not hunting there."
    ],
    james_lu_tip: "Read the entire short passage before choosing. The last sentence often carries the author\u2019s actual claim.",
    target_time_sec: 65,
    module_pool: "easier",
    choices: [
      {
        label: "A",
        content_html: "Denver residents have successfully eliminated coyotes from creek corridors.",
        explanation: "The text never says coyotes were eliminated; they are still being tracked.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "Coyotes in Denver hunt mainly during the hottest part of the day.",
        explanation: "Chen found the opposite: the animals used the corridors without hunting.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "Chen\u2019s tracking data suggest that Denver coyotes use creek corridors by day mainly as shelter.",
        explanation: "This matches both the midday movement and Chen\u2019s shelter interpretation.",
        is_correct: true
      },
      {
        label: "D",
        content_html: "Collar technology is the only reliable way to study urban wildlife.",
        explanation: "The passage uses collars but does not claim they are the only reliable method.",
        is_correct: false
      }
    ]
  },
  {
    id: "rw-iid-02",
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Central Ideas and Details",
    question_type_archetype: "detail_support",
    content_type: "history_poetry",
    difficulty: "medium",
    format: "mcq",
    passage_html: "<p>In a 1912 letter, labor organizer Clara Lemlich described the shirtwaist strike as a fight that began over locked factory doors and unpaid overtime. Later histories often reduce the strike to a single speech she gave at Cooper Union. Lemlich herself insisted that the walkout held because thousands of workers, many of them teenagers, kept picket lines going through a winter of arrests.</p>",
    prompt_html: "<p>According to the text, what does Lemlich emphasize about the shirtwaist strike?</p>",
    table_or_svg_data: null,
    correct_answer: "A",
    overall_explanation: "Lemlich contrasts later histories, which focus on her speech, with her own account that the strike lasted because many workers sustained the picket lines.",
    hints: [
      "Separate what later histories say from what Lemlich herself insisted.",
      "The question asks what Lemlich emphasizes, not what historians later highlighted.",
      "She says the walkout held because thousands of workers kept the picket lines going."
    ],
    james_lu_tip: "When a detail question names a person, answer from that person\u2019s claim, not from the surrounding contrast.",
    target_time_sec: 70,
    module_pool: "mixed",
    choices: [
      {
        label: "A",
        content_html: "Its success depended on sustained participation by large numbers of workers.",
        explanation: "Lemlich credits the picket lines kept by thousands of workers.",
        is_correct: true
      },
      {
        label: "B",
        content_html: "It ended as soon as Lemlich finished speaking at Cooper Union.",
        explanation: "The speech is mentioned as a later oversimplification, not as the end of the strike.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "Factory owners paid overtime once the strike began.",
        explanation: "Unpaid overtime is a cause of the strike, not a result.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "Teenagers were barred from joining the picket lines.",
        explanation: "The text says many of the workers were teenagers.",
        is_correct: false
      }
    ]
  },
  {
    id: "rw-iid-03",
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Central Ideas and Details",
    question_type_archetype: "central_idea",
    content_type: "social_science",
    difficulty: "hard",
    format: "mcq",
    passage_html: "<p>Economist Rafael Ortega once treated neighborhood grocery prices as a simple function of rent. After comparing receipts from 40 blocks, he found that stores two streets apart often charged different amounts for the same brand of rice, even when rents were nearly identical. Ortega now argues that delivery contracts and informal credit offered to regular customers explain more of the price gap than rent does. He still treats rent as relevant, but no longer as the master variable.</p>",
    prompt_html: "<p>Which choice best states the main idea of the text?</p>",
    table_or_svg_data: null,
    correct_answer: "B",
    overall_explanation: "Ortega revised his model: rent still matters, but delivery contracts and customer credit better explain local price differences.",
    hints: [
      "Track how Ortega\u2019s view changes from the first sentence to the last.",
      "A hard main-idea item often includes a qualification. Keep it.",
      "He no longer treats rent as the master variable; contracts and credit explain more of the gap."
    ],
    james_lu_tip: "If two choices both mention rent, keep the one that matches the author\u2019s revised claim, including any limit the author still accepts.",
    target_time_sec: 80,
    module_pool: "harder",
    choices: [
      {
        label: "A",
        content_html: "Ortega concludes that rent has no effect on grocery prices.",
        explanation: "He still treats rent as relevant.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "Ortega now believes delivery contracts and customer credit explain local grocery price gaps better than rent does.",
        explanation: "This is the revised claim, including that rent is no longer the master variable.",
        is_correct: true
      },
      {
        label: "C",
        content_html: "Rice prices are identical whenever two stores pay similar rent.",
        explanation: "The receipts showed different prices even when rents were nearly identical.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "Informal credit always lowers prices for every customer in a neighborhood.",
        explanation: "The text says credit is offered to regular customers and helps explain gaps, not that it always lowers prices for everyone.",
        is_correct: false
      }
    ]
  },
  {
    id: "rw-iid-04",
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Inferences",
    question_type_archetype: "inference_completion",
    content_type: "natural_science",
    difficulty: "medium",
    format: "mcq",
    passage_html: "<p>Some desert mosses curl into tight balls when dry and unfurl within minutes of rainfall. Botanist Leila Haddad found that the unfurling is not merely a swelling of tissue: specialized hinge cells absorb water faster than neighboring cells, prying the leaves open. In laboratory trials, mosses whose hinge cells had been disabled stayed curled even after soaking, which suggests that ______</p>",
    prompt_html: "<p>Which choice most logically completes the text?</p>",
    table_or_svg_data: null,
    correct_answer: "D",
    overall_explanation: "If disabling hinge cells prevents unfurling even when the moss is soaked, those cells are necessary for the opening response.",
    hints: [
      "The blank must follow from the disabled-hinge trial.",
      "Soaking alone was not enough once hinge cells were disabled.",
      "The logical completion is that hinge cells are required for the moss to unfurl."
    ],
    james_lu_tip: "For inference blanks, the correct ending is the smallest claim the evidence forces, not a broader theory.",
    target_time_sec: 75,
    module_pool: "mixed",
    choices: [
      {
        label: "A",
        content_html: "desert mosses can unfurl only at night.",
        explanation: "The trials concern water and hinge cells, not time of day.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "rainfall is unnecessary for moss survival in deserts.",
        explanation: "The passage is about unfurling after rainfall, not about survival without rain.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "neighboring cells absorb water faster than hinge cells do.",
        explanation: "The text says the opposite.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "hinge cells are required for the rapid unfurling response.",
        explanation: "Disabled hinge cells left the moss curled even after soaking.",
        is_correct: true
      }
    ]
  },
  {
    id: "rw-iid-05",
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Inferences",
    question_type_archetype: "inference_completion",
    content_type: "humanities_literature",
    difficulty: "hard",
    format: "mcq",
    passage_html: "<p>The narrator of a short story keeps a ledger of every gift she has received, yet she never records the hours she spends repairing neighbors\u2019 bicycles. When a cousin asks why the ledger omits that work, she says only that repairs \u201Cleave no object behind.\u201D The story\u2019s final scene shows her returning a repaired bicycle without writing anything down. Readers are therefore invited to conclude that the narrator ______</p>",
    prompt_html: "<p>Which choice most logically completes the text?</p>",
    table_or_svg_data: null,
    correct_answer: "A",
    overall_explanation: "She records gifts that leave objects but omits repair work that leaves none, so the story suggests she treats only lasting objects as worth recording.",
    hints: [
      "Connect the ledger rule to the final scene.",
      "She records gifts, which leave objects, and skips repairs, which she says leave no object.",
      "The inference is that she counts only exchanges that leave a lasting object as worth recording."
    ],
    james_lu_tip: "Literary inferences still have to be tied to a phrase in the text. Here that phrase is \u201Cleave no object behind.\u201D",
    target_time_sec: 85,
    module_pool: "harder",
    choices: [
      {
        label: "A",
        content_html: "treats only exchanges that leave a lasting object as worth recording.",
        explanation: "Her ledger rule and the final unrecorded repair support this.",
        is_correct: true
      },
      {
        label: "B",
        content_html: "has forgotten how to repair bicycles.",
        explanation: "The final scene shows her returning a repaired bicycle.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "keeps the ledger in order to bill her neighbors.",
        explanation: "Nothing in the text mentions billing.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "believes gifts are less valuable than unpaid labor.",
        explanation: "She records gifts and omits the labor, which does not show that she values gifts less.",
        is_correct: false
      }
    ]
  },
  {
    id: "rw-iid-06",
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Inferences",
    question_type_archetype: "inference_completion",
    content_type: "social_science",
    difficulty: "easy",
    format: "mcq",
    passage_html: "<p>A city library extended Saturday hours after surveys showed that many patrons could visit only on weekends. In the first month, Saturday visits rose, but weekday visits stayed nearly the same. Staff had worried that Saturday hours would simply move visits from weekdays. The stable weekday numbers suggest that ______</p>",
    prompt_html: "<p>Which choice most logically completes the text?</p>",
    table_or_svg_data: null,
    correct_answer: "B",
    overall_explanation: "If Saturday visits rose and weekday visits did not fall, the new hours added visits rather than merely shifting them.",
    hints: [
      "Compare Saturday and weekday visits.",
      "The staff worry was that visits would move, not increase.",
      "Weekday numbers stayed nearly the same, so the Saturday increase was additional use."
    ],
    james_lu_tip: "Read to the end. The inference depends on the weekday result, not only on the Saturday increase.",
    target_time_sec: 65,
    module_pool: "easier",
    choices: [
      {
        label: "A",
        content_html: "patrons stopped using the library on weekdays.",
        explanation: "Weekday visits stayed nearly the same.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "the longer Saturday hours attracted additional visits rather than merely shifting them.",
        explanation: "Saturday visits rose while weekday visits held steady.",
        is_correct: true
      },
      {
        label: "C",
        content_html: "the surveys had overstated weekend demand.",
        explanation: "Saturday visits rose, which fits the survey finding.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "the library should close on Saturdays.",
        explanation: "The results support the Saturday extension.",
        is_correct: false
      }
    ]
  },
  {
    id: "rw-iid-07",
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Command of Evidence - Textual",
    question_type_archetype: "textual_evidence",
    content_type: "humanities_literature",
    difficulty: "medium",
    format: "mcq",
    passage_html: "<p>In the novel, Imani refuses her brother\u2019s offer to manage the bakery\u2019s accounts. She tells him, \u201CI can add. What I cannot do is pretend the flour bill is smaller than it is.\u201D Later she stays up recalculating the same invoice three times, then pays it in full. A student claims that Imani\u2019s refusal is driven by a commitment to accuracy, not by distrust of her brother\u2019s arithmetic.</p>",
    prompt_html: "<p>Which quotation from the novel would most effectively support the student\u2019s claim?</p>",
    table_or_svg_data: null,
    correct_answer: "C",
    overall_explanation: "The claim needs evidence that Imani cares about accurate numbers, not that she thinks her brother cannot add. C shows her checking the invoice herself and paying the full amount.",
    hints: [
      "The claim has two parts: accuracy matters, and the issue is not her brother\u2019s arithmetic.",
      "Find a quotation that shows Imani insisting on the true bill.",
      "Paying the invoice in full after recalculating it supports accuracy."
    ],
    james_lu_tip: "For textual evidence, underline the claim first, then pick the quotation that proves that exact claim.",
    target_time_sec: 80,
    module_pool: "mixed",
    choices: [
      {
        label: "A",
        content_html: "\u201CMy brother has never been good with numbers,\u201D Imani told a customer.",
        explanation: "This would support distrust of his arithmetic, which the claim rejects.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "\u201CThe bakery can survive a slow month,\u201D her brother said.",
        explanation: "This is about cash flow, not Imani\u2019s commitment to accuracy.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "Imani copied the flour total into her own book and wrote, \u201CPay what the invoice says, not what we wish it said.\u201D",
        explanation: "This shows her insisting on the accurate amount.",
        is_correct: true
      },
      {
        label: "D",
        content_html: "The bakery\u2019s windows were dark by nine most evenings.",
        explanation: "This detail does not address the accounts or the claim.",
        is_correct: false
      }
    ]
  },
  {
    id: "rw-iid-08",
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Command of Evidence - Textual",
    question_type_archetype: "textual_evidence",
    content_type: "history_poetry",
    difficulty: "hard",
    format: "mcq",
    passage_html: "<p>Historian June Park argues that a 1930s radio serial shaped public ideas of rural life less by describing farms than by repeating a few stock sounds: a screen door, a distant train, and a comic hired hand. She claims listeners remembered the sounds even when they forgot the plots. A critic counters that plot summaries in newspapers mattered more than the broadcasts themselves.</p>",
    prompt_html: "<p>Which finding, if true, would most strongly support Park\u2019s claim?</p>",
    table_or_svg_data: null,
    correct_answer: "D",
    overall_explanation: "Park\u2019s claim is that repeated sounds, not plots, shaped memory of the serial. Evidence that listeners recalled the sounds but not the plots supports her against the critic.",
    hints: [
      "Park\u2019s claim is about sounds versus plots.",
      "Support has to favor her explanation over the critic\u2019s.",
      "Listeners remembering sounds after forgetting plots is the direct support."
    ],
    james_lu_tip: "When a critic is mentioned, the right evidence should support the named scholar\u2019s claim, not merely restate the topic.",
    target_time_sec: 85,
    module_pool: "harder",
    choices: [
      {
        label: "A",
        content_html: "Newspaper plot summaries appeared in more cities than the serial was broadcast.",
        explanation: "This would support the critic, not Park.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "The serial\u2019s writers visited several farms before drafting episodes.",
        explanation: "Research visits do not show what listeners remembered.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "Some stations refused to air the comic hired-hand scenes.",
        explanation: "This does not show that sounds shaped public ideas.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "In interviews, longtime listeners could imitate the screen-door and train sounds but could not recount a single episode\u2019s plot.",
        explanation: "This matches Park\u2019s claim that sounds outlasted plots in memory.",
        is_correct: true
      }
    ]
  },
  {
    id: "rw-iid-09",
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Command of Evidence - Textual",
    question_type_archetype: "textual_evidence",
    content_type: "natural_science",
    difficulty: "easy",
    format: "mcq",
    passage_html: "<p>Marine technician Omar Singh noticed that a reef sensor reported lower oxygen at dawn than at noon. He hypothesized that overnight respiration by reef organisms, not a sensor fault, caused the dawn dip. The next week he logged oxygen beside a second, newly calibrated sensor.</p>",
    prompt_html: "<p>Which finding, if true, would most directly support Singh\u2019s hypothesis?</p>",
    table_or_svg_data: null,
    correct_answer: "A",
    overall_explanation: "Support requires the dawn dip to appear on a reliable second sensor and to fit overnight respiration.",
    hints: [
      "Singh thinks the dip is real and caused by overnight respiration.",
      "A sensor fault would be weakened if a second sensor shows the same pattern.",
      "Both sensors showing lower dawn oxygen supports the hypothesis."
    ],
    james_lu_tip: "Match the evidence to the hypothesis\u2019s two parts: the reading is real, and the cause is overnight respiration.",
    target_time_sec: 70,
    module_pool: "easier",
    choices: [
      {
        label: "A",
        content_html: "Both sensors recorded the same dawn drop, and oxygen rose again after sunrise as photosynthesis resumed.",
        explanation: "This supports a real biological pattern rather than a single faulty sensor.",
        is_correct: true
      },
      {
        label: "B",
        content_html: "The original sensor failed completely at noon.",
        explanation: "A later failure does not support the dawn-respiration hypothesis.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "Fish counts were higher at noon than at dawn.",
        explanation: "Fish counts alone do not address the oxygen hypothesis.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "The new sensor was more expensive than the original.",
        explanation: "Cost is irrelevant to the hypothesis.",
        is_correct: false
      }
    ]
  },
  {
    id: "rw-iid-10",
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Command of Evidence - Quantitative",
    question_type_archetype: "data_table_evidence",
    content_type: "graph_table",
    difficulty: "medium",
    format: "mcq",
    passage_html: "<p>A student claims that Town B\u2019s bus route gained riders after a fare cut, while Town A\u2019s route did not. The table shows average weekday riders before and after the fare change.</p>",
    prompt_html: "<p>Which choice best uses data from the table to support the student\u2019s claim?</p>",
    table_or_svg_data: "<table><thead><tr><th>Town</th><th>Before fare change</th><th>After fare change</th></tr></thead><tbody><tr><td>A</td><td>1,240</td><td>1,255</td></tr><tr><td>B</td><td>980</td><td>1,310</td></tr><tr><td>C</td><td>1,500</td><td>1,470</td></tr></tbody></table>",
    correct_answer: "B",
    overall_explanation: "Town B rose from 980 to 1,310, while Town A barely changed, from 1,240 to 1,255. That comparison supports the claim.",
    hints: [
      "Read the claim: B gained riders, A did not.",
      "Compare before and after for A and for B.",
      "B\u2019s increase is large; A\u2019s change is small."
    ],
    james_lu_tip: "On table items, check every number in the choice against the table. A choice can name the right towns and still quote the wrong cells.",
    target_time_sec: 80,
    module_pool: "mixed",
    choices: [
      {
        label: "A",
        content_html: "Town C lost riders, falling from 1,500 to 1,470.",
        explanation: "Town C is not part of the claim about A and B.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "Town B rose from 980 to 1,310 riders, while Town A changed only from 1,240 to 1,255.",
        explanation: "These figures match the table and the claim.",
        is_correct: true
      },
      {
        label: "C",
        content_html: "Town A had more riders than Town B both before and after the change.",
        explanation: "That comparison does not show whether B gained riders after the fare cut.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "Town B rose from 1,240 to 1,310 riders.",
        explanation: "1,240 is Town A\u2019s before value, not Town B\u2019s.",
        is_correct: false
      }
    ]
  },
  {
    id: "rw-iid-11",
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Command of Evidence - Quantitative",
    question_type_archetype: "data_table_evidence",
    content_type: "graph_table",
    difficulty: "hard",
    format: "mcq",
    passage_html: "<p>Researchers tested whether a seed coating improved germination. They claim the coating helped only in dry soil. The table reports the percentage of seeds that germinated.</p>",
    prompt_html: "<p>Which choice best uses data from the table to support the researchers\u2019 claim?</p>",
    table_or_svg_data: "<table><thead><tr><th>Soil</th><th>Uncoated</th><th>Coated</th></tr></thead><tbody><tr><td>Moist</td><td>88%</td><td>89%</td></tr><tr><td>Dry</td><td>54%</td><td>76%</td></tr></tbody></table>",
    correct_answer: "C",
    overall_explanation: "In dry soil, coated seeds germinated at 76% versus 54% uncoated. In moist soil the rates were nearly the same, 89% and 88%. That pattern supports a benefit only in dry soil.",
    hints: [
      "The claim has two parts: help in dry soil, and little difference in moist soil.",
      "Compare coated and uncoated within each soil type.",
      "Dry soil shows a 22-point gap; moist soil shows a 1-point gap."
    ],
    james_lu_tip: "Quantitative evidence choices often fail because they cite a true number that does not prove the specific claim.",
    target_time_sec: 90,
    module_pool: "harder",
    choices: [
      {
        label: "A",
        content_html: "Coated seeds in moist soil germinated at 89%, the highest rate in the table.",
        explanation: "A high moist rate does not show that the coating helped only in dry soil.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "Uncoated seeds germinated at 88% in moist soil and 54% in dry soil.",
        explanation: "This shows dry soil is harder, but it does not compare coated and uncoated seeds.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "In dry soil, coated seeds germinated at 76% and uncoated seeds at 54%, while in moist soil the rates were 89% and 88%.",
        explanation: "This is the comparison the claim requires.",
        is_correct: true
      },
      {
        label: "D",
        content_html: "Coated seeds germinated at 76% in dry soil and 89% in moist soil.",
        explanation: "This compares soil types for coated seeds only and ignores the uncoated baseline.",
        is_correct: false
      }
    ]
  },
  {
    id: "rw-iid-12",
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Command of Evidence - Quantitative",
    question_type_archetype: "data_table_evidence",
    content_type: "graph_table",
    difficulty: "easy",
    format: "mcq",
    passage_html: "<p>A museum educator claims that the Saturday workshop drew more visitors than the weekday workshop. The table shows attendance.</p>",
    prompt_html: "<p>Which choice best supports the educator\u2019s claim?</p>",
    table_or_svg_data: "<table><thead><tr><th>Workshop</th><th>Visitors</th></tr></thead><tbody><tr><td>Tuesday clay</td><td>36</td></tr><tr><td>Thursday clay</td><td>41</td></tr><tr><td>Saturday clay</td><td>78</td></tr></tbody></table>",
    correct_answer: "D",
    overall_explanation: "Saturday attendance was 78, higher than Tuesday\u2019s 36 and Thursday\u2019s 41.",
    hints: [
      "Find the Saturday number and compare it with the weekday numbers.",
      "The claim is only about attendance, not about the activity.",
      "78 is greater than both 36 and 41."
    ],
    james_lu_tip: "Read the table title and every row before choosing. The largest number is useful only if it belongs to the group named in the claim.",
    target_time_sec: 60,
    module_pool: "easier",
    choices: [
      {
        label: "A",
        content_html: "Thursday drew 41 visitors, more than Tuesday.",
        explanation: "This compares two weekdays and ignores Saturday.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "All three workshops taught clay.",
        explanation: "The activity does not address attendance.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "Tuesday drew 36 visitors.",
        explanation: "A single weekday number does not show that Saturday drew more.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "Saturday drew 78 visitors, compared with 36 on Tuesday and 41 on Thursday.",
        explanation: "These figures show Saturday attendance was higher.",
        is_correct: true
      }
    ]
  },
  {
    id: "rw-iid-13",
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: "Central Ideas and Details",
    question_type_archetype: "central_idea",
    content_type: "natural_science",
    difficulty: "medium",
    format: "mcq",
    passage_html: "<p>For decades, textbooks described the axolotl as a salamander that never metamorphoses. Developmental biologist Kenji Sato notes that some axolotls do transform when exposed to thyroid hormone in the lab, but wild populations almost never do. He argues that the textbook claim is not false so much as incomplete: the species retains the capacity to metamorphose, yet ordinary lake conditions do not trigger it.</p>",
    prompt_html: "<p>Which choice best states the main idea of the text?</p>",
    table_or_svg_data: null,
    correct_answer: "A",
    overall_explanation: "Sato\u2019s point is that axolotls can metamorphose under lab hormone treatment, but wild conditions rarely trigger that change, so the textbook claim is incomplete.",
    hints: [
      "Notice the contrast between lab results and wild populations.",
      "Sato does not say the textbook is simply false.",
      "The main idea is that the capacity exists but is rarely triggered in the wild."
    ],
    james_lu_tip: "When a passage says a claim is incomplete rather than false, reject choices that overstate the correction.",
    target_time_sec: 75,
    module_pool: "mixed",
    choices: [
      {
        label: "A",
        content_html: "Sato argues that axolotls can metamorphose, but wild conditions rarely trigger that change.",
        explanation: "This matches his incomplete-rather-than-false conclusion.",
        is_correct: true
      },
      {
        label: "B",
        content_html: "Wild axolotls metamorphose more often than laboratory axolotls.",
        explanation: "The text says wild populations almost never metamorphose.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "Thyroid hormone prevents axolotls from transforming.",
        explanation: "The hormone is what causes some lab axolotls to transform.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "Textbooks have always described axolotl metamorphosis accurately.",
        explanation: "Sato says the textbook claim is incomplete.",
        is_correct: false
      }
    ]
  },
  {
    id: "rw-cs-01",
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    question_type_archetype: "vocab_in_context",
    content_type: "humanities_literature",
    difficulty: "easy",
    format: "mcq",
    passage_html: "<p>The violinist\u2019s first notes were so ______ that even the ushers stopped whispering: each phrase arrived cleanly, without scrape or rush, as if the hall itself had been tuned.</p>",
    prompt_html: "<p>Which choice completes the text with the most logical and precise word?</p>",
    table_or_svg_data: null,
    correct_answer: "B",
    overall_explanation: "The colon explains the blank: the phrases were clean and controlled. \u201CAssured\u201D fits that precision.",
    hints: [
      "Use the explanation after the colon.",
      "The notes were clean, not rushed or scraped.",
      "Assured matches controlled, precise playing."
    ],
    james_lu_tip: "Cover the choices and predict a plain word from the sentence. Then pick the choice closest to that prediction.",
    target_time_sec: 55,
    module_pool: "easier",
    choices: [
      {
        label: "A",
        content_html: "hesitant",
        explanation: "Hesitant contradicts the clean, unrushed phrasing.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "assured",
        explanation: "Assured fits clean, controlled playing.",
        is_correct: true
      },
      {
        label: "C",
        content_html: "inaudible",
        explanation: "The ushers reacted, so the notes were heard.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "ornamental",
        explanation: "The sentence stresses cleanliness, not decoration.",
        is_correct: false
      }
    ]
  },
  {
    id: "rw-cs-02",
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    question_type_archetype: "vocab_in_context",
    content_type: "social_science",
    difficulty: "medium",
    format: "mcq",
    passage_html: "<p>Far from treating the archive as a finished monument, curator Nia Brooks described it as ______: each newly cataloged letter could change how the collection\u2019s earlier folders were understood.</p>",
    prompt_html: "<p>Which choice completes the text with the most logical and precise word?</p>",
    table_or_svg_data: null,
    correct_answer: "D",
    overall_explanation: "Brooks rejects the idea of a finished monument. The archive can be revised by new letters, so \u201Cprovisional\u201D is precise.",
    hints: [
      "The phrase \u201Cfar from\u201D signals a contrast with a finished monument.",
      "New letters can change earlier folders.",
      "Provisional means not final."
    ],
    james_lu_tip: "Signal words such as \u201Cfar from\u201D tell you the blank must oppose the nearby idea.",
    target_time_sec: 65,
    module_pool: "mixed",
    choices: [
      {
        label: "A",
        content_html: "obsolete",
        explanation: "The archive is still being used and revised, not discarded.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "ceremonial",
        explanation: "Nothing in the sentence is about ritual.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "unreadable",
        explanation: "The letters are being cataloged, not described as illegible.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "provisional",
        explanation: "Provisional fits an archive that can still change.",
        is_correct: true
      }
    ]
  },
  {
    id: "rw-cs-03",
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    question_type_archetype: "vocab_in_context",
    content_type: "natural_science",
    difficulty: "hard",
    format: "mcq",
    passage_html: "<p>The new alloy\u2019s reputation for toughness proved ______ once engineers tested thin sheets rather than thick blocks: under repeated bending, the sheets cracked along grain boundaries that the block tests had never stressed.</p>",
    prompt_html: "<p>Which choice completes the text with the most logical and precise word?</p>",
    table_or_svg_data: null,
    correct_answer: "A",
    overall_explanation: "The reputation failed under a different test. \u201COverstated\u201D captures that the toughness claim went beyond what the new evidence supported.",
    hints: [
      "The reputation did not survive the thin-sheet tests.",
      "The alloy cracked under bending.",
      "Overstated means the earlier claim was too strong."
    ],
    james_lu_tip: "On hard vocab items, the precise word is often a judgment about a claim, not a synonym for a physical property.",
    target_time_sec: 70,
    module_pool: "harder",
    choices: [
      {
        label: "A",
        content_html: "overstated",
        explanation: "The toughness claim was stronger than the sheet tests supported.",
        is_correct: true
      },
      {
        label: "B",
        content_html: "irrelevant",
        explanation: "Toughness still mattered; the claim was too broad.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "understated",
        explanation: "The tests weakened the reputation rather than showing it was too modest.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "transparent",
        explanation: "The sentence is about a reputation, not visibility.",
        is_correct: false
      }
    ]
  },
  {
    id: "rw-cs-04",
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    question_type_archetype: "text_purpose",
    content_type: "social_science",
    difficulty: "medium",
    format: "mcq",
    passage_html: "<p>Many summaries of the 1970 postal strike say it ended when Congress granted a wage increase. That account skips the week in which local clerks, not national officers, kept sorting centers closed after the first offer. By restoring those local decisions, a fuller history shows that the settlement was negotiated under pressure the official timeline leaves out.</p>",
    prompt_html: "<p>Which choice best describes the main purpose of the text?</p>",
    table_or_svg_data: null,
    correct_answer: "C",
    overall_explanation: "The text challenges a simplified account and argues that local clerks\u2019 continued closures shaped the settlement.",
    hints: [
      "Ask what the author is doing, not just what happened in 1970.",
      "The author says the usual summary skips a week of local action.",
      "The purpose is to correct an incomplete account of how the strike ended."
    ],
    james_lu_tip: "Purpose questions ask why the paragraph is built this way. Look at the contrast between the usual summary and the fuller history.",
    target_time_sec: 75,
    module_pool: "mixed",
    choices: [
      {
        label: "A",
        content_html: "To argue that wage increases never affect the outcome of strikes",
        explanation: "The text does not deny the wage increase; it says the usual account is incomplete.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "To list the daily schedule of postal sorting centers",
        explanation: "No schedule is given.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "To show that a common account of the strike\u2019s end leaves out local pressure that shaped the settlement",
        explanation: "This matches the correction the paragraph makes.",
        is_correct: true
      },
      {
        label: "D",
        content_html: "To praise Congress for ending the strike without negotiation",
        explanation: "The text says the settlement was negotiated under pressure.",
        is_correct: false
      }
    ]
  },
  {
    id: "rw-cs-05",
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    question_type_archetype: "text_purpose",
    content_type: "humanities_literature",
    difficulty: "easy",
    format: "mcq",
    passage_html: "<p>The poem opens with a catalog of ordinary kitchen sounds: a kettle, a drawer, a radio left on. Only in the last lines does the speaker name the empty chair. The delay makes the absence feel discovered rather than announced.</p>",
    prompt_html: "<p>Which choice best describes the function of the catalog of kitchen sounds in the poem?</p>",
    table_or_svg_data: null,
    correct_answer: "B",
    overall_explanation: "The catalog postpones the naming of the empty chair, so the absence is discovered late.",
    hints: [
      "The question asks what the catalog does in the poem\u2019s structure.",
      "The empty chair is named only at the end.",
      "The sounds delay that revelation."
    ],
    james_lu_tip: "Structure questions are about the job a part performs, not a summary of the whole poem.",
    target_time_sec: 65,
    module_pool: "easier",
    choices: [
      {
        label: "A",
        content_html: "It identifies the speaker as a professional cook.",
        explanation: "The sounds are ordinary kitchen noises, not evidence of a profession.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "It postpones the naming of the absence until the poem\u2019s end.",
        explanation: "The text says the delay makes the absence feel discovered.",
        is_correct: true
      },
      {
        label: "C",
        content_html: "It proves that the radio is the poem\u2019s main subject.",
        explanation: "The radio is one sound in a list, not the main subject.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "It shifts the poem from the kitchen to a public hall.",
        explanation: "The setting stays with the kitchen and the empty chair.",
        is_correct: false
      }
    ]
  },
  {
    id: "rw-cs-06",
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    question_type_archetype: "text_purpose",
    content_type: "natural_science",
    difficulty: "hard",
    format: "mcq",
    passage_html: "<p>A review of glacier studies begins by granting that satellite images can measure ice area with impressive consistency. It then notes that area alone can hide thinning, because a glacier may keep its outline while losing mass. The review\u2019s second half therefore turns from maps of extent to records of elevation change.</p>",
    prompt_html: "<p>Which choice best describes the overall structure of the text?</p>",
    table_or_svg_data: null,
    correct_answer: "D",
    overall_explanation: "The text first acknowledges a strength of area measurements, then identifies a limitation, and then shifts to elevation records.",
    hints: [
      "Track the turn signaled by \u201Cthen\u201D and \u201Ctherefore.\u201D",
      "The first sentence grants a strength.",
      "The rest explains why the review moves to elevation change."
    ],
    james_lu_tip: "For structure, name the sequence of moves: concede, qualify, then shift.",
    target_time_sec: 80,
    module_pool: "harder",
    choices: [
      {
        label: "A",
        content_html: "It rejects satellite images entirely and offers no alternative measurement.",
        explanation: "The review grants a strength of satellite images and then turns to elevation records.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "It lists elevation records first and only later mentions ice area.",
        explanation: "Area comes first; elevation comes in the second half.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "It argues that glacier outlines never change.",
        explanation: "The text says a glacier may keep its outline while thinning, not that outlines never change.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "It acknowledges a strength of area measurements, identifies a limitation, and then shifts to elevation data.",
        explanation: "This is the sequence of the paragraph.",
        is_correct: true
      }
    ]
  },
  {
    id: "rw-cs-07",
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Cross-Text Connections",
    question_type_archetype: "dual_text",
    content_type: "social_science",
    difficulty: "medium",
    format: "mcq",
    passage_html: "<p><strong>Text 1</strong><br>Urban planner Sofia Alvarez argues that converting downtown parking lots into housing will lower rents only if the new units are reserved for moderate-income tenants. Without that reservation, she writes, the lots will become luxury towers and rents nearby will not fall.</p><p><strong>Text 2</strong><br>Developer Kenji Mori agrees that parking lots are underused, but he contends that any large increase in downtown units will ease rents, including market-rate towers. In his view, restricting new buildings to moderate-income units will slow construction and leave the shortage in place.</p>",
    prompt_html: "<p>Based on the texts, how would Mori most likely respond to Alvarez\u2019s reservation proposal?</p>",
    table_or_svg_data: null,
    correct_answer: "A",
    overall_explanation: "Mori believes market-rate towers still ease rents and that income restrictions slow construction. He would reject Alvarez\u2019s reservation requirement.",
    hints: [
      "State each author\u2019s position in one sentence.",
      "Alvarez wants reserved moderate-income units; Mori thinks restrictions slow building.",
      "Mori would say the reservation would delay the added supply that lowers rents."
    ],
    james_lu_tip: "On cross-text items, answer from the second author\u2019s view of the first author\u2019s proposal, not from your own housing policy.",
    target_time_sec: 90,
    module_pool: "mixed",
    choices: [
      {
        label: "A",
        content_html: "He would object that the reservation would slow construction and thereby fail to relieve the housing shortage.",
        explanation: "This is Mori\u2019s stated objection to restricting new buildings.",
        is_correct: true
      },
      {
        label: "B",
        content_html: "He would agree that only reserved moderate-income units can lower rents.",
        explanation: "Mori says market-rate towers also ease rents.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "He would argue that downtown parking lots should remain parking lots.",
        explanation: "Mori agrees the lots are underused.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "He would claim that luxury towers always raise rents nearby.",
        explanation: "Mori contends that added units ease rents.",
        is_correct: false
      }
    ]
  },
  {
    id: "rw-cs-08",
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Cross-Text Connections",
    question_type_archetype: "dual_text",
    content_type: "natural_science",
    difficulty: "hard",
    format: "mcq",
    passage_html: "<p><strong>Text 1</strong><br>Ecologist Priya Shah reports that restoring beavers to a mountain stream raised the water table and revived willow stands within four years. She treats beaver dams as the primary engine of the recovery.</p><p><strong>Text 2</strong><br>Hydrologist Mateo Ruiz does not dispute the willow recovery. He notes, however, that the same four years brought unusually heavy snowpack. In streams without beavers, willows also expanded, though less dramatically. Ruiz concludes that beavers amplified a wet-period recovery rather than creating it alone.</p>",
    prompt_html: "<p>Based on the texts, how would Ruiz most likely characterize Shah\u2019s conclusion?</p>",
    table_or_svg_data: null,
    correct_answer: "C",
    overall_explanation: "Ruiz accepts the recovery but attributes part of it to heavy snowpack. He would say Shah overstates beavers as the sole primary engine.",
    hints: [
      "Ruiz agrees willows recovered.",
      "He adds a second cause: heavy snowpack, visible even without beavers.",
      "He would say Shah gives beavers too exclusive a role."
    ],
    james_lu_tip: "When Text 2 accepts a fact but adds a cause, the relationship is qualification, not outright rejection.",
    target_time_sec: 95,
    module_pool: "harder",
    choices: [
      {
        label: "A",
        content_html: "As fully correct, because snowpack had no effect on willows.",
        explanation: "Ruiz says willows expanded even in streams without beavers.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "As mistaken about whether willows recovered at all.",
        explanation: "Ruiz does not dispute the willow recovery.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "As incomplete, because heavy snowpack also contributed to the willow recovery.",
        explanation: "This matches Ruiz\u2019s qualification.",
        is_correct: true
      },
      {
        label: "D",
        content_html: "As evidence that beavers lower the water table.",
        explanation: "Shah reports that the water table rose.",
        is_correct: false
      }
    ]
  },
  {
    id: "rw-cs-09",
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Cross-Text Connections",
    question_type_archetype: "dual_text",
    content_type: "history_poetry",
    difficulty: "easy",
    format: "mcq",
    passage_html: "<p><strong>Text 1</strong><br>A museum label says the 1888 quilt was made by one unidentified maker and praises its perfectly even stitches.</p><p><strong>Text 2</strong><br>Textile historian Amira Cole examined the quilt\u2019s reverse side and found three distinct stitch tensions. She concludes that at least three people worked on the quilt, even though the front looks uniform.</p>",
    prompt_html: "<p>Based on the texts, how would Cole most likely respond to the museum label?</p>",
    table_or_svg_data: null,
    correct_answer: "B",
    overall_explanation: "Cole\u2019s reverse-side evidence challenges the label\u2019s claim of a single maker.",
    hints: [
      "The label says one maker and even stitches.",
      "Cole found three stitch tensions on the reverse.",
      "She would say the quilt had multiple makers."
    ],
    james_lu_tip: "Read both texts to the end. Cole\u2019s conclusion is on the reverse side, which the label never mentions.",
    target_time_sec: 75,
    module_pool: "easier",
    choices: [
      {
        label: "A",
        content_html: "She would agree that one maker produced the perfectly even stitches.",
        explanation: "Cole found evidence of multiple makers.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "She would dispute the single-maker claim because the reverse shows more than one stitch tension.",
        explanation: "This is Cole\u2019s finding.",
        is_correct: true
      },
      {
        label: "C",
        content_html: "She would argue that the quilt was made in 1988, not 1888.",
        explanation: "Neither text questions the date.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "She would say the front of the quilt cannot be examined.",
        explanation: "The label describes the front; Cole examined the reverse.",
        is_correct: false
      }
    ]
  },
  {
    id: "rw-cs-10",
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    question_type_archetype: "vocab_in_context",
    content_type: "history_poetry",
    difficulty: "medium",
    format: "mcq",
    passage_html: "<p>The treaty\u2019s language was deliberately ______: both sides could claim victory because key phrases, such as \u201Ccustomary access,\u201D were never defined.</p>",
    prompt_html: "<p>Which choice completes the text with the most logical and precise word?</p>",
    table_or_svg_data: null,
    correct_answer: "C",
    overall_explanation: "Undefined phrases let both sides claim victory, so the language was ambiguous.",
    hints: [
      "The colon explains why both sides could claim victory.",
      "Key phrases were never defined.",
      "Ambiguous fits language that supports more than one reading."
    ],
    james_lu_tip: "The clause after the colon is the definition of the blank. Use it.",
    target_time_sec: 60,
    module_pool: "mixed",
    choices: [
      {
        label: "A",
        content_html: "concise",
        explanation: "Brevity is not what allowed both sides to claim victory.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "hostile",
        explanation: "The sentence is about vagueness, not hostility.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "ambiguous",
        explanation: "Undefined phrases made the language open to rival readings.",
        is_correct: true
      },
      {
        label: "D",
        content_html: "obsolete",
        explanation: "The treaty language is being interpreted, not described as outdated.",
        is_correct: false
      }
    ]
  },
  {
    id: "rw-cs-11",
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    question_type_archetype: "text_purpose",
    content_type: "social_science",
    difficulty: "medium",
    format: "mcq",
    passage_html: "<p>The paragraph first defines \u201Cfood desert\u201D as a mapping term used by city agencies. It then interviews two residents who say the map ignores a bus route that reaches a full grocery store. The paragraph ends by asking whether the official label still fits the neighborhood.</p>",
    prompt_html: "<p>Which choice best describes the function of the residents\u2019 interviews in the text?</p>",
    table_or_svg_data: null,
    correct_answer: "A",
    overall_explanation: "The interviews challenge the official map by pointing to a bus route the label ignores, setting up the closing question.",
    hints: [
      "See how the interviews sit between the definition and the closing question.",
      "Residents say the map misses a bus route.",
      "Their comments complicate the official label."
    ],
    james_lu_tip: "Ask what changes after the interviews appear. Here they unsettle the agency definition.",
    target_time_sec: 70,
    module_pool: "any",
    choices: [
      {
        label: "A",
        content_html: "They introduce resident evidence that complicates the agency\u2019s mapping label.",
        explanation: "The bus-route objection challenges the food-desert label.",
        is_correct: true
      },
      {
        label: "B",
        content_html: "They prove that the neighborhood has no grocery stores within bus range.",
        explanation: "Residents say a bus route reaches a full grocery store.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "They define the term \u201Cfood desert\u201D for the first time.",
        explanation: "The paragraph defines the term before the interviews.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "They shift the topic from food access to housing costs.",
        explanation: "The topic remains the food-desert label.",
        is_correct: false
      }
    ]
  },
  {
    id: "rw-cs-12",
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Cross-Text Connections",
    question_type_archetype: "dual_text",
    content_type: "humanities_literature",
    difficulty: "medium",
    format: "mcq",
    passage_html: "<p><strong>Text 1</strong><br>Critic Elena Voss reads the novel\u2019s locked garden as a symbol of the heroine\u2019s refusal to enter public life. For Voss, every return to the garden is a retreat.</p><p><strong>Text 2</strong><br>Scholar Jonah Ellis notes that the heroine uses the garden to draft speeches she later delivers in the town square. He agrees the garden is private, but he argues that the privacy is preparation, not withdrawal.</p>",
    prompt_html: "<p>Based on the texts, Voss and Ellis would most likely agree with which statement?</p>",
    table_or_svg_data: null,
    correct_answer: "D",
    overall_explanation: "Both treat the garden as a private space. They disagree about whether that privacy is retreat or preparation.",
    hints: [
      "Find the point both texts share.",
      "Both discuss the garden as private.",
      "They disagree about what that privacy means."
    ],
    james_lu_tip: "Agreement questions need a statement both authors can accept. Avoid a statement that belongs to only one text.",
    target_time_sec: 85,
    module_pool: "any",
    choices: [
      {
        label: "A",
        content_html: "The heroine never leaves the garden.",
        explanation: "Ellis says she later speaks in the town square.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "The garden scenes are unrelated to the heroine\u2019s public life.",
        explanation: "Both critics connect the garden to her public life, though differently.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "Every return to the garden is a retreat from public life.",
        explanation: "That is Voss\u2019s view; Ellis disagrees.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "The garden functions as a private space in the novel.",
        explanation: "Voss treats it as retreat; Ellis calls the privacy preparation. Both treat it as private.",
        is_correct: true
      }
    ]
  },
  {
    id: "rw-cs-13",
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Words in Context",
    question_type_archetype: "vocab_in_context",
    content_type: "natural_science",
    difficulty: "easy",
    format: "mcq",
    passage_html: "<p>Because the cave paintings sit behind a narrow ledge, they remained ______ for centuries: explorers passed within meters of the images without seeing them.</p>",
    prompt_html: "<p>Which choice completes the text with the most logical and precise word?</p>",
    table_or_svg_data: null,
    correct_answer: "B",
    overall_explanation: "Explorers passed nearby without seeing the paintings, so the images remained hidden.",
    hints: [
      "The colon explains the blank.",
      "People passed nearby without seeing the images.",
      "Hidden fits that situation."
    ],
    james_lu_tip: "Predict from the explanation after the colon before looking at the choices.",
    target_time_sec: 55,
    module_pool: "easier",
    choices: [
      {
        label: "A",
        content_html: "famous",
        explanation: "If they were famous, explorers would have sought them out.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "hidden",
        explanation: "The paintings went unseen despite nearby explorers.",
        is_correct: true
      },
      {
        label: "C",
        content_html: "restored",
        explanation: "Nothing in the sentence is about repair.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "portable",
        explanation: "Cave paintings on a ledge are not described as movable.",
        is_correct: false
      }
    ]
  },
  {
    id: "rw-ei-01",
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    question_type_archetype: "student_notes_synthesis",
    content_type: "social_science",
    difficulty: "easy",
    format: "mcq",
    passage_html: "<p>While researching a presentation, a student has taken the following notes:</p><ul><li>The Night Market Oral History Project began in 2019 in Oakland.</li><li>Volunteers recorded interviews with 62 vendors.</li><li>The recordings are stored at the city library.</li><li>A 2022 exhibit used 11 of the interviews.</li></ul>",
    prompt_html: "<p>The student wants to introduce the project to an audience unfamiliar with it. Which choice most effectively uses relevant information from the notes to accomplish this goal?</p>",
    table_or_svg_data: null,
    correct_answer: "A",
    overall_explanation: "An introduction for a new audience should name the project, when and where it began, and what it did. Choice A does that.",
    hints: [
      "Underline the goal: introduce the project to people who do not know it.",
      "An introduction needs the project\u2019s identity, not a later exhibit detail alone.",
      "A names the project, the year, the city, and the interviews."
    ],
    james_lu_tip: "On synthesis items, the goal sentence is the assignment. Eliminate any choice that is true but answers a different goal.",
    target_time_sec: 70,
    module_pool: "easier",
    choices: [
      {
        label: "A",
        content_html: "The Night Market Oral History Project, begun in Oakland in 2019, recorded interviews with 62 vendors.",
        explanation: "This introduces the project with its origin and scope.",
        is_correct: true
      },
      {
        label: "B",
        content_html: "Eleven interviews appeared in a 2022 exhibit.",
        explanation: "This assumes the audience already knows the project.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "The city library stores many kinds of recordings.",
        explanation: "This drops the project itself.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "Volunteers sometimes work on weekends.",
        explanation: "This detail is not in the notes and does not introduce the project.",
        is_correct: false
      }
    ]
  },
  {
    id: "rw-ei-02",
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    question_type_archetype: "student_notes_synthesis",
    content_type: "natural_science",
    difficulty: "medium",
    format: "mcq",
    passage_html: "<p>While researching a presentation, a student has taken the following notes:</p><ul><li>Glass frogs live in Central American cloud forests.</li><li>Their undersides are translucent, so organs can be visible.</li><li>A 2021 study found that sleeping glass frogs hide red blood cells in the liver.</li><li>Hiding the cells made the frogs two to three times more transparent.</li><li>The study was led by biologist Carlos Taboada.</li></ul>",
    prompt_html: "<p>The student wants to explain the 2021 finding to an audience already familiar with glass frogs. Which choice most effectively uses relevant information from the notes to accomplish this goal?</p>",
    table_or_svg_data: null,
    correct_answer: "C",
    overall_explanation: "The audience already knows glass frogs, so the sentence should focus on the 2021 finding: hiding red blood cells increased transparency.",
    hints: [
      "The audience already knows the animal. Do not spend the sentence on basic habitat.",
      "The goal is the 2021 finding.",
      "C states what the frogs did and the transparency result."
    ],
    james_lu_tip: "If the goal says the audience is already familiar with the topic, skip introductory background.",
    target_time_sec: 80,
    module_pool: "mixed",
    choices: [
      {
        label: "A",
        content_html: "Glass frogs live in Central American cloud forests and have translucent undersides.",
        explanation: "This is background the audience already knows, not the 2021 finding.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "Carlos Taboada is a biologist who studies frogs.",
        explanation: "This names the researcher but omits the finding.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "A 2021 study found that sleeping glass frogs hide red blood cells in the liver, becoming two to three times more transparent.",
        explanation: "This presents the finding the goal asks for.",
        is_correct: true
      },
      {
        label: "D",
        content_html: "Some frogs are more transparent than others.",
        explanation: "This is too vague and does not report the study.",
        is_correct: false
      }
    ]
  },
  {
    id: "rw-ei-03",
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    question_type_archetype: "student_notes_synthesis",
    content_type: "history_poetry",
    difficulty: "hard",
    format: "mcq",
    passage_html: "<p>While researching a presentation, a student has taken the following notes:</p><ul><li>Poet June Jordan published \u201CPoem about My Rights\u201D in 1980.</li><li>The poem links personal safety to political power.</li><li>Jordan also cofounded Poetry for the People at UC Berkeley in 1991.</li><li>Poetry for the People trained students to lead community writing workshops.</li><li>The student wants to emphasize Jordan\u2019s work as a teacher, not only as a poet.</li></ul>",
    prompt_html: "<p>The student wants to emphasize Jordan\u2019s work as a teacher. Which choice most effectively uses relevant information from the notes to accomplish this goal?</p>",
    table_or_svg_data: null,
    correct_answer: "B",
    overall_explanation: "The goal is Jordan\u2019s teaching. Poetry for the People and the community workshops are the relevant notes.",
    hints: [
      "The goal is teaching, not the 1980 poem.",
      "Find the notes about Poetry for the People.",
      "B uses the program and the workshop training."
    ],
    james_lu_tip: "A true sentence about the poem can still be wrong if the goal asks for teaching.",
    target_time_sec: 80,
    module_pool: "harder",
    choices: [
      {
        label: "A",
        content_html: "In 1980, June Jordan published \u201CPoem about My Rights,\u201D which links personal safety to political power.",
        explanation: "This emphasizes a poem, not her teaching.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "In 1991, Jordan cofounded Poetry for the People, a program that trained students to lead community writing workshops.",
        explanation: "This centers her teaching work.",
        is_correct: true
      },
      {
        label: "C",
        content_html: "Jordan\u2019s poem appeared more than a decade before she worked at UC Berkeley.",
        explanation: "This is a timeline comparison, not an emphasis on teaching.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "Many poets publish work before they teach.",
        explanation: "This general claim is not supported as the goal\u2019s focus and ignores the notes.",
        is_correct: false
      }
    ]
  },
  {
    id: "rw-ei-04",
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    question_type_archetype: "student_notes_synthesis",
    content_type: "social_science",
    difficulty: "medium",
    format: "mcq",
    passage_html: "<p>While researching a presentation, a student has taken the following notes:</p><ul><li>A 2020 survey of 800 remote workers found that 46% missed informal hallway conversations.</li><li>Only 18% said video meetings fully replaced those conversations.</li><li>Workers who scheduled optional coffee chats reported higher belonging scores.</li><li>The survey was conducted by the workplace group Common Desk.</li></ul>",
    prompt_html: "<p>The student wants to present the survey finding about whether video meetings replaced informal conversation. Which choice most effectively uses relevant information from the notes to accomplish this goal?</p>",
    table_or_svg_data: null,
    correct_answer: "D",
    overall_explanation: "The goal is specifically about video meetings and informal conversation. Only 18% said video meetings fully replaced those conversations.",
    hints: [
      "Match the goal: video meetings versus informal conversation.",
      "The 18% figure answers that question directly.",
      "D pairs the missed conversations with the 18% result."
    ],
    james_lu_tip: "Synthesis choices can all be accurate. Accuracy is not enough; the sentence must do the stated job.",
    target_time_sec: 75,
    module_pool: "mixed",
    choices: [
      {
        label: "A",
        content_html: "Common Desk surveyed 800 remote workers in 2020.",
        explanation: "This identifies the survey but not the finding about video meetings.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "Workers who scheduled optional coffee chats reported higher belonging scores.",
        explanation: "This is a different finding.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "Remote work became more common after 2020.",
        explanation: "This is not in the notes.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "Although 46% of surveyed remote workers missed informal conversations, only 18% said video meetings fully replaced them.",
        explanation: "This directly addresses the goal.",
        is_correct: true
      }
    ]
  },
  {
    id: "rw-ei-05",
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Transitions",
    question_type_archetype: "transition_logic",
    content_type: "natural_science",
    difficulty: "easy",
    format: "mcq",
    passage_html: "<p>The first trial of the drought-resistant bean produced a smaller harvest than the standard variety. ______, the second trial, run in a drier plot, reversed that result: the new bean outyielded the standard variety by 18%.</p>",
    prompt_html: "<p>Which choice completes the text with the most logical transition?</p>",
    table_or_svg_data: null,
    correct_answer: "C",
    overall_explanation: "The second trial reversed the first result, so a contrast transition is required. \u201CHowever\u201D fits.",
    hints: [
      "Compare the first trial with the second.",
      "The second result goes the other way.",
      "However signals that reversal."
    ],
    james_lu_tip: "Name the relationship before you look at the choices: contrast, cause, example, or addition.",
    target_time_sec: 55,
    module_pool: "easier",
    choices: [
      {
        label: "A",
        content_html: "Similarly",
        explanation: "The second result is not similar; it reverses the first.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "For example",
        explanation: "The second trial is not an example of the first result.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "However",
        explanation: "However marks the contrast between the two trials.",
        is_correct: true
      },
      {
        label: "D",
        content_html: "In other words",
        explanation: "The second sentence is a new result, not a restatement.",
        is_correct: false
      }
    ]
  },
  {
    id: "rw-ei-06",
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Transitions",
    question_type_archetype: "transition_logic",
    content_type: "social_science",
    difficulty: "medium",
    format: "mcq",
    passage_html: "<p>The city added protected bike lanes on two avenues in 2021. ______, bicycle counts on those avenues rose, while counts on a nearby avenue without new lanes stayed flat.</p>",
    prompt_html: "<p>Which choice completes the text with the most logical transition?</p>",
    table_or_svg_data: null,
    correct_answer: "A",
    overall_explanation: "The rise in counts follows the new lanes, so a result transition such as \u201CAs a result\u201D is logical.",
    hints: [
      "The second sentence reports what happened after the lanes were added.",
      "This is a consequence, not a contrast with the lane project itself.",
      "As a result fits a consequence."
    ],
    james_lu_tip: "If the second sentence is the outcome of the first, choose a cause-result transition.",
    target_time_sec: 60,
    module_pool: "mixed",
    choices: [
      {
        label: "A",
        content_html: "As a result",
        explanation: "The counts rose after the lanes were added.",
        is_correct: true
      },
      {
        label: "B",
        content_html: "Nevertheless",
        explanation: "The rise does not contradict the lane project.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "Earlier",
        explanation: "The counts are described after the 2021 change.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "In contrast",
        explanation: "The contrast is inside the second sentence, between avenues, not between the two sentences.",
        is_correct: false
      }
    ]
  },
  {
    id: "rw-ei-07",
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Transitions",
    question_type_archetype: "transition_logic",
    content_type: "humanities_literature",
    difficulty: "hard",
    format: "mcq",
    passage_html: "<p>Critics once treated the novelist\u2019s early sketches as minor warm-ups. ______, letters published in 2018 show that she reused whole paragraphs from those sketches in her later novels, which suggests the sketches were a working archive rather than discarded drafts.</p>",
    prompt_html: "<p>Which choice completes the text with the most logical transition?</p>",
    table_or_svg_data: null,
    correct_answer: "B",
    overall_explanation: "The letters challenge the earlier critical view, so a contrast transition is needed. \u201CYet\u201D fits.",
    hints: [
      "The first sentence is the old view.",
      "The letters undermine that view.",
      "Yet introduces the challenge."
    ],
    james_lu_tip: "When new evidence overturns an earlier claim, the transition should mark contrast.",
    target_time_sec: 70,
    module_pool: "harder",
    choices: [
      {
        label: "A",
        content_html: "Likewise",
        explanation: "The letters do not confirm the old view.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "Yet",
        explanation: "Yet marks the challenge to the critics\u2019 view.",
        is_correct: true
      },
      {
        label: "C",
        content_html: "Specifically",
        explanation: "The second sentence is not a narrower restatement of the first.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "For instance",
        explanation: "The letters are counterevidence, not an example of the critics\u2019 claim.",
        is_correct: false
      }
    ]
  },
  {
    id: "rw-ei-08",
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Transitions",
    question_type_archetype: "transition_logic",
    content_type: "history_poetry",
    difficulty: "medium",
    format: "mcq",
    passage_html: "<p>The museum\u2019s first label dated the bowl to the twelfth century. ______, a later pigment analysis placed the glaze technique in the fourteenth century, and the label was rewritten.</p>",
    prompt_html: "<p>Which choice completes the text with the most logical transition?</p>",
    table_or_svg_data: null,
    correct_answer: "D",
    overall_explanation: "The later analysis revised the first date, so \u201CSubsequently\u201D correctly marks the later finding.",
    hints: [
      "The analysis came after the first label.",
      "This is a time sequence, and the later finding changed the label.",
      "Subsequently marks that later step."
    ],
    james_lu_tip: "Time transitions are correct only when the second event really comes later. Check the sequence.",
    target_time_sec: 60,
    module_pool: "any",
    choices: [
      {
        label: "A",
        content_html: "In other words",
        explanation: "The analysis is new evidence, not a restatement.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "For example",
        explanation: "The analysis is not an example of the first dating.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "Similarly",
        explanation: "The later date revises the first date.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "Subsequently",
        explanation: "The pigment analysis came later and led to a rewritten label.",
        is_correct: true
      }
    ]
  },
  {
    id: "rw-ei-09",
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    question_type_archetype: "student_notes_synthesis",
    content_type: "natural_science",
    difficulty: "easy",
    format: "mcq",
    passage_html: "<p>While researching a presentation, a student has taken the following notes:</p><ul><li>The peregrine falcon was removed from the US endangered species list in 1999.</li><li>Bans on DDT helped the recovery.</li><li>Nesting pairs also increased on city bridges and towers.</li><li>A 2015 count recorded more than 3,000 nesting pairs in North America.</li></ul>",
    prompt_html: "<p>The student wants to emphasize where peregrine falcons nested during the recovery. Which choice most effectively uses relevant information from the notes to accomplish this goal?</p>",
    table_or_svg_data: null,
    correct_answer: "C",
    overall_explanation: "The goal is about nesting locations. City bridges and towers are the relevant note.",
    hints: [
      "The goal asks where the birds nested.",
      "The city-bridge note answers that.",
      "C uses that location detail."
    ],
    james_lu_tip: "Circle the goal\u2019s key word. Here it is \u201Cwhere.\u201D",
    target_time_sec: 65,
    module_pool: "easier",
    choices: [
      {
        label: "A",
        content_html: "The peregrine falcon was removed from the endangered species list in 1999.",
        explanation: "This is about legal status, not nesting location.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "Bans on DDT helped the falcon recover.",
        explanation: "This is a cause of recovery, not a nesting place.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "During the recovery, nesting pairs increased on city bridges and towers.",
        explanation: "This answers where the birds nested.",
        is_correct: true
      },
      {
        label: "D",
        content_html: "A 2015 count recorded more than 3,000 nesting pairs.",
        explanation: "This gives a total, not a location.",
        is_correct: false
      }
    ]
  },
  {
    id: "rw-ei-10",
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Transitions",
    question_type_archetype: "transition_logic",
    content_type: "natural_science",
    difficulty: "easy",
    format: "mcq",
    passage_html: "<p>Some desert plants open their pores only at night. ______, they lose less water than plants that open their pores in the midday heat.</p>",
    prompt_html: "<p>Which choice completes the text with the most logical transition?</p>",
    table_or_svg_data: null,
    correct_answer: "A",
    overall_explanation: "Nighttime opening leads to less water loss, so \u201CTherefore\u201D correctly marks the result.",
    hints: [
      "The second sentence is a consequence of the first.",
      "Night opening reduces water loss.",
      "Therefore marks that result."
    ],
    james_lu_tip: "If you can insert \u201Cso\u201D between the sentences, a result transition is likely.",
    target_time_sec: 50,
    module_pool: "easier",
    choices: [
      {
        label: "A",
        content_html: "Therefore",
        explanation: "Less water loss follows from opening pores at night.",
        is_correct: true
      },
      {
        label: "B",
        content_html: "However",
        explanation: "The second sentence does not contradict the first.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "Meanwhile",
        explanation: "The sentences are not two simultaneous events.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "In contrast",
        explanation: "The comparison with other plants is inside the second sentence; the link between sentences is cause and result.",
        is_correct: false
      }
    ]
  },
  {
    id: "rw-ei-11",
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    question_type_archetype: "student_notes_synthesis",
    content_type: "humanities_literature",
    difficulty: "hard",
    format: "mcq",
    passage_html: "<p>While researching a presentation, a student has taken the following notes:</p><ul><li>Novelist Octavia Butler published Kindred in 1979.</li><li>The novel sends a modern writer into the antebellum South.</li><li>Butler said she wrote the book after a classmate claimed enslaved people could have escaped if they had tried.</li><li>Kindred uses time travel to test that claim against the constraints of slavery.</li><li>The student wants to explain why Butler wrote the novel.</li></ul>",
    prompt_html: "<p>The student wants to explain why Butler wrote Kindred. Which choice most effectively uses relevant information from the notes to accomplish this goal?</p>",
    table_or_svg_data: null,
    correct_answer: "B",
    overall_explanation: "The goal is Butler\u2019s reason for writing. The classmate\u2019s claim and Butler\u2019s response supply that reason.",
    hints: [
      "The goal is why she wrote the novel.",
      "The classmate note gives the occasion.",
      "B connects that occasion to the novel\u2019s purpose."
    ],
    james_lu_tip: "A plot summary can be true and still miss a \u201Cwhy\u201D goal.",
    target_time_sec: 80,
    module_pool: "harder",
    choices: [
      {
        label: "A",
        content_html: "Kindred, published in 1979, sends a modern writer into the antebellum South.",
        explanation: "This summarizes the plot and date, not why Butler wrote the book.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "Butler wrote Kindred after a classmate claimed enslaved people could have escaped if they had tried; the novel tests that claim against the constraints of slavery.",
        explanation: "This explains the reason for writing.",
        is_correct: true
      },
      {
        label: "C",
        content_html: "Time travel is a common device in speculative fiction.",
        explanation: "This general statement does not use the notes about Butler\u2019s reason.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "Butler published Kindred before many of her later novels.",
        explanation: "This is not in the notes and does not explain why she wrote the book.",
        is_correct: false
      }
    ]
  },
  {
    id: "rw-ei-12",
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Transitions",
    question_type_archetype: "transition_logic",
    content_type: "social_science",
    difficulty: "hard",
    format: "mcq",
    passage_html: "<p>The survey\u2019s authors caution that their sample overrepresents college students. ______, they argue that the direction of the result\u2014higher reported stress during exam weeks\u2014matches findings from broader adult samples.</p>",
    prompt_html: "<p>Which choice completes the text with the most logical transition?</p>",
    table_or_svg_data: null,
    correct_answer: "C",
    overall_explanation: "The authors concede a sampling limit and then defend the result\u2019s direction. \u201CStill\u201D or a concession-contrast word fits; \u201CEven so\u201D marks that move.",
    hints: [
      "The first sentence is a limitation.",
      "The second sentence says the result still lines up with broader findings.",
      "Even so keeps the limitation while allowing the defense."
    ],
    james_lu_tip: "Concession sentences often need a transition that means \u201Cdespite that.\u201D",
    target_time_sec: 70,
    module_pool: "harder",
    choices: [
      {
        label: "A",
        content_html: "For example",
        explanation: "The second sentence is not an example of overrepresentation.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "In other words",
        explanation: "The second sentence adds a defense; it does not restate the caution.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "Even so",
        explanation: "Even so acknowledges the sampling limit and then defends the result.",
        is_correct: true
      },
      {
        label: "D",
        content_html: "Specifically",
        explanation: "The second sentence is not a more specific version of the sampling caution.",
        is_correct: false
      }
    ]
  },
  {
    id: "rw-ei-13",
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Rhetorical Synthesis",
    question_type_archetype: "student_notes_synthesis",
    content_type: "social_science",
    difficulty: "medium",
    format: "mcq",
    passage_html: "<p>While researching a presentation, a student has taken the following notes:</p><ul><li>The High Line in New York City opened its first section in 2009.</li><li>It occupies a former elevated freight rail line.</li><li>By 2019, the park had received more than 50 million visits.</li><li>Some nearby residents said rising rents followed the park\u2019s success.</li><li>The student wants to note a criticism of the park\u2019s neighborhood effects.</li></ul>",
    prompt_html: "<p>The student wants to note a criticism of the park\u2019s neighborhood effects. Which choice most effectively uses relevant information from the notes to accomplish this goal?</p>",
    table_or_svg_data: null,
    correct_answer: "D",
    overall_explanation: "The criticism in the notes is that some nearby residents linked rising rents to the park\u2019s success.",
    hints: [
      "The goal asks for a criticism.",
      "Visit totals and the opening date are not criticisms.",
      "D uses the rent concern."
    ],
    james_lu_tip: "If the goal asks for a criticism, a celebratory statistic is the wrong job even if the number is impressive.",
    target_time_sec: 70,
    module_pool: "any",
    choices: [
      {
        label: "A",
        content_html: "The High Line opened its first section in 2009 on a former elevated freight rail line.",
        explanation: "This is background, not a criticism.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "By 2019, the park had received more than 50 million visits.",
        explanation: "This is a success statistic, not a criticism.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "Elevated parks can reuse old rail lines.",
        explanation: "This is a general statement, not the neighborhood criticism.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "Some nearby residents said rising rents followed the High Line\u2019s success.",
        explanation: "This is the criticism recorded in the notes.",
        is_correct: true
      }
    ]
  },
  {
    id: "rw-sec-01",
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    question_type_archetype: "clause_boundary",
    content_type: "social_science",
    difficulty: "easy",
    format: "mcq",
    passage_html: "<p>The night market opens at dusk ______ vendors begin setting out paper lanterns an hour earlier.</p>",
    prompt_html: "<p>Which choice completes the text so that it conforms to the conventions of Standard English?</p>",
    table_or_svg_data: null,
    correct_answer: "B",
    overall_explanation: "Both sides are independent clauses. A comma alone cannot join them. A semicolon correctly marks the boundary.",
    hints: [
      "Check whether each side of the blank is an independent clause.",
      "\u201CThe night market opens at dusk\u201D and \u201Cvendors begin setting out paper lanterns\u201D can each stand alone.",
      "Two independent clauses need a semicolon, a period, or a comma plus a FANBOYS conjunction."
    ],
    james_lu_tip: "Run the independent-clause check first. A comma alone cannot join two independent clauses.",
    target_time_sec: 50,
    module_pool: "easier",
    choices: [
      {
        label: "A",
        content_html: ", ",
        explanation: "A comma splice joins two independent clauses with only a comma.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "; ",
        explanation: "A semicolon correctly separates two independent clauses.",
        is_correct: true
      },
      {
        label: "C",
        content_html: " because, ",
        explanation: "The comma after because breaks the clause, and the logic is not causal in that form.",
        is_correct: false
      },
      {
        label: "D",
        content_html: " ",
        explanation: "No punctuation leaves two independent clauses fused.",
        is_correct: false
      }
    ]
  },
  {
    id: "rw-sec-02",
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    question_type_archetype: "clause_boundary",
    content_type: "natural_science",
    difficulty: "medium",
    format: "mcq",
    passage_html: "<p>The researchers needed a site with stable shade and reliable runoff ______ they chose a north-facing ravine above the creek.</p>",
    prompt_html: "<p>Which choice completes the text so that it conforms to the conventions of Standard English?</p>",
    table_or_svg_data: null,
    correct_answer: "C",
    overall_explanation: "Both sides are independent clauses, and the second is the result of the first. A comma plus so correctly joins them.",
    hints: [
      "The first part is a complete sentence.",
      "The second part explains what the researchers did because of that need.",
      "A colon can introduce the explanation."
    ],
    james_lu_tip: "Punctuation priority starts with the colon: use it when an independent clause introduces an explanation or list.",
    target_time_sec: 55,
    module_pool: "mixed",
    choices: [
      {
        label: "A",
        content_html: ", ",
        explanation: "A comma alone cannot join these two independent clauses.",
        is_correct: false
      },
      {
        label: "B",
        content_html: " ",
        explanation: "No punctuation fuses the two clauses.",
        is_correct: false
      },
      {
        label: "C",
        content_html: ", so ",
        explanation: "A comma plus the FANBOYS conjunction so correctly joins the clauses and shows result.",
        is_correct: true
      },
      {
        label: "D",
        content_html: ", although ",
        explanation: "Although would make the second clause dependent and reverse the logic.",
        is_correct: false
      }
    ]
  },
  {
    id: "rw-sec-03",
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    question_type_archetype: "clause_boundary",
    content_type: "history_poetry",
    difficulty: "medium",
    format: "mcq",
    passage_html: "<p>The mural was commissioned by dockworkers ______ whose families had worked the same pier for three generations.</p>",
    prompt_html: "<p>Which choice completes the text so that it conforms to the conventions of Standard English?</p>",
    table_or_svg_data: null,
    correct_answer: "A",
    overall_explanation: "\u201CWhose families...\u201D is a dependent clause modifying dockworkers. No punctuation should separate the noun from that clause.",
    hints: [
      "Read the words after the blank. \u201CWhose\u201D starts a dependent clause.",
      "The clause identifies which dockworkers.",
      "No punctuation belongs between the noun and the restrictive clause."
    ],
    james_lu_tip: "If the second part cannot stand alone, do not insert a semicolon or period.",
    target_time_sec: 55,
    module_pool: "mixed",
    choices: [
      {
        label: "A",
        content_html: " ",
        explanation: "No punctuation is needed before the restrictive whose-clause.",
        is_correct: true
      },
      {
        label: "B",
        content_html: "; ",
        explanation: "A semicolon would split a dependent clause from the sentence.",
        is_correct: false
      },
      {
        label: "C",
        content_html: ": ",
        explanation: "A colon would incorrectly announce the whose-clause as an explanation standing apart.",
        is_correct: false
      },
      {
        label: "D",
        content_html: ". ",
        explanation: "A period would leave \u201Cwhose families...\u201D as a fragment.",
        is_correct: false
      }
    ]
  },
  {
    id: "rw-sec-04",
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    question_type_archetype: "clause_boundary",
    content_type: "humanities_literature",
    difficulty: "hard",
    format: "mcq",
    passage_html: "<p>The essay\u2019s final image______a lantern left burning in an empty kitchen______returns in the author\u2019s later memoir.</p>",
    prompt_html: "<p>Which choice completes the text so that it conforms to the conventions of Standard English? The two blanks must be filled with the same punctuation pair.</p>",
    table_or_svg_data: null,
    correct_answer: "D",
    overall_explanation: "The phrase \u201Ca lantern left burning in an empty kitchen\u201D renames the final image and should be set off by a matching pair of dashes. The sentence\u2019s main verb is \u201Creturns.\u201D",
    hints: [
      "Find the main verb: returns.",
      "The lantern phrase is an interrupter that renames the image.",
      "A dash sandwich sets off that interrupter."
    ],
    james_lu_tip: "A dash sandwich or parentheses can isolate extra information. Both marks have to match.",
    target_time_sec: 65,
    module_pool: "harder",
    choices: [
      {
        label: "A",
        content_html: "semicolon ... semicolon",
        explanation: "Semicolons cannot sandwich a renaming phrase inside one sentence.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "colon ... comma",
        explanation: "A colon and a comma do not form a matching pair.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "no punctuation ... no punctuation",
        explanation: "Without punctuation, the renaming phrase collides with the subject and verb.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "dash ... dash",
        explanation: "Matching dashes correctly isolate the renaming phrase.",
        is_correct: true
      }
    ]
  },
  {
    id: "rw-sec-05",
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    question_type_archetype: "clause_boundary",
    content_type: "social_science",
    difficulty: "easy",
    format: "mcq",
    passage_html: "<p>While the auditors reviewed the grant files ______ the program director prepared a response to their questions.</p>",
    prompt_html: "<p>Which choice completes the text so that it conforms to the conventions of Standard English?</p>",
    table_or_svg_data: null,
    correct_answer: "A",
    overall_explanation: "\u201CWhile the auditors reviewed the grant files\u201D is a dependent clause. A comma correctly separates it from the independent clause that follows.",
    hints: [
      "\u201CWhile\u201D is a dependent starter.",
      "The opening clause cannot stand alone.",
      "A comma after an introductory dependent clause is the standard boundary."
    ],
    james_lu_tip: "Dependent starters such as while, although, since, because, and if usually take a comma when they open the sentence.",
    target_time_sec: 50,
    module_pool: "easier",
    choices: [
      {
        label: "A",
        content_html: ", ",
        explanation: "A comma correctly follows the introductory dependent clause.",
        is_correct: true
      },
      {
        label: "B",
        content_html: "; ",
        explanation: "A semicolon would treat the dependent clause as independent.",
        is_correct: false
      },
      {
        label: "C",
        content_html: ": ",
        explanation: "A colon does not belong after this introductory clause.",
        is_correct: false
      },
      {
        label: "D",
        content_html: " and ",
        explanation: "And would incorrectly join a dependent clause to the main clause as if both were equal predicates without a shared subject.",
        is_correct: false
      }
    ]
  },
  {
    id: "rw-sec-06",
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    question_type_archetype: "clause_boundary",
    content_type: "natural_science",
    difficulty: "hard",
    format: "mcq",
    passage_html: "<p>The team packed three instruments for the ridge survey ______ a handheld spectrometer, a soil probe, and a weather logger.</p>",
    prompt_html: "<p>Which choice completes the text so that it conforms to the conventions of Standard English?</p>",
    table_or_svg_data: null,
    correct_answer: "C",
    overall_explanation: "An independent clause introduces a list, so a colon is the precise boundary.",
    hints: [
      "The first part is a complete sentence.",
      "The second part is a list of the three instruments.",
      "A colon introduces that list."
    ],
    james_lu_tip: "Colon first on the priority list: an independent clause can use a colon to introduce a list.",
    target_time_sec: 50,
    module_pool: "harder",
    choices: [
      {
        label: "A",
        content_html: ", ",
        explanation: "A comma is too weak to introduce this full list after a complete clause.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "; ",
        explanation: "A semicolon needs an independent clause after it; the list is not one.",
        is_correct: false
      },
      {
        label: "C",
        content_html: ": ",
        explanation: "A colon correctly introduces the list.",
        is_correct: true
      },
      {
        label: "D",
        content_html: " ",
        explanation: "No punctuation runs the list into the clause.",
        is_correct: false
      }
    ]
  },
  {
    id: "rw-sec-07",
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    question_type_archetype: "verb_agreement",
    content_type: "social_science",
    difficulty: "easy",
    format: "mcq",
    passage_html: "<p>The collection of oral histories ______ stored in the county archive, where students can request transcripts.</p>",
    prompt_html: "<p>Which choice completes the text so that it conforms to the conventions of Standard English?</p>",
    table_or_svg_data: null,
    correct_answer: "B",
    overall_explanation: "The subject is \u201Ccollection,\u201D which is singular, so the verb is \u201Cis.\u201D",
    hints: [
      "Find the simple subject. It is collection, not histories.",
      "Collection is singular.",
      "The singular verb is is."
    ],
    james_lu_tip: "Ignore the noun after \u201Cof.\u201D The subject is the collection, so the verb is singular.",
    target_time_sec: 45,
    module_pool: "easier",
    choices: [
      {
        label: "A",
        content_html: "are",
        explanation: "Are agrees with histories, not with collection.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "is",
        explanation: "Is agrees with the singular subject collection.",
        is_correct: true
      },
      {
        label: "C",
        content_html: "were",
        explanation: "Were is plural and past; the sentence is present and singular.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "have been",
        explanation: "Have is plural.",
        is_correct: false
      }
    ]
  },
  {
    id: "rw-sec-08",
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    question_type_archetype: "verb_agreement",
    content_type: "natural_science",
    difficulty: "medium",
    format: "mcq",
    passage_html: "<p>Each of the tagged herons ______ returned to the same marsh in three consecutive springs.</p>",
    prompt_html: "<p>Which choice completes the text so that it conforms to the conventions of Standard English?</p>",
    table_or_svg_data: null,
    correct_answer: "D",
    overall_explanation: "\u201CEach\u201D is singular, so the verb is \u201Chas.\u201D",
    hints: [
      "The subject is Each, not herons.",
      "Each takes a singular verb.",
      "Has returned is singular."
    ],
    james_lu_tip: "Words like each, either, and neither are singular even when a plural noun follows.",
    target_time_sec: 50,
    module_pool: "mixed",
    choices: [
      {
        label: "A",
        content_html: "have",
        explanation: "Have is plural and does not agree with each.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "are",
        explanation: "Are cannot form this perfect verb and is plural.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "were",
        explanation: "Were is plural.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "has",
        explanation: "Has agrees with singular each.",
        is_correct: true
      }
    ]
  },
  {
    id: "rw-sec-09",
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    question_type_archetype: "modifier_placement",
    content_type: "humanities_literature",
    difficulty: "medium",
    format: "mcq",
    passage_html: "<p>Walking the river path at dawn, ______</p>",
    prompt_html: "<p>Which choice completes the text so that it conforms to the conventions of Standard English?</p>",
    table_or_svg_data: null,
    correct_answer: "A",
    overall_explanation: "The introductory modifier must attach to the person walking. Only \u201Cthe poet noticed\u201D makes the poet the walker.",
    hints: [
      "Ask who is walking.",
      "The subject right after the comma must be the walker.",
      "The poet is the one who can walk the path."
    ],
    james_lu_tip: "An opening -ing phrase must modify the subject that comes next.",
    target_time_sec: 55,
    module_pool: "mixed",
    choices: [
      {
        label: "A",
        content_html: "the poet noticed a heron standing in the shallows.",
        explanation: "The poet is the walker.",
        is_correct: true
      },
      {
        label: "B",
        content_html: "a heron stood in the shallows.",
        explanation: "This makes the heron the walker.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "the shallows held a heron.",
        explanation: "The shallows cannot walk the path.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "dawn light covered the shallows.",
        explanation: "Dawn light cannot walk the path.",
        is_correct: false
      }
    ]
  },
  {
    id: "rw-sec-10",
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    question_type_archetype: "verb_agreement",
    content_type: "history_poetry",
    difficulty: "hard",
    format: "mcq",
    passage_html: "<p>The diary, along with two unsigned letters, ______ discovered in a trunk that had been stored above the print shop.</p>",
    prompt_html: "<p>Which choice completes the text so that it conforms to the conventions of Standard English?</p>",
    table_or_svg_data: null,
    correct_answer: "C",
    overall_explanation: "The subject is \u201Cdiary,\u201D which is singular. \u201CAlong with two unsigned letters\u201D does not make the subject plural. The verb is \u201Cwas.\u201D",
    hints: [
      "Cross out the phrase between commas.",
      "The subject is diary.",
      "Was discovered agrees with diary."
    ],
    james_lu_tip: "Phrases starting with along with, as well as, or in addition to do not change the subject\u2019s number.",
    target_time_sec: 55,
    module_pool: "harder",
    choices: [
      {
        label: "A",
        content_html: "were",
        explanation: "Were agrees with letters, not with diary.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "are",
        explanation: "Are is plural and present; the sentence is past.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "was",
        explanation: "Was agrees with the singular subject diary.",
        is_correct: true
      },
      {
        label: "D",
        content_html: "have been",
        explanation: "Have is plural.",
        is_correct: false
      }
    ]
  },
  {
    id: "rw-sec-11",
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    question_type_archetype: "verb_agreement",
    content_type: "social_science",
    difficulty: "medium",
    format: "mcq",
    passage_html: "<p>Neither the maps nor the survey ______ conclusive, so the boundary commission ordered a new measurement.</p>",
    prompt_html: "<p>Which choice completes the text so that it conforms to the conventions of Standard English?</p>",
    table_or_svg_data: null,
    correct_answer: "B",
    overall_explanation: "With neither/nor, the verb agrees with the nearer subject. \u201CSurvey\u201D is singular, so the verb is \u201Cwas.\u201D",
    hints: [
      "Find the noun closer to the blank: survey.",
      "Survey is singular.",
      "Was is the singular past verb."
    ],
    james_lu_tip: "With neither/nor or either/or, match the verb to the nearer subject.",
    target_time_sec: 55,
    module_pool: "any",
    choices: [
      {
        label: "A",
        content_html: "were",
        explanation: "Were would agree with maps, but survey is nearer.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "was",
        explanation: "Was agrees with singular survey.",
        is_correct: true
      },
      {
        label: "C",
        content_html: "are",
        explanation: "Are is present and plural.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "have been",
        explanation: "Have is plural.",
        is_correct: false
      }
    ]
  },
  {
    id: "rw-sec-12",
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    question_type_archetype: "clause_boundary",
    content_type: "history_poetry",
    difficulty: "medium",
    format: "mcq",
    passage_html: "<p>The keynote speaker was astronaut ______ Mae Jemison, who described watching Earth from orbit.</p>",
    prompt_html: "<p>Which choice completes the text so that it conforms to the conventions of Standard English?</p>",
    table_or_svg_data: null,
    correct_answer: "A",
    overall_explanation: "A title followed by a name does not take punctuation between them. \u201CAstronaut Mae Jemison\u201D is correct.",
    hints: [
      "Look at the words on either side of the blank: a title and a name.",
      "The title-name rule says no punctuation belongs there.",
      "Leave the blank empty."
    ],
    james_lu_tip: "Title-name rule: no punctuation between a title and the name that follows it.",
    target_time_sec: 45,
    module_pool: "any",
    choices: [
      {
        label: "A",
        content_html: " ",
        explanation: "No punctuation belongs between the title astronaut and the name Mae Jemison.",
        is_correct: true
      },
      {
        label: "B",
        content_html: ", ",
        explanation: "A comma incorrectly separates the title from the name.",
        is_correct: false
      },
      {
        label: "C",
        content_html: ": ",
        explanation: "A colon does not belong between a title and a name.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "\u2014 ",
        explanation: "A dash incorrectly separates the title from the name.",
        is_correct: false
      }
    ]
  },
  {
    id: "rw-sec-13",
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    question_type_archetype: "verb_agreement",
    content_type: "natural_science",
    difficulty: "hard",
    format: "mcq",
    passage_html: "<p>By the time the tide turned, the field crew ______ already logged salinity at six stations along the inlet.</p>",
    prompt_html: "<p>Which choice completes the text so that it conforms to the conventions of Standard English?</p>",
    table_or_svg_data: null,
    correct_answer: "D",
    overall_explanation: "\u201CBy the time the tide turned\u201D sets a past reference point. The logging happened before that point, so the past perfect \u201Chad\u201D is required. \u201CCrew\u201D can take a singular verb in this construction: \u201Chad.\u201D",
    hints: [
      "The logging happened before the tide turned.",
      "An action completed before another past action needs the past perfect.",
      "Had already logged is the past perfect."
    ],
    james_lu_tip: "Match tense to the timeline. \u201CBy the time\u201D plus a past verb usually calls for had.",
    target_time_sec: 55,
    module_pool: "harder",
    choices: [
      {
        label: "A",
        content_html: "has",
        explanation: "Has is present perfect and does not match the past timeline.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "is",
        explanation: "Is cannot form this past perfect verb.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "will have",
        explanation: "Will have points to the future, not to an action before the tide turned.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "had",
        explanation: "Had already logged correctly places the work before the tide turned.",
        is_correct: true
      }
    ]
  },
  {
    id: "ma-alg-01",
    section: "math",
    domain: "Algebra",
    skill: "Linear equations in one variable",
    question_type_archetype: "linear_word_problem",
    content_type: "word_problem",
    difficulty: "easy",
    format: "mcq",
    passage_html: null,
    prompt_html: "<p>A print shop charges a $12 setup fee plus $0.40 per flyer. If a customer paid $48, how many flyers did the customer order?</p>",
    table_or_svg_data: null,
    correct_answer: "C",
    overall_explanation: "12 + 0.40n = 48, so 0.40n = 36 and n = 90.",
    hints: [
      "Translate the fee and the per-flyer charge into an equation.",
      "Subtract the setup fee first.",
      "36 / 0.40 = 90."
    ],
    james_lu_tip: "Plug-In-A-Point: test a choice by putting it back into the price rule and checking that the total is 48.",
    target_time_sec: 70,
    module_pool: "easier",
    choices: [
      {
        label: "A",
        content_html: "36",
        explanation: "36 is the amount left after the setup fee, not the number of flyers.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "48",
        explanation: "48 is the total paid, not the flyer count.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "90",
        explanation: "90 flyers cost 36 dollars, plus the 12-dollar fee, for 48 dollars.",
        is_correct: true
      },
      {
        label: "D",
        content_html: "120",
        explanation: "120 flyers would cost 48 dollars before the setup fee.",
        is_correct: false
      }
    ]
  },
  {
    id: "ma-alg-02",
    section: "math",
    domain: "Algebra",
    skill: "Linear equations in one variable",
    question_type_archetype: "linear_word_problem",
    content_type: "pure_algebra",
    difficulty: "medium",
    format: "spr",
    passage_html: null,
    prompt_html: "<p>If 3(2x \u2212 5) = 4x + 7, what is the value of x?</p>",
    table_or_svg_data: null,
    correct_answer: "11",
    overall_explanation: "6x \u2212 15 = 4x + 7, so 2x = 22 and x = 11.",
    hints: [
      "Distribute the 3.",
      "Collect x terms on one side.",
      "2x = 22, so x = 11."
    ],
    james_lu_tip: "After solving, plug the value back into both sides to catch an arithmetic slip.",
    target_time_sec: 75,
    module_pool: "mixed"
  },
  {
    id: "ma-alg-03",
    section: "math",
    domain: "Algebra",
    skill: "Linear equations in two variables",
    question_type_archetype: "linear_word_problem",
    content_type: "word_problem",
    difficulty: "medium",
    format: "mcq",
    passage_html: null,
    prompt_html: "<p>A taxi fare is a flat fee plus a constant rate per mile. A 4-mile ride costs $14, and a 10-mile ride costs $26. Which equation gives the fare F, in dollars, for m miles?</p>",
    table_or_svg_data: null,
    correct_answer: "A",
    overall_explanation: "The rate is (26 \u2212 14) / (10 \u2212 4) = 2 dollars per mile. Then 14 = b + 2(4), so b = 6. Thus F = 2m + 6.",
    hints: [
      "Find the per-mile rate from the two rides.",
      "Use one ride to find the flat fee.",
      "F = 2m + 6."
    ],
    james_lu_tip: "Plug-In-A-Point: the correct equation must produce 14 when m = 4 and 26 when m = 10.",
    target_time_sec: 90,
    module_pool: "mixed",
    choices: [
      {
        label: "A",
        content_html: "F = 2m + 6",
        explanation: "This matches both given rides.",
        is_correct: true
      },
      {
        label: "B",
        content_html: "F = 2m + 14",
        explanation: "This treats the 4-mile fare as the flat fee and overcharges.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "F = 3.5m",
        explanation: "This assumes no flat fee; 3.5 \xD7 4 = 14, but 3.5 \xD7 10 = 35, not 26.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "F = 6m + 2",
        explanation: "This swaps the rate and the fee.",
        is_correct: false
      }
    ]
  },
  {
    id: "ma-alg-04",
    section: "math",
    domain: "Algebra",
    skill: "Linear functions",
    question_type_archetype: "linear_word_problem",
    content_type: "graph_table",
    difficulty: "easy",
    format: "mcq",
    passage_html: null,
    prompt_html: "<p>The table shows values of a linear function f. What is f(6)?</p>",
    table_or_svg_data: "<table><thead><tr><th>x</th><th>f(x)</th></tr></thead><tbody><tr><td>1</td><td>5</td></tr><tr><td>3</td><td>11</td></tr><tr><td>4</td><td>14</td></tr></tbody></table>",
    correct_answer: "D",
    overall_explanation: "The slope is (11 \u2212 5) / (3 \u2212 1) = 3. Then f(6) = f(4) + 2(3) = 14 + 6 = 20.",
    hints: [
      "Find the constant rate of change.",
      "From x = 4 to x = 6 is two steps.",
      "14 + 6 = 20."
    ],
    james_lu_tip: "Table regression in Desmos can confirm the rule, but the slope from two rows is enough here.",
    target_time_sec: 70,
    module_pool: "easier",
    choices: [
      {
        label: "A",
        content_html: "17",
        explanation: "17 adds only one slope step from 14.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "18",
        explanation: "18 uses an incorrect slope of 2.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "19",
        explanation: "19 does not match slope 3.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "20",
        explanation: "Two steps of 3 from 14 give 20.",
        is_correct: true
      }
    ]
  },
  {
    id: "ma-alg-05",
    section: "math",
    domain: "Algebra",
    skill: "Linear functions",
    question_type_archetype: "linear_word_problem",
    content_type: "word_problem",
    difficulty: "hard",
    format: "mcq",
    passage_html: null,
    prompt_html: "<p>A tank contains 18 liters and is being filled at a constant rate. After 7 minutes the tank contains 46 liters. Which function gives the volume V(t), in liters, after t minutes?</p>",
    table_or_svg_data: null,
    correct_answer: "B",
    overall_explanation: "The rate is (46 \u2212 18) / 7 = 4 liters per minute, and the initial volume is 18. So V(t) = 4t + 18.",
    hints: [
      "The starting amount is the intercept.",
      "Rate = change in volume over 7 minutes.",
      "V(t) = 4t + 18."
    ],
    james_lu_tip: "Plug-In-A-Point: V(0) must be 18 and V(7) must be 46.",
    target_time_sec: 85,
    module_pool: "harder",
    choices: [
      {
        label: "A",
        content_html: "V(t) = 4t + 46",
        explanation: "This uses the later volume as the intercept.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "V(t) = 4t + 18",
        explanation: "This matches the start and the 7-minute volume.",
        is_correct: true
      },
      {
        label: "C",
        content_html: "V(t) = 7t + 18",
        explanation: "7 is the time, not the rate.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "V(t) = 18t + 4",
        explanation: "This swaps the intercept and the rate.",
        is_correct: false
      }
    ]
  },
  {
    id: "ma-alg-06",
    section: "math",
    domain: "Algebra",
    skill: "Systems of linear equations",
    question_type_archetype: "system_constants",
    content_type: "pure_algebra",
    difficulty: "medium",
    format: "mcq",
    passage_html: null,
    prompt_html: "<p>The system 2x + 3y = 12 and 4x \u2212 y = 10 has solution (x, y). What is the value of x + y?</p>",
    table_or_svg_data: null,
    correct_answer: "C",
    overall_explanation: "From the second equation, y = 4x \u2212 10. Substitute: 2x + 3(4x \u2212 10) = 12, so 14x = 42 and x = 3. Then y = 2, and x + y = 5.",
    hints: [
      "Solve the second equation for y.",
      "Substitute into the first equation.",
      "x = 3, y = 2, so x + y = 5."
    ],
    james_lu_tip: "Bracket regression: enter [2x+3y, 4x-y] ~ [12, 10] in Desmos to read the intersection, then add the coordinates.",
    target_time_sec: 95,
    module_pool: "mixed",
    choices: [
      {
        label: "A",
        content_html: "2",
        explanation: "2 is y alone.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "3",
        explanation: "3 is x alone.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "5",
        explanation: "3 + 2 = 5.",
        is_correct: true
      },
      {
        label: "D",
        content_html: "12",
        explanation: "12 is the right-hand side of the first equation, not x + y.",
        is_correct: false
      }
    ]
  },
  {
    id: "ma-alg-07",
    section: "math",
    domain: "Algebra",
    skill: "Systems of linear equations",
    question_type_archetype: "system_constants",
    content_type: "pure_algebra",
    difficulty: "hard",
    format: "spr",
    passage_html: null,
    prompt_html: "<p>In the system below, a and b are constants and the system has infinitely many solutions.</p><p>ax + 6y = 18</p><p>4x + by = 12</p><p>What is the value of a + b?</p>",
    table_or_svg_data: null,
    correct_answer: "10",
    overall_explanation: "Infinitely many solutions means one equation is a multiple of the other. Scaling the first equation by 2/3 gives  (2/3)a = 4 and (2/3)\xB76 = b, so a = 6 and b = 4. Then a + b = 10.",
    hints: [
      "Infinitely many solutions means one equation is a multiple of the other.",
      "Match coefficients after scaling.",
      "a = 6 and b = 4, so a + b = 10."
    ],
    james_lu_tip: "For unknown constants, replace a and b with subscripted variables and use a tilde regression only after you have a condition such as equal slopes.",
    target_time_sec: 110,
    module_pool: "harder"
  },
  {
    id: "ma-alg-08",
    section: "math",
    domain: "Algebra",
    skill: "Linear inequalities",
    question_type_archetype: "inequality_constraint",
    content_type: "word_problem",
    difficulty: "medium",
    format: "mcq",
    passage_html: null,
    prompt_html: "<p>A student has $40 to spend on notebooks and pens. Notebooks cost $5 each and pens cost $2 each. If n is the number of notebooks and p is the number of pens, which inequality represents the spending constraint?</p>",
    table_or_svg_data: null,
    correct_answer: "A",
    overall_explanation: "The total cost 5n + 2p cannot exceed 40, so 5n + 2p \u2264 40.",
    hints: [
      "Write the cost of n notebooks and p pens.",
      "The student cannot spend more than 40.",
      "5n + 2p \u2264 40."
    ],
    james_lu_tip: "A curly-brace constraint in Desmos, such as {5n+2p \u2264 40}, shades the feasible pairs if you graph the inequality.",
    target_time_sec: 70,
    module_pool: "mixed",
    choices: [
      {
        label: "A",
        content_html: "5n + 2p \u2264 40",
        explanation: "This is the spending limit.",
        is_correct: true
      },
      {
        label: "B",
        content_html: "5n + 2p \u2265 40",
        explanation: "This reverses the budget limit.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "5n + 2p = 40",
        explanation: "The student may spend less than 40.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "2n + 5p \u2264 40",
        explanation: "This swaps the prices.",
        is_correct: false
      }
    ]
  },
  {
    id: "ma-alg-09",
    section: "math",
    domain: "Algebra",
    skill: "Linear inequalities",
    question_type_archetype: "inequality_constraint",
    content_type: "pure_algebra",
    difficulty: "easy",
    format: "spr",
    passage_html: null,
    prompt_html: "<p>What is the greatest integer x that satisfies 4x \u2212 7 &lt; 18?</p>",
    table_or_svg_data: null,
    correct_answer: "6",
    overall_explanation: "4x &lt; 25, so x &lt; 6.25. The greatest integer less than 6.25 is 6.",
    hints: [
      "Add 7 to both sides.",
      "Divide by 4.",
      "x &lt; 6.25, so the greatest integer is 6."
    ],
    james_lu_tip: "Graph y = 4x \u2212 7 and y = 18 and read where the line stays below 18.",
    target_time_sec: 65,
    module_pool: "easier"
  },
  {
    id: "ma-alg-10",
    section: "math",
    domain: "Algebra",
    skill: "Linear equations in two variables",
    question_type_archetype: "linear_word_problem",
    content_type: "pure_algebra",
    difficulty: "hard",
    format: "mcq",
    passage_html: null,
    prompt_html: "<p>The line 3x \u2212 2y = 12 is graphed in the xy-plane. What is the x-intercept of the line?</p>",
    table_or_svg_data: null,
    correct_answer: "B",
    overall_explanation: "The x-intercept occurs when y = 0: 3x = 12, so x = 4.",
    hints: [
      "Set y = 0.",
      "3x = 12.",
      "x = 4."
    ],
    james_lu_tip: "Graph the line in Desmos and click the x-intercept to confirm.",
    target_time_sec: 60,
    module_pool: "harder",
    choices: [
      {
        label: "A",
        content_html: "\u22126",
        explanation: "\u22126 is the y-intercept.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "4",
        explanation: "When y = 0, x = 4.",
        is_correct: true
      },
      {
        label: "C",
        content_html: "6",
        explanation: "6 comes from dividing 12 by 2, which is not the x-intercept.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "12",
        explanation: "12 is the constant term, not the intercept.",
        is_correct: false
      }
    ]
  },
  {
    id: "ma-alg-11",
    section: "math",
    domain: "Algebra",
    skill: "Systems of linear equations",
    question_type_archetype: "system_constants",
    content_type: "word_problem",
    difficulty: "easy",
    format: "mcq",
    passage_html: null,
    prompt_html: "<p>Tickets to a school play cost $8 for adults and $5 for students. A total of 30 tickets were sold for $201. How many adult tickets were sold?</p>",
    table_or_svg_data: null,
    correct_answer: "C",
    overall_explanation: "a + s = 30 and 8a + 5s = 201. Then 8a + 5(30 \u2212 a) = 201, so 3a + 150 = 201 and a = 17.",
    hints: [
      "Write one equation for the ticket count and one for the revenue.",
      "Substitute s = 30 \u2212 a.",
      "a = 17."
    ],
    james_lu_tip: "Bracket regression solves the two ticket equations at once.",
    target_time_sec: 90,
    module_pool: "easier",
    choices: [
      {
        label: "A",
        content_html: "13",
        explanation: "13 is the number of student tickets.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "15",
        explanation: "15 adult tickets would not produce $201 with the remaining student tickets.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "17",
        explanation: "17 adult and 13 student tickets cost 136 + 65 = 201.",
        is_correct: true
      },
      {
        label: "D",
        content_html: "30",
        explanation: "30 is the total number of tickets.",
        is_correct: false
      }
    ]
  },
  {
    id: "ma-alg-12",
    section: "math",
    domain: "Algebra",
    skill: "Linear functions",
    question_type_archetype: "linear_word_problem",
    content_type: "pure_algebra",
    difficulty: "medium",
    format: "spr",
    passage_html: null,
    prompt_html: "<p>The function f is defined by f(x) = 5x \u2212 9. For what value of x does f(x) = 26?</p>",
    table_or_svg_data: null,
    correct_answer: "7",
    overall_explanation: "5x \u2212 9 = 26, so 5x = 35 and x = 7.",
    hints: [
      "Set 5x \u2212 9 equal to 26.",
      "Add 9.",
      "x = 7."
    ],
    james_lu_tip: "Graph y = 5x \u2212 9 and y = 26 and read the intersection.",
    target_time_sec: 55,
    module_pool: "any"
  },
  {
    id: "ma-adv-01",
    section: "math",
    domain: "Advanced Math",
    skill: "Equivalent expressions",
    question_type_archetype: "equivalent_expression",
    content_type: "pure_algebra",
    difficulty: "easy",
    format: "mcq",
    passage_html: null,
    prompt_html: "<p>Which expression is equivalent to 3x(2x \u2212 5) + 4x?</p>",
    table_or_svg_data: null,
    correct_answer: "B",
    overall_explanation: "3x(2x \u2212 5) + 4x = 6x\xB2 \u2212 15x + 4x = 6x\xB2 \u2212 11x.",
    hints: [
      "Distribute 3x.",
      "Combine like terms.",
      "6x\xB2 \u2212 11x."
    ],
    james_lu_tip: "Graph the original expression and each choice. The equivalent expression overlaps the original for every x.",
    target_time_sec: 60,
    module_pool: "easier",
    choices: [
      {
        label: "A",
        content_html: "6x\xB2 \u2212 15x",
        explanation: "This drops the +4x term.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "6x\xB2 \u2212 11x",
        explanation: "\u221215x + 4x = \u221211x.",
        is_correct: true
      },
      {
        label: "C",
        content_html: "6x\xB2 \u2212 5x",
        explanation: "This incorrectly combines \u221215 and +4 as \u22125? \u221215+4 is \u221211, and \u22125x is a different error.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "5x\xB2 \u2212 11x",
        explanation: "3x \xB7 2x is 6x\xB2, not 5x\xB2.",
        is_correct: false
      }
    ]
  },
  {
    id: "ma-adv-02",
    section: "math",
    domain: "Advanced Math",
    skill: "Equivalent expressions",
    question_type_archetype: "equivalent_expression",
    content_type: "pure_algebra",
    difficulty: "medium",
    format: "mcq",
    passage_html: null,
    prompt_html: "<p>Which expression is equivalent to (x\xB2 \u2212 9) / (x \u2212 3), for x \u2260 3?</p>",
    table_or_svg_data: null,
    correct_answer: "D",
    overall_explanation: "x\xB2 \u2212 9 = (x \u2212 3)(x + 3), so the quotient simplifies to x + 3.",
    hints: [
      "Factor the numerator as a difference of squares.",
      "Cancel the common factor x \u2212 3.",
      "The result is x + 3."
    ],
    james_lu_tip: "A table of values can confirm the simplified form, but exclude x = 3.",
    target_time_sec: 70,
    module_pool: "mixed",
    choices: [
      {
        label: "A",
        content_html: "x \u2212 3",
        explanation: "This cancels incorrectly and drops the other factor.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "x\xB2 \u2212 3",
        explanation: "The numerator does not simplify that way.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "x + 9",
        explanation: "9 is not the remaining factor.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "x + 3",
        explanation: "The difference of squares leaves x + 3.",
        is_correct: true
      }
    ]
  },
  {
    id: "ma-adv-03",
    section: "math",
    domain: "Advanced Math",
    skill: "Nonlinear equations and systems",
    question_type_archetype: "quadratic_discriminant",
    content_type: "pure_algebra",
    difficulty: "medium",
    format: "mcq",
    passage_html: null,
    prompt_html: "<p>How many distinct real solutions does x\xB2 \u2212 6x + 9 = 0 have?</p>",
    table_or_svg_data: null,
    correct_answer: "A",
    overall_explanation: "The discriminant is 36 \u2212 36 = 0, so there is one distinct real solution, x = 3.",
    hints: [
      "Compute b\xB2 \u2212 4ac.",
      "The discriminant is 0.",
      "A zero discriminant means one distinct real solution."
    ],
    james_lu_tip: "Graph y = x\xB2 \u2212 6x + 9. A tangent touch at the x-axis means one distinct real root.",
    target_time_sec: 65,
    module_pool: "mixed",
    choices: [
      {
        label: "A",
        content_html: "Exactly one",
        explanation: "The equation factors as (x \u2212 3)\xB2 = 0.",
        is_correct: true
      },
      {
        label: "B",
        content_html: "Exactly two",
        explanation: "The roots are not distinct.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "Zero",
        explanation: "x = 3 is a real solution.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "Infinitely many",
        explanation: "A quadratic equation does not have infinitely many solutions.",
        is_correct: false
      }
    ]
  },
  {
    id: "ma-adv-04",
    section: "math",
    domain: "Advanced Math",
    skill: "Nonlinear equations and systems",
    question_type_archetype: "nonlinear_system",
    content_type: "pure_algebra",
    difficulty: "hard",
    format: "spr",
    passage_html: null,
    prompt_html: "<p>The graphs of y = x\xB2 \u2212 4 and y = 2x \u2212 1 intersect at two points. What is the sum of the x-coordinates of those points?</p>",
    table_or_svg_data: null,
    correct_answer: "2",
    overall_explanation: "Set x\xB2 \u2212 4 = 2x \u2212 1, so x\xB2 \u2212 2x \u2212 3 = 0, or (x \u2212 3)(x + 1) = 0. The x-coordinates are 3 and \u22121, and their sum is 2.",
    hints: [
      "Set the right-hand sides equal.",
      "Solve x\xB2 \u2212 2x \u2212 3 = 0.",
      "The roots are 3 and \u22121, which sum to 2."
    ],
    james_lu_tip: "Graph both equations in Desmos and click both intersections. The question asks for the sum of the x-coordinates, not one intersection.",
    target_time_sec: 100,
    module_pool: "harder"
  },
  {
    id: "ma-adv-05",
    section: "math",
    domain: "Advanced Math",
    skill: "Nonlinear functions",
    question_type_archetype: "exponential_word_problem",
    content_type: "word_problem",
    difficulty: "medium",
    format: "mcq",
    passage_html: null,
    prompt_html: "<p>A culture starts with 200 bacteria and triples every hour. Which function gives the number of bacteria N(t) after t hours?</p>",
    table_or_svg_data: null,
    correct_answer: "C",
    overall_explanation: "An initial amount of 200 that triples each hour is N(t) = 200 \xB7 3^t.",
    hints: [
      "The starting value is the coefficient.",
      "Tripling means the base is 3.",
      "N(t) = 200 \xB7 3^t."
    ],
    james_lu_tip: "Plug-In-A-Point: at t = 1 the culture should have 600 bacteria.",
    target_time_sec: 70,
    module_pool: "mixed",
    choices: [
      {
        label: "A",
        content_html: "N(t) = 200 + 3t",
        explanation: "This is linear growth, not tripling.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "N(t) = 3 \xB7 200^t",
        explanation: "This swaps the initial amount and the growth factor.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "N(t) = 200 \xB7 3^t",
        explanation: "This starts at 200 and triples each hour.",
        is_correct: true
      },
      {
        label: "D",
        content_html: "N(t) = 200 \xB7 t^3",
        explanation: "This is a cubic function, not exponential tripling.",
        is_correct: false
      }
    ]
  },
  {
    id: "ma-adv-06",
    section: "math",
    domain: "Advanced Math",
    skill: "Nonlinear functions",
    question_type_archetype: "exponential_word_problem",
    content_type: "graph_table",
    difficulty: "hard",
    format: "mcq",
    passage_html: null,
    prompt_html: "<p>The table shows values of an exponential function g. What is g(4)?</p>",
    table_or_svg_data: "<table><thead><tr><th>x</th><th>g(x)</th></tr></thead><tbody><tr><td>0</td><td>5</td></tr><tr><td>1</td><td>15</td></tr><tr><td>2</td><td>45</td></tr></tbody></table>",
    correct_answer: "B",
    overall_explanation: "The function triples each time x increases by 1, and g(0) = 5. So g(x) = 5 \xB7 3^x, and g(4) = 5 \xB7 81 = 405.",
    hints: [
      "Check the ratio of successive outputs.",
      "The ratio is 3.",
      "g(4) = 5 \xB7 3^4 = 405."
    ],
    james_lu_tip: "Enter the table in Desmos and regress y_1 ~ a \xB7 b^{x_1} to confirm the model.",
    target_time_sec: 85,
    module_pool: "harder",
    choices: [
      {
        label: "A",
        content_html: "135",
        explanation: "135 is g(3), one step short of g(4).",
        is_correct: false
      },
      {
        label: "B",
        content_html: "405",
        explanation: "5 \xB7 81 = 405.",
        is_correct: true
      },
      {
        label: "C",
        content_html: "180",
        explanation: "180 adds a constant amount instead of tripling.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "80",
        explanation: "80 does not match the exponential pattern.",
        is_correct: false
      }
    ]
  },
  {
    id: "ma-adv-07",
    section: "math",
    domain: "Advanced Math",
    skill: "Nonlinear equations and systems",
    question_type_archetype: "quadratic_discriminant",
    content_type: "pure_algebra",
    difficulty: "easy",
    format: "spr",
    passage_html: null,
    prompt_html: "<p>What is the positive solution to x\xB2 = 49?</p>",
    table_or_svg_data: null,
    correct_answer: "7",
    overall_explanation: "The positive square root of 49 is 7.",
    hints: [
      "Take the square root of both sides.",
      "The solutions are 7 and \u22127.",
      "The positive solution is 7."
    ],
    james_lu_tip: "Graph y = x\xB2 and y = 49 and read the positive intersection.",
    target_time_sec: 40,
    module_pool: "easier"
  },
  {
    id: "ma-adv-08",
    section: "math",
    domain: "Advanced Math",
    skill: "Equivalent expressions",
    question_type_archetype: "equivalent_expression",
    content_type: "pure_algebra",
    difficulty: "hard",
    format: "mcq",
    passage_html: null,
    prompt_html: "<p>If (2x + 3)(x \u2212 4) = 2x\xB2 + kx \u2212 12, what is the value of k?</p>",
    table_or_svg_data: null,
    correct_answer: "A",
    overall_explanation: "Expanding gives 2x\xB2 \u2212 8x + 3x \u2212 12 = 2x\xB2 \u2212 5x \u2212 12, so k = \u22125.",
    hints: [
      "Expand the product.",
      "The x term is \u22128x + 3x.",
      "k = \u22125."
    ],
    james_lu_tip: "Tilde regression can solve for k after you enter the identity with a subscripted constant.",
    target_time_sec: 75,
    module_pool: "harder",
    choices: [
      {
        label: "A",
        content_html: "\u22125",
        explanation: "\u22128 + 3 = \u22125.",
        is_correct: true
      },
      {
        label: "B",
        content_html: "\u22128",
        explanation: "\u22128 is only the contribution from 2x \xB7 (\u22124).",
        is_correct: false
      },
      {
        label: "C",
        content_html: "5",
        explanation: "5 drops the negative sign.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "\u221212",
        explanation: "\u221212 is the constant term, not k.",
        is_correct: false
      }
    ]
  },
  {
    id: "ma-adv-09",
    section: "math",
    domain: "Advanced Math",
    skill: "Nonlinear functions",
    question_type_archetype: "exponential_word_problem",
    content_type: "pure_algebra",
    difficulty: "medium",
    format: "mcq",
    passage_html: null,
    prompt_html: "<p>The function h is defined by h(x) = (x \u2212 2)\xB2 \u2212 9. What is the minimum value of h(x)?</p>",
    table_or_svg_data: null,
    correct_answer: "C",
    overall_explanation: "The vertex form shows a minimum of \u22129 when x = 2.",
    hints: [
      "This is vertex form.",
      "The squared term is never negative.",
      "The minimum value is \u22129."
    ],
    james_lu_tip: "Graph the parabola and click the vertex. The question asks for the minimum value, which is the y-coordinate.",
    target_time_sec: 60,
    module_pool: "any",
    choices: [
      {
        label: "A",
        content_html: "\u22122",
        explanation: "\u22122 is not the vertex value.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "2",
        explanation: "2 is the x-coordinate of the vertex, not the minimum value.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "\u22129",
        explanation: "The vertex value is \u22129.",
        is_correct: true
      },
      {
        label: "D",
        content_html: "9",
        explanation: "9 drops the negative sign.",
        is_correct: false
      }
    ]
  },
  {
    id: "ma-adv-10",
    section: "math",
    domain: "Advanced Math",
    skill: "Nonlinear equations and systems",
    question_type_archetype: "nonlinear_system",
    content_type: "pure_algebra",
    difficulty: "hard",
    format: "mcq",
    passage_html: null,
    prompt_html: "<p>If x + y = 7 and xy = 10, what is the value of x\xB2 + y\xB2?</p>",
    table_or_svg_data: null,
    correct_answer: "D",
    overall_explanation: "(x + y)\xB2 = x\xB2 + 2xy + y\xB2, so 49 = x\xB2 + y\xB2 + 20. Thus x\xB2 + y\xB2 = 29.",
    hints: [
      "Square the sum.",
      "Subtract 2xy.",
      "49 \u2212 20 = 29."
    ],
    james_lu_tip: "You do not need to solve for x and y separately. The identity gives the requested combination.",
    target_time_sec: 90,
    module_pool: "harder",
    choices: [
      {
        label: "A",
        content_html: "17",
        explanation: "17 is 7 + 10, which is not x\xB2 + y\xB2.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "49",
        explanation: "49 is (x + y)\xB2, which still includes 2xy.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "39",
        explanation: "39 subtracts only xy, not 2xy.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "29",
        explanation: "49 \u2212 2\xB710 = 29.",
        is_correct: true
      }
    ]
  },
  {
    id: "ma-adv-11",
    section: "math",
    domain: "Advanced Math",
    skill: "Nonlinear functions",
    question_type_archetype: "exponential_word_problem",
    content_type: "word_problem",
    difficulty: "easy",
    format: "spr",
    passage_html: null,
    prompt_html: "<p>A savings balance is modeled by B(t) = 500(1.04)^t, where t is the number of years. What is the balance, in dollars, when t = 0?</p>",
    table_or_svg_data: null,
    correct_answer: "500",
    overall_explanation: "Any nonzero number to the power 0 is 1, so B(0) = 500.",
    hints: [
      "Substitute t = 0.",
      "1.04^0 = 1.",
      "The balance is 500."
    ],
    james_lu_tip: "The coefficient of an exponential model is the initial amount.",
    target_time_sec: 40,
    module_pool: "easier"
  },
  {
    id: "ma-adv-12",
    section: "math",
    domain: "Advanced Math",
    skill: "Equivalent expressions",
    question_type_archetype: "equivalent_expression",
    content_type: "pure_algebra",
    difficulty: "medium",
    format: "spr",
    passage_html: null,
    prompt_html: "<p>The expression (x + 5)\xB2 \u2212 (x \u2212 5)\xB2 is equivalent to kx, where k is a constant. What is the value of k?</p>",
    table_or_svg_data: null,
    correct_answer: "20",
    overall_explanation: "(x + 5)\xB2 \u2212 (x \u2212 5)\xB2 = (x\xB2 + 10x + 25) \u2212 (x\xB2 \u2212 10x + 25) = 20x, so k = 20.",
    hints: [
      "Expand both squares.",
      "Subtract.",
      "The result is 20x."
    ],
    james_lu_tip: "List simulation: evaluate the original expression at several x values and confirm it equals 20x each time.",
    target_time_sec: 80,
    module_pool: "any"
  },
  {
    id: "ma-psda-01",
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "Ratios, rates, proportional relationships, and units",
    question_type_archetype: "ratio_units",
    content_type: "word_problem",
    difficulty: "easy",
    format: "mcq",
    passage_html: null,
    prompt_html: "<p>A recipe uses 3 cups of flour for every 2 cups of milk. How many cups of flour are needed for 8 cups of milk?</p>",
    table_or_svg_data: null,
    correct_answer: "C",
    overall_explanation: "The ratio flour:milk is 3:2. For 8 cups of milk, flour = 8 \xB7 3/2 = 12.",
    hints: [
      "Write the ratio of flour to milk.",
      "Scale from 2 cups of milk to 8.",
      "Flour = 12 cups."
    ],
    james_lu_tip: "Set up a proportion and solve it, or graph the proportional relationship and read the value at 8.",
    target_time_sec: 55,
    module_pool: "easier",
    choices: [
      {
        label: "A",
        content_html: "6",
        explanation: "6 uses the milk amount without scaling the flour ratio correctly? 8\xB73/4 would be wrong. 6 is 8\xB73/4.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "10",
        explanation: "10 adds 2 instead of scaling by 4.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "12",
        explanation: "8 cups of milk is 4 times 2, so flour is 4 times 3.",
        is_correct: true
      },
      {
        label: "D",
        content_html: "16",
        explanation: "16 doubles 8 and ignores the 3:2 ratio.",
        is_correct: false
      }
    ]
  },
  {
    id: "ma-psda-02",
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "Percentages",
    question_type_archetype: "percent_change",
    content_type: "word_problem",
    difficulty: "medium",
    format: "mcq",
    passage_html: null,
    prompt_html: "<p>A jacket priced at $80 is discounted by 25%. What is the sale price?</p>",
    table_or_svg_data: null,
    correct_answer: "A",
    overall_explanation: "25% of 80 is 20, so the sale price is 80 \u2212 20 = 60. Equivalently, 75% of 80 is 60.",
    hints: [
      "Find 25% of 80.",
      "Subtract the discount.",
      "The sale price is $60."
    ],
    james_lu_tip: "A 25% discount means the customer pays 75% of the original price.",
    target_time_sec: 50,
    module_pool: "mixed",
    choices: [
      {
        label: "A",
        content_html: "$60",
        explanation: "75% of 80 is 60.",
        is_correct: true
      },
      {
        label: "B",
        content_html: "$20",
        explanation: "20 is the discount, not the sale price.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "$55",
        explanation: "55 is not 25% off 80.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "$100",
        explanation: "100 increases the price instead of discounting it.",
        is_correct: false
      }
    ]
  },
  {
    id: "ma-psda-03",
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "One-variable data",
    question_type_archetype: "one_var_stats",
    content_type: "graph_table",
    difficulty: "easy",
    format: "mcq",
    passage_html: null,
    prompt_html: "<p>The list shows the number of books five students read last month: 2, 4, 4, 7, 13. What is the median?</p>",
    table_or_svg_data: null,
    correct_answer: "B",
    overall_explanation: "The ordered list is already 2, 4, 4, 7, 13. The middle value is 4.",
    hints: [
      "Confirm the list is ordered.",
      "With five values, the median is the third.",
      "The median is 4."
    ],
    james_lu_tip: "Do not average the values unless the question asks for the mean.",
    target_time_sec: 45,
    module_pool: "easier",
    choices: [
      {
        label: "A",
        content_html: "2",
        explanation: "2 is the minimum.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "4",
        explanation: "4 is the middle value.",
        is_correct: true
      },
      {
        label: "C",
        content_html: "6",
        explanation: "6 is the mean, not the median.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "7",
        explanation: "7 is the fourth value, not the middle.",
        is_correct: false
      }
    ]
  },
  {
    id: "ma-psda-04",
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "Two-variable data",
    question_type_archetype: "scatter_fit",
    content_type: "graph_table",
    difficulty: "medium",
    format: "mcq",
    passage_html: null,
    prompt_html: "<p>The table shows hours studied and quiz scores for four students. A line of best fit is used to predict the score for 5 hours of study. Which prediction is most consistent with the data?</p>",
    table_or_svg_data: "<table><thead><tr><th>Hours</th><th>Score</th></tr></thead><tbody><tr><td>1</td><td>62</td></tr><tr><td>2</td><td>68</td></tr><tr><td>3</td><td>73</td></tr><tr><td>4</td><td>79</td></tr></tbody></table>",
    correct_answer: "D",
    overall_explanation: "Scores rise by about 5 to 6 points per hour. Extending that trend to 5 hours gives a prediction near 84.",
    hints: [
      "Look at the increase from hour to hour.",
      "The scores rise by about 5 or 6 points each hour.",
      "One more hour past 79 is about 84."
    ],
    james_lu_tip: "Enter the table in Desmos and add a linear regression. Read the predicted score at x = 5.",
    target_time_sec: 80,
    module_pool: "mixed",
    choices: [
      {
        label: "A",
        content_html: "62",
        explanation: "62 is the score for 1 hour.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "73",
        explanation: "73 is the score for 3 hours.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "79",
        explanation: "79 is the score for 4 hours, not 5.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "84",
        explanation: "84 continues the upward trend to 5 hours.",
        is_correct: true
      }
    ]
  },
  {
    id: "ma-psda-05",
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "Probability",
    question_type_archetype: "probability_table",
    content_type: "graph_table",
    difficulty: "medium",
    format: "mcq",
    passage_html: null,
    prompt_html: "<p>The table shows the results of a survey of 80 students. If a student who plays a sport is selected at random, what is the probability that the student is in grade 10?</p>",
    table_or_svg_data: "<table><thead><tr><th></th><th>Sport</th><th>No sport</th><th>Total</th></tr></thead><tbody><tr><td>Grade 9</td><td>18</td><td>12</td><td>30</td></tr><tr><td>Grade 10</td><td>22</td><td>28</td><td>50</td></tr><tr><td>Total</td><td>40</td><td>40</td><td>80</td></tr></tbody></table>",
    correct_answer: "C",
    overall_explanation: "The condition is that the student plays a sport, so the denominator is 40. Of those, 22 are in grade 10. The probability is 22/40 = 11/20.",
    hints: [
      "The phrase \u201Cwho plays a sport\u201D sets the denominator.",
      "There are 40 sport players.",
      "22 of them are in grade 10."
    ],
    james_lu_tip: "Conditional probability uses the restricted group as the denominator, not the whole survey.",
    target_time_sec: 85,
    module_pool: "mixed",
    choices: [
      {
        label: "A",
        content_html: "22/80",
        explanation: "This uses the whole survey as the denominator.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "22/50",
        explanation: "This conditions on grade 10 instead of on playing a sport.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "22/40",
        explanation: "This is grade 10 among sport players.",
        is_correct: true
      },
      {
        label: "D",
        content_html: "18/40",
        explanation: "18 is the grade 9 sport count.",
        is_correct: false
      }
    ]
  },
  {
    id: "ma-psda-06",
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "Inference from sample statistics and margin of error",
    question_type_archetype: "margin_of_error",
    content_type: "word_problem",
    difficulty: "hard",
    format: "mcq",
    passage_html: null,
    prompt_html: "<p>A random sample of voters found that 54% support a ballot measure, with a margin of error of 3 percentage points. Which statement is the most appropriate conclusion?</p>",
    table_or_svg_data: null,
    correct_answer: "B",
    overall_explanation: "The plausible interval is 51% to 57%. The sample supports the claim that a majority support the measure, but it does not prove the exact population percentage is 54%.",
    hints: [
      "Build the interval from the estimate and the margin of error.",
      "51% to 57% is entirely above 50%.",
      "The sample supports a majority, not an exact 54%."
    ],
    james_lu_tip: "A margin of error gives a range. Do not treat the sample percent as an exact population value.",
    target_time_sec: 90,
    module_pool: "harder",
    choices: [
      {
        label: "A",
        content_html: "Exactly 54% of all voters support the measure.",
        explanation: "A sample estimate is not an exact population value.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "It is plausible that between 51% and 57% of all voters support the measure.",
        explanation: "This is the interval implied by the estimate and margin of error.",
        is_correct: true
      },
      {
        label: "C",
        content_html: "The measure will definitely fail because the margin of error is 3%.",
        explanation: "The interval stays above 50%, so the sample does not point to failure.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "No conclusion is possible because the sample was random.",
        explanation: "A random sample is what makes an inference plausible.",
        is_correct: false
      }
    ]
  },
  {
    id: "ma-psda-07",
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "Evaluating statistical claims",
    question_type_archetype: "stats_claim",
    content_type: "word_problem",
    difficulty: "hard",
    format: "mcq",
    passage_html: null,
    prompt_html: "<p>A researcher wants to estimate the average commute time of all employees at a large company. Which sampling method is most likely to produce a representative estimate?</p>",
    table_or_svg_data: null,
    correct_answer: "A",
    overall_explanation: "A random sample of employees from the full company roster is the method most likely to represent all employees.",
    hints: [
      "The population is all employees.",
      "The sample should be drawn randomly from that population.",
      "A random sample from the roster is the strongest design."
    ],
    james_lu_tip: "A claim about a population needs a sample drawn from that whole population, not from a convenient subgroup.",
    target_time_sec: 70,
    module_pool: "harder",
    choices: [
      {
        label: "A",
        content_html: "Randomly selecting 80 employees from the company roster",
        explanation: "This samples the target population at random.",
        is_correct: true
      },
      {
        label: "B",
        content_html: "Surveying the first 80 employees who arrive on Monday",
        explanation: "Early arrivals may have different commute times.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "Surveying 80 employees from a single department",
        explanation: "One department may not represent the whole company.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "Asking 80 employees who volunteer after seeing a poster",
        explanation: "Volunteers can differ from the full workforce.",
        is_correct: false
      }
    ]
  },
  {
    id: "ma-psda-08",
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "Percentages",
    question_type_archetype: "percent_change",
    content_type: "word_problem",
    difficulty: "hard",
    format: "spr",
    passage_html: null,
    prompt_html: "<p>A town\u2019s population increased from 2,000 to 2,300. What is the percent increase?</p>",
    table_or_svg_data: null,
    correct_answer: "15",
    overall_explanation: "The increase is 300. 300/2000 = 0.15, which is 15%.",
    hints: [
      "Find the amount of increase.",
      "Divide by the original population.",
      "0.15 = 15%."
    ],
    james_lu_tip: "Percent change uses the original value as the denominator, not the new value.",
    target_time_sec: 60,
    module_pool: "harder"
  },
  {
    id: "ma-psda-09",
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "Ratios, rates, proportional relationships, and units",
    question_type_archetype: "grid_in_ratio",
    content_type: "word_problem",
    difficulty: "medium",
    format: "spr",
    passage_html: null,
    prompt_html: "<p>A car travels 150 miles on 5 gallons of gasoline. At that rate, how many gallons are needed to travel 240 miles?</p>",
    table_or_svg_data: null,
    correct_answer: "8",
    overall_explanation: "The car gets 30 miles per gallon. 240 / 30 = 8 gallons.",
    hints: [
      "Find miles per gallon.",
      "Divide 240 by that rate.",
      "8 gallons."
    ],
    james_lu_tip: "Keep units attached: miles divided by miles per gallon leaves gallons.",
    target_time_sec: 65,
    module_pool: "any"
  },
  {
    id: "ma-psda-10",
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "One-variable data",
    question_type_archetype: "one_var_stats",
    content_type: "graph_table",
    difficulty: "medium",
    format: "mcq",
    passage_html: null,
    prompt_html: "<p>A data set of 6 test scores has a mean of 80. Five of the scores are 74, 78, 81, 83, and 85. What is the sixth score?</p>",
    table_or_svg_data: null,
    correct_answer: "C",
    overall_explanation: "The six scores sum to 6 \xB7 80 = 480. The five known scores sum to 401, so the sixth score is 79.",
    hints: [
      "Mean times count gives the total.",
      "Subtract the known scores.",
      "480 \u2212 401 = 79."
    ],
    james_lu_tip: "Work from the total, not from a guessed average of the five known scores alone.",
    target_time_sec: 80,
    module_pool: "any",
    choices: [
      {
        label: "A",
        content_html: "80",
        explanation: "80 would be correct only if the other scores already averaged 80.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "76",
        explanation: "76 does not bring the total to 480.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "79",
        explanation: "401 + 79 = 480.",
        is_correct: true
      },
      {
        label: "D",
        content_html: "84",
        explanation: "84 makes the total too large.",
        is_correct: false
      }
    ]
  },
  {
    id: "ma-psda-11",
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "Probability",
    question_type_archetype: "probability_table",
    content_type: "word_problem",
    difficulty: "easy",
    format: "spr",
    passage_html: null,
    prompt_html: "<p>A bag contains 5 red marbles and 7 blue marbles. If one marble is drawn at random, what is the probability that it is red? Express the answer as a fraction or decimal.</p>",
    table_or_svg_data: null,
    correct_answer: "5/12|0.4167|0.417",
    overall_explanation: "There are 12 marbles, and 5 are red, so the probability is 5/12.",
    hints: [
      "Count all marbles.",
      "Count red marbles.",
      "5/12."
    ],
    james_lu_tip: "Grid-in answers may be entered as a fraction or a decimal equivalent.",
    target_time_sec: 40,
    module_pool: "easier"
  },
  {
    id: "ma-psda-12",
    section: "math",
    domain: "Problem-Solving and Data Analysis",
    skill: "Two-variable data",
    question_type_archetype: "scatter_fit",
    content_type: "graph_table",
    difficulty: "hard",
    format: "mcq",
    passage_html: null,
    prompt_html: "<p>A scatterplot of advertising spending and monthly sales shows a strong positive linear association. Which statement is best supported?</p>",
    table_or_svg_data: null,
    correct_answer: "B",
    overall_explanation: "A strong positive association means higher spending tends to occur with higher sales. It does not by itself prove that spending causes the sales increase.",
    hints: [
      "Positive means the variables rise together.",
      "Association is not the same as proven cause.",
      "The supported claim is the tendency, not a causal guarantee."
    ],
    james_lu_tip: "On statistical-claim items, reject choices that turn a correlation into a guaranteed cause.",
    target_time_sec: 70,
    module_pool: "harder",
    choices: [
      {
        label: "A",
        content_html: "Increasing advertising spending will always cause sales to rise by the same amount.",
        explanation: "The association does not prove a fixed causal effect.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "Months with higher advertising spending tended to have higher sales.",
        explanation: "This restates the positive association without overclaiming cause.",
        is_correct: true
      },
      {
        label: "C",
        content_html: "Sales and advertising spending are unrelated.",
        explanation: "A strong association means they are related in the data.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "The company should stop advertising because the relationship is linear.",
        explanation: "A positive association does not support stopping advertising.",
        is_correct: false
      }
    ]
  },
  {
    id: "ma-geo-01",
    section: "math",
    domain: "Geometry and Trigonometry",
    skill: "Area and volume",
    question_type_archetype: "area_volume",
    content_type: "geometry_diagram",
    difficulty: "easy",
    format: "mcq",
    passage_html: null,
    prompt_html: "<p>A rectangle has length 11 and width 4. What is its area?</p>",
    table_or_svg_data: null,
    correct_answer: "C",
    overall_explanation: "Area = length \xD7 width = 11 \xD7 4 = 44.",
    hints: [
      "Use A = lw.",
      "Multiply 11 by 4.",
      "The area is 44."
    ],
    james_lu_tip: "The reference sheet gives rectangle area as lw.",
    target_time_sec: 40,
    module_pool: "easier",
    choices: [
      {
        label: "A",
        content_html: "15",
        explanation: "15 is the sum of the sides, not the area.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "30",
        explanation: "30 is the perimeter.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "44",
        explanation: "11 \xD7 4 = 44.",
        is_correct: true
      },
      {
        label: "D",
        content_html: "88",
        explanation: "88 doubles the area.",
        is_correct: false
      }
    ]
  },
  {
    id: "ma-geo-02",
    section: "math",
    domain: "Geometry and Trigonometry",
    skill: "Lines, angles, and triangles",
    question_type_archetype: "triangle_angles",
    content_type: "geometry_diagram",
    difficulty: "easy",
    format: "mcq",
    passage_html: null,
    prompt_html: "<p>In a triangle, two angles measure 48\xB0 and 67\xB0. What is the measure of the third angle?</p>",
    table_or_svg_data: null,
    correct_answer: "A",
    overall_explanation: "Triangle angles sum to 180\xB0. 180 \u2212 48 \u2212 67 = 65.",
    hints: [
      "The sum is 180\xB0.",
      "Add the known angles.",
      "180 \u2212 115 = 65."
    ],
    james_lu_tip: "Write the angle sum before subtracting so you do not drop one of the given angles.",
    target_time_sec: 45,
    module_pool: "easier",
    choices: [
      {
        label: "A",
        content_html: "65\xB0",
        explanation: "180 \u2212 115 = 65.",
        is_correct: true
      },
      {
        label: "B",
        content_html: "75\xB0",
        explanation: "75 does not complete 180.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "115\xB0",
        explanation: "115 is the sum of the two given angles.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "132\xB0",
        explanation: "132 subtracts only one given angle from 180.",
        is_correct: false
      }
    ]
  },
  {
    id: "ma-geo-03",
    section: "math",
    domain: "Geometry and Trigonometry",
    skill: "Right triangles and trigonometry",
    question_type_archetype: "right_triangle_trig",
    content_type: "geometry_diagram",
    difficulty: "medium",
    format: "mcq",
    passage_html: null,
    prompt_html: "<p>The right triangle shown has legs 9 and 12. What is the length of the hypotenuse c?</p>",
    table_or_svg_data: '<svg viewBox="0 0 260 180" width="260" height="180" role="img" aria-label="Right triangle">\n  <polygon points="30,150 210,150 30,40" fill="none" stroke="#1b3358" stroke-width="2"/>\n  <rect x="30" y="134" width="16" height="16" fill="none" stroke="#1b3358"/>\n  <text x="110" y="168" font-size="14">12</text>\n  <text x="8" y="100" font-size="14">9</text>\n  <text x="120" y="90" font-size="14">c</text>\n</svg>',
    correct_answer: "D",
    overall_explanation: "By the Pythagorean theorem, c = \u221A(81 + 144) = \u221A225 = 15.",
    hints: [
      "Use a\xB2 + b\xB2 = c\xB2.",
      "81 + 144 = 225.",
      "c = 15."
    ],
    james_lu_tip: "This is a 3-4-5 triangle scaled by 3, so the hypotenuse is 15.",
    target_time_sec: 70,
    module_pool: "mixed",
    choices: [
      {
        label: "A",
        content_html: "13",
        explanation: "13 is not the square root of 225.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "21",
        explanation: "21 is 9 + 12, not the hypotenuse.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "\u221A153",
        explanation: "153 comes from subtracting the squares instead of adding them.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "15",
        explanation: "\u221A225 = 15.",
        is_correct: true
      }
    ]
  },
  {
    id: "ma-geo-04",
    section: "math",
    domain: "Geometry and Trigonometry",
    skill: "Circles",
    question_type_archetype: "circle_equation",
    content_type: "geometry_diagram",
    difficulty: "medium",
    format: "mcq",
    passage_html: null,
    prompt_html: "<p>The circle shown has radius 6. What is the area of the circle?</p>",
    table_or_svg_data: '<svg viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="Circle with radius 6">\n  <circle cx="110" cy="110" r="80" fill="none" stroke="#1b3358" stroke-width="2"/>\n  <line x1="110" y1="110" x2="190" y2="110" stroke="#d85a3a" stroke-width="2"/>\n  <text x="140" y="102" font-size="14">6</text>\n</svg>',
    correct_answer: "B",
    overall_explanation: "Area = \u03C0r\xB2 = 36\u03C0.",
    hints: [
      "Use A = \u03C0r\xB2.",
      "Square the radius.",
      "The area is 36\u03C0."
    ],
    james_lu_tip: "Do not use the circumference formula when the question asks for area.",
    target_time_sec: 55,
    module_pool: "mixed",
    choices: [
      {
        label: "A",
        content_html: "12\u03C0",
        explanation: "12\u03C0 is the circumference.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "36\u03C0",
        explanation: "\u03C0 \xB7 6\xB2 = 36\u03C0.",
        is_correct: true
      },
      {
        label: "C",
        content_html: "6\u03C0",
        explanation: "6\u03C0 uses the radius without squaring it.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "18\u03C0",
        explanation: "18\u03C0 is half of 36\u03C0.",
        is_correct: false
      }
    ]
  },
  {
    id: "ma-geo-05",
    section: "math",
    domain: "Geometry and Trigonometry",
    skill: "Circles",
    question_type_archetype: "circle_equation",
    content_type: "pure_algebra",
    difficulty: "hard",
    format: "mcq",
    passage_html: null,
    prompt_html: "<p>Which equation represents a circle in the xy-plane with center (3, \u22122) and radius 5?</p>",
    table_or_svg_data: null,
    correct_answer: "C",
    overall_explanation: "The standard form is (x \u2212 3)\xB2 + (y + 2)\xB2 = 25.",
    hints: [
      "Use (x \u2212 h)\xB2 + (y \u2212 k)\xB2 = r\xB2.",
      "The center is (3, \u22122), so y \u2212 (\u22122) = y + 2.",
      "r\xB2 = 25."
    ],
    james_lu_tip: "Graph the equation in Desmos and check that the center and radius match.",
    target_time_sec: 70,
    module_pool: "harder",
    choices: [
      {
        label: "A",
        content_html: "(x + 3)\xB2 + (y \u2212 2)\xB2 = 25",
        explanation: "This uses the opposite center signs.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "(x \u2212 3)\xB2 + (y + 2)\xB2 = 5",
        explanation: "The right side must be r\xB2, which is 25.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "(x \u2212 3)\xB2 + (y + 2)\xB2 = 25",
        explanation: "This matches center (3, \u22122) and radius 5.",
        is_correct: true
      },
      {
        label: "D",
        content_html: "(x \u2212 3)\xB2 \u2212 (y + 2)\xB2 = 25",
        explanation: "A circle equation adds the squared terms.",
        is_correct: false
      }
    ]
  },
  {
    id: "ma-geo-06",
    section: "math",
    domain: "Geometry and Trigonometry",
    skill: "Area and volume",
    question_type_archetype: "area_volume",
    content_type: "word_problem",
    difficulty: "medium",
    format: "spr",
    passage_html: null,
    prompt_html: "<p>A cylinder has radius 3 and height 10. What is the volume of the cylinder, divided by \u03C0?</p>",
    table_or_svg_data: null,
    correct_answer: "90",
    overall_explanation: "V = \u03C0r\xB2h = \u03C0 \xB7 9 \xB7 10 = 90\u03C0. Dividing by \u03C0 gives 90.",
    hints: [
      "Use V = \u03C0r\xB2h.",
      "r\xB2 = 9.",
      "90\u03C0 / \u03C0 = 90."
    ],
    james_lu_tip: "The reference sheet gives cylinder volume as \u03C0r\xB2h. The question asks for the volume divided by \u03C0, so report 90.",
    target_time_sec: 70,
    module_pool: "any"
  },
  {
    id: "ma-geo-07",
    section: "math",
    domain: "Geometry and Trigonometry",
    skill: "Right triangles and trigonometry",
    question_type_archetype: "right_triangle_trig",
    content_type: "geometry_diagram",
    difficulty: "hard",
    format: "mcq",
    passage_html: null,
    prompt_html: "<p>In a right triangle, the side opposite angle \u03B8 has length 5 and the hypotenuse has length 13. What is sin \u03B8?</p>",
    table_or_svg_data: null,
    correct_answer: "A",
    overall_explanation: "Sine is opposite over hypotenuse, so sin \u03B8 = 5/13.",
    hints: [
      "Recall SOH: sine is opposite over hypotenuse.",
      "The opposite side is 5.",
      "sin \u03B8 = 5/13."
    ],
    james_lu_tip: "Label opposite, adjacent, and hypotenuse before choosing a trig ratio.",
    target_time_sec: 55,
    module_pool: "harder",
    choices: [
      {
        label: "A",
        content_html: "5/13",
        explanation: "Opposite over hypotenuse is 5/13.",
        is_correct: true
      },
      {
        label: "B",
        content_html: "12/13",
        explanation: "12/13 would be cosine if the adjacent side were 12.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "5/12",
        explanation: "5/12 is tangent, not sine.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "13/5",
        explanation: "This inverts the sine ratio.",
        is_correct: false
      }
    ]
  },
  {
    id: "ma-geo-08",
    section: "math",
    domain: "Geometry and Trigonometry",
    skill: "Lines, angles, and triangles",
    question_type_archetype: "triangle_angles",
    content_type: "geometry_diagram",
    difficulty: "medium",
    format: "spr",
    passage_html: null,
    prompt_html: "<p>Two parallel lines are cut by a transversal. One interior angle measures 118\xB0. What is the measure, in degrees, of the alternate interior angle?</p>",
    table_or_svg_data: null,
    correct_answer: "118",
    overall_explanation: "Alternate interior angles formed by parallel lines are congruent, so the measure is 118.",
    hints: [
      "Parallel lines make alternate interior angles equal.",
      "The given angle is 118\xB0.",
      "The alternate interior angle is 118\xB0."
    ],
    james_lu_tip: "Sketch the transversal so you do not confuse alternate interior angles with consecutive interior angles, which sum to 180\xB0.",
    target_time_sec: 50,
    module_pool: "any"
  },
  {
    id: "ma-geo-09",
    section: "math",
    domain: "Geometry and Trigonometry",
    skill: "Area and volume",
    question_type_archetype: "area_volume",
    content_type: "geometry_diagram",
    difficulty: "hard",
    format: "mcq",
    passage_html: null,
    prompt_html: "<p>A right circular cone has radius 3 and height 8. What is the volume of the cone?</p>",
    table_or_svg_data: null,
    correct_answer: "B",
    overall_explanation: "V = (1/3)\u03C0r\xB2h = (1/3)\u03C0 \xB7 9 \xB7 8 = 24\u03C0.",
    hints: [
      "Use the cone volume formula.",
      "r\xB2h = 72.",
      "One third of 72\u03C0 is 24\u03C0."
    ],
    james_lu_tip: "The cone formula on the reference sheet includes the factor 1/3. Forgetting it produces the cylinder volume.",
    target_time_sec: 70,
    module_pool: "harder",
    choices: [
      {
        label: "A",
        content_html: "72\u03C0",
        explanation: "72\u03C0 is the cylinder volume with the same radius and height.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "24\u03C0",
        explanation: "(1/3) \xB7 72\u03C0 = 24\u03C0.",
        is_correct: true
      },
      {
        label: "C",
        content_html: "12\u03C0",
        explanation: "12\u03C0 halves the correct volume.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "36\u03C0",
        explanation: "36\u03C0 does not match (1/3)\u03C0r\xB2h.",
        is_correct: false
      }
    ]
  },
  {
    id: "ma-geo-10",
    section: "math",
    domain: "Geometry and Trigonometry",
    skill: "Right triangles and trigonometry",
    question_type_archetype: "right_triangle_trig",
    content_type: "geometry_diagram",
    difficulty: "easy",
    format: "spr",
    passage_html: null,
    prompt_html: "<p>A right triangle has legs of length 6 and 8. What is the length of the hypotenuse?</p>",
    table_or_svg_data: null,
    correct_answer: "10",
    overall_explanation: "By the Pythagorean theorem, the hypotenuse is \u221A(36 + 64) = \u221A100 = 10.",
    hints: [
      "Use a\xB2 + b\xB2 = c\xB2.",
      "36 + 64 = 100.",
      "The hypotenuse is 10."
    ],
    james_lu_tip: "The special-triangle ratios are on the reference sheet. A decimal approximation is accepted for grid-in if it is equivalent.",
    target_time_sec: 55,
    module_pool: "easier"
  },
  {
    id: "ma-geo-11",
    section: "math",
    domain: "Geometry and Trigonometry",
    skill: "Circles",
    question_type_archetype: "circle_equation",
    content_type: "geometry_diagram",
    difficulty: "medium",
    format: "spr",
    passage_html: null,
    prompt_html: "<p>A circle has circumference 10\u03C0. What is the radius of the circle?</p>",
    table_or_svg_data: null,
    correct_answer: "5",
    overall_explanation: "C = 2\u03C0r = 10\u03C0, so 2r = 10 and r = 5.",
    hints: [
      "Use C = 2\u03C0r.",
      "10\u03C0 = 2\u03C0r.",
      "r = 5."
    ],
    james_lu_tip: "Divide both sides by \u03C0 first to simplify the circumference equation.",
    target_time_sec: 50,
    module_pool: "any"
  },
  {
    id: "ma-geo-12",
    section: "math",
    domain: "Geometry and Trigonometry",
    skill: "Lines, angles, and triangles",
    question_type_archetype: "triangle_angles",
    content_type: "geometry_diagram",
    difficulty: "hard",
    format: "mcq",
    passage_html: null,
    prompt_html: "<p>Triangle ABC is similar to triangle DEF. Angle A corresponds to angle D, and AB = 6, DE = 9, BC = 8. What is the length of EF?</p>",
    table_or_svg_data: null,
    correct_answer: "D",
    overall_explanation: "The scale factor from ABC to DEF is 9/6 = 3/2. Corresponding side EF = 8 \xB7 3/2 = 12.",
    hints: [
      "Find the scale factor from AB to DE.",
      "The factor is 3/2.",
      "EF = 12."
    ],
    james_lu_tip: "Match corresponding sides from the angle correspondence before scaling.",
    target_time_sec: 80,
    module_pool: "harder",
    choices: [
      {
        label: "A",
        content_html: "8",
        explanation: "8 is BC, the unscaled side.",
        is_correct: false
      },
      {
        label: "B",
        content_html: "9",
        explanation: "9 is DE, not EF.",
        is_correct: false
      },
      {
        label: "C",
        content_html: "10",
        explanation: "10 adds 2 instead of scaling by 3/2.",
        is_correct: false
      },
      {
        label: "D",
        content_html: "12",
        explanation: "8 \xB7 3/2 = 12.",
        is_correct: true
      }
    ]
  }
];

// src/index.js
var ALLOWED_ORIGIN = "https://avarshah-del.github.io";
var APP_HOME = "https://avarshah-del.github.io/northstar-sat/";
var DEFAULT_MODEL = "llama-3.3-70b-versatile";
var SAMPLE_REPLY = "Groq is not connected yet. Add a free GROQ_API_KEY from https://console.groq.com/keys, and this panel will answer with a live study coach. For now, use the hint drawer and the strategy guide, and keep the next task on your schedule.";
var SYSTEM_PROMPT = [
  "You are a Digital SAT study coach inside Northstar SAT. Give short, concrete help that keeps the student on the next scheduled task. Do not ask for phone numbers or other private contact details. Do not invent official College Board scores.",
  "Use these James Lu SAT Prep tips when they fit the question:",
  "When a problem hides a constant, replace x and y with subscripted stand-ins such as x_1 and use a tilde regression so Desmos solves for the unknown.",
  "Add a curly-brace constraint like {p > 0} when a constant must stay positive, a length, or a probability.",
  "To lock a constant that must work for every x, simulate a list: x_1 = [1...10], then keep only the value that stays fixed.",
  "For a system, regress both equations at once with brackets: [LHS1, LHS2] ~ [RHS1, RHS2].",
  "If the item gives points or a table, enter the table and regress the model that matches the family of the function.",
  "On word problems with equation choices, plug in a convenient point from the story and eliminate any equation that misses it.",
  "Run the independent-clause check first: find a subject and a main verb that does not start with to or that, or end in -ing, and watch dependent starters such as while, although, since, because, and if.",
  "Punctuation priority: colon; then period, semicolon, or comma plus FANBOYS; then an isolated comma; then a dash sandwich or parentheses; then no punctuation.",
  "Title-name rule: do not put punctuation between a title and the name that follows it, as in astronaut Buzz Aldrin.",
  "Verb flowchart: if by, as, or to sits right after the blank, consider an -ed form; use the 3-to-1 singular/plural odd-one-out; check whether the sentence already has a main verb; then match tense.",
  "Read the entire short passage to the end before you trust a choice. Digital SAT items often turn on the last sentence.",
  "When two choices both feel plausible, ask what the paragraph would look like if each one were right, then find the exact phrase that kills the stronger distractor."
].join(" ");
var TUTOR_LIMITS = [
  { bucket: "tutor_minute", limit: 15, seconds: 60, message: "Too many tutor requests. Try again in a minute." },
  { bucket: "tutor_day", limit: 100, seconds: 86400, message: "Daily tutor limit reached. Try again tomorrow." }
];
var IMPORT_LIMITS = [{ bucket: "import_hour", limit: 5, seconds: 3600, message: "Import limit reached. Try again later." }];
var SESSION_LIMITS = [{ bucket: "session_hour", limit: 30, seconds: 3600, message: "Too many new study sessions from this network. Try again later." }];
var seeded = false;
var index_default = {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") return cors(request, new Response(null, { status: 204 }));
    try {
      await ensureSchema(env);
      await seedBank(env);
      const response = await route(request, env, url);
      return cors(request, response);
    } catch (error) {
      return cors(request, json({ error: "The study service could not complete that request." }, 500));
    }
  }
};
async function route(request, env, url) {
  if (url.pathname === "/api/health" && request.method === "GET") {
    return json({
      ok: true,
      groqConfigured: Boolean(env.GROQ_API_KEY?.trim()),
      googleConfigured: googleConfigured(env),
      model: groqModel(env)
    });
  }
  if (url.pathname === "/api/calendar/callback" && request.method === "GET") {
    return calendarCallback(request, env, url);
  }
  if (url.pathname === "/api/questions" && request.method === "GET") {
    const rows = await env.DB.prepare(
      "select id, section, domain, skill, question_type_archetype, content_type, difficulty, format, passage_html, prompt_html, table_or_svg_data, target_time_sec from questions where owner_id is null and source <> 'import'"
    ).all();
    return json({ questions: rows.results ?? [], readOnly: true });
  }
  const user = await requireUser(request, env);
  if (user instanceof Response) return user;
  if (url.pathname === "/api/me" && request.method === "GET") {
    return json({ user: publicUser(user) });
  }
  if (url.pathname === "/api/sync" && request.method === "POST") {
    return syncState(request, env, user);
  }
  if (url.pathname === "/api/tutor" && request.method === "GET") {
    return json({ provider: "groq", configured: Boolean(env.GROQ_API_KEY?.trim()), model: groqModel(env) });
  }
  if (url.pathname === "/api/tutor" && request.method === "POST") {
    return tutor(request, env, user);
  }
  if (url.pathname === "/api/import" && request.method === "POST") {
    return importQuestions(request, env, user);
  }
  if (url.pathname === "/api/calendar" && request.method === "GET") {
    const blocks = await env.DB.prepare(
      "select id, title, starts_at, ends_at, deadline_at, notes, google_event_id from study_blocks where user_id = ? order by starts_at"
    ).bind(user.id).all();
    return json({
      blocks: blocks.results ?? [],
      googleConfigured: googleConfigured(env),
      googleConnected: Boolean(user.google_connected),
      note: !googleConfigured(env) ? "Google Calendar is not connected yet. Study times and deadlines are saved in Northstar." : user.google_connected ? "Google Calendar is connected. New study times are added to your calendar." : "Connect Google Calendar to put these study times and deadlines on your calendar."
    });
  }
  if (url.pathname === "/api/calendar" && request.method === "POST") {
    return saveBlock(request, env, user);
  }
  if (url.pathname === "/api/calendar" && request.method === "DELETE") {
    const id = url.searchParams.get("id") || "";
    await env.DB.prepare("delete from study_blocks where id = ? and user_id = ?").bind(id, user.id).run();
    return json({ ok: true });
  }
  if (url.pathname === "/api/calendar/connect" && request.method === "POST") {
    return connectCalendar(request, env, user);
  }
  if (url.pathname === "/api/onboarding" && request.method === "GET") {
    const scores = await env.DB.prepare("select exam_name, score_label, score_value, taken_on from prior_scores where user_id = ?").bind(user.id).all();
    const khan = await env.DB.prepare("select course_name, mastery_percent, source from khan_progress where user_id = ?").bind(user.id).all();
    return json({
      user: { ...publicUser(user), phone: user.phone },
      step: user.onboarding_step,
      savedAt: user.progress_saved_at,
      scores: scores.results ?? [],
      khan: khan.results ?? [],
      googleConfigured: googleConfigured(env),
      groqConfigured: Boolean(env.GROQ_API_KEY?.trim())
    });
  }
  return json({ error: "Not found" }, 404);
}
async function requireUser(request, env) {
  const token = readToken(request);
  if (!token) return json({ error: "A study token is required." }, 401);
  const hash = await sha256(token);
  let user = await env.DB.prepare("select * from users where token_hash = ?").bind(hash).first();
  if (user) return user;
  const limited = await enforce(env, request, "new", SESSION_LIMITS, false);
  if (limited) return limited;
  const id = crypto.randomUUID();
  await env.DB.prepare("insert into users (id, token_hash) values (?, ?)").bind(id, hash).run();
  user = await env.DB.prepare("select * from users where id = ?").bind(id).first();
  return user;
}
function readToken(request) {
  const header = request.headers.get("authorization") || "";
  const bearer = header.toLowerCase().startsWith("bearer ") ? header.slice(7).trim() : "";
  if (/^[a-f0-9]{64}$/.test(bearer)) return bearer;
  return null;
}
async function tutor(request, env, user) {
  const limited = await enforce(env, request, user.id, TUTOR_LIMITS, true);
  if (limited) return limited;
  const raw = await request.text();
  if (raw.length > 8e3) return json({ error: "That question is too large." }, 400);
  let body = {};
  try {
    body = raw ? JSON.parse(raw) : {};
  } catch {
    return json({ error: "Ask a study question." }, 400);
  }
  const prompt = String(body.prompt || "").trim();
  if (prompt.length < 3) return json({ error: "Ask a study question." }, 400);
  if (prompt.length > 2e3) return json({ error: "Keep the question under 2,000 characters." }, 400);
  const plan = Array.isArray(body.plan) ? body.plan.map(String).slice(0, 4) : [];
  const blocks = Array.isArray(body.blocks) ? body.blocks.slice(0, 6) : [];
  const target = Number(body.target_score);
  const context = [
    Number.isFinite(target) ? `Target score: ${target}` : "",
    plan.length ? `Pending study tasks: ${plan.join("; ")}` : "",
    blocks.length ? `Upcoming study times: ${blocks.map((block) => `${block.title || "Study"} at ${block.starts_at || ""}${block.deadline_at ? ` deadline ${block.deadline_at}` : ""}`).join("; ")}` : "No study times are scheduled yet.",
    `Student question: ${stripPersonal(prompt)}`
  ].filter(Boolean).join("\n");
  if (containsPersonal(context)) {
    return json({ error: "Leave phone numbers and personal contact details out of tutor questions." }, 400);
  }
  const reply = await askGroq(env, context);
  return json(reply);
}
function stripPersonal(text) {
  return String(text).replace(/\+?\d[\d\s().-]{6,}\d/g, "[removed]").replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, "[removed]");
}
function containsPersonal(text) {
  return /\+?\d[\d\s().-]{6,}\d/.test(text) || /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(text);
}
async function askGroq(env, prompt) {
  const key = env.GROQ_API_KEY?.trim() || "";
  if (!key) return { sample: true, text: SAMPLE_REPLY };
  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
    body: JSON.stringify({
      model: groqModel(env),
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: prompt.slice(0, 2e3) }
      ]
    })
  });
  if (!response.ok) return { sample: false, text: "Groq could not answer just now. Try again in a moment." };
  const payload = await response.json();
  const text = payload?.choices?.[0]?.message?.content?.trim() || "Groq returned an empty reply.";
  return { sample: false, text };
}
function groqModel(env) {
  const override = env.GROQ_MODEL?.trim() || "";
  return /^[A-Za-z0-9._:-]{1,80}$/.test(override) ? override : DEFAULT_MODEL;
}
async function syncState(request, env, user) {
  const raw = await request.text();
  if (raw.length > 1e5) return json({ error: "Saved progress is too large." }, 400);
  let body = {};
  try {
    body = raw ? JSON.parse(raw) : {};
  } catch {
    return json({ error: "Progress could not be saved." }, 400);
  }
  const incoming = body.state && typeof body.state === "object" ? body.state : {};
  const profile = incoming.user || {};
  await env.DB.prepare(
    `update users set
      display_name = coalesce(?, display_name),
      phone = coalesce(?, phone),
      grade = coalesce(?, grade),
      target_score = coalesce(?, target_score),
      test_date = coalesce(?, test_date),
      daily_goal = coalesce(?, daily_goal),
      khan_username = coalesce(?, khan_username),
      onboarding_completed = coalesce(?, onboarding_completed),
      onboarding_step = coalesce(?, onboarding_step),
      diagnostic_completed = coalesce(?, diagnostic_completed),
      progress_saved_at = datetime('now')
     where id = ?`
  ).bind(
    cleanText(profile.display_name, 80),
    cleanText(profile.phone, 30),
    cleanText(profile.grade, 40),
    Number.isFinite(Number(profile.target_score)) ? Number(profile.target_score) : null,
    cleanText(profile.test_date, 10),
    Number.isFinite(Number(profile.daily_goal)) ? Number(profile.daily_goal) : null,
    cleanText(profile.khan_username, 40),
    profile.onboarding_completed == null ? null : profile.onboarding_completed ? 1 : 0,
    Number.isFinite(Number(profile.onboarding_step)) ? Number(profile.onboarding_step) : null,
    profile.diagnostic_completed == null ? null : profile.diagnostic_completed ? 1 : 0,
    user.id
  ).run();
  if (Array.isArray(incoming.scores)) {
    await env.DB.prepare("delete from prior_scores where user_id = ?").bind(user.id).run();
    for (const score of incoming.scores.slice(0, 12)) {
      const exam = cleanText(score.exam_name, 40);
      const value = cleanText(score.score_value, 40);
      if (!exam || !value) continue;
      await env.DB.prepare(
        "insert into prior_scores (id, user_id, exam_name, score_label, score_value, taken_on) values (?, ?, ?, ?, ?, ?)"
      ).bind(crypto.randomUUID(), user.id, exam, cleanText(score.score_label, 40) || "Score", value, cleanText(score.taken_on, 10)).run();
    }
  }
  if (Array.isArray(incoming.khan)) {
    for (const course of incoming.khan.slice(0, 8)) {
      const name = cleanText(course.course_name, 80);
      if (!name) continue;
      await env.DB.prepare(
        `insert into khan_progress (user_id, course_name, mastery_percent, source, updated_at)
         values (?, ?, ?, ?, datetime('now'))
         on conflict(user_id, course_name) do update set mastery_percent = excluded.mastery_percent, source = excluded.source, updated_at = datetime('now')`
      ).bind(user.id, name, Math.max(0, Math.min(100, Number(course.mastery_percent || 0))), cleanText(course.source, 20) || "student").run();
    }
  }
  if (Array.isArray(incoming.blocks)) {
    await env.DB.prepare("delete from study_blocks where user_id = ?").bind(user.id).run();
    for (const block of incoming.blocks.slice(0, 80)) {
      if (!block?.title || !block?.starts_at || !block?.ends_at) continue;
      await env.DB.prepare(
        "insert into study_blocks (id, user_id, title, starts_at, ends_at, deadline_at, notes, google_event_id) values (?, ?, ?, ?, ?, ?, ?, ?)"
      ).bind(block.id || crypto.randomUUID(), user.id, cleanText(block.title, 120), block.starts_at, block.ends_at, block.deadline_at || null, cleanText(block.notes, 500), block.google_event_id || null).run();
    }
  }
  await env.DB.prepare(
    `insert into user_snapshots (user_id, state, saved_at) values (?, ?, datetime('now'))
     on conflict(user_id) do update set state = excluded.state, saved_at = datetime('now')`
  ).bind(user.id, JSON.stringify({ scores: incoming.scores || [], khan: incoming.khan || [], pages: incoming.pages || {} })).run();
  return json({ ok: true, savedAt: (/* @__PURE__ */ new Date()).toISOString() });
}
async function importQuestions(request, env, user) {
  const limited = await enforce(env, request, user.id, IMPORT_LIMITS, true);
  if (limited) return limited;
  const raw = await request.text();
  if (raw.length > 15e5) return json({ error: "Import is too large" }, 400);
  let body = {};
  try {
    body = raw ? JSON.parse(raw) : {};
  } catch {
    return json({ error: "JSON could not be parsed" }, 400);
  }
  const items = Array.isArray(body) ? body : Array.isArray(body.items) ? body.items : [];
  if (!items.length) return json({ error: "No questions found" }, 400);
  if (items.length > 250) return json({ error: "Import is limited to 250 questions" }, 400);
  let inserted = 0;
  const errors = [];
  for (const [index, item] of items.entries()) {
    const key = String(item.id || `imp-${index + 1}`).replace(/[^A-Za-z0-9._:-]/g, "-").slice(0, 60);
    const shared = await env.DB.prepare("select id from questions where id = ? and owner_id is null").bind(key).first();
    if (shared) {
      errors.push(`Item ${index + 1}: ${key} belongs to the shared question bank and cannot be replaced`);
      continue;
    }
    if (!item.section || !item.domain || !item.skill || !item.prompt_html || !item.correct_answer || !item.overall_explanation) {
      errors.push(`Item ${index + 1}: missing required fields`);
      continue;
    }
    const id = `p:${user.id}:${key}`.slice(0, 120);
    await env.DB.prepare(
      `insert into questions (
        id, section, domain, skill, question_type_archetype, content_type, difficulty, format,
        passage_html, prompt_html, table_or_svg_data, correct_answer, overall_explanation, hints,
        james_lu_tip, target_time_sec, module_pool, source, owner_id, import_key
      ) values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'import', ?, ?)
      on conflict(id) do update set
        prompt_html = excluded.prompt_html,
        passage_html = excluded.passage_html,
        overall_explanation = excluded.overall_explanation,
        correct_answer = excluded.correct_answer
      where questions.owner_id = ?`
    ).bind(
      id,
      item.section,
      item.domain,
      item.skill,
      item.question_type_archetype || "imported",
      item.content_type || "word_problem",
      item.difficulty || "medium",
      item.format || "mcq",
      item.passage_html || null,
      item.prompt_html,
      item.table_or_svg_data || null,
      item.correct_answer,
      item.overall_explanation,
      JSON.stringify(item.hints || []),
      item.james_lu_tip || null,
      item.target_time_sec || 75,
      item.module_pool || "any",
      user.id,
      key,
      user.id
    ).run();
    inserted += 1;
  }
  return json({ inserted, errors });
}
async function saveBlock(request, env, user) {
  const body = await request.json().catch(() => ({}));
  const title = cleanText(body.title, 120);
  const starts = parseWhen(body.starts_at);
  const ends = parseWhen(body.ends_at);
  const deadline = parseWhen(body.deadline_at);
  if (!title || !starts || !ends) return json({ error: "Add a title, start time, and end time." }, 400);
  if (new Date(ends) <= new Date(starts)) return json({ error: "End time must be after the start time." }, 400);
  let googleEventId = null;
  let calendarNote = "";
  if (user.google_connected && googleConfigured(env) && user.google_refresh_token) {
    try {
      googleEventId = await createGoogleEvent(env, user.google_refresh_token, {
        title,
        startsAt: starts,
        endsAt: ends,
        deadlineAt: deadline,
        notes: cleanText(body.notes, 500)
      });
    } catch {
      calendarNote = "Saved in Northstar. Google Calendar could not add the event just now.";
    }
  }
  const id = crypto.randomUUID();
  await env.DB.prepare(
    "insert into study_blocks (id, user_id, title, starts_at, ends_at, deadline_at, notes, google_event_id) values (?, ?, ?, ?, ?, ?, ?, ?)"
  ).bind(id, user.id, title, starts, ends, deadline, cleanText(body.notes, 500), googleEventId).run();
  return json({ block: { id, title, starts_at: starts, ends_at: ends, deadline_at: deadline, notes: body.notes || null, google_event_id: googleEventId }, calendarNote });
}
async function connectCalendar(request, env, user) {
  if (!googleConfigured(env)) {
    return json({ sample: true, error: "Google Calendar credentials are not added yet. Study times still save in Northstar." }, 409);
  }
  const origin = request.headers.get("origin") || "";
  if (!originAllowed(origin, request)) return json({ error: "Calendar connect must start from the Northstar app." }, 400);
  const redirectUri = `${new URL(request.url).origin}/api/calendar/callback`;
  const state = hex(24);
  await env.DB.prepare("delete from oauth_states where created_at < datetime('now', '-15 minutes')").run();
  await env.DB.prepare("insert into oauth_states (state, user_id, redirect_uri) values (?, ?, ?)").bind(state, user.id, redirectUri).run();
  const params = new URLSearchParams({
    client_id: env.GOOGLE_CLIENT_ID.trim(),
    redirect_uri: redirectUri,
    response_type: "code",
    scope: "https://www.googleapis.com/auth/calendar.events",
    access_type: "offline",
    prompt: "consent",
    state
  });
  return json({ url: `https://accounts.google.com/o/oauth2/v2/auth?${params}` });
}
async function calendarCallback(request, env, url) {
  const code = url.searchParams.get("code") || "";
  const state = url.searchParams.get("state") || "";
  const fail = () => Response.redirect(`${APP_HOME}#/schedule?calendar=error`, 302);
  if (!googleConfigured(env) || !code || !/^[0-9a-f]{48}$/.test(state)) return fail();
  const stored = await env.DB.prepare("select user_id, redirect_uri from oauth_states where state = ?").bind(state).first();
  await env.DB.prepare("delete from oauth_states where state = ?").bind(state).run();
  if (!stored) return fail();
  try {
    const tokens = await exchangeGoogleCode(env, code, stored.redirect_uri);
    if (!tokens.refresh_token) return fail();
    const encrypted = await encryptSecret(env, tokens.refresh_token);
    await env.DB.prepare("update users set google_refresh_token = ?, google_connected = 1 where id = ?").bind(encrypted, stored.user_id).run();
    return Response.redirect(`${APP_HOME}#/schedule?calendar=connected`, 302);
  } catch {
    return fail();
  }
}
function googleConfigured(env) {
  return Boolean(env.GOOGLE_CLIENT_ID?.trim() && env.GOOGLE_CLIENT_SECRET?.trim());
}
async function exchangeGoogleCode(env, code, redirectUri) {
  const body = new URLSearchParams({
    code,
    client_id: env.GOOGLE_CLIENT_ID.trim(),
    client_secret: env.GOOGLE_CLIENT_SECRET.trim(),
    redirect_uri: redirectUri,
    grant_type: "authorization_code"
  });
  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body
  });
  if (!response.ok) throw new Error("Google Calendar authorization failed");
  return response.json();
}
async function createGoogleEvent(env, encryptedRefreshToken, opts) {
  const refresh = await decryptSecret(env, encryptedRefreshToken);
  const body = new URLSearchParams({
    refresh_token: refresh,
    client_id: env.GOOGLE_CLIENT_ID.trim(),
    client_secret: env.GOOGLE_CLIENT_SECRET.trim(),
    grant_type: "refresh_token"
  });
  const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body
  });
  if (!tokenRes.ok) throw new Error("refresh failed");
  const tokenJson = await tokenRes.json();
  const response = await fetch("https://www.googleapis.com/calendar/v3/calendars/primary/events", {
    method: "POST",
    headers: { authorization: `Bearer ${tokenJson.access_token}`, "content-type": "application/json" },
    body: JSON.stringify({
      summary: opts.title,
      description: [opts.notes || "", opts.deadlineAt ? `Deadline: ${opts.deadlineAt}` : "", "Created by Northstar SAT"].filter(Boolean).join("\n"),
      start: { dateTime: opts.startsAt },
      end: { dateTime: opts.endsAt }
    })
  });
  if (!response.ok) throw new Error("event failed");
  const created = await response.json();
  return created.id || null;
}
async function encryptSecret(env, plain) {
  const key = await runtimeKey(env);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const cryptoKey = await crypto.subtle.importKey("raw", key, "AES-GCM", false, ["encrypt"]);
  const encrypted = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, cryptoKey, new TextEncoder().encode(plain)));
  return `${toHex(iv)}.${toHex(encrypted)}`;
}
async function decryptSecret(env, payload) {
  const [ivHex, dataHex] = payload.split(".");
  const key = await runtimeKey(env);
  const cryptoKey = await crypto.subtle.importKey("raw", key, "AES-GCM", false, ["decrypt"]);
  const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv: fromHex(ivHex) }, cryptoKey, fromHex(dataHex));
  return new TextDecoder().decode(plain);
}
async function runtimeKey(env) {
  const existing = await env.DB.prepare("select value from app_runtime_secrets where name = ?").bind("token_key").first();
  if (existing?.value) return fromHex(existing.value);
  const value = toHex(crypto.getRandomValues(new Uint8Array(32)));
  await env.DB.prepare("insert or ignore into app_runtime_secrets (name, value) values (?, ?)").bind("token_key", value).run();
  const stored = await env.DB.prepare("select value from app_runtime_secrets where name = ?").bind("token_key").first();
  return fromHex(stored.value);
}
async function enforce(env, request, userId, limits, includeUser) {
  await env.DB.prepare("delete from rate_limit_events where created_at < datetime('now', '-2 days')").run();
  const ip = clientIp(request);
  const subjects = includeUser ? [`user:${userId}`, `ip:${ip}`] : [`ip:${ip}`];
  for (const window of limits) {
    for (const subject of subjects) {
      const retry = await hit(env, window.bucket, subject, window.seconds, window.limit);
      if (retry != null) {
        return json({ error: window.message }, 429, { "retry-after": String(retry) });
      }
    }
  }
  return null;
}
async function hit(env, bucket, subject, seconds, limit) {
  const recent = await env.DB.prepare(
    `select count(*) as n, min(created_at) as oldest from rate_limit_events
     where bucket = ? and subject = ? and created_at > datetime('now', ?)`
  ).bind(bucket, subject, `-${seconds} seconds`).first();
  const count = Number(recent?.n || 0);
  if (count >= limit) {
    const oldest = recent?.oldest ? (/* @__PURE__ */ new Date(recent.oldest + "Z")).getTime() : Date.now();
    return Math.max(1, Math.ceil((oldest + seconds * 1e3 - Date.now()) / 1e3));
  }
  await env.DB.prepare("insert into rate_limit_events (id, bucket, subject) values (?, ?, ?)").bind(crypto.randomUUID(), bucket, subject).run();
  return null;
}
async function ensureSchema(env) {
  const row = await env.DB.prepare("select name from sqlite_master where type = 'table' and name = 'users'").first();
  if (row) return;
  const statements = SCHEMA.split(/;\s*\n/).map((part) => part.trim()).filter(Boolean);
  for (const statement of statements) {
    await env.DB.prepare(statement).run();
  }
  const extra = [
    `create table if not exists daily_activity (
      user_id text not null, activity_date text not null, questions_answered integer not null default 0,
      questions_correct integer not null default 0, minutes_studied integer not null default 0,
      goal_met integer not null default 0, primary key (user_id, activity_date))`,
    `create table if not exists test_sessions (
      id text primary key, user_id text not null, mode text not null, status text not null default 'in_progress',
      current_section text, current_module integer, rw_module2_route text, math_module2_route text,
      rw_score integer, math_score integer, total_score integer, started_at text not null default (datetime('now')), completed_at text)`,
    `create table if not exists test_modules (
      id text primary key, session_id text not null, section text not null, module_number integer not null,
      route text not null, time_limit_sec integer not null, time_remaining_sec integer not null,
      status text not null default 'in_progress', question_ids text not null default '[]',
      started_at text not null default (datetime('now')), submitted_at text)`,
    `create table if not exists test_responses (
      session_id text not null, module_id text not null, question_id text not null, answer text, is_correct integer,
      flagged integer not null default 0, eliminated_choices text not null default '[]', time_spent_sec integer not null default 0,
      answered_at text, primary key (module_id, question_id))`,
    `create table if not exists user_skill_mastery (
      user_id text not null, dimension_type text not null, dimension_key text not null, section text,
      attempts integer not null default 0, correct integer not null default 0, total_time_sec integer not null default 0,
      avg_time_sec real not null default 0, target_time_sec integer not null default 75, accuracy real not null default 0,
      mastery_score real not null default 0, pacing_flag text not null default 'on_pace',
      updated_at text not null default (datetime('now')), primary key (user_id, dimension_type, dimension_key))`,
    `create table if not exists mistake_queue (
      user_id text not null, question_id text not null, review_stage integer not null default 0, next_review_at text not null,
      last_result text, times_missed integer not null default 1, resolved integer not null default 0,
      updated_at text not null default (datetime('now')), primary key (user_id, question_id))`,
    `create table if not exists study_plan_items (
      id text primary key, user_id text not null, title text not null, reason text not null, filter text not null default '{}',
      priority integer not null default 1, status text not null default 'pending', created_at text not null default (datetime('now')))`,
    `create table if not exists practice_attempts (
      id text primary key, user_id text not null, question_id text not null, answer text, is_correct integer not null,
      time_spent_sec integer not null default 0, hints_used integer not null default 0, source text not null default 'practice',
      created_at text not null default (datetime('now')))`,
    `create table if not exists page_progress (
      user_id text not null, page text not null, state text not null default '{}', saved_at text not null default (datetime('now')),
      primary key (user_id, page))`
  ];
  for (const statement of extra) await env.DB.prepare(statement).run();
}
async function seedBank(env) {
  if (seeded) return;
  const count = await env.DB.prepare("select count(*) as n from questions where owner_id is null").first();
  if (Number(count?.n || 0) > 0) {
    seeded = true;
    return;
  }
  for (const q of bank_default) {
    await env.DB.prepare(
      `insert or ignore into questions (
        id, section, domain, skill, question_type_archetype, content_type, difficulty, format,
        passage_html, prompt_html, table_or_svg_data, correct_answer, overall_explanation, hints,
        james_lu_tip, target_time_sec, module_pool, source, owner_id
      ) values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'seed', null)`
    ).bind(
      q.id,
      q.section,
      q.domain,
      q.skill,
      q.question_type_archetype,
      q.content_type,
      q.difficulty,
      q.format,
      q.passage_html || null,
      q.prompt_html,
      q.table_or_svg_data || null,
      q.correct_answer,
      q.overall_explanation,
      JSON.stringify(q.hints || []),
      q.james_lu_tip || null,
      q.target_time_sec || 75,
      q.module_pool || "any"
    ).run();
    for (const choice of q.choices || []) {
      await env.DB.prepare(
        "insert or ignore into question_choices (question_id, label, content_html, explanation, is_correct) values (?, ?, ?, ?, ?)"
      ).bind(q.id, choice.label, choice.content_html, choice.explanation, choice.is_correct ? 1 : 0).run();
    }
  }
  seeded = true;
}
function publicUser(user) {
  return {
    id: user.id,
    display_name: user.display_name,
    daily_goal: user.daily_goal,
    current_streak: user.current_streak,
    longest_streak: user.longest_streak,
    diagnostic_completed: Boolean(user.diagnostic_completed),
    grade: user.grade,
    target_score: user.target_score,
    test_date: user.test_date,
    onboarding_completed: Boolean(user.onboarding_completed),
    onboarding_step: user.onboarding_step,
    progress_saved_at: user.progress_saved_at,
    khan_username: user.khan_username,
    google_connected: Boolean(user.google_connected)
  };
}
function cors(request, response) {
  const origin = request.headers.get("origin") || "";
  const headers = new Headers(response.headers);
  headers.set("cache-control", "private, no-store");
  if (originAllowed(origin, request)) {
    headers.set("access-control-allow-origin", origin);
    headers.set("vary", "Origin");
    headers.set("access-control-allow-headers", "authorization, content-type");
    headers.set("access-control-allow-methods", "GET, POST, PATCH, DELETE, OPTIONS");
  }
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}
function originAllowed(origin, request) {
  if (origin === ALLOWED_ORIGIN) return true;
  const host = new URL(request.url).hostname;
  if ((host === "localhost" || host === "127.0.0.1") && /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) {
    return true;
  }
  return false;
}
function json(data, status = 200, extra = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json", ...extra }
  });
}
function clientIp(request) {
  const forwarded = request.headers.get("cf-connecting-ip") || request.headers.get("x-forwarded-for") || "";
  return (forwarded.split(",")[0] || "unknown").trim().slice(0, 80);
}
function cleanText(value, max) {
  if (value == null) return null;
  const text = String(value).trim().slice(0, max);
  return text || null;
}
function parseWhen(value) {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}
async function sha256(value) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return toHex(new Uint8Array(digest));
}
function hex(bytes) {
  return toHex(crypto.getRandomValues(new Uint8Array(bytes)));
}
function toHex(bytes) {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}
function fromHex(hex2) {
  const out = new Uint8Array(hex2.length / 2);
  for (let i = 0; i < out.length; i++) out[i] = parseInt(hex2.slice(i * 2, i * 2 + 2), 16);
  return out;
}
var SCHEMA = `
create table if not exists users (
  id text primary key,
  token_hash text not null unique,
  display_name text not null default 'Student',
  phone text,
  grade text,
  target_score integer,
  test_date text,
  daily_goal integer not null default 20,
  current_streak integer not null default 0,
  longest_streak integer not null default 0,
  last_activity_date text,
  diagnostic_completed integer not null default 0,
  onboarding_completed integer not null default 0,
  onboarding_step integer not null default 0,
  progress_saved_at text,
  khan_username text,
  google_refresh_token text,
  google_connected integer not null default 0,
  created_at text not null default (datetime('now'))
);
create table if not exists questions (
  id text primary key,
  section text not null,
  domain text not null,
  skill text not null,
  question_type_archetype text not null,
  content_type text not null,
  difficulty text not null,
  format text not null,
  passage_html text,
  prompt_html text not null,
  table_or_svg_data text,
  correct_answer text not null,
  overall_explanation text not null,
  hints text not null default '[]',
  james_lu_tip text,
  target_time_sec integer not null default 75,
  module_pool text not null default 'any',
  source text not null default 'seed',
  owner_id text,
  import_key text,
  created_at text not null default (datetime('now'))
);
create table if not exists question_choices (
  question_id text not null,
  label text not null,
  content_html text not null,
  explanation text not null,
  is_correct integer not null default 0,
  primary key (question_id, label)
);
create table if not exists prior_scores (
  id text primary key,
  user_id text not null,
  exam_name text not null,
  score_label text not null,
  score_value text not null,
  taken_on text,
  created_at text not null default (datetime('now'))
);
create table if not exists khan_progress (
  user_id text not null,
  course_name text not null,
  mastery_percent integer not null default 0,
  source text not null default 'student',
  updated_at text not null default (datetime('now')),
  primary key (user_id, course_name)
);
create table if not exists study_blocks (
  id text primary key,
  user_id text not null,
  title text not null,
  starts_at text not null,
  ends_at text not null,
  deadline_at text,
  notes text,
  google_event_id text,
  created_at text not null default (datetime('now'))
);
create table if not exists oauth_states (
  state text primary key,
  user_id text not null,
  redirect_uri text not null,
  created_at text not null default (datetime('now'))
);
create table if not exists user_snapshots (
  user_id text primary key,
  state text not null,
  saved_at text not null default (datetime('now'))
);
create table if not exists rate_limit_events (
  id text primary key,
  bucket text not null,
  subject text not null,
  created_at text not null default (datetime('now'))
);
create table if not exists app_runtime_secrets (
  name text primary key,
  value text not null,
  created_at text not null default (datetime('now'))
);
`;
export {
  index_default as default
};
