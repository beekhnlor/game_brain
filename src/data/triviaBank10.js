const item = (hint, answer, th, lo, en) => ({
  hint, answer, question: th[0], choices: th[1], explain: th[2], roast: th[3],
  i18n: {
    th: { question: th[0], choices: th[1], explain: th[2], roast: th[3] },
    lo: { question: lo[0], choices: lo[1], explain: lo[2], roast: lo[3] },
    en: { question: en[0], choices: en[1], explain: en[2], roast: en[3] },
  },
});

export const TRIVIA_BANK_10 = [
  item("gk_asia", 0,
    ["ประเทศไทยตั้งอยู่ในทวีปใด?", ["เอเชีย", "ยุโรป", "อเมริกาใต้"], "ไทยอยู่ในภูมิภาคเอเชียตะวันออกเฉียงใต้ ซึ่งเป็นส่วนหนึ่งของทวีปเอเชีย", "ยืนอยู่เอเชียยังตอบเป็นยุโรป!"],
    ["ປະເທດລາວຕັ້ງຢູ່ທະວີບໃດ?", ["ອາຊີ", "ເອີຣົບ", "ອາເມລິກາໃຕ້"], "ລາວຢູ່ໃນພູມິພາກອາຊີຕາເວັນອອກສຽງໃຕ້", "ຢືນຢູ່ອາຊີຍັງຕອບເປັນເອີຣົບ!"],
    ["Thailand is in which continent?", ["Asia", "Europe", "South America"], "Thailand is in Southeast Asia, part of the continent of Asia.", "Standing in Asia and still picked Europe!"]),
  item("gk_seven_continents", 2,
    ["ทวีปที่หนาวที่สุดและไม่มีประเทศเป็นเจ้าของถาวรคือทวีปใด?", ["แอฟริกา", "ออสเตรเลีย", "แอนตาร์กติกา"], "แอนตาร์กติกาเป็นทวีปน้ำแข็งรอบขั้วโลกใต้", "ทวีปน้ำแข็งยังไปตอบแอฟริกา!"],
    ["ທະວີບທີ່ໜາວທີ່ສຸດ ແລະ ບໍ່ມີປະເທດເປັນເຈົ້າຂອງຖາວອນແມ່ນທະວີບໃດ?", ["ອາຟຣິກາ", "ອອສເຕຣເລຍ", "ແອນຕາກຕິກາ"], "ແອນຕາກຕິກາເປັນທະວີບນ້ຳກ້ອນຮອບຂົ້ວໂລກໃຕ້", "ທະວີບນ້ຳກ້ອນຍັງໄປຕອບອາຟຣິກາ!"],
    ["Which icy continent has no permanent native population of countries?", ["Africa", "Australia", "Antarctica"], "Antarctica is the frozen continent around the South Pole.", "Picked Africa for the ice continent!"]),
  item("gk_everest_country", 1,
    ["ยอดเขาเอเวอเรสต์ตั้งอยู่บนพรมแดนของเนปาลกับประเทศใด?", ["ไทย", "จีน", "อียิปต์"], "เอเวอเรสต์อยู่บนเทือกเขาหิมาลัย บริเวณพรมแดนเนปาลกับจีน", "ยอดเขาสูงสุดยังย้ายมาอยู่ไทย!"],
    ["ຍອດພູເອເວີເຣສຕັ້ງຢູ່ຊາຍແດນເນປານກັບປະເທດໃດ?", ["ໄທ", "ຈີນ", "ອີຢິບ"], "ເອເວີເຣສຢູ່ເທິງຫິມະໄລ ຊາຍແດນເນປານກັບຈີນ", "ຍອດພູສູງສຸດຍັງຍ້າຍມາຢູ່ໄທ!"],
    ["Mount Everest lies on the border of Nepal and which country?", ["Thailand", "China", "Egypt"], "Everest is in the Himalayas on the Nepal-China border.", "Everest is not in Thailand!"]),
  item("gk_sahara_continent", 0,
    ["ทะเลทรายซาฮาราส่วนใหญ่อยู่ในทวีปใด?", ["แอฟริกา", "ยุโรป", "ออสเตรเลีย"], "ซาฮาราครอบคลุมพื้นที่กว้างทางตอนเหนือของทวีปแอฟริกา", "ซาฮารายังย้ายไปยุโรปอีกแล้ว!"],
    ["ທະເລຊາຍຊາຮາຣາສ່ວນໃຫຍ່ຢູ່ໃນທະວີບໃດ?", ["ອາຟຣິກາ", "ເອີຣົບ", "ອອສເຕຣເລຍ"], "ຊາຮາຣາຢູ່ທາງຕອນເໜືອຂອງທະວີບອາຟຣິກາ", "ຊາຮາຣາຍັງຍ້າຍໄປເອີຣົບ!"],
    ["The Sahara Desert is mostly on which continent?", ["Africa", "Europe", "Australia"], "The Sahara covers a huge area of northern Africa.", "The Sahara is not in Europe!"]),
  item("gk_amazon_continent", 1,
    ["ป่าแอมะซอนส่วนใหญ่อยู่ในทวีปใด?", ["แอฟริกา", "อเมริกาใต้", "ยุโรป"], "ป่าแอมะซอนอยู่ในอเมริกาใต้ โดยมีพื้นที่มากในบราซิล", "ป่าแอมะซอนยังส่งไปแอฟริกา!"],
    ["ປ່າແອມະຊອນສ່ວນໃຫຍ່ຢູ່ໃນທະວີບໃດ?", ["ອາຟຣິກາ", "ອາເມລິກາໃຕ້", "ເອີຣົບ"], "ປ່າແອມະຊອນຢູ່ອາເມລິກາໃຕ້ ໂດຍມີພື້ນທີ່ຫຼາຍໃນບຣາຊິລ", "ປ່າແອມະຊອນຍັງສົ່ງໄປອາຟຣິກາ!"],
    ["The Amazon rainforest is mostly on which continent?", ["Africa", "South America", "Europe"], "The Amazon is in South America, largely in Brazil.", "The Amazon is not in Africa!"]),
];
