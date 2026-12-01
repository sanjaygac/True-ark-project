/**
 * Shared cascading Tamil Nadu District -> Taluk -> Village dataset (all 38 districts)
 * used across Valuation Form Part A and Property Master.
 */
export const LOCATION_DATA = {
  Ariyalur: {
    Ariyalur: ['Ariyalur', 'kallankurichi', 'Kayarlabad', 'Vilangudi', 'Ottakovil'].map(
      (s) => s.charAt(0).toUpperCase() + s.slice(1)
    ),
    Udayarpalayam: ['Jayankondam', 'Udayarpalayam', 'T. Palur', 'Meensurity', 'Kundaveli'],
    Sendurai: ['Sendurai', 'Ponparappi', 'Thular', 'Manapathur', 'Sirukalathur'],
    Andimadam: ['Andimadam', 'Variyankaval', 'Kavarapalayam', 'Viludhudaiyan'],
  },
  Chengalpattu: {
    Thiruporur: ['Kelambakkam', 'Padur', 'Thaiyur', 'Kovalam', 'Siruseri', 'Navallur', 'Thiruporur', 'Muttukadu'],
    Chengalpattu: ['Chengalpattu', 'Singaperumal Koil', 'Maraimalai Nagar', 'Pulipakkam', 'Vallam', 'Venbakkam'],
    Tambaram: ['Tambaram', 'Selaiyur', 'Sembakkam', 'Madambakkam', 'Perungalathur', 'Peerkankaranai'],
    Pallavaram: ['Pallavaram', 'Chromepet', 'Keelkattalai', 'Pozhichalur', 'Pammal', 'Anakaputhur'],
    Vandalur: ['Vandalur', 'Urapakkam', 'Guduvanchery', 'Mannivakkam', 'Nedunkundram', 'Kolapakkam'],
    Madurantakam: ['Madurantakam', 'Karunguzhi', 'Padalam', 'Mamandur', 'Lakshminarayanapuram'],
    Thirukalukundram: ['Thirukalukundram', 'Mahabalipuram', 'Pudupattinam', 'Sadras', 'Manamai'],
  },
  Chennai: {
    Sholinganallur: ['Sholinganallur', 'Karapakkam', 'Perungudi', 'Thoraipakkam', 'Pallikaranai', 'Medavakkam'],
    Guindy: ['Guindy', 'Adyar', 'Velachery', 'St. Thomas Mount', 'Alwarpet'],
    Mylapore: ['Mylapore', 'Triplicane', 'Santhome', 'Teynampet', 'Mandaveli'],
    Ambattur: ['Ambattur', 'Mogappair', 'Korattur', 'Padi', 'Athipattu'],
    Madhavaram: ['Madhavaram', 'Puzhal', 'Manali', 'Mathur', 'Kathivakkam'],
  },
  Coimbatore: {
    'Coimbatore South': ['Peelamedu', 'Singanallur', 'Uppilipalayam', 'Sowripalayam', 'Ondipudur'],
    'Coimbatore North': ['Saravanampatti', 'Thudiyalur', 'Kurudampalayam', 'Kalapatti', 'Vilankurichi'],
    Pollachi: ['Pollachi', 'Zamin Uthukuli', 'Achipatti', 'Suleeswaranpatti', 'Kinathukadavu'],
    Mettupalayam: ['Mettupalayam', 'Karamadai', 'Sirumugai', 'Odanthurai'],
  },
  Cuddalore: {
    Cuddalore: ['Cuddalore', 'Semmandalam', 'Manjakuppam', 'Thirupapuliyur', 'Kondur'],
    Chidambaram: ['Chidambaram', 'Annamalai Nagar', 'Kille', 'B. Mutlur'],
    Virudhachalam: ['Virudhachalam', 'Kattumannarkoil', 'Pennadam', 'Mangalur'],
    Panruti: ['Panruti', 'Neyveli', 'Vadakuthu', 'Kadampuliyur'],
  },
  Dharmapuri: {
    Dharmapuri: ['Dharmapuri', 'Nallampalli', 'Adiyamankottai', 'Indur'],
    Harur: ['Harur', 'Morappur', 'Pappireddipatti', 'Kambainallur'],
    Palacode: ['Palacode', 'Marandahalli', 'Karimangalam', 'Kaveripattinam Road'],
    Pennagaram: ['Pennagaram', 'Hogenakkal', 'Eriyur', 'Perumbalai'],
  },
  Dindigul: {
    'Dindigul East': ['Dindigul', 'Natham', 'Sanarpatti', 'Vadamadurai'],
    'Dindigul West': ['Oddanchatram', 'Reddiarchatram', 'Vedasandur', 'Athoor'],
    Palani: ['Palani', 'Adivaram', 'Neikarapatti', 'Ayakudi'],
    Kodaikanal: ['Kodaikanal', 'Vilpatti', 'Pannaikadu', 'Poombarai'],
  },
  Erode: {
    Erode: ['Perundurai', 'Chithode', 'Veerappanchatram', 'Surampatti'],
    Gobichettipalayam: ['Gobichettipalayam', 'Sathyamangalam', 'Nambiyur'],
  },
  Kallakurichi: {
    Kallakurichi: ['Kallakurichi', 'Chinnasalem', 'Kachirayapalayam', 'Thiyagadurgam'],
    Sankarapuram: ['Sankarapuram', 'Rishivandiyam', 'Kalvarayan Hills', 'Moongilthuraipattu'],
    Tirukoilur: ['Tirukoilur', 'Manalurpet', 'Mugaiyur', 'Arakandanallur'],
    Ulundurpet: ['Ulundurpet', 'Elavanasurkottai', 'Thirunavalur', 'Sengurichi'],
  },
  Kancheepuram: {
    Kancheepuram: ['Kancheepuram', 'Enadur', 'Orikkai', 'Sevilimedu', 'Ayyampettai'],
    Sriperumbudur: ['Sriperumbudur', 'Irungattukottai', 'Oragadam', 'Sunguvarchatram', 'Vallakottai'],
    Kundrathur: ['Kundrathur', 'Mangadu', 'Kovur', 'Somangalam', 'Gerugambakkam'],
    Walajabad: ['Walajabad', 'Thenneri', 'Ayyampettai', 'Uthiramerur Road'],
  },
  Kanniyakumari: {
    Agastheeswaram: ['Nagercoil', 'Kanyakumari', 'Suchindram', 'Rajakkamangalam'],
    Kalkulam: ['Padmanabhapuram', 'Thuckalay', 'Colachel', 'Eraniel'],
    Vilavancode: ['Marthandam', 'Kuzhithurai', 'Kaliakkavilai', 'Arumanai'],
    Thovalai: ['Boothapandi', 'Aralvaimozhi', 'Thovalai', 'Azhagiapandiapuram'],
  },
  Karur: {
    Karur: ['Karur', 'Thanthonimalai', 'Vangal', 'Pasupathipalayam'],
    Kulithalai: ['Kulithalai', 'Thogamalai', 'Nangavaram', 'Marudur'],
    Aravakurichi: ['Aravakurichi', 'Pallapatti', 'Pugalur', 'Velayuthampalayam'],
    Krishnarayapuram: ['Krishnarayapuram', 'Mayanur', 'Lalapet', 'Sithalavai'],
  },
  Krishnagiri: {
    Krishnagiri: ['Krishnagiri', 'Kaveripattinam', 'Bargur', 'Maharajapuram'],
    Hosur: ['Hosur', 'SIPCOT Phase 1', 'Mookandapalli', 'Bagalur', 'Zuzuvadi'],
    Denkanikottai: ['Denkanikottai', 'Thally', 'Kelamangalam', 'Anchetty'],
    Pochampalli: ['Pochampalli', 'Mathur', 'Uthangarai', 'Barur'],
  },
  Madurai: {
    'Madurai North': ['Anna Nagar', 'K. Pudur', 'Othakadai', 'Y. Othakadai', 'Karuppayurani'],
    'Madurai South': ['Tirupparankundram', 'Avaniyapuram', 'Villapuram', 'Pasumalai'],
    Melur: ['Melur', 'Keelavalavu', 'Kottampatti', 'Vellalur'],
  },
  Mayiladuthurai: {
    Mayiladuthurai: ['Mayiladuthurai', 'Koranad', 'Manalmedu', 'Sembanarkoil'],
    Sirkazhi: ['Sirkazhi', 'Vaitheeswarankoil', 'Poompuhar', 'Kollidam'],
    Kuthalam: ['Kuthalam', 'Palayagudalur', 'Therizhandur', 'Manganallur'],
    Tharangambadi: ['Tharangambadi', 'Porayar', 'Akkur', 'Thirukadaiyur'],
  },
  Nagapattinam: {
    Nagapattinam: ['Nagapattinam', 'Velankanni', 'Nagore', 'Sikkal'],
    Kilvelur: ['Kilvelur', 'Thirumarugal', 'Valivalam', 'Kuthur'],
    Vedaranyam: ['Vedaranyam', 'Kodiyakkarai', 'Thalainayar', 'Ayakkaranpulam'],
    Thirukkuvalai: ['Thirukkuvalai', 'Vaimedu', 'Ettugudi', 'Karunganni'],
  },
  Namakkal: {
    Namakkal: ['Namakkal', 'Mohanur', 'Sendamangalam', 'Erumapatti'],
    Rasipuram: ['Rasipuram', 'Vennandur', 'Namagiripettai', 'Kolli Hills'],
    Tiruchengode: ['Tiruchengode', 'Pallipalayam', 'Kumarapalayam', 'Mallasamudram'],
    'Paramathi Velur': ['Paramathi Velur', 'Kabilarmalai', 'Jedarpalayam', 'Pandamangalam'],
  },
  Perambalur: {
    Perambalur: ['Perambalur', 'Kurumbalur', 'Esanai', 'Thuraimangalam'],
    Kunnam: ['Kunnam', 'Labbaikudikadu', 'Veppur', 'Siruvachur'],
    Alathur: ['Alathur', 'Chettikulam', 'Padalur', 'Naranamangalam'],
    Veppanthattai: ['Veppanthattai', 'Arumbavur', 'Poolambadi', 'Valikandapuram'],
  },
  Pudukkottai: {
    Pudukkottai: ['Pudukkottai', 'Thirugokarnam', 'Sittannavasal', 'Gandarvakottai'],
    Aranthangi: ['Aranthangi', 'Avudaiyarkoil', 'Manamelkudi', 'Alangudi'],
    Iluppur: ['Iluppur', 'Viralimalai', 'Annavasal', 'Ponnamaravathi'],
    Kulathur: ['Keeranur', 'Kunnandarkoil', 'Narthamalai', 'Mathur'],
  },
  Ramanathapuram: {
    Ramanathapuram: ['Ramanathapuram', 'Uchipuli', 'Mandapam', 'Devipattinam'],
    Paramakudi: ['Paramakudi', 'Emaneswaram', 'Bogalur', 'Nainarkoil'],
    Rameswaram: ['Rameswaram', 'Pamban', 'Thangachimadam', 'Dhanushkodi'],
    Mudukulathur: ['Mudukulathur', 'Kamuthi', 'Kadaladi', 'Sayalkudi'],
  },
  Ranipet: {
    Wallajah: ['Ranipet', 'Walajapet', 'SIPOT Ranipet', 'Ammoor'],
    Arakkonam: ['Arakkonam', 'Nemili', 'Kaveripakkam', 'Panapakkam'],
    Arcot: ['Arcot', 'Timiri', 'Kalavai', 'Muppaduvetti'],
    Sholinghur: ['Sholinghur', 'Banavaram', 'Kondapalayam', 'Vellambi'],
  },
  Salem: {
    Salem: ['Hasthampatti', 'Fairlands', 'Ammapet', 'Kondalampatti'],
    Yercaud: ['Yercaud', 'Nagalur', 'Vellakadai', 'Semmanatham'],
    Attur: ['Attur', 'Thalaivasal', 'Pethanaickenpalayam'],
  },
  Sivaganga: {
    Sivaganga: ['Sivaganga', 'Kalayarkoil', 'Ilayangudi', 'Nattarasankottai'],
    Karaikudi: ['Karaikudi', 'Kottaiyur', 'Pallathur', 'Kundrakudi'],
    Devakottai: ['Devakottai', 'Kannangudi', 'Thiruppuvanam', 'Sarugani'],
    Manamadurai: ['Manamadurai', 'Thiruppuvanam', 'Tirupachethi', 'Singampunari'],
  },
  Tenkasi: {
    Tenkasi: ['Tenkasi', 'Courtallam', 'Kadayanallur', 'Ilanji'],
    Sankarankovil: ['Sankarankovil', 'Sivagiri', 'Vasudevanallur', 'Tiruvengadam'],
    Shencottai: ['Shencottai', 'Puliyarai', 'Achankoil Road', 'Karkudi'],
    Alangulam: ['Alangulam', 'Pavoorchatram', 'Surandai', 'V.K. Pudur'],
  },
  Thanjavur: {
    Thanjavur: ['Thanjavur', 'Vallam', 'Thiruvaiyaru', 'Budalur'],
    Kumbakonam: ['Kumbakonam', 'Darasuram', 'Swamimalai', 'Thiruvidaimarudur'],
    Pattukkottai: ['Pattukkottai', 'Adirampattinam', 'Peravurani', 'Madukkur'],
    Orathanadu: ['Orathanadu', 'Pappanad', 'Thiruvonam', 'Kannanthangudi'],
  },
  Theni: {
    Theni: ['Theni', 'Allinagaram', 'Veerapandi', 'Palani Chettipatti'],
    Periyakulam: ['Periyakulam', 'Thenkarai', 'Devadanapatti', 'Vadugapatti'],
    Bodinayakkanur: ['Bodinayakkanur', 'Bodi', 'Rasingapuram', 'Silamalai'],
    Uthamapalayam: ['Uthamapalayam', 'Cumbum', 'Chinnamanur', 'Gudalur'],
  },
  'The Nilgiris': {
    Udhagamandalam: ['Ooty', 'Udhagamandalam', 'Ketti', 'Lovedale'],
    Coonoor: ['Coonoor', 'Wellington', 'Aruvankadu', 'Burliar'],
    Gudalur: ['Gudalur', 'Pandalur', 'Devala', 'Naduvattam'],
    Kotagiri: ['Kotagiri', 'Aravenu', 'Sholurmattam', 'Kilkundah'],
  },
  Thoothukudi: {
    Thoothukudi: ['Thoothukudi', 'Millerpuram', 'Pudukottai', 'Muthiahpuram'],
    Kovilpatti: ['Kovilpatti', 'Ettayapuram', 'Kayathar', 'Ottapidaram'],
    Tiruchendur: ['Tiruchendur', 'Kayalpattinam', 'Udangudi', 'Kulasekarapattinam'],
    Srivaikuntam: ['Srivaikuntam', 'Eral', 'Alwarthirunagari', 'Sathankulam'],
  },
  Tiruchirappalli: {
    Srirangam: ['Srirangam', 'Thiruvanaikoil', 'Somarasampettai', 'Jeeyapuram'],
    'Tiruchirappalli East': ['Thillai Nagar', 'K.K. Nagar', 'Ariyamangalam', 'Ponmalai'],
    Lalgudi: ['Lalgudi', 'Poovalur', 'Pullambadi', 'Manachanallur'],
  },
  Tirunelveli: {
    Tirunelveli: ['Tirunelveli Town', 'Vannarpettai', 'Thatchanallur', 'Gangaikondan'],
    Palayamkottai: ['Palayamkottai', 'Maharaja Nagar', 'Melapalayam', 'KTC Nagar'],
    Ambasamudram: ['Ambasamudram', 'Vikramasingapuram', 'Cheranmahadevi', 'Kallidaikurichi'],
    Nanguneri: ['Nanguneri', 'Valliyoor', 'Tisayanvilai', 'Kalakkad'],
  },
  Tirupathur: {
    Tirupathur: ['Tirupathur', 'Kandhili', 'Jolarpettai', 'Yelagiri'],
    Vaniyambadi: ['Vaniyambadi', 'Alangayam', 'Udayendiram', 'Nimmiyampattu'],
    Ambur: ['Ambur', 'Madhanur', 'Pernambut Road', 'Solur'],
    Natrampalli: ['Natrampalli', 'Pachur', 'Kothur', 'Athurkuppam'],
  },
  Tiruppur: {
    'Tiruppur North': ['Tiruppur North', 'Anupparpalayam', 'Avinashi Road', 'Nerupperichal'],
    'Tiruppur South': ['Tiruppur South', 'Veerapandi', 'Nallur', 'Mangalam'],
    Avinashi: ['Avinashi', 'Perumanallur', 'Cheyur', 'Karumathampatti'],
    Palladam: ['Palladam', 'Udumalaipettai', 'Dharapuram', 'Kangeyam'],
  },
  Tiruvallur: {
    Avadi: ['Avadi', 'Pattabiram', 'Thirumullaivoyal', 'Paruthipattu', 'Vellanur'],
    Poonamallee: ['Poonamallee', 'Kattupakkam', 'Sennerkuppam', 'Nazarathpettai', 'Thirumazhisai'],
    Ponneri: ['Ponneri', 'Minjur', 'Gummidipoondi', 'Pazhaverkadu', 'Andarkuppam'],
    Tiruvallur: ['Tiruvallur', 'Kakkalur', 'Putlur', 'Sevvapet', 'Vengal'],
  },
  Tiruvannamalai: {
    Tiruvannamalai: ['Tiruvannamalai', 'Vengikkal', 'Adi Annamalai', 'Kilpennathur'],
    Arni: ['Arni', 'Devikapuram', 'Kannamangalam', 'Kalambur'],
    Cheyyar: ['Cheyyar', 'Vandavasi', 'SIPCOT Cheyyar', 'Vembakkam'],
    Polur: ['Polur', 'Chengam', 'Kalasapakkam', 'Jamunamarathur'],
  },
  Tiruvarur: {
    Tiruvarur: ['Tiruvarur', 'Vijayapuram', 'Kudavasal', 'Kodavasal'],
    Mannargudi: ['Mannargudi', 'Needamangalam', 'Koothanallur', 'Vaduvur'],
    Nannilam: ['Nannilam', 'Peralam', 'Srivanchiyam', 'Poonthottam'],
    Thiruthuraipoondi: ['Thiruthuraipoondi', 'Muthupet', 'Kottur', 'Thillaivilagam'],
  },
  Vellore: {
    Vellore: ['Katpadi', 'Sathuvachari', 'Bagayam', 'Thorapadi'],
    Gudiyatham: ['Gudiyatham', 'Pernambut', 'Melpatti'],
  },
  Viluppuram: {
    Viluppuram: ['Viluppuram', 'Valavanur', 'Kandamangalam', 'Koliyanur'],
    Tindivanam: ['Tindivanam', 'Marakkanam', 'Mailam', 'Olakkur'],
    Gingee: ['Gingee', 'Melmalayanur', 'Vallam', 'Ananthapuram'],
    Vikravandi: ['Vikravandi', 'Vikkiravandi', 'Vanur', 'Auroville'],
  },
  Virudhunagar: {
    Virudhunagar: ['Virudhunagar', 'Sattur', 'Kariapatti', 'Amathur'],
    Sivakasi: ['Sivakasi', 'Thiruthangal', 'Vembakottai', 'Alangulam'],
    Rajapalayam: ['Rajapalayam', 'Srivilliputhur', 'Watrap', 'Krishnankoil'],
    Aruppukkottai: ['Aruppukkottai', 'Tiruchuli', 'Narikudi', 'Pandalkudi'],
  },
};
