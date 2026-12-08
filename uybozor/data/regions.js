// O'zbekiston ma'muriy-hududiy birliklari
export const regions = [
  {
    id: 'toshkent-city',
    name: { uz: 'Toshkent shahri', ru: 'город Ташкент', en: 'Tashkent City' },
    districts: [
      { id: 'bektemir', name: { uz: 'Bektemir', ru: 'Бектемир', en: 'Bektemir' }, mahallas: ['Bektemir', 'Zangi-ota', 'Qo\'shyo\'g\'och'] },
      { id: 'chilonzor', name: { uz: 'Chilonzor', ru: 'Чиланзар', en: 'Chilanzar' }, mahallas: ['Cho\'pon-ota', 'Bunyodkor', 'Qatortol', 'Oqtepa'] },
      { id: 'mirobod', name: { uz: 'Mirobod', ru: 'Мирабад', en: 'Mirabad' }, mahallas: ['Mirobod', 'Shahriston', 'Yunusobod'] },
      { id: 'mirzo-ulugbek', name: { uz: 'Mirzo Ulug\'bek', ru: 'Мирзо Улугбек', en: 'Mirzo Ulugbek' }, mahallas: ['Bog\'ishamol', 'Oltintepa', 'TTZ'] },
      { id: 'olmazor', name: { uz: 'Olmazor', ru: 'Алмазар', en: 'Olmazor' }, mahallas: ['Olmazor', 'Sebzor', 'Qorasaroy'] },
      { id: 'sergeli', name: { uz: 'Sergeli', ru: 'Сергели', en: 'Sergeli' }, mahallas: ['Sergeli', 'Yangi Sergeli', 'Qo\'yliq'] },
      { id: 'shayxontohur', name: { uz: 'Shayxontohur', ru: 'Шайхантахур', en: 'Shaykhantahur' }, mahallas: ['Labzak', 'Eski shahar', 'Kulmas'] },
      { id: 'uchtepa', name: { uz: 'Uchtepa', ru: 'Учтепа', en: 'Uchtepa' }, mahallas: ['Uchtepa', 'Qizil Shol', 'Chuqur'] },
      { id: 'yakkasaroy', name: { uz: 'Yakkasaroy', ru: 'Яккасарай', en: 'Yakkasaray' }, mahallas: ['Yakkasaroy', 'Shota Rustaveli', 'Bog\'ko\'cha'] },
      { id: 'yunusobod', name: { uz: 'Yunusobod', ru: 'Юнусабад', en: 'Yunusabad' }, mahallas: ['Yunusobod', 'Mingchinor', 'Shavkat'] },
      { id: 'yangihayot', name: { uz: 'Yangihayot', ru: 'Янгихаят', en: 'Yangihayot' }, mahallas: ['Yangihayot', 'Qo\'yliq', 'Choshtepa'] }
    ]
  },
  {
    id: 'toshkent-region',
    name: { uz: 'Toshkent viloyati', ru: 'Ташкентская область', en: 'Tashkent Region' },
    districts: [
      { id: 'bekobod', name: { uz: 'Bekobod', ru: 'Бекабад', en: 'Bekabad' }, mahallas: ['Bekobod', 'Qorakul'] },
      { id: 'bo\'ka', name: { uz: 'Bo\'ka', ru: 'Бука', en: 'Buka' }, mahallas: ['Bo\'ka', 'Keles'] },
      { id: 'chinoz', name: { uz: 'Chinoz', ru: 'Чиназ', en: 'Chinaz' }, mahallas: ['Chinoz', 'Guliston'] },
      { id: 'qibray', name: { uz: 'Qibray', ru: 'Кибрай', en: 'Qibray' }, mahallas: ['Qibray', 'Salar'] },
      { id: 'ohangaron', name: { uz: 'Ohangaron', ru: 'Ахангаран', en: 'Ohangaron' }, mahallas: ['Ohangaron', 'Toshloq'] },
      { id: 'parkent', name: { uz: 'Parkent', ru: 'Паркент', en: 'Parkent' }, mahallas: ['Parkent', 'Boshqizilsoy'] },
      { id: 'piskent', name: { uz: 'Piskent', ru: 'Пскент', en: 'Piskent' }, mahallas: ['Piskent', 'Murotali'] },
      { id: 'toshkent-dist', name: { uz: 'Toshkent tumani', ru: 'Ташкентский район', en: 'Tashkent District' }, mahallas: ['Toshkent', 'Qo\'rg\'ontepa'] },
      { id: 'zorabek', name: { uz: 'Zorabek', ru: 'Зарабек', en: 'Zarabek' }, mahallas: ['Zorabek', 'Qizilqum'] },
      { id: 'angren', name: { uz: 'Angren', ru: 'Ангрен', en: 'Angren' }, mahallas: ['Angren', 'Qorabog\''] },
      { id: 'olmaliq', name: { uz: 'Olmaliq', ru: 'Алмалык', en: 'Almalyk' }, mahallas: ['Olmaliq', 'Qorakamar'] },
      { id: 'chirchiq', name: { uz: 'Chirchiq', ru: 'Чирчик', en: 'Chirchiq' }, mahallas: ['Chirchiq', 'Guliston'] },
      { id: 'nurafshon', name: { uz: 'Nurafshon', ru: 'Нурафшон', en: 'Nurafshon' }, mahallas: ['Nurafshon', 'Yangi hayot'] }
    ]
  },
  {
    id: 'andijon',
    name: { uz: 'Andijon viloyati', ru: 'Андижанская область', en: 'Andijan Region' },
    districts: [
      { id: 'andijon-city', name: { uz: 'Andijon shahri', ru: 'город Андижан', en: 'Andijan City' }, mahallas: ['Andijon', 'Bog\'ishamol'] },
      { id: 'asaka', name: { uz: 'Asaka', ru: 'Асака', en: 'Asaka' }, mahallas: ['Asaka', 'Qo\'rg\'ontepa'] },
      { id: 'baliqchi', name: { uz: 'Baliqchi', ru: 'Балыкчи', en: 'Baliqchi' }, mahallas: ['Baliqchi', 'Xo\'jaobod'] },
      { id: 'boz', name: { uz: 'Boz', ru: 'Боз', en: 'Boz' }, mahallas: ['Boz', 'Qiziltepa'] },
      { id: 'buloqboshi', name: { uz: 'Buloqboshi', ru: 'Булакбаши', en: 'Buloqboshi' }, mahallas: ['Buloqboshi', 'Yangi bozor'] },
      { id: 'jalolquduq', name: { uz: 'Jalolquduq', ru: 'Джалалкудук', en: 'Jalolquduq' }, mahallas: ['Jalolquduq', 'Qo\'shqo\'rg\'on'] },
      { id: 'marhamat', name: { uz: 'Marhamat', ru: 'Мархамат', en: 'Marhamat' }, mahallas: ['Marhamat', 'Qoratepa'] },
      { id: 'oltinko\'l', name: { uz: 'Oltinko\'l', ru: 'Алтынкуль', en: 'Oltinkol' }, mahallas: ['Oltinko\'l', 'Qizilqum'] },
      { id: 'paxtaobod', name: { uz: 'Paxtaobod', ru: 'Пахтаабад', en: 'Pakhtaabad' }, mahallas: ['Paxtaobod', 'Guliston'] },
      { id: 'qo\'rg\'ontepa', name: { uz: 'Qo\'rg\'ontepa', ru: 'Кургантепа', en: 'Kurgantepa' }, mahallas: ['Qo\'rg\'ontepa', 'Yangiyo\'l'] },
      { id: 'shahrixon', name: { uz: 'Shahrixon', ru: 'Шахрихан', en: 'Shahrikhan' }, mahallas: ['Shahrixon', 'Bog\'ishamol'] },
      { id: 'xo\'jaobod', name: { uz: 'Xo\'jaobod', ru: 'Ходжаабад', en: 'Khojaabad' }, mahallas: ['Xo\'jaobod', 'Qorabog\''] },
      { id: 'xunobod', name: { uz: 'Xunobod', ru: 'Хунабад', en: 'Khunabad' }, mahallas: ['Xunobod', 'Oqtepa'] },
      { id: 'ulug\'nor', name: { uz: 'Ulug\'nor', ru: 'Улугнор', en: 'Ulugnor' }, mahallas: ['Ulug\'nor', 'Qizilqum'] }
    ]
  },
  {
    id: 'buxoro',
    name: { uz: 'Buxoro viloyati', ru: 'Бухарская область', en: 'Bukhara Region' },
    districts: [
      { id: 'buxoro-city', name: { uz: 'Buxoro shahri', ru: 'город Бухара', en: 'Bukhara City' }, mahallas: ['Buxoro', 'Jondor'] },
      { id: 'jondor', name: { uz: 'Jondor', ru: 'Джандар', en: 'Jondor' }, mahallas: ['Jondor', 'Qorako\'l'] },
      { id: 'kogon', name: { uz: 'Kogon', ru: 'Каган', en: 'Kogon' }, mahallas: ['Kogon', 'Qorako\'l'] },
      { id: 'olot', name: { uz: 'Olot', ru: 'Алат', en: 'Olot' }, mahallas: ['Olot', 'Qizilqum'] },
      { id: 'peshku', name: { uz: 'Peshku', ru: 'Пешку', en: 'Peshku' }, mahallas: ['Peshku', 'Qizilqum'] },
      { id: 'qorako\'l', name: { uz: 'Qorako\'l', ru: 'Каракуль', en: 'Karakol' }, mahallas: ['Qorako\'l', 'Guliston'] },
      { id: 'qorovulbozor', name: { uz: 'Qorovulbozor', ru: 'Караулбазар', en: 'Korovulbozor' }, mahallas: ['Qorovulbozor', 'Qizilqum'] },
      { id: 'romitan', name: { uz: 'Romitan', ru: 'Ромитан', en: 'Romitan' }, mahallas: ['Romitan', 'Bog\'ishamol'] },
      { id: 'shofirkon', name: { uz: 'Shofirkon', ru: 'Шафиркан', en: 'Shafirkan' }, mahallas: ['Shofirkon', 'Qizilqum'] },
      { id: 'vobkent', name: { uz: 'Vobkent', ru: 'Вабкент', en: 'Vobkent' }, mahallas: ['Vobkent', 'Guliston'] }
    ]
  },
  {
    id: 'fargona',
    name: { uz: 'Farg\'ona viloyati', ru: 'Ферганская область', en: 'Fergana Region' },
    districts: [
      { id: 'fargona-city', name: { uz: 'Farg\'ona shahri', ru: 'город Фергана', en: 'Fergana City' }, mahallas: ['Farg\'ona', 'Bog\'ishamol'] },
      { id: 'quvasoy', name: { uz: 'Quvasoy', ru: 'Кувасай', en: 'Quvasoy' }, mahallas: ['Quvasoy', 'Qizilqum'] },
      { id: 'marg\'ilon', name: { uz: 'Marg\'ilon', ru: 'Маргилан', en: 'Margilan' }, mahallas: ['Marg\'ilon', 'Qizilqum'] },
      { id: 'qo\'qon', name: { uz: 'Qo\'qon', ru: 'Коканд', en: 'Kokand' }, mahallas: ['Qo\'qon', 'Guliston'] },
      { id: 'bag\'dod', name: { uz: 'Bag\'dod', ru: 'Багдад', en: 'Baghdad' }, mahallas: ['Bag\'dod', 'Qizilqum'] },
      { id: 'buvayda', name: { uz: 'Buvayda', ru: 'Бувайда', en: 'Buvayda' }, mahallas: ['Buvayda', 'Guliston'] },
      { id: 'dang\'ara', name: { uz: 'Dang\'ara', ru: 'Дангара', en: 'Dangara' }, mahallas: ['Dang\'ara', 'Qizilqum'] },
      { id: 'furqat', name: { uz: 'Furqat', ru: 'Фуркат', en: 'Furqat' }, mahallas: ['Furqat', 'Bog\'ishamol'] },
      { id: 'oltiariq', name: { uz: 'Oltiariq', ru: 'Алтыарык', en: 'Altiariq' }, mahallas: ['Oltiariq', 'Qizilqum'] },
      { id: 'qo\'shtepa', name: { uz: 'Qo\'shtepa', ru: 'Куштепа', en: 'Kushtepa' }, mahallas: ['Qo\'shtepa', 'Guliston'] },
      { id: 'rishton', name: { uz: 'Rishton', ru: 'Риштан', en: 'Rishton' }, mahallas: ['Rishton', 'Qizilqum'] },
      { id: 'so\'x', name: { uz: 'So\'x', ru: 'Сох', en: 'Sokh' }, mahallas: ['So\'x', 'Bog\'ishamol'] },
      { id: 'toshloq', name: { uz: 'Toshloq', ru: 'Ташлак', en: 'Tashlak' }, mahallas: ['Toshloq', 'Qizilqum'] },
      { id: 'uchko\'prik', name: { uz: 'Uchko\'prik', ru: 'Учкуприк', en: 'Uchkuprik' }, mahallas: ['Uchko\'prik', 'Guliston'] },
      { id: 'yozyovon', name: { uz: 'Yozyovon', ru: 'Язъяван', en: 'Yazyavan' }, mahallas: ['Yozyovon', 'Qizilqum'] }
    ]
  },
  {
    id: 'jizzax',
    name: { uz: 'Jizzax viloyati', ru: 'Джизакская область', en: 'Jizzakh Region' },
    districts: [
      { id: 'jizzax-city', name: { uz: 'Jizzax shahri', ru: 'город Джизак', en: 'Jizzakh City' }, mahallas: ['Jizzax', 'Bog\'ishamol'] },
      { id: 'arnasoy', name: { uz: 'Arnasoy', ru: 'Арнасай', en: 'Arnasay' }, mahallas: ['Arnasoy', 'Qizilqum'] },
      { id: 'baxmal', name: { uz: 'Baxmal', ru: 'Бахмал', en: 'Bakhmal' }, mahallas: ['Baxmal', 'Guliston'] },
      { id: 'do\'stlik', name: { uz: 'Do\'stlik', ru: 'Дустлик', en: 'Dustlik' }, mahallas: ['Do\'stlik', 'Qizilqum'] },
      { id: 'forish', name: { uz: 'Forish', ru: 'Фариш', en: 'Farish' }, mahallas: ['Forish', 'Bog\'ishamol'] },
      { id: 'g\'allaorol', name: { uz: 'G\'allaorol', ru: 'Галлаарал', en: 'Gallaaral' }, mahallas: ['G\'allaorol', 'Qizilqum'] },
      { id: 'paxtakor', name: { uz: 'Paxtakor', ru: 'Пахтакор', en: 'Pakhtakor' }, mahallas: ['Paxtakor', 'Guliston'] },
      { id: 'yangiobod', name: { uz: 'Yangiobod', ru: 'Янгиабад', en: 'Yangiabad' }, mahallas: ['Yangiobod', 'Qizilqum'] },
      { id: 'zafarobod', name: { uz: 'Zafarobod', ru: 'Зафарабад', en: 'Zafarabad' }, mahallas: ['Zafarobod', 'Bog\'ishamol'] },
      { id: 'zarbdor', name: { uz: 'Zarbdor', ru: 'Зарбдар', en: 'Zarbdar' }, mahallas: ['Zarbdor', 'Qizilqum'] },
      { id: 'zomin', name: { uz: 'Zomin', ru: 'Заамин', en: 'Zaamin' }, mahallas: ['Zomin', 'Guliston'] }
    ]
  },
  {
    id: 'xorazm',
    name: { uz: 'Xorazm viloyati', ru: 'Хорезмская область', en: 'Khorezm Region' },
    districts: [
      { id: 'urganch', name: { uz: 'Urganch shahri', ru: 'город Ургенч', en: 'Urgench City' }, mahallas: ['Urganch', 'Bog\'ishamol'] },
      { id: 'xiva', name: { uz: 'Xiva', ru: 'Хива', en: 'Khiva' }, mahallas: ['Xiva', 'Qizilqum'] },
      { id: 'bog\'ot', name: { uz: 'Bog\'ot', ru: 'Багат', en: 'Bogot' }, mahallas: ['Bog\'ot', 'Guliston'] },
      { id: 'gurlan', name: { uz: 'Gurlan', ru: 'Гурлен', en: 'Gurlan' }, mahallas: ['Gurlan', 'Qizilqum'] },
      { id: 'hazorasp', name: { uz: 'Hazorasp', ru: 'Хазарасп', en: 'Hazorasp' }, mahallas: ['Hazorasp', 'Bog\'ishamol'] },
      { id: 'xonqa', name: { uz: 'Xonqa', ru: 'Ханка', en: 'Khanka' }, mahallas: ['Xonqa', 'Qizilqum'] },
      { id: 'shovot', name: { uz: 'Shovot', ru: 'Шават', en: 'Shavat' }, mahallas: ['Shovot', 'Guliston'] },
      { id: 'yangiariq', name: { uz: 'Yangiariq', ru: 'Янгиарык', en: 'Yangiariq' }, mahallas: ['Yangiariq', 'Qizilqum'] },
      { id: 'yangibozor', name: { uz: 'Yangibozor', ru: 'Янгибазар', en: 'Yangibazar' }, mahallas: ['Yangibozor', 'Bog\'ishamol'] },
      { id: 'qo\'shko\'pir', name: { uz: 'Qo\'shko\'pir', ru: 'Кушкупир', en: 'Kushkupir' }, mahallas: ['Qo\'shko\'pir', 'Guliston'] }
    ]
  },
  {
    id: 'namangan',
    name: { uz: 'Namangan viloyati', ru: 'Наманганская область', en: 'Namangan Region' },
    districts: [
      { id: 'namangan-city', name: { uz: 'Namangan shahri', ru: 'город Наманган', en: 'Namangan City' }, mahallas: ['Namangan', 'Bog\'ishamol'] },
      { id: 'chust', name: { uz: 'Chust', ru: 'Чуст', en: 'Chust' }, mahallas: ['Chust', 'Qizilqum'] },
      { id: 'kosonsoy', name: { uz: 'Kosonsoy', ru: 'Касансай', en: 'Kosonsoy' }, mahallas: ['Kosonsoy', 'Guliston'] },
      { id: 'mingbuloq', name: { uz: 'Mingbuloq', ru: 'Мингбулак', en: 'Mingbuloq' }, mahallas: ['Mingbuloq', 'Qizilqum'] },
      { id: 'norin', name: { uz: 'Norin', ru: 'Нарын', en: 'Norin' }, mahallas: ['Norin', 'Bog\'ishamol'] },
      { id: 'pop', name: { uz: 'Pop', ru: 'Пап', en: 'Pop' }, mahallas: ['Pop', 'Guliston'] },
      { id: 'to\'raqo\'rg\'on', name: { uz: 'To\'raqo\'rg\'on', ru: 'Туракурган', en: 'Turakurgan' }, mahallas: ['To\'raqo\'rg\'on', 'Qizilqum'] },
      { id: 'uchqo\'rg\'on', name: { uz: 'Uchqo\'rg\'on', ru: 'Учкурган', en: 'Uchkurgan' }, mahallas: ['Uchqo\'rg\'on', 'Bog\'ishamol'] },
      { id: 'uychi', name: { uz: 'Uychi', ru: 'Уйчи', en: 'Uychi' }, mahallas: ['Uychi', 'Guliston'] },
      { id: 'yangiqo\'rg\'on', name: { uz: 'Yangiqo\'rg\'on', ru: 'Янгикурган', en: 'Yangikurgan' }, mahallas: ['Yangiqo\'rg\'on', 'Qizilqum'] }
    ]
  },
  {
    id: 'navoiy',
    name: { uz: 'Navoiy viloyati', ru: 'Навоийская область', en: 'Navoiy Region' },
    districts: [
      { id: 'navoiy-city', name: { uz: 'Navoiy shahri', ru: 'город Навои', en: 'Navoiy City' }, mahallas: ['Navoiy', 'Bog\'ishamol'] },
      { id: 'zarafshon', name: { uz: 'Zarafshon', ru: 'Зарафшан', en: 'Zarafshan' }, mahallas: ['Zarafshon', 'Qizilqum'] },
      { id: 'konimex', name: { uz: 'Konimex', ru: 'Конимех', en: 'Konimex' }, mahallas: ['Konimex', 'Guliston'] },
      { id: 'qiziltepa', name: { uz: 'Qiziltepa', ru: 'Кызылтепа', en: 'Kyzyltepa' }, mahallas: ['Qiziltepa', 'Qizilqum'] },
      { id: 'navbahor', name: { uz: 'Navbahor', ru: 'Навбахор', en: 'Navbahor' }, mahallas: ['Navbahor', 'Bog\'ishamol'] },
      { id: 'nurota', name: { uz: 'Nurota', ru: 'Нурата', en: 'Nurota' }, mahallas: ['Nurota', 'Guliston'] },
      { id: 'tomdi', name: { uz: 'Tomdi', ru: 'Тамды', en: 'Tomdi' }, mahallas: ['Tomdi', 'Qizilqum'] },
      { id: 'uchquduq', name: { uz: 'Uchquduq', ru: 'Учкудук', en: 'Uchquduq' }, mahallas: ['Uchquduq', 'Bog\'ishamol'] },
      { id: 'xatirchi', name: { uz: 'Xatirchi', ru: 'Хатырчи', en: 'Khatirchi' }, mahallas: ['Xatirchi', 'Guliston'] }
    ]
  },
  {
    id: 'qashqadaryo',
    name: { uz: 'Qashqadaryo viloyati', ru: 'Кашкадарьинская область', en: 'Kashkadarya Region' },
    districts: [
      { id: 'qarshi', name: { uz: 'Qarshi shahri', ru: 'город Карши', en: 'Karshi City' }, mahallas: ['Qarshi', 'Bog\'ishamol'] },
      { id: 'shahrisabz', name: { uz: 'Shahrisabz', ru: 'Шахрисабз', en: 'Shahrisabz' }, mahallas: ['Shahrisabz', 'Qizilqum'] },
      { id: 'chiroqchi', name: { uz: 'Chiroqchi', ru: 'Чиракчи', en: 'Chirakchi' }, mahallas: ['Chiroqchi', 'Guliston'] },
      { id: 'dehqonobod', name: { uz: 'Dehqonobod', ru: 'Дехканабад', en: 'Dehkanabad' }, mahallas: ['Dehqonobod', 'Qizilqum'] },
      { id: 'g\'uzor', name: { uz: 'G\'uzor', ru: 'Гузар', en: 'Guzar' }, mahallas: ['G\'uzor', 'Bog\'ishamol'] },
      { id: 'kasbi', name: { uz: 'Kasbi', ru: 'Касби', en: 'Kasbi' }, mahallas: ['Kasbi', 'Guliston'] },
      { id: 'kitob', name: { uz: 'Kitob', ru: 'Китаб', en: 'Kitab' }, mahallas: ['Kitob', 'Qizilqum'] },
      { id: 'koson', name: { uz: 'Koson', ru: 'Косон', en: 'Koson' }, mahallas: ['Koson', 'Bog\'ishamol'] },
      { id: 'mirishkor', name: { uz: 'Mirishkor', ru: 'Миришкор', en: 'Mirishkor' }, mahallas: ['Mirishkor', 'Guliston'] },
      { id: 'muborak', name: { uz: 'Muborak', ru: 'Мубарек', en: 'Mubarek' }, mahallas: ['Muborak', 'Qizilqum'] },
      { id: 'nishon', name: { uz: 'Nishon', ru: 'Нишан', en: 'Nishan' }, mahallas: ['Nishon', 'Bog\'ishamol'] },
      { id: 'yakkabog\'', name: { uz: 'Yakkabog\'', ru: 'Яккабаг', en: 'Yakkabag' }, mahallas: ['Yakkabog\'', 'Guliston'] }
    ]
  },
  {
    id: 'qoraqalpog\'iston',
    name: { uz: 'Qoraqalpog\'iston Respublikasi', ru: 'Республика Каракалпакстан', en: 'Republic of Karakalpakstan' },
    districts: [
      { id: 'nukus', name: { uz: 'Nukus shahri', ru: 'город Нукус', en: 'Nukus City' }, mahallas: ['Nukus', 'Bog\'ishamol'] },
      { id: 'chimboy', name: { uz: 'Chimboy', ru: 'Чимбай', en: 'Chimbay' }, mahallas: ['Chimboy', 'Qizilqum'] },
      { id: 'ellikqal\'a', name: { uz: 'Ellikqal\'a', ru: 'Элликкала', en: 'Ellikkala' }, mahallas: ['Ellikqal\'a', 'Guliston'] },
      { id: 'kegeyli', name: { uz: 'Kegeyli', ru: 'Кегейли', en: 'Kegeyli' }, mahallas: ['Kegeyli', 'Qizilqum'] },
      { id: 'mo\'ynoq', name: { uz: 'Mo\'ynoq', ru: 'Муйнак', en: 'Muynak' }, mahallas: ['Mo\'ynoq', 'Bog\'ishamol'] },
      { id: 'qanliko\'l', name: { uz: 'Qanliko\'l', ru: 'Канлыкуль', en: 'Kanlykul' }, mahallas: ['Qanliko\'l', 'Guliston'] },
      { id: 'qorao\'zak', name: { uz: 'Qorao\'zak', ru: 'Караузяк', en: 'Karaozak' }, mahallas: ['Qorao\'zak', 'Qizilqum'] },
      { id: 'qo\'ng\'irot', name: { uz: 'Qo\'ng\'irot', ru: 'Кунград', en: 'Kungrad' }, mahallas: ['Qo\'ng\'irot', 'Bog\'ishamol'] },
      { id: 'taxtako\'pir', name: { uz: 'Taxtako\'pir', ru: 'Тахтакупыр', en: 'Takhtakupir' }, mahallas: ['Taxtako\'pir', 'Guliston'] },
      { id: 'to\'rtko\'l', name: { uz: 'To\'rtko\'l', ru: 'Турткуль', en: 'Turtkul' }, mahallas: ['To\'rtko\'l', 'Qizilqum'] },
      { id: 'xojayli', name: { uz: 'Xojayli', ru: 'Ходжейли', en: 'Khojeyli' }, mahallas: ['Xojayli', 'Bog\'ishamol'] },
      { id: 'beruniy', name: { uz: 'Beruniy', ru: 'Беруни', en: 'Beruniy' }, mahallas: ['Beruniy', 'Guliston'] }
    ]
  },
  {
    id: 'samarqand',
    name: { uz: 'Samarqand viloyati', ru: 'Самаркандская область', en: 'Samarkand Region' },
    districts: [
      { id: 'samarqand-city', name: { uz: 'Samarqand shahri', ru: 'город Самарканд', en: 'Samarkand City' }, mahallas: ['Samarqand', 'Bog\'ishamol'] },
      { id: 'kattaqo\'rg\'on', name: { uz: 'Kattaqo\'rg\'on', ru: 'Каттакурган', en: 'Kattakurgan' }, mahallas: ['Kattaqo\'rg\'on', 'Qizilqum'] },
      { id: 'bulung\'ur', name: { uz: 'Bulung\'ur', ru: 'Булунгур', en: 'Bulungur' }, mahallas: ['Bulung\'ur', 'Guliston'] },
      { id: 'ishtixon', name: { uz: 'Ishtixon', ru: 'Иштыхан', en: 'Ishtikhan' }, mahallas: ['Ishtixon', 'Qizilqum'] },
      { id: 'jomboy', name: { uz: 'Jomboy', ru: 'Джамбай', en: 'Jombay' }, mahallas: ['Jomboy', 'Bog\'ishamol'] },
      { id: 'narpay', name: { uz: 'Narpay', ru: 'Нарпай', en: 'Narpay' }, mahallas: ['Narpay', 'Guliston'] },
      { id: 'nurobod', name: { uz: 'Nurobod', ru: 'Нурабад', en: 'Nurobod' }, mahallas: ['Nurobod', 'Qizilqum'] },
      { id: 'oqdaryo', name: { uz: 'Oqdaryo', ru: 'Акдарья', en: 'Oqdaryo' }, mahallas: ['Oqdaryo', 'Bog\'ishamol'] },
      { id: 'paxtachi', name: { uz: 'Paxtachi', ru: 'Пахтачи', en: 'Pakhtachi' }, mahallas: ['Paxtachi', 'Guliston'] },
      { id: 'payariq', name: { uz: 'Payariq', ru: 'Пайарык', en: 'Payariq' }, mahallas: ['Payariq', 'Qizilqum'] },
      { id: 'qo\'shrabot', name: { uz: 'Qo\'shrabot', ru: 'Кошрабад', en: 'Koshrabot' }, mahallas: ['Qo\'shrabot', 'Bog\'ishamol'] },
      { id: 'tayloq', name: { uz: 'Tayloq', ru: 'Тайлак', en: 'Tayloq' }, mahallas: ['Tayloq', 'Guliston'] },
      { id: 'urgut', name: { uz: 'Urgut', ru: 'Ургут', en: 'Urgut' }, mahallas: ['Urgut', 'Qizilqum'] }
    ]
  },
  {
    id: 'sirdaryo',
    name: { uz: 'Sirdaryo viloyati', ru: 'Сырдарьинская область', en: 'Syrdarya Region' },
    districts: [
      { id: 'guliston', name: { uz: 'Guliston shahri', ru: 'город Гулистан', en: 'Gulistan City' }, mahallas: ['Guliston', 'Bog\'ishamol'] },
      { id: 'shirin', name: { uz: 'Shirin', ru: 'Ширин', en: 'Shirin' }, mahallas: ['Shirin', 'Qizilqum'] },
      { id: 'yangiyer', name: { uz: 'Yangiyer', ru: 'Янгиер', en: 'Yangiyer' }, mahallas: ['Yangiyer', 'Guliston'] },
      { id: 'boyovut', name: { uz: 'Boyovut', ru: 'Баявут', en: 'Boyovut' }, mahallas: ['Boyovut', 'Qizilqum'] },
      { id: 'sardoba', name: { uz: 'Sardoba', ru: 'Сардоба', en: 'Sardoba' }, mahallas: ['Sardoba', 'Bog\'ishamol'] },
      { id: 'sayxunobod', name: { uz: 'Sayxunobod', ru: 'Сайхунабад', en: 'Saykhunabad' }, mahallas: ['Sayxunobod', 'Guliston'] },
      { id: 'sirdaryo-dist', name: { uz: 'Sirdaryo tumani', ru: 'Сырдарьинский район', en: 'Syrdarya District' }, mahallas: ['Sirdaryo', 'Qizilqum'] },
      { id: 'xovos', name: { uz: 'Xovos', ru: 'Хавас', en: 'Khavas' }, mahallas: ['Xovos', 'Bog\'ishamol'] },
      { id: 'mirzaobod', name: { uz: 'Mirzaobod', ru: 'Мирзаабад', en: 'Mirzaabad' }, mahallas: ['Mirzaobod', 'Guliston'] }
    ]
  },
  {
    id: 'surxondaryo',
    name: { uz: 'Surxondaryo viloyati', ru: 'Сурхандарьинская область', en: 'Surkhandarya Region' },
    districts: [
      { id: 'termiz', name: { uz: 'Termiz shahri', ru: 'город Термез', en: 'Termez City' }, mahallas: ['Termiz', 'Bog\'ishamol'] },
      { id: 'angor', name: { uz: 'Angor', ru: 'Ангор', en: 'Angor' }, mahallas: ['Angor', 'Qizilqum'] },
      { id: 'bandixon', name: { uz: 'Bandixon', ru: 'Бандихан', en: 'Bandikhan' }, mahallas: ['Bandixon', 'Guliston'] },
      { id: 'boysun', name: { uz: 'Boysun', ru: 'Байсун', en: 'Boysun' }, mahallas: ['Boysun', 'Qizilqum'] },
      { id: 'denov', name: { uz: 'Denov', ru: 'Денау', en: 'Denov' }, mahallas: ['Denov', 'Bog\'ishamol'] },
      { id: 'jarqo\'rg\'on', name: { uz: 'Jarqo\'rg\'on', ru: 'Джаркурган', en: 'Jarkurgan' }, mahallas: ['Jarqo\'rg\'on', 'Guliston'] },
      { id: 'muzrabot', name: { uz: 'Muzrabot', ru: 'Музрабад', en: 'Muzrabot' }, mahallas: ['Muzrabot', 'Qizilqum'] },
      { id: 'oltinsoy', name: { uz: 'Oltinsoy', ru: 'Алтынсай', en: 'Oltinsoy' }, mahallas: ['Oltinsoy', 'Bog\'ishamol'] },
      { id: 'qiziriq', name: { uz: 'Qiziriq', ru: 'Кизирик', en: 'Kizirik' }, mahallas: ['Qiziriq', 'Guliston'] },
      { id: 'qumqo\'rg\'on', name: { uz: 'Qumqo\'rg\'on', ru: 'Кумкурган', en: 'Kumkurgan' }, mahallas: ['Qumqo\'rg\'on', 'Qizilqum'] },
      { id: 'sariosiyo', name: { uz: 'Sariosiyo', ru: 'Сариасия', en: 'Sariosiyo' }, mahallas: ['Sariosiyo', 'Bog\'ishamol'] },
      { id: 'sherobod', name: { uz: 'Sherobod', ru: 'Шерабад', en: 'Sherobod' }, mahallas: ['Sherobod', 'Guliston'] },
      { id: 'sho\'rchi', name: { uz: 'Sho\'rchi', ru: 'Шурчи', en: 'Shurchi' }, mahallas: ['Sho\'rchi', 'Qizilqum'] },
      { id: 'uzun', name: { uz: 'Uzun', ru: 'Узун', en: 'Uzun' }, mahallas: ['Uzun', 'Bog\'ishamol'] }
    ]
  }
];

export function getRegionById(id) {
  return regions.find(r => r.id === id);
}

export function getDistrictById(regionId, districtId) {
  const region = getRegionById(regionId);
  if (!region) return null;
  return region.districts.find(d => d.id === districtId);
}

export function getRegionName(regionId, lang = 'uz') {
  const region = getRegionById(regionId);
  return region ? region.name[lang] || region.name.uz : '';
}

export function getDistrictName(regionId, districtId, lang = 'uz') {
  const district = getDistrictById(regionId, districtId);
  return district ? district.name[lang] || district.name.uz : '';
}