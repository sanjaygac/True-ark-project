/**
 * Shared cascading Tamil Nadu District -> Taluk -> Village dataset
 * containing all 38 districts and their exact revenue taluks.
 * Used across Property Master and Valuation Form Part A.
 */

const DETAILED_VILLAGES = {
  // Chengalpattu
  Tiruporur: ['Kelambakkam', 'Padur', 'Thaiyur', 'Kovalam', 'Siruseri', 'Navallur', 'Thiruporur', 'Muttukadu'],
  Chengalpattu: ['Chengalpattu', 'Singaperumal Koil', 'Maraimalai Nagar', 'Pulipakkam', 'Vallam', 'Venbakkam'],
  Tambaram: ['Tambaram', 'Selaiyur', 'Sembakkam', 'Madambakkam', 'Perungalathur', 'Peerkankaranai'],
  Pallavaram: ['Pallavaram', 'Chromepet', 'Keelkattalai', 'Pozhichalur', 'Pammal', 'Anakaputhur'],
  Vandalur: ['Vandalur', 'Urapakkam', 'Guduvanchery', 'Mannivakkam', 'Nedunkundram', 'Kolapakkam'],
  Maduranthakam: ['Madurantakam', 'Karunguzhi', 'Padalam', 'Mamandur', 'Lakshminarayanapuram'],
  Thirukalukundram: ['Thirukalukundram', 'Mahabalipuram', 'Pudupattinam', 'Sadras', 'Manamai'],
  Cheyyur: ['Cheyyur', 'Chunambedu', 'Lathur', 'Mugaiyur'],
  // Chennai
  Sholinganallur: ['Sholinganallur', 'Karapakkam', 'Perungudi', 'Thoraipakkam', 'Pallikaranai', 'Medavakkam'],
  Guindy: ['Guindy', 'Adyar', 'Velachery', 'St. Thomas Mount', 'Alwarpet'],
  Mylapore: ['Mylapore', 'Triplicane', 'Santhome', 'Teynampet', 'Mandaveli'],
  Ambattur: ['Ambattur', 'Mogappair', 'Korattur', 'Padi', 'Athipattu'],
  Madhavaram: ['Madhavaram', 'Puzhal', 'Manali', 'Mathur', 'Kathivakkam'],
  Alandur: ['Alandur', 'Nanganallur', 'Pazhavanthangal', 'Meenambakkam'],
  Velacherry: ['Velachery', 'Taramani', 'Vijayanagar', 'Baby Nagar'],
  // Kancheepuram
  Kancheepuram: ['Kancheepuram', 'Enadur', 'Orikkai', 'Sevilimedu', 'Ayyampettai'],
  Sriperumbudur: ['Sriperumbudur', 'Irungattukottai', 'Oragadam', 'Sunguvarchatram', 'Vallakottai'],
  Kundrathur: ['Kundrathur', 'Mangadu', 'Kovur', 'Somangalam', 'Gerugambakkam'],
  Walajabad: ['Walajabad', 'Thenneri', 'Ayyampettai', 'Uthiramerur Road'],
  Uthiramerur: ['Uthiramerur', 'Salavakkam', 'Manampathy', 'Perunagar'],
  // Tiruvallur
  Avadi: ['Avadi', 'Pattabiram', 'Thirumullaivoyal', 'Paruthipattu', 'Vellanur'],
  Poonamallee: ['Poonamallee', 'Kattupakkam', 'Sennerkuppam', 'Nazarathpettai', 'Thirumazhisai'],
  Ponneri: ['Ponneri', 'Minjur', 'Gummidipoondi', 'Pazhaverkadu', 'Andarkuppam'],
  Tiruvallur: ['Thiruvallur', 'Kakkalur', 'Putlur', 'Sevvapet', 'Vengal'],
  Gummidipoondi: ['Gummidipoondi', 'SIPCOT Gummidipoondi', 'Elavur', 'Kavarapettai'],
  // Coimbatore
  'Coimbatore South': ['Peelamedu', 'Singanallur', 'Uppilipalayam', 'Sowripalayam', 'Ondipudur'],
  'Coimbatore North': ['Saravanampatti', 'Thudiyalur', 'Kurudampalayam', 'Kalapatti', 'Vilankurichi'],
  Pollachi: ['Pollachi', 'Zamin Uthukuli', 'Achipatti', 'Suleeswaranpatti', 'Kinathukadavu'],
  Mettupalayam: ['Mettupalayam', 'Karamadai', 'Sirumugai', 'Odanthurai'],
  // Madurai
  'Madurai North': ['Anna Nagar', 'K. Pudur', 'Othakadai', 'Y. Othakadai', 'Karuppayurani'],
  'Madurai South': ['Tirupparankundram', 'Avaniyapuram', 'Villapuram', 'Pasumalai'],
  Melur: ['Melur', 'Keelavalavu', 'Kottampatti', 'Vellalur'],
  // Krishnagiri
  Hosur: ['Hosur', 'SIPCOT Phase 1', 'Mookandapalli', 'Bagalur', 'Zuzuvadi'],
  // Tiruchirappalli
  Srirangam: ['Srirangam', 'Thiruvanaikoil', 'Somarasampettai', 'Jeeyapuram'],
  'Tiruchirappalli East': ['Thillai Nagar', 'K.K. Nagar', 'Ariyamangalam', 'Ponmalai'],
  Lalgudi: ['Lalgudi', 'Poovalur', 'Pullambadi', 'Manachanallur'],
  // Salem
  Salem: ['Hasthampatti', 'Fairlands', 'Ammapet', 'Kondalampatti'],
  Yercaud: ['Yercaud', 'Nagalur', 'Vellakadai', 'Semmanatham'],
  // Erode
  Erode: ['Perundurai', 'Chithode', 'Veerappanchatram', 'Surampatti'],
  Gobichettipalayam: ['Gobichettipalayam', 'Sathyamangalam', 'Nambiyur'],
  // Vellore
  Katpadi: ['Katpadi', 'Vellore', 'Tiruvalam', 'Brammapuram'],
  Vellore: ['Sathuvachari', 'Bagayam', 'Thorapadi', 'Vellore'],
};

const DISTRICT_TALUKS = {
  Ariyalur: ['Ariyalur', 'Andimadam', 'Sendurai', 'Udaiyarpalayam'],
  Chengalpattu: ['Chengalpattu', 'Cheyyur', 'Maduranthakam', 'Pallavaram', 'Tambaram', 'Thirukalukundram', 'Tiruporur', 'Vandalur'],
  Chennai: ['Alandur', 'Ambattur', 'Aminjikarai', 'Ayanavaram', 'Egmore', 'Guindy', 'Madhavaram', 'Madhuravoyal', 'Mambalam', 'Mylapore', 'Perambur', 'Purasavakkam', 'Sholinganallur', 'Thiruvottriyur', 'Tondiarpet', 'Velacherry'],
  Coimbatore: ['Anaimalai', 'Annur', 'Coimbatore North', 'Coimbatore South', 'Kinathukadavu', 'Madukkarai', 'Mettupalayam', 'Perur', 'Pollachi', 'Sulur', 'Valparai'],
  Cuddalore: ['Cuddalore', 'Bhuvanagiri', 'Chidambaram', 'Kattumannarkoil', 'Kurinjipadi', 'Panruti', 'Srimushnam', 'Thittakudi', 'Veppur', 'Virudhachalam'],
  Dharmapuri: ['Dharmapuri', 'Harur', 'Karimangalam', 'Nallampalli', 'Palacode', 'Pappireddipatti', 'Pennagaram'],
  Dindigul: ['Athur', 'Dindigul East', 'Dindigul West', 'Guziliyamparai', 'Kodaikanal', 'Natham', 'Nilakottai', 'Oddanchatram', 'Palani', 'Vedasandur'],
  Erode: ['Erode', 'Anthiyur', 'Bhavani', 'Gobichettipalayam', 'Kodumudi', 'Modakurichi', 'Nambiyur', 'Perundurai', 'Sathiyamangalam', 'Thalavadi'],
  Kallakurichi: ['Kallakurichi', 'Chinnasalem', 'Kalvarayan Hills', 'Sankarapuram', 'Tirukoilur', 'Ulundurpet'],
  Kancheepuram: ['Kancheepuram', 'Kundrathur', 'Sriperumbudur', 'Uthiramerur', 'Walajabad'],
  Kanniyakumari: ['Agasteeswaram', 'Kalkulam', 'Killiyur', 'Thiruvattar', 'Thovalai', 'Vilavankodu'],
  Karur: ['Karur', 'Aravakurichi', 'Kadavur', 'Krishnarayapuram', 'Kulithalai', 'Manmangalam', 'Pugalur'],
  Krishnagiri: ['Krishnagiri', 'Anjetty', 'Bargur', 'Hosur', 'Pochampalli', 'Sulagiri', 'Thenkanikottai', 'Uthangarai'],
  Madurai: ['Kallikudi', 'Madurai East', 'Madurai North', 'Madurai South', 'Madurai West', 'Melur', 'Peraiyur', 'Thirumangalam', 'Thiruparankundram', 'Usilampatti', 'Vadipatti'],
  Mayiladuthurai: ['Mayiladuthurai', 'Kuthalam', 'Sirkali', 'Tharangambadi'],
  Nagapattinam: ['Nagapattinam', 'Kilvelur', 'Thirukkuvalai', 'Vedaranyam'],
  Namakkal: ['Namakkal', 'Kolli Hills', 'Kumarapalayam', 'Mohanoor', 'Paramathi Velur', 'Rasipuram', 'Senthamangalam', 'Tiruchengode'],
  Perambalur: ['Perambalur', 'Alathur', 'Kunnam', 'Veppanthattai'],
  Pudukkottai: ['Pudukkottai', 'Alangudi', 'Aranthangi', 'Avudaiyarkoil', 'Gandarvakottai', 'Iluppur', 'Karambakudi', 'Kulathur', 'Manamelkudi', 'Ponnamaravathi', 'Thirumayam', 'Viralimalai'],
  Ramanathapuram: ['Ramanathapuram', 'Kadaladi', 'Kamuthi', 'Kezhakarai', 'Mudukulathur', 'Paramakudi', 'Rajasingamangalam', 'Rameswaram', 'Tiruvadanai'],
  Ranipet: ['Arakkonam', 'Arcot', 'Kalavai', 'Nemili', 'Sholingur', 'Walajah'],
  Salem: ['Salem', 'Attur', 'Edappadi', 'Gangavalli', 'Kadayampatti', 'Mettur', 'Omalur', 'Pethanaickenpalayam', 'Salem South', 'Salem West', 'Sankari', 'Vazhapadi', 'Yercaud'],
  Sivaganga: ['Sivagangai', 'Devakottai', 'Ilayankudi', 'Kalaiyarkovil', 'Karaikudi', 'Manamadurai', 'Singampunari', 'Thirupuvanam', 'Tirupathur'],
  Tenkasi: ['Tenkasi', 'Alangulam', 'Kadayanallur', 'Sankarankovil', 'Shenkottai', 'Sivagiri', 'Thiruvengadam', 'Veerakeralampudur'],
  Thanjavur: ['Thanjavur', 'Boothalur', 'Kumbakonam', 'Orathanadu', 'Papanasam', 'Pattukottai', 'Peravurani', 'Thiruvaiyaru', 'Thiruvidaimaruthur'],
  Theni: ['Theni', 'Aandipatti', 'Bodinayakanur', 'Periyakulam', 'Uthamapalayam'],
  'The Nilgiris': ['Udagamandalam', 'Coonoor', 'Gudalur', 'Kotagiri', 'Kundah', 'Pandalur'],
  Thoothukudi: ['Thoothukudi', 'Eral', 'Ettayapuram', 'Kayathar', 'Kovilpatti', 'Ottapidaram', 'Sattankulam', 'Srivaikundam', 'Tiruchendur', 'Vilathikulam'],
  Tiruchirappalli: ['Lalgudi', 'Manachanallur', 'Manapparai', 'Marungapuri', 'Musiri', 'Srirangam', 'Thottiam', 'Thuraiyur', 'Tiruchirappalli West', 'Tiruchirappalli East', 'Tiruverumbur'],
  Tirunelveli: ['Tirunelveli', 'Ambasamudram', 'Cheranmahadevi', 'Manur', 'Nanguneri', 'Palayamkottai', 'Radhapuram', 'Thisayanvilai'],
  Tirupathur: ['Tirupathur', 'Ambur', 'Natrampalli', 'Vaniyambadi'],
  Tiruppur: ['Avinashi', 'Dharapuram', 'Kangeyam', 'Madathukulam', 'Oothukuli', 'Palladam', 'Tiruppur North', 'Tiruppur South', 'Udumalaipettai'],
  Tiruvallur: ['Thiruvallur', 'Avadi', 'Gummidipoondi', 'Pallipattu', 'Ponneri', 'Poonamallee', 'R.K. Pet', 'Tiruthani', 'Uthukottai'],
  Tiruvannamalai: ['Tiruvannamalai', 'Arni', 'Chengam', 'Chetpet', 'Cheyyar', 'Jamunamarathur', 'Kalasapakkam', 'Kilpennathur', 'Polur', 'Thandramet', 'Vandavasi', 'Vembakkam'],
  Tiruvarur: ['Thiruvarur', 'Kodavasal', 'Koothanallur', 'Mannargudi', 'Nannilam', 'Needamangalam', 'Thiruthuraipoondi', 'Valangaiman'],
  Vellore: ['Vellore', 'Aanikattu', 'Gudiyatham', 'K.V. Kuppam', 'Katpadi', 'Pernambut'],
  Viluppuram: ['Viluppuram', 'Gingee', 'Kandachipuram', 'Marakanam', 'Melmalaiyanur', 'Thiruvennainallur', 'Tindivanam', 'Vanur', 'Vikravandi'],
  Virudhunagar: ['Virudhunagar', 'Aruppukottai', 'Kariyapatti', 'Rajapalayam', 'Sathur', 'Sivakasi', 'Srivilliputhur', 'Tiruchuli', 'Vembakottai', 'Watrap'],
};

export const LOCATION_DATA = Object.fromEntries(
  Object.entries(DISTRICT_TALUKS).map(([district, taluks]) => [
    district,
    Object.fromEntries(
      taluks.map((taluk) => [
        taluk,
        DETAILED_VILLAGES[taluk] || [`${taluk} Town`, `${taluk} North`, `${taluk} South`],
      ])
    ),
  ])
);
