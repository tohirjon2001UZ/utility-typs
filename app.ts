// =============================================
// ================ Partial =================
// =============================================

// 1-masala
// - Tushuntirish:
// Oyjamolning sevimli taomlari ro'yxati bor, lekin u ba'zida faqat bitta taomni tanlaydi.
// Food degan type ichidagi barcha qiymatlarni optional qilish uchun Partial ishlatib, FlexibleFood nomli type yarating.

// - Type:
type Food = {
  plov: string;
  shashlik: string;
  lagmon: string;
};

// - Code snippet:
type FlexibleFood = Partial<Food>;

// 2-masala
// - Tushuntirish:
// Alisher o'zining super qahramon kostyumini yaratmoqchi, lekin u faqat ba'zi qismlarni kiyishi mumkin.
// Costume type'ini Partial yordamida FlexibleCostume qiling.

// - Type:
type Costume = {
  mask: string;
  cape: string;
  boots: string;
};

// - Code snippet:
type FlexibleCostume = Partial<Costume>;

// 3-masala
// - Tushuntirish:
// Zulfiya bog'ida turli xil gullarni ekadi, lekin har doim hammasini ekish shart emas.
// Garden type'ini Partial yordamida OptionalGarden qiling.

// - Type:
type Garden = {
  rose: number;
  tulip: number;
  sunflower: number;
};

// - Code snippet:
type OptionalGarden = Partial<Garden>;

// 4-masala
// - Tushuntirish:
// Bobur o'zining sayohat rejasini tuzmoqda, lekin u faqat ba'zi joylarni ziyorat qilishi mumkin.
// TravelPlan type'ini Partial yordamida FlexibleTravel qiling.

// - Type:
type TravelPlan = {
  paris: boolean;
  tokyo: boolean;
  newYork: boolean;
};

// - Code snippet:
type FlexibleTravel = Partial<TravelPlan>;

// 5-masala
// - Tushuntirish:
// Kamola o'zining sevimli kitoblarini ro'yxatga olmoqda, lekin u faqat ba'zi kitoblarni kiritishi mumkin.
// Books type'ini Partial yordamida OptionalBooks qiling.

// - Type:
type Books = {
  novel: string;
  biography: string;
  poetry: string;
};

// - Code snippet:
type OptionalBooks = Partial<Books>;

// 6-masala
// - Tushuntirish:
// Sardor o'zining sport jihozlari ro'yxatini tuzmoqda, lekin u faqat ba'zi jihozlarni ishlatishi mumkin.
// SportGear type'ini Partial yordamida FlexibleGear qiling.

// - Type:
type SportGear = {
  ball: string;
  racket: string;
  shoes: string;
};

// - Code snippet:
type FlexibleGear = Partial<SportGear>;

// 7-masala
// - Tushuntirish:
// Madina o'zining sevimli ranglarini tanlamoqda, lekin u faqat ba'zi ranglarni ishlatishi mumkin.
// Colors type'ini Partial yordamida OptionalColors qiling.

// - Type:
type Colors = {
  red: string;
  blue: string;
  green: string;
};

// - Code snippet:
type OptionalColors = Partial<Colors>;

// 8-masala
// - Tushuntirish:
// Jasur o'zining musiqiy asboblarini ro'yxatga olmoqda, lekin u faqat ba'zilarini chalishi mumkin.
// Instruments type'ini Partial yordamida FlexibleInstruments qiling.

// - Type:
type Instruments = {
  guitar: string;
  piano: string;
  violin: string;
};

// - Code snippet:
type FlexibleInstruments = Partial<Instruments>;

// 9-masala
// - Tushuntirish:
// Nigora o'zining sevimli filmlarini ro'yxatga olmoqda, lekin u faqat ba'zi filmlarni kiritadi.
// Movies type'ini Partial yordamida OptionalMovies qiling.

// - Type:
type Movies = {
  action: string;
  comedy: string;
  drama: string;
};

// - Code snippet:
type OptionalMovies = Partial<Movies>;

// 10-masala
// - Tushuntirish:
// Farrux o'zining sevimli hayvonlarini ro'yxatga olmoqda, lekin u faqat ba'zi hayvonlarni kiritadi.
// Animals type'ini Partial yordamida FlexibleAnimals qiling.

// - Type:
type Animals = {
  cat: string;
  dog: string;
  bird: string;
};

// - Code snippet:
type FlexibleAnimals = Partial<Animals>;

// =============================================
// ================ Readonly =================
// =============================================

// 1-masala
// - Tushuntirish:
// Oyjamol o'zining sevimli retseptlarini ro'yxatga oldi, lekin ularni hech kim o'zgartirishini xohlamaydi.
// Recipe type'ini Readonly yordamida LockedRecipe qiling.

// - Type:
type Recipe = {
  soup: string;
  salad: string;
  dessert: string;
};

// - Code snippet:
type LockedRecipe = Readonly<Recipe>;

// 2-masala
// - Tushuntirish:
// Alisher o'zining sevimli kitoblarini do'konida ro'yxatga oldi, lekin ularni hech kim o'zgartirishini xohlamaydi.
// Library type'ini Readonly yordamida FixedLibrary qiling.

// - Type:
type Library = {
  fiction: string;
  nonFiction: string;
  science: string;
};

// - Code snippet:
type FixedLibrary = Readonly<Library>;

// 3-masala
// - Tushuntirish:
// Zulfiya o'zining bog'dagi o'simliklarni ro'yxatga oldi, lekin bu ro'yxat o'zgarmas bo'lishi kerak.
// Plants type'ini Readonly yordamida LockedPlants qiling.

// - Type:
type Plants = {
  cactus: number;
  fern: number;
  orchid: number;
};

// - Code snippet:
type LockedPlants = Readonly<Plants>;

// 4-masala
// - Tushuntirish:
// Bobur o'zining sayohat xaritasini tuzdi, lekin uni hech kim o'zgartirishini xohlamaydi.
// Map type'ini Readonly yordamida FixedMap qiling.

// - Type:
type Mape = {
  europe: boolean;
  asia: boolean;
  africa: boolean;
};

// - Code snippet:
type FixedMap = Readonly<Mape>;

// 5-masala
// - Tushuntirish:
// Kamola o'zining sevimli darslarini ro'yxatga oldi, lekin bu ro'yxat o'zgarmas bo'lishi kerak.
// Lessons type'ini Readonly yordamida LockedLessons qiling.

// - Type:
type Lessons = {
  math: string;
  history: string;
  biology: string;
};

// - Code snippet:
type LockedLessons = Readonly<Lessons>;

// 6-masala
// - Tushuntirish:
// Sardor o'zining sport jihozlari ro'yxatini tuzdi, lekin uni o'zgartirishni xohlamaydi.
// Gear type'ini Readonly yordamida FixedGear qiling.

// - Type:
type Gear = {
  dumbbell: string;
  yogaMat: string;
  gloves: string;
};

// - Code snippet:
type FixedGear = Readonly<Gear>;

// 7-masala
// - Tushuntirish:
// Madina o'zining sevimli ranglar ro'yxatini tuzdi, lekin uni hech kim o'zgartirishini xohlamaydi.
// Palette type'ini Readonly yordamida LockedPalette qiling.

// - Type:
type Palette = {
  yellow: string;
  purple: string;
  orange: string;
};

// - Code snippet:
type LockedPalette = Readonly<Palette>;

// 8-masala
// - Tushuntirish:
// Jasur o'zining musiqiy asboblar ro'yxatini tuzdi, lekin uni o'zgarmas qilmoqchi.
// MusicTools type'ini Readonly yordamida FixedMusicTools qiling.

// - Type:
type MusicTools = {
  drum: string;
  flute: string;
  trumpet: string;
};

// - Code snippet:
type FixedMusicTools = Readonly<MusicTools>;

// 9-masala
// - Tushuntirish:
// Nigora o'zining sevimli filmlar ro'yxatini tuzdi, lekin uni o'zgartirishni xohlamaydi.
// Films type'ini Readonly yordamida LockedFilms qiling.

// - Type:
type Films = {
  thriller: string;
  romance: string;
  sciFi: string;
};

// - Code snippet:
type LockedFilms = Readonly<Films>;

// 10-masala
// - Tushuntirish:
// Farrux o'zining uy hayvonlari ro'yxatini tuzdi, lekin uni o'zgarmas qilmoqchi.
// Pets type'ini Readonly yordamida FixedPets qiling.

// - Type:
type Pets = {
  hamster: string;
  rabbit: string;
  fish: string;
};

// - Code snippet:
type FixedPets = Readonly<Pets>;

// =============================================
// ================ Pick =================
// =============================================

// 1-masala
// - Tushuntirish:
// Oyjamol o'zining sevimli taomlar ro'yxatidan faqat plov va shashlikni tanlamoqchi.
// FoodMenu type'idan Pick yordamida faqat plov va shashlikni olib, ShortMenu yarating.

// - Type:
type FoodMenu = {
  plov: string;
  shashlik: string;
  lagmon: string;
  samsa: string;
};

// - Code snippet:
type ShortMenu = Pick<FoodMenu, "plov" | "shashlik">;

// 2-masala
// - Tushuntirish:
// Alisher super qahramon kostyumidan faqat maska va peshona kiyimlarini tanlamoqchi.
// HeroCostume type'idan Pick yordamida SelectedCostume yarating.

// - Type:
type HeroCostume = {
  mask: string;
  cape: string;
  belt: string;
  boots: string;
};

// - Code snippet:
type SelectedCostume = Pick<HeroCostume, "mask" | "cape">;

// 3-masala
// - Tushuntirish:
// Zulfiya bog'idan faqat atirgul va lolalarni tanlamoqchi.
// Flowers type'idan Pick yordamida ChosenFlowers yarating.

// - Type:
type Flowers = {
  rose: number;
  tulip: number;
  sunflower: number;
  daisy: number;
};

// - Code snippet:
type ChosenFlowers = Pick<Flowers, "rose" | "tulip">;

// 4-masala
// - Tushuntirish:
// Bobur sayohat rejasidan faqat Parij va Tokioni tanlamoqchi.
// Destinations type'idan Pick yordamida SelectedDestinations yarating.

// - Type:
type Destinations = {
  paris: boolean;
  tokyo: boolean;
  newYork: boolean;
  london: boolean;
};

// - Code snippet:
type SelectedDestinations = Pick<Destinations, "paris" | "tokyo">;

// 5-masala
// - Tushuntirish:
// Kamola kitoblar ro'yxatidan faqat roman va she'rlarni tanlamoqchi.
// LibraryBooks type'idan Pick yordamida ChosenBooks yarating.

// - Type:
type LibraryBooks = {
  novel: string;
  poetry: string;
  biography: string;
  history: string;
};

// - Code snippet:
type ChosenBooks = Pick<LibraryBooks, "novel" | "poetry">;

// 6-masala
// - Tushuntirish:
// Sardor sport jihozlaridan faqat to'p va raketkani tanlamoqchi.
// SportEquipment type'idan Pick yordamida SelectedEquipment yarating.

// - Type:
type SportEquipment = {
  ball: string;
  racket: string;
  shoes: string;
  gloves: string;
};

// - Code snippet:
type SelectedEquipment = Pick<SportEquipment, "ball" | "racket">;

// 7-masala
// - Tushuntirish:
// Madina ranglar ro'yxatidan faqat qizil va ko'kni tanlamoqchi.
// ColorPalette type'idan Pick yordamida ChosenColors yarating.

// - Type:
type ColorPalette = {
  red: string;
  blue: string;
  green: string;
  yellow: string;
};

// - Code snippet:
type ChosenColors = Pick<ColorPalette, "red" | "blue">;

// 8-masala
// - Tushuntirish:
// Jasur musiqiy asboblardan faqat gitara va pianinoni tanlamoqchi.
// MusicInstruments type'idan Pick yordamida SelectedInstruments yarating.

// - Type:
type MusicInstruments = {
  guitar: string;
  piano: string;
  violin: string;
  drum: string;
};

// - Code snippet:
type SelectedInstruments = Pick<MusicInstruments, "guitar" | "piano">;

// 9-masala
// - Tushuntirish:
// Nigora filmlar ro'yxatidan faqat komediya va dramani tanlamoqchi.
// MovieList type'idan Pick yordamida ChosenMovies yarating.

// - Type:
type MovieList = {
  comedy: string;
  drama: string;
  action: string;
  sciFi: string;
};

// - Code snippet:
type ChosenMovies = Pick<MovieList, "comedy" | "drama">;

// 10-masala
// - Tushuntirish:
// Farrux hayvonlar ro'yxatidan faqat mushuk va itni tanlamoqchi.
// PetList type'idan Pick yordamida ChosenPets yarating.

// - Type:
type PetList = {
  cat: string;
  dog: string;
  bird: string;
  fish: string;
};

// - Code snippet:
type ChosenPets = Pick<PetList, "cat" | "dog">;

// =============================================
// ================ Omit =================
// =============================================

// 1-masala
// - Tushuntirish:
// Oyjamol taomlar ro'yxatidan lagmonni olib tashlamoqchi.
// FullMenu type'idan Omit yordamida NoLagmonMenu yarating.

// - Type:
type FullMenu = {
  plov: string;
  shashlik: string;
  lagmon: string;
  samsa: string;
};

// - Code snippet:
type NoLagmonMenu = Omit<FullMenu, "lagmon">;

// 2-masala
// - Tushuntirish:
// Alisher kostyumidan peshonani olib tashlamoqchi.
// FullCostume type'idan Omit yordamida NoCapeCostume yarating.

// - Type:
type FullCostume = {
  mask: string;
  cape: string;
  belt: string;
  boots: string;
};

// - Code snippet:
type NoCapeCostume = Omit<FullCostume, "mask" | "cape">;

// 3-masala
// - Tushuntirish:
// Zulfiya bog'idan kungaboqarni olib tashlamoqchi.
// FullGarden type'idan Omit yordamida NoSunflowerGarden yarating.

// - Type:
type FullGarden = {
  rose: number;
  tulip: number;
  sunflower: number;
  daisy: number;
};

// - Code snippet:
type NoSunflowerGarden = Omit<FullGarden, "sunflower">;

// 4-masala
// - Tushuntirish:
// Bobur sayohat rejasidan Nyu-Yorkni olib tashlamoqchi.
// FullTravel type'idan Omit yordamida NoNewYorkTravel yarating.

// - Type:
type FullTravel = {
  paris: boolean;
  tokyo: boolean;
  newYork: boolean;
  london: boolean;
};

// - Code snippet:
type NoNewYorkTravel = Omit<FullTravel, "newYork">;

// 5-masala
// - Tushuntirish:
// Kamola kitoblar ro'yxatidan tarixni olib tashlamoqchi.
// FullBooks type'idan Omit yordamida NoHistoryBooks yarating.

// - Type:
type FullBooks = {
  novel: string;
  poetry: string;
  biography: string;
  history: string;
};

// - Code snippet:
type NoHistoryBooks = Omit<FullBooks, "history">;

// 6-masala
// - Tushuntirish:
// Sardor sport jihozlaridan qo'lqopni olib tashlamoqchi.
// FullGear type'idan Omit yordamida NoGlovesGear yarating.

// - Type:
type FullGear = {
  ball: string;
  racket: string;
  shoes: string;
  gloves: string;
};

// - Code snippet:
type NoGlovesGear = Omit<FullGear, "gloves">;

// 7-masala
// - Tushuntirish:
// Madina ranglar ro'yxatidan sariqni olib tashlamoqchi.
// FullPalette type'idan Omit yordamida NoYellowPalette yarating.

// - Type:
type FullPalette = {
  red: string;
  blue: string;
  green: string;
  yellow: string;
};

// - Code snippet:
type NoYellowPalette = Omit<FullPalette, "yellow">;

// 8-masala
// - Tushuntirish:
// Jasur musiqiy asboblardan barabanni olib tashlamoqchi.
// FullInstruments type'idan Omit yordamida NoDrumInstruments yarating.

// - Type:
type FullInstruments = {
  guitar: string;
  piano: string;
  violin: string;
  drum: string;
};

// - Code snippet:
type NoDrumInstruments = Omit<FullInstruments, "drum">;

// 9-masala
// - Tushuntirish:
// Nigora filmlar ro'yxatidan ilmiy fantastikani olib tashlamoqchi.
// FullMovies type'idan Omit yordamida NoSciFiMovies yarating.

// - Type:
type FullMovies = {
  comedy: string;
  drama: string;
  action: string;
  sciFi: string;
};

// - Code snippet:
type NoSciFiMovies = Omit<FullMovies, "sciFi">;

// 10-masala
// - Tushuntirish:
// Farrux hayvonlar ro'yxatidan baliqni olib tashlamoqchi.
// FullPets type'idan Omit yordamida NoFishPets yarating.

// - Type:
type FullPets = {
  cat: string;
  dog: string;
  bird: string;
  fish: string;
};

// - Code snippet:
type NoFishPets = Omit<FullPets, "fish">;

// =============================================
// ================ Exclude =================
// =============================================

// 1-masala
// - Tushuntirish:
// Oyjamol taomlar ro'yxatidan lagmonni chiqarib tashlamoqchi.
// FoodUnion type'idan Exclude yordamida NoLagmon yarating.

// - Type:
type FoodUnion = "plov" | "shashlik" | "lagmon" | "samsa";

// - Code snippet:
type NoLagmon = Exclude<FoodUnion, "lagmon">;

// 2-masala
// - Tushuntirish:
// Alisher kostyum qismlaridan peshonani chiqarib tashlamoqchi.
// CostumeUnion type'idan Exclude yordamida NoCape yarating.

// - Type:
type CostumeUnion = "mask" | "cape" | "belt" | "boots";

// - Code snippet:
type NoCape = Exclude<CostumeUnion, "cape" | "mask">;

// 3-masala
// - Tushuntirish:
// Zulfiya gullardan kungaboqarni chiqarib tashlamoqchi.
// FlowerUnion type'idan Exclude yordamida NoSunflower yarating.

// - Type:
type FlowerUnion = "rose" | "tulip" | "sunflower" | "daisy";

// - Code snippet:
type NoSunflower = Exclude<FlowerUnion, "sunflower">;

// 4-masala
// - Tushuntirish:
// Bobur sayohat joylaridan Nyu-Yorkni chiqarib tashlamoqchi.
// TravelUnion type'idan Exclude yordamida NoNewYork yarating.

// - Type:
type TravelUnion = "paris" | "tokyo" | "newYork" | "london";

// - Code snippet:
type NoNewYork = Exclude<TravelUnion, "newYork">;

// 5-masala
// - Tushuntirish:
// Kamola kitob turlaridan tarixni chiqarib tashlamoqchi.
// BookUnion type'idan Exclude yordamida NoHistory yarating.

// - Type:
type BookUnion = "novel" | "poetry" | "biography" | "history";

// - Code snippet:
type NoHistory = Exclude<BookUnion, "history">;

// 6-masala
// - Tushuntirish:
// Sardor sport jihozlaridan qo'lqopni chiqarib tashlamoqchi.
// GearUnion type'idan Exclude yordamida NoGloves yarating.

// - Type:
type GearUnion = "ball" | "racket" | "shoes" | "gloves";

// - Code snippet:
type NoGloves = Exclude<GearUnion, "gloves">;

// 7-masala
// - Tushuntirish:
// Madina ranglardan sariqni chiqarib tashlamoqchi.
// ColorUnion type'idan Exclude yordamida NoYellow yarating.

// - Type:
type ColorUnion = "red" | "blue" | "green" | "yellow";

// - Code snippet:
type NoYellow = Exclude<ColorUnion, "yellow">;

// 8-masala
// - Tushuntirish:
// Jasur musiqiy asboblardan barabanni chiqarib tashlamoqchi.
// InstrumentUnion type'idan Exclude yordamida NoDrum yarating.

// - Type:
type InstrumentUnion = "guitar" | "piano" | "violin" | "drum";

// - Code snippet:
type NoDrum = Exclude<InstrumentUnion, "drum">;

// 9-masala
// - Tushuntirish:
// Nigora filmlardan ilmiy fantastikani chiqarib tashlamoqchi.
// MovieUnion type'idan Exclude yordamida NoSciFi yarating.

// - Type:
type MovieUnion = "comedy" | "drama" | "action" | "sciFi";

// - Code snippet:
type NoSciFi = Exclude<MovieUnion, "sciFi">;

// 10-masala
// - Tushuntirish:
// Farrux hayvonlardan baliqni chiqarib tashlamoqchi.
// PetUnion type'idan Exclude yordamida NoFish yarating.

// - Type:
type PetUnion = "cat" | "dog" | "bird" | "fish";

// - Code snippet:
type NoFish = Exclude<PetUnion, "fish">;

// =============================================
// ================ Extract =================
// =============================================

// 1-masala
// - Tushuntirish:
// Oyjamol taomlar ro'yxatidan faqat plov va shashlikni tanlamoqchi.
// FoodUnion type'idan Extract yordamida OnlyPlovShashlik yarating.

// - Type:
type FoodUnion = "plov" | "shashlik" | "lagmon" | "samsa";

// - Code snippet:
type OnlyPlovShashlik = Extract<FoodUnion, "plov" | "shashlik">;

// 2-masala
// - Tushuntirish:
// Alisher kostyum qismlaridan faqat maska va peshonani tanlamoqchi.
// CostumeUnion type'idan Extract yordamida OnlyMaskCape yarating.

// - Type:
type CostumeUnion = "mask" | "cape" | "belt" | "boots";

// - Code snippet:
type OnlyMaskCape = Extract<CostumeUnion, "mask" | "cape">;

// 3-masala
// - Tushuntirish:
// Zulfiya gullardan faqat atirgul va lolani tanlamoqchi.
// FlowerUnion type'idan Extract yordamida OnlyRoseTulip yarating.

// - Type:
type FlowerUnion = "rose" | "tulip" | "sunflower" | "daisy";

// - Code snippet:
type OnlyRoseTulip = Extract<FlowerUnion, "rose" | "tulip">;

// 4-masala
// - Tushuntirish:
// Bobur sayohat joylaridan faqat Parij va Tokioni tanlamoqchi.
// TravelUnion type'idan Extract yordamida OnlyParisTokyo yarating.

// - Type:
type TravelUnion = "paris" | "tokyo" | "newYork" | "london";

// - Code snippet:
type OnlyParisTokyo = Extract<TravelUnion, "paris" | "tokyo">;

// 5-masala
// - Tushuntirish:
// Kamola kitob turlaridan faqat roman va she'rlarni tanlamoqchi.
// BookUnion type'idan Extract yordamida OnlyNovelPoetry yarating.

// - Type:
type BookUnion = "novel" | "poetry" | "biography" | "history";

// - Code snippet:
type OnlyNovelPoetry = Extract<BookUnion, "novel" | "poetry">;

// 6-masala
// - Tushuntirish:
// Sardor sport jihozlaridan faqat to'p va raketkani tanlamoqchi.
// GearUnion type'idan Extract yordamida OnlyBallRacket yarating.

// - Type:
type GearUnion = "ball" | "racket" | "shoes" | "gloves";

// - Code snippet:
type OnlyBallRacket = Extract<GearUnion, "ball" | "racket">;

// 7-masala
// - Tushuntirish:
// Madina ranglardan faqat qizil va ko'kni tanlamoqchi.
// ColorUnion type'idan Extract yordamida OnlyRedBlue yarating.

// - Type:
type ColorUnion = "red" | "blue" | "green" | "yellow";

// - Code snippet:
type OnlyRedBlue = Extract<ColorUnion, "red" | "blue">;

// 8-masala
// - Tushuntirish:
// Jasur musiqiy asboblardan faqat gitara va pianinoni tanlamoqchi.
// InstrumentUnion type'idan Extract yordamida OnlyGuitarPiano yarating.

// - Type:
type InstrumentUnion = "guitar" | "piano" | "violin" | "drum";

// - Code snippet:
type OnlyGuitarPiano = Extract<InstrumentUnion, "guitar" | "piano">;

// 9-masala
// - Tushuntirish:
// Nigora filmlardan faqat komediya va dramani tanlamoqchi.
// MovieUnion type'idan Extract yordamida OnlyComedyDrama yarating.

// - Type:
type MovieUnion = "comedy" | "drama" | "action" | "sciFi";

// - Code snippet:
type OnlyComedyDrama = Extract<MovieUnion, "comedy" | "drama">;

// 10-masala
// - Tushuntirish:
// Farrux hayvonlardan faqat mushuk va itni tanlamoqchi.
// PetUnion type'idan Extract yordamida OnlyCatDog yarating.

// - Type:
type PetUnion = "cat" | "dog" | "bird" | "fish";

// - Code snippet:
type OnlyCatDog = Extract<PetUnion, "cat" | "dog">;

// =============================================
// ================ Required =================
// =============================================

// 1-masala
// - Tushuntirish:
// Oyjamol taomlar ro'yxatidagi barcha maydonlarni majburiy qilmoqchi.
// OptionalMenu type'idan Required yordamida FullMenu yarating.

// - Type:
type OptionalMenu = {
  plov?: string;
  shashlik?: string;
  lagmon?: string;
};

// - Code snippet:
type FullMenus = Required<OptionalMenu>;

// 2-masala
// - Tushuntirish:
// Alisher kostyumidagi barcha qismlarni majburiy qilmoqchi.
// OptionalCostume type'idan Required yordamida CompleteCostume yarating.

// - Type:
type OptionalCostume = {
  mask?: string;
  cape?: string;
  boots?: string;
};

// - Code snippet:
type CompleteCostume = Required<OptionalColors>;

// 3-masala
// - Tushuntirish:
// Zulfiya bog'idagi gullarni majburiy qilmoqchi.
// OptionalGarden type'idan Required yordamida FullGarden yarating.

// - Type:
type OptionalGardens = {
  rose?: number;
  tulip?: number;
  sunflower?: number;
};

// - Code snippet:
type FullGardens = Required<OptionalGardens>;

// 4-masala
// - Tushuntirish:
// Bobur sayohat rejasidagi barcha joylarni majburiy qilmoqchi.
// OptionalTravel type'idan Required yordamida CompleteTravel yarating.

// - Type:
type OptionalTravel = {
  paris?: boolean;
  tokyo?: boolean;
  newYork?: boolean;
};

// - Code snippet:
type CompleteTravel = Required<OptionalTravel>;

// 5-masala
// - Tushuntirish:
// Kamola kitoblar ro'yxatidagi barcha turlarni majburiy qilmoqchi.
// OptionalBooks type'idan Required yordamida FullBooks yarating.

// - Type:
type OptionalBook = {
  novel?: string;
  poetry?: string;
  biography?: string;
};

// - Code snippet:
type FullBook = Required<OptionalBook>;

// 6-masala
// - Tushuntirish:
// Sardor sport jihozlarini majburiy qilmoqchi.
// OptionalGear type'idan Required yordamida CompleteGear yarating.

// - Type:
type OptionalGear = {
  ball?: string;
  racket?: string;
  shoes?: string;
};

// - Code snippet:
type CompleteGear = Required<OptionalGear>;

// 7-masala
// - Tushuntirish:
// Madina ranglar ro'yxatidagi barcha ranglarni majburiy qilmoqchi.
// OptionalPalette type'idan Required yordamida FullPalette yarating.

// - Type:
type OptionalPalette = {
  red?: string;
  blue?: string;
  green?: string;
};

// - Code snippet:
type FullPalettes = Required<OptionalPalette>;

// 8-masala
// - Tushuntirish:
// Jasur musiqiy asboblarni majburiy qilmoqchi.
// OptionalInstruments type'idan Required yordamida CompleteInstruments yarating.

// - Type:
type OptionalInstruments = {
  guitar?: string;
  piano?: string;
  violin?: string;
};

// - Code snippet:
type CompleteInstruments = Required<OptionalInstruments>;

// 9-masala
// - Tushuntirish:
// Nigora filmlar ro'yxatidagi barcha turlarni majburiy qilmoqchi.
// OptionalMovies type'idan Required yordamida FullMovies yarating.

// - Type:
type OptionalMovie = {
  comedy?: string;
  drama?: string;
  action?: string;
};

// - Code snippet:
type FullMovie = Required<OptionalMovie>;

// 10-masala
// - Tushuntirish:
// Farrux hayvonlar ro'yxatidagi barcha hayvonlarni majburiy qilmoqchi.
// OptionalPets type'idan Required yordamida FullPets yarating.

// - Type:
type OptionalPets = {
  cat?: string;
  dog?: string;
  bird?: string;
};

// - Code snippet:
type FullPet = Required<OptionalPets>;

// =============================================
// ================ NonNullable =================
// =============================================

// 1-masala
// - Tushuntirish:
// Oyjamol taomlar ro'yxatida null yoki undefined bo'lmasligini xohlaydi.
// NullableFood type'idan NonNullable yordamida SureFood yarating.

// - Type:
type NullableFood = string | null | undefined;

// - Code snippet:
type SureFood = NonNullable<NullableFood>;

// 2-masala
// - Tushuntirish:
// Alisher kostyum qismlarida null yoki undefined bo'lmasligini xohlaydi.
// NullableCostume type'idan NonNullable yordamida SureCostume yarating.

// - Type:
type NullableCostume = string | null | undefined;

// - Code snippet:
type SureCostume = NonNullable<NullableCostume>;

// 3-masala
// - Tushuntirish:
// Zulfiya gullarda null yoki undefined bo'lmasligini xohlaydi.
// NullableFlower type'idan NonNullable yordamida SureFlower yarating.

// - Type:
type NullableFlower = number | null | undefined;

// - Code snippet:
type SureFlower = NonNullable<NullableFlower>;

// 4-masala
// - Tushuntirish:
// Bobur sayohat joylarida null yoki undefined bo'lmasligini xohlaydi.
// NullableTravel type'idan NonNullable yordamida SureTravel yarating.

// - Type:
type NullableTravel = boolean | null | undefined;

// - Code snippet:
type SureTravel = NonNullable<NullableTravel>;

// 5-masala
// - Tushuntirish:
// Kamola kitoblarda null yoki undefined bo'lmasligini xohlaydi.
// NullableBook type'idan NonNullable yordamida SureBook yarating.

// - Type:
type NullableBook = string | null | undefined;

// - Code snippet:
type SureBook = NonNullable<NullableBook>;

// 6-masala
// - Tushuntirish:
// Sardor sport jihozlarida null yoki undefined bo'lmasligini xohlaydi.
// NullableGear type'idan NonNullable yordamida SureGear yarating.

// - Type:
type NullableGear = string | null | undefined;

// - Code snippet:
type SureGear = NonNullable<NullableGear>;

// 7-masala
// - Tushuntirish:
// Madina ranglarda null yoki undefined bo'lmasligini xohlaydi.
// NullableColor type'idan NonNullable yordamida SureColor yarating.

// - Type:
type NullableColor = string | null | undefined;

// - Code snippet:
type SureColor = NonNullable<NullableColor>;

// 8-masala
// - Tushuntirish:
// Jasur musiqiy asboblarda null yoki undefined bo'lmasligini xohlaydi.
// NullableInstrument type'idan NonNullable yordamida SureInstrument yarating.

// - Type:
type NullableInstrument = string | null | undefined;

// - Code snippet:
type SureInstrument = NonNullable<NullableInstrument>;

// 9-masala
// - Tushuntirish:
// Nigora filmlarda null yoki undefined bo'lmasligini xohlaydi.
// NullableMovie type'idan NonNullable yordamida SureMovie yarating.

// - Type:
type NullableMovie = string | null | undefined;

// - Code snippet:
type SureMovie = NonNullable<NullableMovie>;

// 10-masala
// - Tushuntirish:
// Farrux hayvonlarda null yoki undefined bo'lmasligini xohlaydi.
// NullablePet type'idan NonNullable yordamida SurePet yarating.

// - Type:
type NullablePet = string | null | undefined;

// - Code snippet:
type SurePet = NonNullable<NullablePet>;
