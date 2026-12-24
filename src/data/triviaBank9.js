const item = (hint, answer, th, lo, en) => ({
  hint, answer, question: th[0], choices: th[1], explain: th[2], roast: th[3],
  i18n: {
    th: { question: th[0], choices: th[1], explain: th[2], roast: th[3] },
    lo: { question: lo[0], choices: lo[1], explain: lo[2], roast: lo[3] },
    en: { question: en[0], choices: en[1], explain: en[2], roast: en[3] },
  },
});

export const TRIVIA_BANK_9 = [
  item("gk_that_luang", 0,
    ["พระธาตุหลวงเป็นปูชนียสถานสำคัญของประเทศใด?", ["ลาว", "ญี่ปุ่น", "อียิปต์"], "พระธาตุหลวงตั้งอยู่ที่เวียงจันทน์ และเป็นสัญลักษณ์สำคัญของลาว", "พระธาตุหลวงยังส่งไปอียิปต์อีก!"],
    ["ພຣະທາດຫຼວງເປັນປູຊະນີຍະສະຖານສຳຄັນຂອງປະເທດໃດ?", ["ລາວ", "ຍີ່ປຸ່ນ", "ອີຢິບ"], "ພຣະທາດຫຼວງຕັ້ງຢູ່ວຽງຈັນ ແລະ ເປັນສັນຍາລັກສຳຄັນຂອງລາວ", "ພຣະທາດຫຼວງຍັງສົ່ງໄປອີຢິບ!"],
    ["Pha That Luang is a major sacred monument of which country?", ["Laos", "Japan", "Egypt"], "Pha That Luang in Vientiane is a national symbol of Laos.", "You moved Pha That Luang to Egypt!"]),
  item("gk_wat_phra_kaew", 1,
    ["วัดพระแก้วและพระบรมมหาราชวังตั้งอยู่ในเมืองใดของไทย?", ["เชียงราย", "กรุงเทพมหานคร", "หาดใหญ่"], "วัดพระศรีรัตนศาสดาราม หรือวัดพระแก้ว อยู่ในพระบรมมหาราชวังที่กรุงเทพฯ", "วัดพระแก้วอยู่กรุงเทพฯ แท้ๆ ยังหลงไปเชียงราย!"],
    ["ວັດພຣະແກ້ວຂອງໄທຕັ້ງຢູ່ເມືອງໃດ?", ["ຊຽງຣາຍ", "ກຸງເທບມະຫານະຄອນ", "ຫາດໃຫຍ່"], "ວັດພຣະແກ້ວຢູ່ໃນພຣະບໍຣົມມະຫາຣາຊະວັງທີ່ກຸງເທບ", "ວັດພຣະແກ້ວຢູ່ກຸງເທບແທ້ໆ ຍັງຫຼົງ!"],
    ["In which Thai city is the Temple of the Emerald Buddha?", ["Chiang Rai", "Bangkok", "Hat Yai"], "Wat Phra Kaew is inside the Grand Palace in Bangkok.", "The Emerald Buddha temple is in Bangkok!"]),
  item("gk_songkran", 2,
    ["เทศกาลสงกรานต์ของไทยตรงกับช่วงใดโดยประมาณ?", ["ธันวาคม", "สิงหาคม", "กลางเดือนเมษายน"], "สงกรานต์เป็นประเพณีปีใหม่ไทย จัดราววันที่ 13-15 เมษายน", "สาดน้ำทุกปีแล้วยังจำเดือนสงกรานต์ไม่ได้!"],
    ["ບຸນປີໃໝ່ລາວ ຫຼື ສົງການ ມັກຢູ່ຊ່ວງໃດ?", ["ທັນວາ", "ສິງຫາ", "ກາງເດືອນເມສາ"], "ບຸນປີໃໝ່ລາວຈັດຂຶ້ນປະມານກາງເດືອນເມສາ", "ຫຼິ້ນນ້ຳທຸກປີຍັງຈື່ເດືອນບໍ່ໄດ້!"],
    ["Songkran, the Thai New Year water festival, is around when?", ["December", "August", "Mid-April"], "Songkran is celebrated around April 13-15.", "Forgot the month of Songkran!"]),
  item("gk_pi_mai_lao", 0,
    ["ปีใหม่ลาวหรือบุญปีใหม่ มักมีการละเล่นสาดน้ำคล้ายเทศกาลใดของไทย?", ["สงกรานต์", "ลอยกระทง", "คริสต์มาส"], "ทั้งปีใหม่ลาวและสงกรานต์อยู่ในช่วงกลางเดือนเมษายน และมีประเพณีเกี่ยวกับน้ำ", "บุญปีใหม่ยังไปปนกับคริสต์มาส!"],
    ["ປີໃໝ່ລາວມັກມີການຫຼິ້ນນ້ຳຄ້າຍບຸນໃດຂອງໄທ?", ["ສົງການ", "ລອຍກະໂທງ", "ຄຣິສມາສ"], "ທັງປີໃໝ່ລາວ ແລະ ສົງການຢູ່ຊ່ວງກາງເດືອນເມສາ", "ປີໃໝ່ລາວຍັງໄປປົນກັບຄຣິສມາສ!"],
    ["Lao New Year water festivities are most similar to which Thai festival?", ["Songkran", "Loy Krathong", "Christmas"], "Both Lao New Year and Songkran fall in mid-April and include water traditions.", "Lao New Year is not Christmas!"]),
  item("gk_loy_krathong", 1,
    ["ประเพณีลอยกระทงของไทย มักจัดในคืนวันเพ็ญเดือนใดตามปฏิทินจันทรคติ?", ["เดือนอ้าย", "เดือนสิบสอง", "เดือนห้า"], "ลอยกระทงจัดในคืนวันเพ็ญเดือน 12 เพื่อขอขมาพระแม่คงคา", "ลอยกระทงยังจำเดือนไม่ได้ เดี๋ยวลอยผิดคืน!"],
    ["ປະເພນີລອຍກະໂທງຂອງໄທມັກຈັດໃນຄືນເດືອນເພັງເດືອນໃດ?", ["ເດືອນອ້າຍ", "ເດືອນສິບສອງ", "ເດືອນຫ້າ"], "ລອຍກະໂທງຈັດໃນຄືນເດືອນເພັງເດືອນ 12", "ລອຍກະໂທງຍັງຈື່ເດືອນບໍ່ໄດ້!"],
    ["Loy Krathong is usually held on the full moon of which lunar month?", ["First month", "Twelfth month", "Fifth month"], "Loy Krathong is held on the full moon of the 12th lunar month.", "Forgot the Loy Krathong month!"]),
];
