const item = (hint, answer, th, lo, en) => ({
  hint, answer, question: th[0], choices: th[1], explain: th[2], roast: th[3],
  i18n: {
    th: { question: th[0], choices: th[1], explain: th[2], roast: th[3] },
    lo: { question: lo[0], choices: lo[1], explain: lo[2], roast: lo[3] },
    en: { question: en[0], choices: en[1], explain: en[2], roast: en[3] },
  },
});

export const TRIVIA_BANK_2 = [
  item("gk_mekong", 0,
    ["แม่น้ำสายสำคัญที่ไหลผ่านทั้งไทยและลาวคือแม่น้ำอะไร?", ["แม่น้ำโขง", "แม่น้ำเจ้าพระยา", "แม่น้ำป่าสัก"], "แม่น้ำโขงไหลผ่านหลายประเทศ รวมทั้งไทยและลาว", "แม่น้ำหน้าบ้านยังเรียกชื่อผิด!"],
    ["ແມ່ນ້ຳສາຍສຳຄັນທີ່ໄຫຼຜ່ານທັງໄທ ແລະ ລາວແມ່ນແມ່ນ້ຳຫຍັງ?", ["ແມ່ນ້ຳຂອງ", "ແມ່ນ້ຳເຈົ້າພະຍາ", "ແມ່ນ້ຳປ່າສັກ"], "ແມ່ນ້ຳຂອງໄຫຼຜ່ານຫຼາຍປະເທດ ລວມທັງໄທ ແລະ ລາວ", "ແມ່ນ້ຳໜ້າບ້ານຍັງເອີ້ນຊື່ຜິດ!"],
    ["Which major river flows through both Thailand and Laos?", ["Mekong", "Chao Phraya", "Pa Sak"], "The Mekong flows through several countries, including Thailand and Laos.", "Missed the river next door!"]),
  item("gk_asean", 1,
    ["อาเซียนคือชื่อเรียกของกลุ่มประเทศในภูมิภาคใด?", ["ยุโรป", "เอเชียตะวันออกเฉียงใต้", "แอฟริกา"], "อาเซียนคือสมาคมประชาชาติแห่งเอเชียตะวันออกเฉียงใต้", "อยู่ในอาเซียนยังไม่รู้ว่าอาเซียนคืออะไร!"],
    ["ອາຊຽນແມ່ນຊື່ເອີ້ນກຸ່ມປະເທດໃນພູມິພາກໃດ?", ["ເອີຣົບ", "ອາຊີຕາເວັນອອກສຽງໃຕ້", "ອາຟຣິກາ"], "ອາຊຽນແມ່ນສະມາຄົມປະຊາຊາດແຫ່ງອາຊີຕາເວັນອອກສຽງໃຕ້", "ຢູ່ໃນອາຊຽນຍັງບໍ່ຮູ້ວ່າອາຊຽນແມ່ນຫຍັງ!"],
    ["ASEAN is a group of countries in which region?", ["Europe", "Southeast Asia", "Africa"], "ASEAN is the Association of Southeast Asian Nations.", "You live in ASEAN and still missed that!"]),
  item("gk_photosynthesis", 0,
    ["พืชสร้างอาหารเองได้อย่างไรเป็นหลัก?", ["สังเคราะห์ด้วยแสง", "กินดินอย่างเดียว", "ดูดน้ำค้างตอนเช้า"], "พืชใช้แสงแดด น้ำ และคาร์บอนไดออกไซด์สร้างอาหารเอง", "ต้นไม้ยังขยันกว่า รู้วิธีหาอาหารเองด้วย!"],
    ["ພືດສ້າງອາຫານເອງໄດ້ແນວໃດເປັນຫຼັກ?", ["ສັງເຄາະດ້ວຍແສງ", "ກິນດິນຢ່າງດຽວ", "ດູດນ້ຳຄ້າງຕອນເຊົ້າ"], "ພືດໃຊ້ແສງແດດ ນ້ຳ ແລະ ກາກບອນດີອອກໄຊສ້າງອາຫານເອງ", "ຕົ້ນໄມ້ຍັງຂະຫຍັນກວ່າ ຮູ້ວິທີຫາອາຫານເອງ!"],
    ["How do plants mainly make their own food?", ["Photosynthesis", "Eating only soil", "Sipping morning dew"], "Plants use sunlight, water, and carbon dioxide to make food.", "Even plants know how to cook. You didn't!"]),
  item("gk_boiling", 2,
    ["น้ำบริสุทธิ์ที่ระดับน้ำทะเลเดือดที่อุณหภูมิประมาณเท่าใด?", ["0 องศาเซลเซียส", "50 องศาเซลเซียส", "100 องศาเซลเซียส"], "ที่ความดันปกติ น้ำเดือดที่ประมาณ 100 องศาเซลเซียส", "ต้มน้ำทุกวันยังจำจุดเดือดไม่ได้!"],
    ["ນ້ຳບໍລິສຸດທີ່ລະດັບນ້ຳທະເລເດືອດທີ່ອຸນຫະພູມປະມານເທົ່າໃດ?", ["0 ອົງສາ", "50 ອົງສາ", "100 ອົງສາ"], "ທີ່ຄວາມດັນປົກກະຕິ ນ້ຳເດືອດປະມານ 100 ອົງສາ", "ຕົ້ມນ້ຳທຸກມື້ຍັງຈື່ຈຸດເດືອດບໍ່ໄດ້!"],
    ["At sea level, pure water boils at about what temperature?", ["0 C", "50 C", "100 C"], "At normal pressure, water boils at about 100 degrees Celsius.", "You boil water every day and still missed this!"]),
];
