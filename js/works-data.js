// 프로젝트 목록 — 새 프로젝트는 배열에 항목을 추가하세요.
// en/ko: 이름, info: 목록 설명 줄, cat: 필터 분류, img: 목록 썸네일
// subtitle: 상세 페이지 부제 줄, blocks: 상세 페이지 내용 순서
//   {type:"text", paras:[문단...]} / {type:"images", cols:1|3, imgs:[경로...]} / {type:"hr"}
//   {type:"embed", src:"embed/파일.html", title:"제목"}  ← 인터랙티브 HTML을 iframe으로 삽입
const WORKS = [
 {
  "en": "Hongcheon Memorial Park",
  "ko": "홍천 추모공원",
  "info": [
   "Hongcheon, Gangwondo"
  ],
  "cat": [
   "Culture"
  ],
  "img": "img/works/01-hongcheon-memorial-park.jpg",
  "seq": "617569",
  "subtitle": [
   "홍천 추모공원 및 수목장",
   "Hongcheon, Gangwondo"
  ],
  "blocks": [
   {
    "type": "text",
    "paras": [
     "The silence and peace provided by the forest create a perfect space for meditation in itself. In a life of suffering, the time of reflection through meditation becomes a time of healing—fully accepting the meaning of faith and hope, while washing away shame and wounds. Death encountered at the end of a repentant life is not an end, but the history and beginning of salvation that brings forth life. It is also a rest enjoyed by casting off both the tabernacle of the flesh and the burdens of the world.",
     "​",
     "Natural burials allow a person's physical body to become fertilizer for a tree, nurturing new life into vibrant green. This is embodied in the scripture, \"If a grain of wheat falls into the earth and dies, it bears much fruit.\" Through the Forest of Meditation, we experience how the deceased's fierce life and death remain as a salvation that brings life to those left behind. Wooridle Dongsan is a peaceful ecological park that provides comfort to its visitors. Through various facilities that make the most of the natural environment, it becomes a space of healing and experience that restores community and wishes for eternal rest. Nestled warmly at the foot of Maebongsan Mountain in Hongcheon, its value is enhanced as a unique place where visitors can fully feel the changes of time and seasons, and where nature, architecture, and people create harmony. Wooridle Dongsan—a place where people gather to find meaning in an area that understands the flow of the land and continues the interconnected relationships of spaces—will be remembered through meditation, rest, peace, and restoration."
    ]
   },
   {
    "type": "images",
    "cols": 1,
    "imgs": [
     "img/works/01-hongcheon-memorial-park/01.jpg"
    ]
   },
   {
    "type": "images",
    "cols": 3,
    "imgs": [
     "img/works/01-hongcheon-memorial-park/02.jpg",
     "img/works/01-hongcheon-memorial-park/03.jpg",
     "img/works/01-hongcheon-memorial-park/04.jpg"
    ]
   },
   {
    "type": "images",
    "cols": 3,
    "imgs": [
     "img/works/01-hongcheon-memorial-park/05.jpg",
     "img/works/01-hongcheon-memorial-park/06.jpg",
     "img/works/01-hongcheon-memorial-park/07.jpg"
    ]
   },
   {
    "type": "images",
    "cols": 3,
    "imgs": [
     "img/works/01-hongcheon-memorial-park/08.jpg",
     "img/works/01-hongcheon-memorial-park/09.jpg",
     "img/works/01-hongcheon-memorial-park/10.jpg"
    ]
   },
   {
    "type": "images",
    "cols": 3,
    "imgs": [
     "img/works/01-hongcheon-memorial-park/11.jpg",
     "img/works/01-hongcheon-memorial-park/12.jpg",
     "img/works/01-hongcheon-memorial-park/13.jpg"
    ]
   },
   {
    "type": "hr"
   }
  ]
 },
 {
  "en": "Unseo Community Welfare Center",
  "ko": "운서2동 행정복지센터",
  "info": [
   "Competition Winner",
   "Incheon, Korea"
  ],
  "cat": [
   "Government"
  ],
  "img": "img/works/02-unseo-community-welfare-center.png",
  "seq": "610590",
  "subtitle": [
   "운서2동 행정복지센터",
   "Competition Winner",
   "Jung-Gu, Incheon"
  ],
  "blocks": [
   {
    "type": "text",
    "paras": [
     "The Unseo 2-dong Community Welfare Center will be a welcoming space that serves as an “open living room for the city” where residents’ lives intersect and stay. It will create a grand pause in daily lives, attract and invite people to stay, and generate a vitality enriched by diversity. The flow of urban life moves quickly. Rather than chasing this speed, residents’ daily lives can lead to diverse encounters by slowing down and staying present. Urban streets connect to three-dimensional village roads, alleys emerge, and culminating in multiple public living rooms, a place where people can comfortably rest their minds is finally created. The Community Welfare Center should thus be a public facility experienced by residents as a place where life flows slowly and lingers.",
     "Roofs and eaves are traditional architectural elements that fully accommodate human activities without rigidly defining boundaries; they symbolize the sky and extend the space into the surrounding natural environment. Welcoming people warmly in a wide-open form, its interior and exterior seamlessly connect, naturally linking the city and the living room and expanding the space. The symbolism representing Yeongjong Sky City and its function as a public landmark creates distinct memories for residents, and once again, reminds them that a shared community is deeply integrated into their lives."
    ]
   },
   {
    "type": "images",
    "cols": 1,
    "imgs": [
     "img/works/02-unseo-community-welfare-center/01.png"
    ]
   },
   {
    "type": "images",
    "cols": 1,
    "imgs": [
     "img/works/02-unseo-community-welfare-center/02.png"
    ]
   },
   {
    "type": "images",
    "cols": 2,
    "imgs": [
     "img/works/02-unseo-community-welfare-center/03.png",
     "img/works/02-unseo-community-welfare-center/04.png"
    ]
   },
   {
    "type": "images",
    "cols": 2,
    "imgs": [
     "img/works/02-unseo-community-welfare-center/05.png",
     "img/works/02-unseo-community-welfare-center/06.png"
    ]
   },
   {
    "type": "images",
    "cols": 2,
    "imgs": [
     "img/works/02-unseo-community-welfare-center/07.png",
     "img/works/02-unseo-community-welfare-center/08.png"
    ]
   },
   {
    "type": "images",
    "cols": 4,
    "imgs": [
     "img/works/02-unseo-community-welfare-center/09.png",
     "img/works/02-unseo-community-welfare-center/10.png",
     "img/works/02-unseo-community-welfare-center/11.png",
     "img/works/02-unseo-community-welfare-center/12.png"
    ]
   },
   {
    "type": "hr"
   }
  ]
 },
 {
  "en": "Aiso Coffee Roasters & Factory",
  "ko": "아이소 사운드 용인",
  "info": [
   "Yongin, Korea"
  ],
  "cat": [
   "Commercial"
  ],
  "img": "img/works/03-aiso-coffee-roasters-and-factory.jpg",
  "seq": "461915",
  "subtitle": [
   "아이소 사운드 용인",
   "Completion",
   "Yanggi, Gyeonggi-Do"
  ],
  "blocks": [
   {
    "type": "text",
    "paras": [
     "Euni (隱里) means ‘hidden village’. The road to the cafe is the road to a hidden village. Since a cafe is a commercial facility, the biggest goal may be to attract many people. However, the client focused on coffee more than anything else. Specialty coffee. This place was intended to become a place where people looking for the taste of coffee consistently visit. In order to achieve high ideals and spatial expectations for coffee, it was necessary to separate the site from the surrounding visual environment. A cafe in a hidden village. Hidden means that the object must not be recognized. However, figurative architecture, where hiding is the theme, expresses that hiding blatantly. I hope that making people aware of ‘hiddenness’ will be a unique experience for those who visit this land."
    ]
   },
   {
    "type": "hr"
   },
   {
    "type": "images",
    "cols": 5,
    "imgs": [
     "img/works/03-aiso-coffee-roasters-and-factory/01.jpg",
     "img/works/03-aiso-coffee-roasters-and-factory/02.jpg",
     "img/works/03-aiso-coffee-roasters-and-factory/03.jpg",
     "img/works/03-aiso-coffee-roasters-and-factory/04.jpg",
     "img/works/03-aiso-coffee-roasters-and-factory/05.jpg"
    ]
   },
   {
    "type": "images",
    "cols": 4,
    "imgs": [
     "img/works/03-aiso-coffee-roasters-and-factory/06.jpg",
     "img/works/03-aiso-coffee-roasters-and-factory/07.jpg",
     "img/works/03-aiso-coffee-roasters-and-factory/08.jpg",
     "img/works/03-aiso-coffee-roasters-and-factory/09.jpg"
    ]
   },
   {
    "type": "hr"
   }
  ]
 },
 {
  "en": "E2S Headquarters",
  "ko": "",
  "info": [
   "Seoul, South Korea"
  ],
  "cat": [
   "Office"
  ],
  "img": "img/works/04-e2s-headquarters.jpg",
  "seq": "257970",
  "subtitle": [],
  "blocks": [
   {
    "type": "text",
    "paras": [
     "Block 4-2, a self-sufficient facility site, is located in the center of Godeok Biz Valley playing a central role along with the public facilities in Block 3. Godeok Biz Valley, which aims to be a self-sufficient city, requires the role of an urban core that performs a centripetal function in representing the character and direction of the city. In order to meet the mid- to long-term vision, simple public contributions are made and have more symbolism, it can add substantial value to local residents and the industrial ecosystem."
    ]
   },
   {
    "type": "images",
    "cols": 1,
    "imgs": [
     "img/works/04-e2s-headquarters/01.jpg"
    ]
   },
   {
    "type": "images",
    "cols": 2,
    "imgs": [
     "img/works/04-e2s-headquarters/02.jpg",
     "img/works/04-e2s-headquarters/03.jpg"
    ]
   },
   {
    "type": "hr"
   }
  ]
 },
 {
  "en": "Pangyo Motrex R&D",
  "ko": "판교 모트렉스 R&D",
  "info": [
   "Sungnam, Korea"
  ],
  "cat": [
   "Office"
  ],
  "img": "img/works/05-pangyo-motrex-randd.jpg",
  "seq": "566043",
  "subtitle": [
   "판교 모트렉스 R&D",
   "Sungnam, Korea"
  ],
  "blocks": [
   {
    "type": "text",
    "paras": [
     "Block 4-2, which is targeted at global companies, is located at the center connecting Zones 1 and 2 of Pangyo 2nd Techno Valley, and furthermore, as the center of the expansion axis of the 3rd Techno Valley, it holds important value as an R&D open platform for expansion toward future automobiles together with venture companies along with many public enterprise support facilities. With Motrex's headquarters located in Pangyo as the pivot, it will develop a mid- to long-term vision that matches the direction of Pangyo Techno Valley into a physical environment called 'Connected & Experienced' to complete the X2V research ecosystem."
    ]
   },
   {
    "type": "images",
    "cols": 1,
    "imgs": [
     "img/works/05-pangyo-motrex-randd/01.jpg",
     "img/works/05-pangyo-motrex-randd/02.jpg"
    ]
   },
   {
    "type": "images",
    "cols": 2,
    "imgs": [
     "img/works/05-pangyo-motrex-randd/03.png",
     "img/works/05-pangyo-motrex-randd/04.png",
     "img/works/05-pangyo-motrex-randd/05.png",
     "img/works/05-pangyo-motrex-randd/06.png",
     "img/works/05-pangyo-motrex-randd/07.png",
     "img/works/05-pangyo-motrex-randd/08.png"
    ]
   },
   {
    "type": "hr"
   }
  ]
 },
 {
  "en": "Sangseng Madang",
  "ko": "",
  "info": [
   "Competition Winner"
  ],
  "cat": [
   "Government"
  ],
  "img": "img/works/06-sangseng-madang.jpg",
  "seq": "338845",
  "subtitle": [],
  "blocks": [
   {
    "type": "text",
    "paras": [
     "The three beautiful rivers that converge into the Mangyeong River create green paths, wind paths, and water paths throughout the city in Jeonju, providing a rich urban landscape in harmony with nature. Among them, Samcheon, whose name comes from the three rivers that flow in the westernmost part, gently curves and wraps the land warmly. The scenery of the land and Samcheoncheon River seen from the white heron park on a small hill clearly explains why the white herons settle here and live together with people.In this place where people and nature respect and help each other, we provide a place of sharing and happiness that embodies the value of 'coexistence' and realizes that value in everyday life. The 'Coexistence Factory', which will become a symbol of the symbiotic community in Hyocheon Village, becomes a place for exchange and communication where residents create themselves by sharing various aspects of life and expanding relationships through constantly overlapping spaces."
    ]
   },
   {
    "type": "hr"
   },
   {
    "type": "images",
    "cols": 1,
    "imgs": [
     "img/works/06-sangseng-madang/01.jpg"
    ]
   },
   {
    "type": "images",
    "cols": 2,
    "imgs": [
     "img/works/06-sangseng-madang/02.jpg",
     "img/works/06-sangseng-madang/03.jpg"
    ]
   },
   {
    "type": "images",
    "cols": 2,
    "imgs": [
     "img/works/06-sangseng-madang/04.jpg",
     "img/works/06-sangseng-madang/05.jpg"
    ]
   },
   {
    "type": "hr"
   }
  ]
 },
 {
  "en": "The 3D Park City",
  "ko": "3기신도시 입체공원도시",
  "info": [
   "In Progress / Research with Cheongjoo Univ."
  ],
  "cat": [
   "Urban Design"
  ],
  "img": "img/works/07-the-3d-park-city.jpg",
  "seq": "532051",
  "subtitle": [
   "3기신도시 입체공원도시",
   "In Progress",
   "Research with Cheongjoo Univ."
  ],
  "blocks": [
   {
    "type": "text",
    "paras": [
     "As demand for the 'three-dimensional park city', a future urban space that efficiently utilizes limited space through high-density complex development of urban space, we derive improvement measures through integrated analysis for the effective introduction of the three-dimensional park city and present landscaping guidelines that apply the concept to 3rd New City's business districts."
    ]
   },
   {
    "type": "images",
    "cols": 1,
    "imgs": [
     "img/works/07-the-3d-park-city/01.jpg"
    ]
   },
   {
    "type": "images",
    "cols": 2,
    "imgs": [
     "img/works/07-the-3d-park-city/02.jpg",
     "img/works/07-the-3d-park-city/03.jpg"
    ]
   },
   {
    "type": "images",
    "cols": 2,
    "imgs": [
     "img/works/07-the-3d-park-city/04.jpg",
     "img/works/07-the-3d-park-city/05.jpg"
    ]
   },
   {
    "type": "hr"
   }
  ]
 },
 {
  "en": "Yeosu Children's Library",
  "ko": "",
  "info": [
   "Yeosu, South Korea"
  ],
  "cat": [
   "Government"
  ],
  "img": "img/works/08-yeosu-children-s-library.jpg",
  "seq": "371432",
  "subtitle": [],
  "blocks": [
   {
    "type": "text",
    "paras": [
     "From infants who explore the world with all their senses to children who expand their world through independent thinking, children's libraries must design customized experiences at each stage to provide children with enjoyable, informative, meaningful and happy times. As children's meaningful time accumulates at the Yeosu City Children's Library, the library will become the third place for children to think, like an embrace of affection that children always want to go to and stay in.",
     "Yeosu City Children's Dream Library is a value experience where children can touch and create the texture of their dreams and enjoy joyful and happy emotions through a three-dimensional experience that connects 'books and children, books and space, and books and nature' beyond just a space to read books."
    ]
   },
   {
    "type": "hr"
   },
   {
    "type": "images",
    "cols": 1,
    "imgs": [
     "img/works/08-yeosu-children-s-library/01.jpg"
    ]
   },
   {
    "type": "images",
    "cols": 3,
    "imgs": [
     "img/works/08-yeosu-children-s-library/02.jpg",
     "img/works/08-yeosu-children-s-library/03.jpg",
     "img/works/08-yeosu-children-s-library/04.jpg"
    ]
   },
   {
    "type": "images",
    "cols": 4,
    "imgs": [
     "img/works/08-yeosu-children-s-library/05.jpg",
     "img/works/08-yeosu-children-s-library/06.jpg",
     "img/works/08-yeosu-children-s-library/07.jpg",
     "img/works/08-yeosu-children-s-library/08.jpg"
    ]
   },
   {
    "type": "images",
    "cols": 1,
    "imgs": [
     "img/works/08-yeosu-children-s-library/09.jpg"
    ]
   },
   {
    "type": "hr"
   }
  ]
 },
 {
  "en": "Chungnam Righteous Army Memorial Hall",
  "ko": "충남 의병기념관",
  "info": [
   "Yesan-gun, Korea"
  ],
  "cat": [
   "Culture"
  ],
  "img": "img/works/09-chungnam-righteous-army-memorial-hall.png",
  "seq": "603339",
  "subtitle": [
   "충남 의병기념관",
   "Yesan-gun, Chungcheongnam-do"
  ],
  "blocks": [
   {
    "type": "text",
    "paras": [
     "Chungcheongnam-do, a pivotal center for the anti-Japanese Righteous Army movement, is South Korea’s 'Land of Loyalty and Righteousness.' Having produced a multitude of independence activists—such as Yu Gwan-sun, Kim Chwa-chin, and Han Yong-un—the region holds profound historical and cultural symbolism.",
     "Within this regional and historical context, the Chungnam Righteous Army Memorial and Patriots Hall function as symbolic spaces of remembrance, encapsulating the spirit of the Righteous Army and the history of independence struggles. Moving beyond the traditional archival role of simply storing and displaying artifacts, these institutions serve as 'Memory Complexes' that spatially reproduce social issues, regional identity, and historical memory. Transcending fragmented records or data, they allow visitors to gain a comprehensive view of the entire history of the Righteous Army, offering an active experience of 'coexisting memory' through immersive engagement.\""
    ]
   },
   {
    "type": "images",
    "cols": 1,
    "imgs": [
     "img/works/09-chungnam-righteous-army-memorial-hall/01.png"
    ]
   },
   {
    "type": "images",
    "cols": 1,
    "imgs": [
     "img/works/09-chungnam-righteous-army-memorial-hall/02.png"
    ]
   },
   {
    "type": "images",
    "cols": 2,
    "imgs": [
     "img/works/09-chungnam-righteous-army-memorial-hall/03.png",
     "img/works/09-chungnam-righteous-army-memorial-hall/04.png"
    ]
   },
   {
    "type": "images",
    "cols": 2,
    "imgs": [
     "img/works/09-chungnam-righteous-army-memorial-hall/05.png",
     "img/works/09-chungnam-righteous-army-memorial-hall/06.png"
    ]
   },
   {
    "type": "images",
    "cols": 1,
    "imgs": [
     "img/works/09-chungnam-righteous-army-memorial-hall/07.jpg"
    ]
   },
   {
    "type": "hr"
   }
  ]
 },
 {
  "en": "Magok Senior Welfare Center",
  "ko": "마곡 노인종합복지관",
  "info": [
   "Under Construction / Seoul, Korea"
  ],
  "cat": [
   "Government"
  ],
  "img": "img/works/10-magok-senior-welfare-center.jpg",
  "seq": "461919",
  "subtitle": [
   "마곡 노인종합복지관",
   "​Under Construction",
   "Seoul, Korea"
  ],
  "blocks": [
   {
    "type": "text",
    "paras": [
     "Concerns about what kind of life to enjoy after retirement are not just for some classes, but are the ultimate goal for all of us. In a life of empathy between generations and communication with neighbors, we find small happiness and the joy of looking forward to tomorrow, which is an important goal of senior welfare facilities and a public value that everyone can enjoy together. The Magok Senior Welfare Center, planned by Gangseo-gu, is a public facility to be built on a spacious site in Magongnaru Neighborhood Park. The antique feel of the brick architecture will warmly reflect on the meaning and value of past life, and will be remembered as a comfortable resting place and a natural place for sharing."
    ]
   },
   {
    "type": "images",
    "cols": 3,
    "imgs": [
     "img/works/10-magok-senior-welfare-center/01.jpg",
     "img/works/10-magok-senior-welfare-center/02.jpg",
     "img/works/10-magok-senior-welfare-center/03.jpg",
     "img/works/10-magok-senior-welfare-center/04.jpg"
    ]
   },
   {
    "type": "hr"
   }
  ]
 },
 {
  "en": "Hwaseong Urban Corporation",
  "ko": "화성도시공사 사옥",
  "info": [
   "Gyeonggi, Korea"
  ],
  "cat": [
   "Government"
  ],
  "img": "img/works/11-hwaseong-urban-corporation.jpg",
  "seq": "601579",
  "subtitle": [
   "화성도시공사 사옥",
   "Hwaseong, Gyeonggi-Do"
  ],
  "blocks": [
   {
    "type": "images",
    "cols": 1,
    "imgs": [
     "img/works/11-hwaseong-urban-corporation/01.jpg"
    ]
   },
   {
    "type": "images",
    "cols": 1,
    "imgs": [
     "img/works/11-hwaseong-urban-corporation/02.jpg"
    ]
   },
   {
    "type": "images",
    "cols": 1,
    "imgs": [
     "img/works/11-hwaseong-urban-corporation/03.jpg"
    ]
   },
   {
    "type": "images",
    "cols": 1,
    "imgs": [
     "img/works/11-hwaseong-urban-corporation/04.jpg"
    ]
   },
   {
    "type": "hr"
   }
  ]
 },
 {
  "en": "Ajou Dormitory",
  "ko": "아주대학교 기숙사",
  "info": [
   "Competition Award / Suwon, Korea"
  ],
  "cat": [
   "Education"
  ],
  "img": "img/works/12-ajou-dormitory.jpg",
  "seq": "566039",
  "subtitle": [
   "아주대학교 기숙사",
   "Suwon, Korea",
   "Competition Award",
   "​"
  ],
  "blocks": [
   {
    "type": "text",
    "paras": [
     "A landscape is a perspective that looks at the flow of time and the changes in space without objectifying the subject. Ajou Univesity dormitory where young talents gather to share a part of their lives and create better memories should be a beautiful shared residential landscape. The meaning that can be gained through a dormitory is to feel another small community living in the same space while sharing the yard of the student village. There are young people who live with dreams, and it is happiness to realize that dream in reality and enjoy it together."
    ]
   },
   {
    "type": "images",
    "cols": 2,
    "imgs": [
     "img/works/12-ajou-dormitory/01.jpg",
     "img/works/12-ajou-dormitory/02.jpg",
     "img/works/12-ajou-dormitory/03.jpg",
     "img/works/12-ajou-dormitory/04.jpg"
    ]
   },
   {
    "type": "hr"
   }
  ]
 },
 {
  "en": "Pocheon Charnel House",
  "ko": "포천시 봉안당",
  "info": [
   "In Progress / Pocheon, Korea"
  ],
  "cat": [
   "Culture"
  ],
  "img": "img/works/13-pocheon-charnel-house.jpg",
  "seq": "445346",
  "subtitle": [
   "포천시 봉안당",
   "Pocheon, Korea"
  ],
  "blocks": [
   {
    "type": "hr"
   },
   {
    "type": "images",
    "cols": 1,
    "imgs": [
     "img/works/13-pocheon-charnel-house/01.jpg"
    ]
   },
   {
    "type": "images",
    "cols": 2,
    "imgs": [
     "img/works/13-pocheon-charnel-house/02.jpg",
     "img/works/13-pocheon-charnel-house/03.jpg",
     "img/works/13-pocheon-charnel-house/04.jpg",
     "img/works/13-pocheon-charnel-house/05.jpg"
    ]
   },
   {
    "type": "hr"
   }
  ]
 },
 {
  "en": "Yangju Charnel House",
  "ko": "양주시 봉안당",
  "info": [
   "In Progress / Yangju, Korea"
  ],
  "cat": [
   "Culture"
  ],
  "img": "img/works/14-yangju-charnel-house.jpg",
  "seq": "519395",
  "subtitle": [],
  "blocks": [
   {
    "type": "images",
    "cols": 1,
    "imgs": [
     "img/works/14-yangju-charnel-house/01.jpg"
    ]
   },
   {
    "type": "images",
    "cols": 1,
    "imgs": [
     "img/works/14-yangju-charnel-house/02.jpg"
    ]
   },
   {
    "type": "images",
    "cols": 2,
    "imgs": [
     "img/works/14-yangju-charnel-house/03.jpg",
     "img/works/14-yangju-charnel-house/04.jpg"
    ]
   },
   {
    "type": "images",
    "cols": 1,
    "imgs": [
     "img/works/14-yangju-charnel-house/05.jpg"
    ]
   },
   {
    "type": "hr"
   }
  ]
 },
 {
  "en": "Paju Bandabi Gymnasium",
  "ko": "",
  "info": [
   "Paju, South Korea"
  ],
  "cat": [
   "Culture"
  ],
  "img": "img/works/15-paju-bandabi-gymnasium.jpg",
  "seq": "421741",
  "subtitle": [
   "Paju, South Korea"
  ],
  "blocks": [
   {
    "type": "text",
    "paras": [
     "Bandabi Sports Center, which will become a symbol of a local community enjoyed by both disabled and non-disabled people against the backdrop of Paju's agricultural plains, will become a comfortable and friendly place for citizens as much as the idyllic atmosphere of the land. The gently curved architecture resembles the surrounding nature, naturally attracting the flow of people, and talking about the value of connection between the city and nature, the region and Paju, and people."
    ]
   },
   {
    "type": "hr"
   },
   {
    "type": "images",
    "cols": 1,
    "imgs": [
     "img/works/15-paju-bandabi-gymnasium/01.jpg"
    ]
   },
   {
    "type": "images",
    "cols": 2,
    "imgs": [
     "img/works/15-paju-bandabi-gymnasium/02.jpg",
     "img/works/15-paju-bandabi-gymnasium/03.jpg",
     "img/works/15-paju-bandabi-gymnasium/04.jpg",
     "img/works/15-paju-bandabi-gymnasium/05.jpg"
    ]
   },
   {
    "type": "hr"
   }
  ]
 },
 {
  "en": "Hojeo Community Service Center",
  "ko": "호저면 행정복지센터",
  "info": [
   "Competition Winner / Wonju, Korea"
  ],
  "cat": [
   "Government"
  ],
  "img": "img/works/16-hojeo-community-service-center.png",
  "seq": "519973",
  "subtitle": [
   "호저면 행정복지센터 & 주민자치센터",
   "Competition Winner",
   "Wonju, Korea"
  ],
  "blocks": [
   {
    "type": "text",
    "paras": [
     "​This village, named Jusan-ri because the shape of the mountain resembles a bead, is a quiet town with beautiful scenery with the Wonjucheon River flowing to the south. The land where the pine trees suddenly flowed in has long been recognized as the largest public landmark by the villagers and has become a place of sharing. A symbolic village pavilion(jungga) is provided here in contact with nature to create a community space in Hojeomyeon."
    ]
   },
   {
    "type": "images",
    "cols": 1,
    "imgs": [
     "img/works/16-hojeo-community-service-center/01.jpg"
    ]
   },
   {
    "type": "images",
    "cols": 2,
    "imgs": [
     "img/works/16-hojeo-community-service-center/02.jpg",
     "img/works/16-hojeo-community-service-center/03.jpg"
    ]
   },
   {
    "type": "images",
    "cols": 1,
    "imgs": [
     "img/works/16-hojeo-community-service-center/04.jpg"
    ]
   },
   {
    "type": "images",
    "cols": 1,
    "imgs": [
     "img/works/16-hojeo-community-service-center/05.jpg"
    ]
   },
   {
    "type": "hr"
   }
  ]
 },
 {
  "en": "Gaebong Youth Housing",
  "ko": "개봉 역세권 청년주택",
  "info": [
   "In Progress / Seoul, Korea"
  ],
  "cat": [
   "Residential"
  ],
  "img": "img/works/17-gaebong-youth-housing.png",
  "seq": "502355",
  "subtitle": [],
  "blocks": [
   {
    "type": "text",
    "paras": [
     "It is located close to Gaebong Station on Subway Line 1 making commuting to Seoul and Gyeonggi area easy, it is very convenient for the Youth Housing. It is planned in consideration of connectivity with large commercial facilities, the library's public facilities, the cultural complex, performance and sports, and Anyangcheon Stream."
    ]
   },
   {
    "type": "hr"
   },
   {
    "type": "images",
    "cols": 1,
    "imgs": [
     "img/works/17-gaebong-youth-housing/01.png"
    ]
   },
   {
    "type": "embed",
    "src": "embed/plan-walk-29b.html",
    "title": "도면산책 · 29㎡B 단위세대"
   },
   {
    "type": "hr"
   }
  ]
 },
 {
  "en": "Junghwa Officetel",
  "ko": "중화동 오피스텔",
  "info": [
   "In Progress / Seoul, Korea"
  ],
  "cat": [
   "Residential"
  ],
  "img": "img/works/18-junghwa-officetel.png",
  "seq": "532024",
  "subtitle": [
   "중화동 오피스텔",
   "Seoul, Korea",
   "In Progress"
  ],
  "blocks": [
   {
    "type": "text",
    "paras": [
     "The site is easily accessible from Seoul/Gyeonggi Province via the Gyeongui-Jungang Line and Lines 1 and 7, and is adjacent to cultural and convenient facilities, Jungnangcheon Stream, and a sports park. It is also adjacent to many universities, so it is expected to attract a lot of demand from young people."
    ]
   },
   {
    "type": "images",
    "cols": 1,
    "imgs": [
     "img/works/18-junghwa-officetel/01.png"
    ]
   },
   {
    "type": "hr"
   }
  ]
 },
 {
  "en": "Guro Officetel",
  "ko": "구로동 오피스텔",
  "info": [
   "In Progress / Seoul, Korea"
  ],
  "cat": [
   "Residential"
  ],
  "img": "img/works/19-guro-officetel.png",
  "seq": "610652",
  "subtitle": [
   "텍스트를 입력해 주세요."
  ],
  "blocks": [
   {
    "type": "images",
    "cols": 1,
    "imgs": [
     "img/works/19-guro-officetel/01.png"
    ]
   },
   {
    "type": "hr"
   }
  ]
 },
 {
  "en": "Majeon Officetel",
  "ko": "마전동 오피스텔",
  "info": [
   "In Progress / Incheon, Korea"
  ],
  "cat": [
   "Residential"
  ],
  "img": "img/works/20-majeon-officetel.png",
  "seq": "610653",
  "subtitle": [
   "텍스트를 입력해 주세요."
  ],
  "blocks": [
   {
    "type": "images",
    "cols": 1,
    "imgs": [
     "img/works/20-majeon-officetel/01.png"
    ]
   },
   {
    "type": "hr"
   }
  ]
 },
 {
  "en": "Junghwa Residential",
  "ko": "중화동 오피스텔",
  "info": [
   "In Progress / Seoul, Korea"
  ],
  "cat": [
   "Residential"
  ],
  "img": "img/works/21-junghwa-residential.png",
  "seq": "610657",
  "subtitle": [
   "텍스트를 입력해 주세요."
  ],
  "blocks": [
   {
    "type": "images",
    "cols": 1,
    "imgs": [
     "img/works/21-junghwa-residential/01.png"
    ]
   },
   {
    "type": "hr"
   }
  ]
 },
 {
  "en": "Sungnam Officetel",
  "ko": "성남동 오피스텔",
  "info": [
   "In Progress /Yongin, Korea"
  ],
  "cat": [
   "Residential"
  ],
  "img": "img/works/22-sungnam-officetel.png",
  "seq": "610654",
  "subtitle": [
   "텍스트를 입력해 주세요."
  ],
  "blocks": [
   {
    "type": "images",
    "cols": 1,
    "imgs": [
     "img/works/22-sungnam-officetel/01.png"
    ]
   },
   {
    "type": "hr"
   }
  ]
 },
 {
  "en": "Suji Residential",
  "ko": "수지 공동주택",
  "info": [
   "In Progress / Yongin, Korea"
  ],
  "cat": [
   "Residential"
  ],
  "img": "img/works/23-suji-residential.png",
  "seq": "532025",
  "subtitle": [
   "수지 공동주택 I",
   "Yongin, Korea",
   "In Progress"
  ],
  "blocks": [
   {
    "type": "text",
    "paras": [
     "The site is expected to be in high demand among young people as it is easy to commute to and from Seoul/Gyeonggi Province using the Suin Bundang Line and Shinbundang Line, and is adjacent to a sports park, a sports complex, and Poeun Art Hall."
    ]
   },
   {
    "type": "images",
    "cols": 1,
    "imgs": [
     "img/works/23-suji-residential/01.png"
    ]
   },
   {
    "type": "hr"
   }
  ]
 },
 {
  "en": "Samjeon Officetel",
  "ko": "삼전동 오피스텔",
  "info": [
   "In Progress / Seoul, Korea"
  ],
  "cat": [
   "Residential"
  ],
  "img": "img/works/24-samjeon-officetel.png",
  "seq": "610656",
  "subtitle": [
   "텍스트를 입력해 주세요."
  ],
  "blocks": [
   {
    "type": "images",
    "cols": 1,
    "imgs": [
     "img/works/24-samjeon-officetel/01.png"
    ]
   },
   {
    "type": "hr"
   }
  ]
 },
 {
  "en": "Seongbok Residential",
  "ko": "성북동 오피스텔",
  "info": [
   "In Progress / Youngin, Korea"
  ],
  "cat": [
   "Residential"
  ],
  "img": "img/works/25-seongbok-residential.png",
  "seq": "610655",
  "subtitle": [
   "텍스트를 입력해 주세요."
  ],
  "blocks": [
   {
    "type": "images",
    "cols": 1,
    "imgs": [
     "img/works/25-seongbok-residential/01.png"
    ]
   },
   {
    "type": "hr"
   }
  ]
 },
 {
  "en": "Sungnam Officetel",
  "ko": "성남동 오피스텔",
  "info": [
   "In Progress / Sungnam, Korea"
  ],
  "cat": [
   "Residential"
  ],
  "img": "img/works/26-sungnam-officetel.png",
  "seq": "532027",
  "subtitle": [
   "성남 오피스텔 I",
   "Sungnam, Korea",
   "In Progress"
  ],
  "blocks": [
   {
    "type": "images",
    "cols": 1,
    "imgs": [
     "img/works/26-sungnam-officetel/01.png"
    ]
   },
   {
    "type": "hr"
   }
  ]
 },
 {
  "en": "Gyeonggi Representative Library",
  "ko": "",
  "info": [
   "Suwon, South Korea",
   "(courtesy of Haeahn)"
  ],
  "cat": [
   "Culture"
  ],
  "img": "img/works/27-gyeonggi-representative-library.jpg",
  "seq": "258133",
  "subtitle": [],
  "blocks": [
   {
    "type": "text",
    "paras": [
     "Gyeonggi representative library is an organic space. Modern libraries go beyond the function of collection to become public spaces that play a role of connection. Through continuous experiences created by weaving programs into a single movement overlapping spaces, the library is reborn as a public that provides a complex cultural behavior.",
     "The master plan for Gyeonggi Convergence Town has a complex and overlapping circular vocabulary created by the surrounding buildings, including the Gyeonggi Provincial Office. Spiral mass completes the master plan by harmonizing with these concepts and emphasizing exchange."
    ]
   },
   {
    "type": "images",
    "cols": 2,
    "imgs": [
     "img/works/27-gyeonggi-representative-library/01.jpg",
     "img/works/27-gyeonggi-representative-library/02.jpg"
    ]
   },
   {
    "type": "images",
    "cols": 2,
    "imgs": [
     "img/works/27-gyeonggi-representative-library/03.jpg",
     "img/works/27-gyeonggi-representative-library/04.jpg"
    ]
   },
   {
    "type": "hr"
   }
  ]
 },
 {
  "en": "National Aviation Museum",
  "ko": "",
  "info": [
   "Kimpo, South Korea",
   "(courtesy of Haeahn)"
  ],
  "cat": [
   "Culture"
  ],
  "img": "img/works/28-national-aviation-museum.jpg",
  "seq": "257943",
  "subtitle": [],
  "blocks": [
   {
    "type": "images",
    "cols": 1,
    "imgs": [
     "img/works/28-national-aviation-museum/01.jpg"
    ]
   },
   {
    "type": "hr"
   }
  ]
 },
 {
  "en": "Sejong Research Cluster Center",
  "ko": "",
  "info": [
   "Sejong City, South Korea",
   "(courtesy of Haeahn)"
  ],
  "cat": [
   "Government"
  ],
  "img": "img/works/29-sejong-research-cluster-center.jpg",
  "seq": "257930",
  "subtitle": [],
  "blocks": [
   {
    "type": "images",
    "cols": 1,
    "imgs": [
     "img/works/29-sejong-research-cluster-center/01.jpg"
    ]
   },
   {
    "type": "hr"
   }
  ]
 },
 {
  "en": "Cheonahn Mixed-Used",
  "ko": "",
  "info": [
   "Cheonahn, South Korea"
  ],
  "cat": [
   "Residential"
  ],
  "img": "img/works/30-cheonahn-mixed-used.jpg",
  "seq": "284244",
  "subtitle": [],
  "blocks": [
   {
    "type": "hr"
   },
   {
    "type": "images",
    "cols": 2,
    "imgs": [
     "img/works/30-cheonahn-mixed-used/01.jpg",
     "img/works/30-cheonahn-mixed-used/02.jpg"
    ]
   },
   {
    "type": "images",
    "cols": 2,
    "imgs": [
     "img/works/30-cheonahn-mixed-used/03.jpg",
     "img/works/30-cheonahn-mixed-used/04.jpg"
    ]
   },
   {
    "type": "images",
    "cols": 2,
    "imgs": [
     "img/works/30-cheonahn-mixed-used/05.jpg",
     "img/works/30-cheonahn-mixed-used/06.jpg"
    ]
   },
   {
    "type": "hr"
   }
  ]
 },
 {
  "en": "Jeongeup Cultural Heritage Center",
  "ko": "",
  "info": [
   "Competition Award"
  ],
  "cat": [
   "Culture"
  ],
  "img": "img/works/31-jeongeup-cultural-heritage-center.jpg",
  "seq": "371431",
  "subtitle": [],
  "blocks": [
   {
    "type": "hr"
   },
   {
    "type": "images",
    "cols": 1,
    "imgs": [
     "img/works/31-jeongeup-cultural-heritage-center/01.jpg"
    ]
   },
   {
    "type": "hr"
   }
  ]
 },
 {
  "en": "Daegu Water Quality Research Institute",
  "ko": "",
  "info": [
   "Competition Award"
  ],
  "cat": [
   "Government"
  ],
  "img": "img/works/32-daegu-water-quality-research-institute.jpg",
  "seq": "421738",
  "subtitle": [],
  "blocks": [
   {
    "type": "hr"
   },
   {
    "type": "images",
    "cols": 1,
    "imgs": [
     "img/works/32-daegu-water-quality-research-institute/01.jpg"
    ]
   },
   {
    "type": "images",
    "cols": 3,
    "imgs": [
     "img/works/32-daegu-water-quality-research-institute/02.jpg",
     "img/works/32-daegu-water-quality-research-institute/03.jpg",
     "img/works/32-daegu-water-quality-research-institute/04.jpg",
     "img/works/32-daegu-water-quality-research-institute/05.jpg",
     "img/works/32-daegu-water-quality-research-institute/06.jpg",
     "img/works/32-daegu-water-quality-research-institute/07.jpg"
    ]
   },
   {
    "type": "hr"
   }
  ]
 },
 {
  "en": "Junggok Community",
  "ko": "중곡동 복합커뮤니티",
  "info": [
   "Seoul, Korea"
  ],
  "cat": [
   "Government"
  ],
  "img": "img/works/33-junggok-community.jpg",
  "seq": "566032",
  "subtitle": [
   "중곡동 공영주차장 복합개발",
   "Seoul, South Korea"
  ],
  "blocks": [
   {
    "type": "text",
    "paras": [
     "Junggok-dong, which is densely packed with buildings less than 4 stories tall, has been in its current state for a long time without any opportunity for urban environmental improvement. Although it is located between the powerful natural elements of Yongmasan and Jungnangcheon, the city lacks space for people. This city should be a community city centered on the way residents settle down and live, and every alley should become a place of memories rich in stories. The site of this facility should be an urban space that connects the two urban axes and the center of Junggok-dong, and should become a place of space that people can easily remember and visit."
    ]
   },
   {
    "type": "images",
    "cols": 1,
    "imgs": [
     "img/works/33-junggok-community/01.jpg",
     "img/works/33-junggok-community/02.jpg",
     "img/works/33-junggok-community/03.jpg",
     "img/works/33-junggok-community/04.jpg"
    ]
   },
   {
    "type": "hr"
   }
  ]
 },
 {
  "en": "Korea Research Institute of Chemical Technology",
  "ko": "",
  "info": [
   "Competition Winner"
  ],
  "cat": [
   "Government"
  ],
  "img": "img/works/34-korea-research-institute-of-chemical-technology.jpg",
  "seq": "421740",
  "subtitle": [],
  "blocks": [
   {
    "type": "hr"
   },
   {
    "type": "images",
    "cols": 1,
    "imgs": [
     "img/works/34-korea-research-institute-of-chemical-technology/01.jpg"
    ]
   },
   {
    "type": "hr"
   }
  ]
 },
 {
  "en": "Jeju Autonomy Support Center",
  "ko": "",
  "info": [
   "Jeju Island, South Korea"
  ],
  "cat": [
   "Government"
  ],
  "img": "img/works/35-jeju-autonomy-support-center.jpg",
  "seq": "445343",
  "subtitle": [],
  "blocks": [
   {
    "type": "hr"
   },
   {
    "type": "images",
    "cols": 1,
    "imgs": [
     "img/works/35-jeju-autonomy-support-center/01.jpg"
    ]
   },
   {
    "type": "images",
    "cols": 2,
    "imgs": [
     "img/works/35-jeju-autonomy-support-center/02.jpg",
     "img/works/35-jeju-autonomy-support-center/03.jpg",
     "img/works/35-jeju-autonomy-support-center/04.jpg",
     "img/works/35-jeju-autonomy-support-center/05.jpg"
    ]
   },
   {
    "type": "hr"
   }
  ]
 },
 {
  "en": "Namhae FC Clubhouse",
  "ko": "",
  "info": [
   "Competition Award"
  ],
  "cat": [
   "Education",
   ",",
   "Government"
  ],
  "img": "img/works/36-namhae-fc-clubhouse.jpg",
  "seq": "445344",
  "subtitle": [],
  "blocks": [
   {
    "type": "hr"
   },
   {
    "type": "images",
    "cols": 1,
    "imgs": [
     "img/works/36-namhae-fc-clubhouse/01.jpg"
    ]
   },
   {
    "type": "hr"
   }
  ]
 },
 {
  "en": "Doksan Youth House",
  "ko": "독산동 청년주택",
  "info": [
   "In Progress / Seoul, Korea"
  ],
  "cat": [
   "Residential"
  ],
  "img": "img/works/37-doksan-youth-house.png",
  "seq": "519393",
  "subtitle": [
   "독산동 청년주택",
   "In Progress",
   "Seoul, Korea"
  ],
  "blocks": [
   {
    "type": "images",
    "cols": 1,
    "imgs": [
     "img/works/37-doksan-youth-house/01.jpg"
    ]
   },
   {
    "type": "hr"
   }
  ]
 },
 {
  "en": "Mugeo Mixed-Used",
  "ko": "",
  "info": [
   "Ulsan, South Korea",
   "(courtesy of Haeahn)"
  ],
  "cat": [
   "Residential"
  ],
  "img": "img/works/38-mugeo-mixed-used.jpg",
  "seq": "257997",
  "subtitle": [],
  "blocks": [
   {
    "type": "images",
    "cols": 1,
    "imgs": [
     "img/works/38-mugeo-mixed-used/01.jpg"
    ]
   },
   {
    "type": "hr"
   }
  ]
 },
 {
  "en": "Hamad Hospital TOD",
  "ko": "",
  "info": [
   "Doha, Qatar",
   "(courtesy of Haeahn)"
  ],
  "cat": [
   "Residential"
  ],
  "img": "img/works/39-hamad-hospital-tod.jpg",
  "seq": "258015",
  "subtitle": [],
  "blocks": [
   {
    "type": "images",
    "cols": 1,
    "imgs": [
     "img/works/39-hamad-hospital-tod/01.jpg"
    ]
   },
   {
    "type": "hr"
   }
  ]
 },
 {
  "en": "Goduk-Gangil Public Residential",
  "ko": "",
  "info": [
   "Seoul, South Korea",
   "(courtesy of Haeahn)"
  ],
  "cat": [
   "Residential"
  ],
  "img": "img/works/40-goduk-gangil-public-residential.jpg",
  "seq": "257998",
  "subtitle": [],
  "blocks": [
   {
    "type": "images",
    "cols": 1,
    "imgs": [
     "img/works/40-goduk-gangil-public-residential/01.jpg"
    ]
   },
   {
    "type": "hr"
   }
  ]
 },
 {
  "en": "Bansong Mixed-Used",
  "ko": "",
  "info": [
   "Hwasung, South Korea",
   "(courtesy of Haeahn)"
  ],
  "cat": [
   "Residential"
  ],
  "img": "img/works/41-bansong-mixed-used.jpg",
  "seq": "259554",
  "subtitle": [],
  "blocks": [
   {
    "type": "images",
    "cols": 1,
    "imgs": [
     "img/works/41-bansong-mixed-used/01.jpg"
    ]
   },
   {
    "type": "hr"
   }
  ]
 },
 {
  "en": "Galmae IPark",
  "ko": "",
  "info": [
   "Guri, South Korea"
  ],
  "cat": [
   "Residential"
  ],
  "img": "img/works/42-galmae-ipark.jpg",
  "seq": "284258",
  "subtitle": [],
  "blocks": [
   {
    "type": "hr"
   }
  ]
 },
 {
  "en": "Hanam THE SHARP",
  "ko": "",
  "info": [],
  "cat": [
   "Residential"
  ],
  "img": "img/works/43-hanam-the-sharp.jpg",
  "seq": "284259",
  "subtitle": [],
  "blocks": [
   {
    "type": "hr"
   }
  ]
 },
 {
  "en": "Sindaebang Mixed-Use",
  "ko": "대림삼거리 역세권활성화",
  "info": [
   "In Progress / Seoul, Korea"
  ],
  "cat": [
   "Residential"
  ],
  "img": "img/works/44-sindaebang-mixed-use.jpg",
  "seq": "502356",
  "subtitle": [
   "대림삼거리 역세권활성화",
   "In Progress",
   "Seoul, Korea"
  ],
  "blocks": [
   {
    "type": "hr"
   },
   {
    "type": "images",
    "cols": 1,
    "imgs": [
     "img/works/44-sindaebang-mixed-use/01.jpg"
    ]
   },
   {
    "type": "hr"
   }
  ]
 },
 {
  "en": "Residents Common Center",
  "ko": "",
  "info": [
   "Competition Award"
  ],
  "cat": [
   "Government"
  ],
  "img": "img/works/45-residents-common-center.jpg",
  "seq": "338853",
  "subtitle": [],
  "blocks": [
   {
    "type": "hr"
   },
   {
    "type": "images",
    "cols": 2,
    "imgs": [
     "img/works/45-residents-common-center/01.jpg",
     "img/works/45-residents-common-center/02.jpg"
    ]
   },
   {
    "type": "hr"
   }
  ]
 },
 {
  "en": "Sangmu Incinerator Renovation",
  "ko": "",
  "info": [
   "Competition Award"
  ],
  "cat": [
   "Government"
  ],
  "img": "img/works/46-sangmu-incinerator-renovation.jpg",
  "seq": "421739",
  "subtitle": [],
  "blocks": [
   {
    "type": "hr"
   },
   {
    "type": "images",
    "cols": 1,
    "imgs": [
     "img/works/46-sangmu-incinerator-renovation/01.jpg"
    ]
   },
   {
    "type": "hr"
   }
  ]
 },
 {
  "en": "Dongtan Convergence Platform",
  "ko": "",
  "info": [
   "Research PQ Winner"
  ],
  "cat": [
   "Government"
  ],
  "img": "img/works/47-dongtan-convergence-platform.jpg",
  "seq": "338854",
  "subtitle": [],
  "blocks": [
   {
    "type": "text",
    "paras": [
     "The smart research support platform, which will be a future-oriented research and work environment incorporating the concept of a smart office, has an open architectural environment to create a flexible research, creative communication, and proactive work environment."
    ]
   },
   {
    "type": "images",
    "cols": 2,
    "imgs": [
     "img/works/47-dongtan-convergence-platform/01.jpg",
     "img/works/47-dongtan-convergence-platform/02.jpg"
    ]
   },
   {
    "type": "hr"
   }
  ]
 },
 {
  "en": "Munsan Youth Center",
  "ko": "",
  "info": [
   "Goyang, South Korea"
  ],
  "cat": [
   "Government"
  ],
  "img": "img/works/48-munsan-youth-center.jpg",
  "seq": "258135",
  "subtitle": [],
  "blocks": [
   {
    "type": "text",
    "paras": [
     "Our children have a broad mind and great courage to find their dreams on their own. So, it is more important to have time of just watching rather than saying something. Space should be like that too. The space for that teen ages is simply a space provided, and within it, tangible and intangible actions, relationships, dreams, and futures is filled by them themselves. Architecture simply embodies the seclusion of nature, the joy of encounters, and the peace shared with multiple generations."
    ]
   },
   {
    "type": "images",
    "cols": 1,
    "imgs": [
     "img/works/48-munsan-youth-center/01.jpg"
    ]
   },
   {
    "type": "images",
    "cols": 2,
    "imgs": [
     "img/works/48-munsan-youth-center/02.jpg",
     "img/works/48-munsan-youth-center/03.jpg"
    ]
   },
   {
    "type": "images",
    "cols": 4,
    "imgs": [
     "img/works/48-munsan-youth-center/04.png",
     "img/works/48-munsan-youth-center/05.png",
     "img/works/48-munsan-youth-center/06.png",
     "img/works/48-munsan-youth-center/07.png"
    ]
   },
   {
    "type": "hr"
   }
  ]
 },
 {
  "en": "Telechips Headquarters",
  "ko": "",
  "info": [
   "PanKyo, South Korea",
   "(courtesy of Haeahn)"
  ],
  "cat": [
   "Office"
  ],
  "img": "img/works/49-telechips-headquarters.jpg",
  "seq": "258006",
  "subtitle": [],
  "blocks": [
   {
    "type": "images",
    "cols": 1,
    "imgs": [
     "img/works/49-telechips-headquarters/01.jpg"
    ]
   },
   {
    "type": "hr"
   }
  ]
 },
 {
  "en": "Digital Financial Support Center",
  "ko": "",
  "info": [
   "Seoul, South Korea"
  ],
  "cat": [
   "Government"
  ],
  "img": "img/works/50-digital-financial-support-center.jpg",
  "seq": "445341",
  "subtitle": [],
  "blocks": [
   {
    "type": "hr"
   },
   {
    "type": "text",
    "paras": [
     "A city creates a center by gathering people, information, functions and resources. Yeouido, full of landmark buildings, can be said to be a representative city where all of these are particularly highly concentrated. In the physical environment, the phenomenon of urban concentration is becoming more prominent in modern times, while the development of information technology is constantly accelerating the decentralized industrial environment and independent living environment. The Digital Financial Support Center, which will be located in Yeouido, has been given the conflicting role of supporting a network-based digital future financial system and at the same time carrying symbolism in the center of the city.\nFacing the skyscraper of the megastructure, it brings people together with the symbol of a digital financial hub. The digital financial hub, which will lead the growth of talent-based fintech, builds symbolism by gathering cognitive flows flowing through the unique city of Yeouido. The digital characteristics of decentering and delocalization are represented in a homogeneous and repetitive architectural pattern, and in a complete form that integrates space and structure, it breathes with the surrounding open space and becomes a landmark of Yeouido finance."
    ]
   },
   {
    "type": "images",
    "cols": 2,
    "imgs": [
     "img/works/50-digital-financial-support-center/01.jpg",
     "img/works/50-digital-financial-support-center/02.jpg"
    ]
   },
   {
    "type": "hr"
   }
  ]
 }
];
