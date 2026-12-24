const item = (hint, answer, th, lo, en) => ({
  hint, answer, question: th[0], choices: th[1], explain: th[2], roast: th[3],
  i18n: {
    th: { question: th[0], choices: th[1], explain: th[2], roast: th[3] },
    lo: { question: lo[0], choices: lo[1], explain: lo[2], roast: lo[3] },
    en: { question: en[0], choices: en[1], explain: en[2], roast: en[3] },
  },
});

export const TRIVIA_BANK_4 = [
  item("gk_paris", 1,
    ["เมืองหลวงของฝรั่งเศสคือเมืองอะไร?", ["โรม", "ปารีส", "มาดริด"], "ปารีสเป็นเมืองหลวงของฝรั่งเศส", "หอไอเฟลยังอยู่ปารีส ยังทายผิดอีก!"],
    ["ເມືອງຫຼວງຂອງຝຣັ່ງແມ່ນເມືອງຫຍັງ?", ["ໂຣມ", "ປາຣີສ", "ມາດຣິດ"], "ປາຣີສເປັນເມືອງຫຼວງຂອງຝຣັ່ງ", "ຫໍໄອເຟລຍັງຢູ່ປາຣີສ ຍັງທາຍຜິດ!"],
    ["What is the capital of France?", ["Rome", "Paris", "Madrid"], "Paris is the capital of France.", "The Eiffel Tower is in Paris. Come on!"]),
  item("gk_rome", 0,
    ["เมืองหลวงของอิตาลีคือเมืองอะไร?", ["โรม", "เวนิส", "มิลาน"], "โรมเป็นเมืองหลวงของอิตาลี", "พิซซ่ากับโคลอสเซียมยังพาไปโรมไม่ได้!"],
    ["ເມືອງຫຼວງຂອງອີຕາລີແມ່ນເມືອງຫຍັງ?", ["ໂຣມ", "ເວນິສ", "ມິລານ"], "ໂຣມເປັນເມືອງຫຼວງຂອງອີຕາລີ", "ພິດຊາຍັງພາໄປໂຣມບໍ່ໄດ້!"],
    ["What is the capital of Italy?", ["Rome", "Venice", "Milan"], "Rome is the capital of Italy.", "Pizza could not even guide you to Rome!"]),
  item("gk_cairo", 2,
    ["เมืองหลวงของอียิปต์คือเมืองอะไร?", ["ดูไบ", "อิสตันบูล", "ไคโร"], "ไคโรเป็นเมืองหลวงของอียิปต์ ใกล้กับพีระมิด", "พีระมิดยังอยู่ใกล้นี้ ยังหลงเมืองหลวง!"],
    ["ເມືອງຫຼວງຂອງອີຢິບແມ່ນເມືອງຫຍັງ?", ["ດູໄບ", "ອິສຕັນບູລ", "ໄຄໂຣ"], "ໄຄໂຣເປັນເມືອງຫຼວງຂອງອີຢິບ ໃກ້ກັບພີຣາມິດ", "ພີຣາມິດຍັງຢູ່ໃກ້ ຍັງຫຼົງເມືອງຫຼວງ!"],
    ["What is the capital of Egypt?", ["Dubai", "Istanbul", "Cairo"], "Cairo is Egypt's capital, near the pyramids.", "The pyramids were a hint!"]),
  item("gk_canberra", 1,
    ["เมืองหลวงของออสเตรเลียคือเมืองอะไร?", ["ซิดนีย์", "แคนเบอร์รา", "เมลเบิร์น"], "แคนเบอร์ราเป็นเมืองหลวง แม้ซิดนีย์จะดังกว่า", "ซิดนีย์ดังกว่า แต่เมืองหลวงคือแคนเบอร์รา!"],
    ["ເມືອງຫຼວງຂອງອອສເຕຣເລຍແມ່ນເມືອງຫຍັງ?", ["ຊິດນີ", "ແຄນເບີຣາ", "ເມລເບີນ"], "ແຄນເບີຣາເປັນເມືອງຫຼວງ ເຖິງຊິດນີຈະດັງກວ່າ", "ຊິດນີດັງກວ່າ ແຕ່ເມືອງຫຼວງແມ່ນແຄນເບີຣາ!"],
    ["What is the capital of Australia?", ["Sydney", "Canberra", "Melbourne"], "Canberra is the capital, even though Sydney is more famous.", "Sydney is famous, but Canberra is the capital!"]),
  item("gk_washington", 0,
    ["เมืองหลวงของสหรัฐอเมริกาคือเมืองอะไร?", ["วอชิงตัน ดี.ซี.", "นิวยอร์ก", "ลอสแอนเจลิส"], "วอชิงตัน ดี.ซี. เป็นเมืองหลวงของสหรัฐอเมริกา", "นิวยอร์กดังกว่า แต่เมืองหลวงไม่ใช่ที่นั่น!"],
    ["ເມືອງຫຼວງຂອງສະຫະລັດອາເມລິກາແມ່ນເມືອງຫຍັງ?", ["ວໍຊິງຕັນ ດີ.ຊີ.", "ນິວຢອກ", "ລອສແອນເຈລິສ"], "ວໍຊິງຕັນ ດີ.ຊີ. ເປັນເມືອງຫຼວງຂອງອາເມລິກາ", "ນິວຢອກດັງກວ່າ ແຕ່ເມືອງຫຼວງບໍ່ແມ່ນບ່ອນນັ້ນ!"],
    ["What is the capital of the United States?", ["Washington, D.C.", "New York", "Los Angeles"], "Washington, D.C. is the U.S. capital.", "New York is famous, but it is not the capital!"]),
];
