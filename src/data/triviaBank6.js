const item = (hint, answer, th, lo, en) => ({
  hint, answer, question: th[0], choices: th[1], explain: th[2], roast: th[3],
  i18n: {
    th: { question: th[0], choices: th[1], explain: th[2], roast: th[3] },
    lo: { question: lo[0], choices: lo[1], explain: lo[2], roast: lo[3] },
    en: { question: en[0], choices: en[1], explain: en[2], roast: en[3] },
  },
});

export const TRIVIA_BANK_6 = [
  item("gk_rice", 0,
    ["อาหารหลักของคนไทยและคนลาวส่วนใหญ่คืออะไร?", ["ข้าว", "ขนมปัง", "มันฝรั่งทอด"], "ข้าวเป็นอาหารหลักในหลายประเทศแถบลุ่มแม่น้ำโขง", "กินข้าวทุกวันยังตอบเป็นขนมปัง!"],
    ["ອາຫານຫຼັກຂອງຄົນລາວ ແລະ ຄົນໄທສ່ວນໃຫຍ່ແມ່ນຫຍັງ?", ["ເຂົ້າ", "ເຂົ້າຈີ່", "ມັນຝຣັ່ງທອດ"], "ເຂົ້າເປັນອາຫານຫຼັກໃນຫຼາຍປະເທດແຖບລຸ່ມແມ່ນ້ຳຂອງ", "ກິນເຂົ້າທຸກມື້ຍັງຕອບເປັນເຂົ້າຈີ່!"],
    ["What is the staple food for most people in Thailand and Laos?", ["Rice", "Bread", "French fries"], "Rice is the staple food in much of the Mekong region.", "You eat rice daily and still picked bread!"]),
  item("gk_sticky_rice", 1,
    ["ข้าวเหนียวมักถูกนึ่งในภาชนะแบบใดในครัวลาวและอีสาน?", ["กระทะไฟฟ้า", "หวดหรือไหไม้", "ตู้เย็น"], "ข้าวเหนียวมักแช่น้ำแล้วนึ่งในหวดให้สุกนุ่ม", "ข้าวเหนียวปากหม้อยังไม่รู้ว่านึ่งยังไง!"],
    ["ເຂົ້າໜຽວມັກຖືກນຶ່ງໃນພາຊະນະແບບໃດ?", ["ກະທະໄຟຟ້າ", "ຫວດ ຫຼື ໄຫໄມ້", "ຕູ້ເຢັນ"], "ເຂົ້າໜຽວມັກແຊ່ນ້ຳແລ້ວນຶ່ງໃຫ້ສຸກນຸ່ມ", "ເຂົ້າໜຽວຍັງບໍ່ຮູ້ວ່ານຶ່ງແນວໃດ!"],
    ["Sticky rice is traditionally steamed in what kind of container?", ["Electric pan", "A steamer basket", "Refrigerator"], "Sticky rice is soaked, then steamed until soft.", "Forgot how sticky rice is cooked!"]),
  item("gk_chili", 2,
    ["พริกทำให้รู้สึกเผ็ดเพราะมีสารใดเป็นหลัก?", ["น้ำตาล", "เกลือ", "แคปไซซิน"], "แคปไซซินในพริกไปกระตุ้นปลายประสาท ทำให้รู้สึกร้อนและเผ็ด", "กินส้มตำทุกวันยังไม่รู้ว่าทำไมถึงเผ็ด!"],
    ["ໝາກເຜັດເຮັດໃຫ້ຮູ້ສຶກເຜັດເພາະມີສານໃດເປັນຫຼັກ?", ["ນ້ຳຕານ", "ເກືອ", "ແຄັບໄຊຊິນ"], "ແຄັບໄຊຊິນໃນໝາກເຜັດໄປກະຕຸ້ນປາຍປະສາດ", "ກິນຕຳໝາກຫຸ່ງທຸກມື້ຍັງບໍ່ຮູ້ວ່າເປັນຫຍັງເຜັດ!"],
    ["Chili peppers taste hot mainly because of which substance?", ["Sugar", "Salt", "Capsaicin"], "Capsaicin triggers heat and pain receptors.", "You eat spicy food and still missed this!"]),
  item("gk_salt_taste", 0,
    ["เกลือทำให้อาหารมีรสอะไร?", ["เค็ม", "หวาน", "ขม"], "เกลือให้รสเค็ม และใช้ปรุงอาหารมาอย่างยาวนาน", "กินเค็มทุกมื้อยังแยกรสไม่ได้!"],
    ["ເກືອເຮັດໃຫ້ອາຫານມີລົດຫຍັງ?", ["ເຄັມ", "ຫວານ", "ຂົມ"], "ເກືອໃຫ້ລົດເຄັມ ແລະ ໃຊ້ປຸງອາຫານມາດົນນານ", "ກິນເຄັມທຸກຄາບຍັງແຍກລົດບໍ່ໄດ້!"],
    ["What taste does salt give food?", ["Salty", "Sweet", "Bitter"], "Salt gives a salty taste and has long been used in cooking.", "Missed the taste of salt!"]),
  item("gk_sugar_taste", 1,
    ["น้ำตาลทำให้อาหารมีรสอะไร?", ["เปรี้ยว", "หวาน", "เผ็ด"], "น้ำตาลให้รสหวาน จึงใช้ในขนมและเครื่องดื่ม", "ชานมหวานขนาดนั้นยังตอบรสไม่ได้!"],
    ["ນ້ຳຕານເຮັດໃຫ້ອາຫານມີລົດຫຍັງ?", ["ສົ້ມ", "ຫວານ", "ເຜັດ"], "ນ້ຳຕານໃຫ້ລົດຫວານ ຈຶ່ງໃຊ້ໃນຂະໜົມ ແລະ ເຄື່ອງດື່ມ", "ຊານົມຫວານຂະໜາດນັ້ນຍັງຕອບລົດບໍ່ໄດ້!"],
    ["What taste does sugar give food?", ["Sour", "Sweet", "Spicy"], "Sugar tastes sweet and is used in desserts and drinks.", "Missed the taste of sugar!"]),
];
