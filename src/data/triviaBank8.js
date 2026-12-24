const item = (hint, answer, th, lo, en) => ({
  hint, answer, question: th[0], choices: th[1], explain: th[2], roast: th[3],
  i18n: {
    th: { question: th[0], choices: th[1], explain: th[2], roast: th[3] },
    lo: { question: lo[0], choices: lo[1], explain: lo[2], roast: lo[3] },
    en: { question: en[0], choices: en[1], explain: en[2], roast: en[3] },
  },
});

export const TRIVIA_BANK_8 = [
  item("gk_football", 0,
    ["กีฬาฟุตบอลใช้ส่วนใดของร่างกายเล่นเป็นหลัก และห้ามใช้มือยกเว้นผู้รักษาประตู?", ["เท้า", "ไม้เทนนิส", "ไม้กอล์ฟ"], "ฟุตบอลใช้เท้าเลี้ยงและยิงประตู ผู้รักษาประตูเท่านั้นที่ใช้มือในเขตโทษได้", "ดูกบอลทุกนัดยังไม่รู้ว่าใช้เท้า!"],
    ["ກິລາບານເຕະໃຊ້ສ່ວນໃດຂອງຮ່າງກາຍຫຼິ້ນເປັນຫຼັກ?", ["ຕີນ", "ໄມ້ເທນນິສ", "ໄມ້ຕີກອຟ"], "ບານເຕະໃຊ້ຕີນເປັນຫຼັກ ຜູ້ຮັກສາປະຕູເທົ່ານັ້ນທີ່ໃຊ້ມືໃນເຂດໂທດໄດ້", "ເບິ່ງບານທຸກນັດຍັງບໍ່ຮູ້ວ່າໃຊ້ຕີນ!"],
    ["Football is mainly played with which body part, except for the goalkeeper?", ["Feet", "Tennis racket", "Golf club"], "Football is played mainly with the feet.", "Watched every match and still missed this!"]),
  item("gk_olympic", 1,
    ["กีฬาโอลิมปิกจัดขึ้นกี่ปีต่อครั้งโดยปกติ?", ["ทุกปี", "ทุก 4 ปี", "ทุก 10 ปี"], "โอลิมปิกฤดูร้อนและฤดูหนาวจัดสลับกัน โดยแต่ละประเภทจัดทุก 4 ปี", "โอลิมปิกยังนับรอบไม่ถูก!"],
    ["ກິລາໂອລິມປິກຈັດຂຶ້ນຈັກປີຕໍ່ຄັ້ງໂດຍປົກກະຕິ?", ["ທຸກປີ", "ທຸກ 4 ປີ", "ທຸກ 10 ປີ"], "ໂອລິມປິກແຕ່ລະປະເພດຈັດທຸກ 4 ປີ", "ໂອລິມປິກຍັງນັບຮອບບໍ່ຖືກ!"],
    ["How often are the Olympic Games normally held?", ["Every year", "Every 4 years", "Every 10 years"], "Each Olympic Games cycle is held every four years.", "Missed the Olympic cycle!"]),
  item("gk_piano", 2,
    ["เปียโนเป็นเครื่องดนตรีประเภทใด?", ["เครื่องเป่า", "เครื่องสายอย่างเดียว", "เครื่องลิ่มนิ้วหรือคีย์บอร์ด"], "เปียโนมีคีย์ให้กด แล้วค้อนด้านในจะไปเคาะสาย", "เห็นคีย์เปียโนแล้วยังตอบเป็นขลุ่ย!"],
    ["ເປຍໂນເປັນເຄື່ອງດົນຕີປະເພດໃດ?", ["ເຄື່ອງເປົ່າ", "ເຄື່ອງສາຍຢ່າງດຽວ", "ເຄື່ອງຄີບອດ"], "ເປຍໂນມີຄີໃຫ້ກົດ ແລ້ວຄ້ອນດ້ານໃນຈະໄປເຄາະສາຍ", "ເຫັນຄີເປຍໂນແລ້ວຍັງຕອບຜິດ!"],
    ["What type of instrument is a piano?", ["Wind", "Only strings", "Keyboard"], "A piano has keys that make hammers strike strings.", "Saw the keys and still missed it!"]),
  item("gk_recycle", 0,
    ["การแยกขยะและนำกลับมาใช้ใหม่เรียกว่าอะไร?", ["รีไซเคิล", "เผาทิ้งอย่างเดียว", "ฝังดินทั้งหมด"], "รีไซเคิลช่วยลดขยะและนำวัสดุกลับมาใช้ใหม่ได้", "ขวดพลาสติกยังแยกไม่เป็น แล้วจะรักษ์โลกกี่โมง!"],
    ["ການແຍກຂີ້ເຫຍື້ອ ແລະ ນຳກັບມາໃຊ້ໃໝ່ເອີ້ນວ່າຫຍັງ?", ["ຣີໄຊເຄີລ", "ເຜົາຖິ້ມຢ່າງດຽວ", "ຝັງດິນທັງໝົດ"], "ຣີໄຊເຄີລຊ່ວຍຫຼຸດຂີ້ເຫຍື້ອ ແລະ ນຳວັດສະດຸກັບມາໃຊ້ໃໝ່", "ຂວດພລາສຕິກຍັງແຍກບໍ່ເປັນ!"],
    ["What do we call sorting waste and using materials again?", ["Recycling", "Only burning it", "Burying everything"], "Recycling reduces waste and reuses materials.", "Can't even sort a plastic bottle!"]),
  item("gk_traffic_red", 1,
    ["ไฟจราจรสีแดงหมายความว่าอย่างไร?", ["ให้ไปได้เลย", "ให้หยุด", "ให้เร่งเครื่อง"], "ไฟแดงหมายถึงต้องหยุด เพื่อความปลอดภัยของทุกคนบนถนน", "ไฟแดงยังจะพุ่งต่อ ใบขับขี่สั่นแล้ว!"],
    ["ໄຟຈະລາຈອນສີແດງໝາຍຄວາມວ່າແນວໃດ?", ["ໃຫ້ໄປໄດ້ເລີຍ", "ໃຫ້ຢຸດ", "ໃຫ້ເລັ່ງເຄື່ອງ"], "ໄຟແດງໝາຍເຖິງຕ້ອງຢຸດ ເພື່ອຄວາມປອດໄພ", "ໄຟແດງຍັງຈະພຸ່ງຕໍ່!"],
    ["What does a red traffic light mean?", ["Go now", "Stop", "Speed up"], "A red light means stop for safety.", "Red means stop, not race through!"]),
];
