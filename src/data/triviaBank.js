// คลังคำถามความรู้รอบตัวเพิ่มเติม ไม่มีข้อคิดเลข
const item = (hint, answer, th, lo, en) => ({
  hint,
  answer,
  question: th[0],
  choices: th[1],
  explain: th[2],
  roast: th[3],
  i18n: {
    th: { question: th[0], choices: th[1], explain: th[2], roast: th[3] },
    lo: { question: lo[0], choices: lo[1], explain: lo[2], roast: lo[3] },
    en: { question: en[0], choices: en[1], explain: en[2], roast: en[3] },
  },
});

export const TRIVIA_BANK = [
  item("gk_bangkok", 0,
    ["เมืองหลวงของประเทศไทยคือเมืองอะไร?", ["กรุงเทพมหานคร", "เชียงใหม่", "ภูเก็ต"], "กรุงเทพมหานครเป็นเมืองหลวงและเมืองใหญ่ที่สุดของไทย", "อยู่เมืองไทยยังหลงเมืองหลวง เปิดแผนที่ด่วน!"],
    ["ເມືອງຫຼວງຂອງປະເທດໄທແມ່ນເມືອງຫຍັງ?", ["ກຸງເທບມະຫານະຄອນ", "ຊຽງໃໝ່", "ພູເກັດ"], "ກຸງເທບເປັນເມືອງຫຼວງ ແລະ ເມືອງໃຫຍ່ທີ່ສຸດຂອງໄທ", "ຢູ່ໄທຍັງຫຼົງເມືອງຫຼວງ ເປີດແຜນທີ່ດ່ວນ!"],
    ["What is the capital of Thailand?", ["Bangkok", "Chiang Mai", "Phuket"], "Bangkok is Thailand's capital and largest city.", "Forgot the capital? Open a map right now!"]),
  item("gk_vientiane", 1,
    ["เมืองหลวงของประเทศลาวคือเมืองอะไร?", ["หลวงพระบาง", "เวียงจันทน์", "ปากเซ"], "เวียงจันทน์เป็นเมืองหลวงของลาว", "เพื่อนบ้านใกล้แค่นี้ยังทายเมืองหลวงผิด!"],
    ["ເມືອງຫຼວງຂອງປະເທດລາວແມ່ນເມືອງຫຍັງ?", ["ຫຼວງພະບາງ", "ວຽງຈັນ", "ປາກເຊ"], "ວຽງຈັນເປັນເມືອງຫຼວງຂອງລາວ", "ເພື່ອນບ້ານໃກ້ແຄ່ນີ້ຍັງທາຍເມືອງຫຼວງຜິດ!"],
    ["What is the capital of Laos?", ["Luang Prabang", "Vientiane", "Pakse"], "Vientiane is the capital of Laos.", "Missed the neighboring capital? Check the map!"]),
];
