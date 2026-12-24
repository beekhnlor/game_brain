const item = (hint, answer, th, lo, en) => ({
  hint, answer, question: th[0], choices: th[1], explain: th[2], roast: th[3],
  i18n: {
    th: { question: th[0], choices: th[1], explain: th[2], roast: th[3] },
    lo: { question: lo[0], choices: lo[1], explain: lo[2], roast: lo[3] },
    en: { question: en[0], choices: en[1], explain: en[2], roast: en[3] },
  },
});

export const TRIVIA_BANK_3 = [
  item("gk_h2o", 0,
    ["สูตรเคมีของน้ำคืออะไร?", ["H2O", "CO2", "O2"], "น้ำประกอบด้วยไฮโดรเจน 2 อะตอมและออกซิเจน 1 อะตอม", "ดื่มน้ำทุกวันยังไม่รู้สูตรน้ำ!"],
    ["ສູດເຄມີຂອງນ້ຳແມ່ນຫຍັງ?", ["H2O", "CO2", "O2"], "ນ້ຳປະກອບດ້ວຍໄຮໂດຣເຈນ 2 ອະຕອມ ແລະ ອົກຊີເຈນ 1 ອະຕອມ", "ດື່ມນ້ຳທຸກມື້ຍັງບໍ່ຮູ້ສູດນ້ຳ!"],
    ["What is the chemical formula of water?", ["H2O", "CO2", "O2"], "Water is made of two hydrogen atoms and one oxygen atom.", "You drink it daily and still missed the formula!"]),
  item("gk_earth_sun", 1,
    ["โลกโคจรรอบอะไร?", ["ดวงจันทร์", "ดวงอาทิตย์", "ดาวอังคาร"], "โลกโคจรรอบดวงอาทิตย์ครบรอบประมาณ 1 ปี", "โลกหมุนรอบดวงอาทิตย์แท้ๆ ยังตอบเป็นดวงจันทร์!"],
    ["ໂລກໂຄຈອນຮອບຫຍັງ?", ["ດວງຈັນ", "ດວງຕາເວັນ", "ດາວອັງຄານ"], "ໂລກໂຄຈອນຮອບດວງຕາເວັນຄົບຮອບປະມານ 1 ປີ", "ໂລກໝູນຮອບດວງຕາເວັນແທ້ໆ ຍັງຕອບເປັນດວງຈັນ!"],
    ["What does Earth orbit?", ["The Moon", "The Sun", "Mars"], "Earth takes about one year to orbit the Sun.", "Earth orbits the Sun, not the Moon!"]),
  item("gk_moon_earth", 0,
    ["ดวงจันทร์โคจรรอบอะไร?", ["โลก", "ดาวศุกร์", "ดาวเสาร์"], "ดวงจันทร์เป็นบริวารของโลก จึงโคจรรอบโลก", "เห็นพระจันทร์ทุกคืนยังไม่รู้ว่ามันโคจรรอบอะไร!"],
    ["ດວງຈັນໂຄຈອນຮອບຫຍັງ?", ["ໂລກ", "ດາວສຸກ", "ດາວເສົາ"], "ດວງຈັນເປັນບໍລິວານຂອງໂລກ ຈຶ່ງໂຄຈອນຮອບໂລກ", "ເຫັນພະຈັນທຸກຄືນຍັງບໍ່ຮູ້ວ່າມັນໂຄຈອນຮອບຫຍັງ!"],
    ["What does the Moon orbit?", ["Earth", "Venus", "Saturn"], "The Moon is Earth's natural satellite.", "You see the Moon nightly and still missed this!"]),
  item("gk_pacific", 2,
    ["มหาสมุทรที่ใหญ่ที่สุดในโลกคือมหาสมุทรใด?", ["มหาสมุทรอินเดีย", "มหาสมุทรแอตแลนติก", "มหาสมุทรแปซิฟิก"], "มหาสมุทรแปซิฟิกกว้างใหญ่ที่สุดในบรรดามหาสมุทรทั้งหมด", "มหาสมุทรใหญ่สุดในโลกยังเลือกผิด!"],
    ["ມະຫາສະໝຸດທີ່ໃຫຍ່ທີ່ສຸດໃນໂລກແມ່ນມະຫາສະໝຸດໃດ?", ["ມະຫາສະໝຸດອິນເດຍ", "ມະຫາສະໝຸດແອດແລນຕິກ", "ມະຫາສະໝຸດປາຊີຟິກ"], "ມະຫາສະໝຸດປາຊີຟິກກວ້າງໃຫຍ່ທີ່ສຸດ", "ມະຫາສະໝຸດໃຫຍ່ສຸດໃນໂລກຍັງເລືອກຜິດ!"],
    ["Which is the largest ocean on Earth?", ["Indian Ocean", "Atlantic Ocean", "Pacific Ocean"], "The Pacific Ocean is the largest ocean.", "Missed the biggest ocean on the planet!"]),
  item("gk_nile_amazon", 0,
    ["แม่น้ำสายใดมักถูกกล่าวถึงว่ายาวที่สุดในโลก?", ["แม่น้ำไนล์", "แม่น้ำโขง", "แม่น้ำเจ้าพระยา"], "แม่น้ำไนล์ในแอฟริกาเป็นหนึ่งในแม่น้ำที่ยาวที่สุดในโลก", "แม่น้ำดังระดับโลกยังจำชื่อไม่ได้!"],
    ["ແມ່ນ້ຳສາຍໃດມັກຖືກກ່າວວ່າຍາວທີ່ສຸດໃນໂລກ?", ["ແມ່ນ້ຳໄນລ໌", "ແມ່ນ້ຳຂອງ", "ແມ່ນ້ຳເຈົ້າພະຍາ"], "ແມ່ນ້ຳໄນລ໌ໃນອາຟຣິກາເປັນໜຶ່ງໃນແມ່ນ້ຳທີ່ຍາວທີ່ສຸດໃນໂລກ", "ແມ່ນ້ຳດັງລະດັບໂລກຍັງຈື່ຊື່ບໍ່ໄດ້!"],
    ["Which river is widely known as one of the longest in the world?", ["Nile", "Mekong", "Chao Phraya"], "The Nile in Africa is one of the world's longest rivers.", "Missed a world-famous river!"]),
];
