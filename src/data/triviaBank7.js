const item = (hint, answer, th, lo, en) => ({
  hint, answer, question: th[0], choices: th[1], explain: th[2], roast: th[3],
  i18n: {
    th: { question: th[0], choices: th[1], explain: th[2], roast: th[3] },
    lo: { question: lo[0], choices: lo[1], explain: lo[2], roast: lo[3] },
    en: { question: en[0], choices: en[1], explain: en[2], roast: en[3] },
  },
});

export const TRIVIA_BANK_7 = [
  item("gk_lungs", 0,
    ["อวัยวะใดใช้หายใจรับออกซิเจนเป็นหลัก?", ["ปอด", "กระเพาะ", "ไต"], "ปอดทำหน้าที่แลกเปลี่ยนแก๊ส รับออกซิเจนและขับคาร์บอนไดออกไซด์", "หายใจอยู่ทุกวินาทียังลืมปอด!"],
    ["ອະໄວຍະວະໃດໃຊ້ຫາຍໃຈຮັບອົກຊີເຈນເປັນຫຼັກ?", ["ປອດ", "ກະເພາະ", "ໄຕ"], "ປອດເຮັດໜ້າທີ່ແລກປ່ຽນອາຍ ແລະ ຮັບອົກຊີເຈນ", "ຫາຍໃຈຢູ່ທຸກວິນາທີຍັງລືມປອດ!"],
    ["Which organ is mainly used to breathe in oxygen?", ["Lungs", "Stomach", "Kidneys"], "Lungs exchange gases, taking in oxygen and releasing carbon dioxide.", "You breathe every second and still forgot the lungs!"]),
  item("gk_brain", 1,
    ["อวัยวะใดเป็นศูนย์ควบคุมความคิดและความจำของร่างกาย?", ["ตับ", "สมอง", "ม้าม"], "สมองควบคุมการคิด ความจำ การเคลื่อนไหว และระบบต่างๆ ของร่างกาย", "ชื่อเกมยังมีคำว่าสมอง ยังตอบผิด!"],
    ["ອະໄວຍະວະໃດເປັນສູນຄວບຄຸມຄວາມຄິດ ແລະ ຄວາມຈຳ?", ["ຕັບ", "ສະໝອງ", "ມ້າມ"], "ສະໝອງຄວບຄຸມການຄິດ ຄວາມຈຳ ແລະ ລະບົບຕ່າງໆ", "ຊື່ເກມຍັງມີຄຳວ່າສະໝອງ ຍັງຕອບຜິດ!"],
    ["Which organ controls thinking and memory?", ["Liver", "Brain", "Spleen"], "The brain controls thought, memory, movement, and body systems.", "This game is about brains and you still missed it!"]),
  item("gk_bones", 2,
    ["โครงที่ช่วยพยุงร่างกายและปกป้องอวัยวะภายในคืออะไร?", ["เส้นผม", "เล็บ", "กระดูก"], "กระดูกประกอบเป็นโครงร่าง ทำให้เรายืนและเคลื่อนไหวได้", "กระดูกทั้งตัวยังไม่นึกถึงกระดูก!"],
    ["ໂຄງທີ່ຊ່ວຍພະຍຸງຮ່າງກາຍ ແລະ ປົກປ້ອງອະໄວຍະວະພາຍໃນແມ່ນຫຍັງ?", ["ເສັ້ນຜົມ", "ເລັບ", "ກະດູກ"], "ກະດູກປະກອບເປັນໂຄງຮ່າງ ເຮັດໃຫ້ຢືນ ແລະ ເຄື່ອນໄຫວໄດ້", "ກະດູກທັງໂຕຍັງບໍ່ນຶກເຖິງກະດູກ!"],
    ["What framework supports the body and protects organs?", ["Hair", "Nails", "Bones"], "Bones form the skeleton so we can stand and move.", "Forgot the bones holding you up!"]),
  item("gk_vaccine", 0,
    ["วัคซีนมีประโยชน์หลักอย่างไร?", ["ช่วยให้ร่างกายสร้างภูมิคุ้มกันโรค", "ทำให้นอนหลับทั้งวัน", "เปลี่ยนสีผม"], "วัคซีนกระตุ้นภูมิคุ้มกันให้รู้จักเชื้อโรคและพร้อมป้องกันเมื่อเจอของจริง", "วัคซีนไม่ได้มีไว้เปลี่ยนสีผมนะ!"],
    ["ວັກຊີນມີປະໂຫຍດຫຼັກແນວໃດ?", ["ຊ່ວຍໃຫ້ຮ່າງກາຍສ້າງພູມຄຸ້ມກັນ", "ເຮັດໃຫ້ນອນທັງມື້", "ປ່ຽນສີຜົມ"], "ວັກຊີນກະຕຸ້ນພູມຄຸ້ມກັນໃຫ້ຮູ້ຈັກເຊື້ອພະຍາດ", "ວັກຊີນບໍ່ໄດ້ມີໄວ້ປ່ຽນສີຜົມ!"],
    ["What is the main purpose of a vaccine?", ["Help the body build immunity", "Make you sleep all day", "Change hair color"], "Vaccines train the immune system to recognize a disease.", "Vaccines are not a hair dye!"]),
  item("gk_vitamin_c", 1,
    ["ผลไม้รสเปรี้ยวอย่างส้ม มักมีวิตามินใดเด่น?", ["วิตามินเอ", "วิตามินซี", "วิตามินเค"], "ส้มและผลไม้ตระกูลส้มมีวิตามินซีสูง ช่วยเรื่องภูมิคุ้มกัน", "กินส้มแล้วยังไม่รู้ว่าได้วิตามินซี!"],
    ["ໝາກໄມ້ລົດສົ້ມຢ່າງໝາກກ້ຽງ ມັກມີວິຕາມິນໃດເດັ່ນ?", ["ວິຕາມິນເອ", "ວິຕາມິນຊີ", "ວິຕາມິນເຄ"], "ໝາກກ້ຽງມີວິຕາມິນຊີສູງ ຊ່ວຍເລື່ອງພູມຄຸ້ມກັນ", "ກິນໝາກກ້ຽງແລ້ວຍັງບໍ່ຮູ້ວ່າໄດ້ວິຕາມິນຊີ!"],
    ["Citrus fruits like oranges are well known for which vitamin?", ["Vitamin A", "Vitamin C", "Vitamin K"], "Oranges are rich in vitamin C, which supports immunity.", "Ate an orange and still missed vitamin C!"]),
];
