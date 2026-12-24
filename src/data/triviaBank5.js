const item = (hint, answer, th, lo, en) => ({
  hint, answer, question: th[0], choices: th[1], explain: th[2], roast: th[3],
  i18n: {
    th: { question: th[0], choices: th[1], explain: th[2], roast: th[3] },
    lo: { question: lo[0], choices: lo[1], explain: lo[2], roast: lo[3] },
    en: { question: en[0], choices: en[1], explain: en[2], roast: en[3] },
  },
});

export const TRIVIA_BANK_5 = [
  item("gk_butterfly", 0,
    ["หนอนผีเสื้อเมื่อโตเต็มวัยจะกลายเป็นอะไร?", ["ผีเสื้อ", "ผึ้ง", "แมลงปอ"], "หนอนผีเสื้อเข้าดักแด้แล้วกลายเป็นผีเสื้อ", "หนอนยังรู้ทางไปเป็นผีเสื้อ แต่มึงยังเดาไม่ถูก!"],
    ["ໜອນຜີເສື້ອເມື່ອໃຫຍ່ຈະກາຍເປັນຫຍັງ?", ["ຜີເສື້ອ", "ເຜິ້ງ", "ແມງປໍ"], "ໜອນຜີເສື້ອເຂົ້າດັກແດ້ແລ້ວກາຍເປັນຜີເສື້ອ", "ໜອນຍັງຮູ້ທາງໄປເປັນຜີເສື້ອ ແຕ່ຍັງເດົາບໍ່ຖືກ!"],
    ["What does a caterpillar become as an adult?", ["Butterfly", "Bee", "Dragonfly"], "A caterpillar forms a chrysalis and becomes a butterfly.", "Even a caterpillar knows its future. You didn't!"]),
  item("gk_tadpole", 1,
    ["ลูกอ๊อดเมื่อโตขึ้นจะกลายเป็นสัตว์อะไร?", ["ปลา", "กบ", "เต่า"], "ลูกอ๊อดเป็นตัวอ่อนของกบ เมื่อโตจะมีขาและกลายเป็นกบ", "ลูกอ๊อดในนาข้าวยังจำไม่ได้ว่าโตเป็นกบ!"],
    ["ລູກອ່ອດເມື່ອໃຫຍ່ຈະກາຍເປັນສັດຫຍັງ?", ["ປາ", "ກົບ", "ເຕົ່າ"], "ລູກອ່ອດເປັນຕົວອ່ອນຂອງກົບ ເມື່ອໃຫຍ່ຈະກາຍເປັນກົບ", "ລູກອ່ອດໃນນາຍັງຈື່ບໍ່ໄດ້ວ່າໃຫຍ່ເປັນກົບ!"],
    ["What does a tadpole become as it grows?", ["Fish", "Frog", "Turtle"], "A tadpole is a young frog and later grows legs.", "Forgot that tadpoles grow into frogs!"]),
  item("gk_dolphin", 2,
    ["โลมาเป็นสัตว์กลุ่มใด?", ["ปลา", "สัตว์เลื้อยคลาน", "สัตว์เลี้ยงลูกด้วยนม"], "โลมาหายใจด้วยปอด ออกลูกเป็นตัว และเลี้ยงลูกด้วยนม", "โลมาไม่ใช่ปลาแบบที่คิดนะ!"],
    ["ໂລມາເປັນສັດກຸ່ມໃດ?", ["ປາ", "ສັດເລືອຄານ", "ສັດລ້ຽງລູກດ້ວຍນ້ຳນົມ"], "ໂລມາຫາຍໃຈດ້ວຍປອດ ອອກລູກເປັນໂຕ ແລະ ລ້ຽງລູກດ້ວຍນ້ຳນົມ", "ໂລມາບໍ່ແມ່ນປາດັ່ງທີ່ຄິດ!"],
    ["What kind of animal is a dolphin?", ["Fish", "Reptile", "Mammal"], "Dolphins breathe air, give live birth, and feed milk to their young.", "A dolphin is not a fish!"]),
  item("gk_kangaroo", 0,
    ["สัตว์ที่มีถุงหน้าท้องและกระโดดเก่ง เป็นสัญลักษณ์ของออสเตรเลียคืออะไร?", ["จิงโจ้", "โคอาล่า", "ตุ่นปากเป็ด"], "จิงโจ้มีถุงหน้าท้องไว้เลี้ยงลูก และเป็นสัตว์สัญลักษณ์ของออสเตรเลีย", "จิงโจ้กระโดดหนีไปแล้ว ยังตอบเป็นโคอาล่า!"],
    ["ສັດທີ່ມີຖົງໜ້າທ້ອງ ແລະ ເປັນສັນຍາລັກຂອງອອສເຕຣເລຍແມ່ນຫຍັງ?", ["ຈິງໂຈ້", "ໂຄອາລາ", "ປາກເປັດ"], "ຈິງໂຈ້ມີຖົງໜ້າທ້ອງໄວ້ລ້ຽງລູກ", "ຈິງໂຈ້ໂດດໜີໄປແລ້ວ ຍັງຕອບເປັນໂຄອາລາ!"],
    ["Which pouched hopper is a symbol of Australia?", ["Kangaroo", "Koala", "Platypus"], "Kangaroos carry young in a pouch and symbolize Australia.", "The kangaroo hopped away while you picked koala!"]),
  item("gk_panda", 1,
    ["หมีแพนด้ามีถิ่นกำเนิดหลักในประเทศใด?", ["ไทย", "จีน", "บราซิล"], "แพนด้ายักษ์มีถิ่นกำเนิดในจีน และกินไผ่เป็นอาหารหลัก", "แพนด้าขาวดำขนาดนั้นยังส่งไปบราซิล!"],
    ["ໝີແພນດ້າມີຖິ່ນກຳເນີດຫຼັກໃນປະເທດໃດ?", ["ໄທ", "ຈີນ", "ບຣາຊິລ"], "ແພນດ້າຍັກມີຖິ່ນກຳເນີດໃນຈີນ ແລະ ກິນໄຜ່", "ແພນດ້າຂາວດຳຂະໜາດນັ້ນຍັງສົ່ງໄປບຣາຊິລ!"],
    ["Where are giant pandas mainly native to?", ["Thailand", "China", "Brazil"], "Giant pandas are native to China and eat bamboo.", "You sent the panda all the way to Brazil!"]),
];
