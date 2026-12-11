const LABELS = { clients: 'Клиенты', cars: 'Автомобили', orders: 'Заказы-наряды', masters: 'Мастера' };
const ID_PREFIX = { clients: 'CL', cars: 'CAR', orders: 'ORD', masters: 'M' };
const META_LABELS = { city: 'Город', phone: 'Телефон', mileage: 'Пробег', vin: 'VIN', amount: 'Сумма', car: 'Авто', experience: 'Опыт', bay: 'Пост' };

const STATUS = {
  clients: { active: ['Активен', 'ok'], lead: ['Новый', 'info'], archived: ['Архив', 'muted'] },
  cars: { service: ['В сервисе', 'warn'], ready: ['Готов', 'ok'], stored: ['На хранении', 'muted'] },
  orders: { new: ['Новый', 'info'], work: ['В работе', 'warn'], done: ['Выполнен', 'ok'], canceled: ['Отменён', 'err'] },
  masters: { shift: ['На смене', 'ok'], vacation: ['Отпуск', 'info'], off: ['Выходной', 'muted'] }
};
const PRIORITY = { high: ['Высокий', 'err'], medium: ['Средний', 'warn'], low: ['Низкий', 'ok'] };

const DATA = {
  clients: [
    { id: 'CL-01', title: 'ООО «Логистик Транс»', desc: 'Корпоративный парк, 40 машин', status: 'active', date: '2024-02-12', owner: 'Анна Смирнова', priority: 'high', email: 'fleet@logtrans.ru', tags: ['VIP'], meta: { city: 'Москва', phone: '+7 495 120-45-01' } },
    { id: 'CL-02', title: 'ИП Кузнецов', desc: 'Личный Ford Focus, ТО по регламенту', status: 'lead', date: '2025-03-03', owner: 'Игорь Лебедев', priority: 'medium', email: 'kuznetsov@mail.ru', tags: [], meta: { city: 'Химки', phone: '+7 916 220-11-02' } },
    { id: 'CL-03', title: '«Такси 24/7»', desc: 'Парк 120 машин, круглосуточно', status: 'active', date: '2023-11-20', owner: 'Мария Орлова', priority: 'high', email: 'taxi247@fleet.ru', tags: ['VIP'], meta: { city: 'Москва', phone: '+7 495 780-22-03' } },
    { id: 'CL-04', title: 'Петров Сергей', desc: 'Kia Rio, семейный автомобиль', status: 'active', date: '2025-01-15', owner: 'Игорь Лебедев', priority: 'low', email: 's.petrov@mail.ru', tags: [], meta: { city: 'Мытищи', phone: '+7 903 145-33-04' } },
    { id: 'CL-05', title: 'ООО «СтройБаза»', desc: 'Грузовой парк, 12 единиц', status: 'lead', date: '2025-04-02', owner: 'Анна Смирнова', priority: 'medium', email: 'service@stroybaza.ru', tags: [], meta: { city: 'Одинцово', phone: '+7 498 310-44-05' } },
    { id: 'CL-06', title: 'Смирнова Ольга', desc: 'Hyundai Solaris, плановое ТО', status: 'active', date: '2024-08-09', owner: 'Мария Орлова', priority: 'medium', email: 'o.smirnova@mail.ru', tags: [], meta: { city: 'Москва', phone: '+7 905 770-55-06' } },
    { id: 'CL-07', title: '«Яндекс.Такси»', desc: 'Партнёрский парк, 300 машин', status: 'active', date: '2023-05-11', owner: 'Анна Смирнова', priority: 'high', email: 'partners@taxi.ru', tags: ['VIP'], meta: { city: 'Москва', phone: '+7 495 500-66-07' } },
    { id: 'CL-08', title: 'ООО «АгроСнаб»', desc: 'Пикапы для выездных бригад', status: 'lead', date: '2025-03-28', owner: 'Игорь Лебедев', priority: 'low', email: 'agro@agrosnab.ru', tags: [], meta: { city: 'Домодедово', phone: '+7 495 640-77-08' } },
    { id: 'CL-09', title: 'Иванов Дмитрий', desc: 'BMW 3, негарантийный ремонт', status: 'active', date: '2024-12-01', owner: 'Мария Орлова', priority: 'high', email: 'd.ivanov@mail.ru', tags: ['VIP'], meta: { city: 'Москва', phone: '+7 925 330-88-09' } },
    { id: 'CL-10', title: '«Клининг-Сервис»', desc: 'Фургоны, 8 машин', status: 'archived', date: '2022-09-14', owner: 'Анна Смирнова', priority: 'medium', email: 'info@clean-service.ru', tags: [], meta: { city: 'Люберцы', phone: '+7 495 210-99-10' } },
    { id: 'CL-11', title: 'Фёдорова Анна', desc: 'Mazda CX-5, кузовной ремонт', status: 'active', date: '2025-02-18', owner: 'Игорь Лебедев', priority: 'medium', email: 'a.fedorova@mail.ru', tags: [], meta: { city: 'Красногорск', phone: '+7 915 460-10-11' } },
    { id: 'CL-12', title: 'ООО «МебельПлюс»', desc: 'Грузовики, доставка мебели', status: 'lead', date: '2025-04-10', owner: 'Мария Орлова', priority: 'medium', email: 'transport@mebelplus.ru', tags: [], meta: { city: 'Балашиха', phone: '+7 495 330-11-12' } },
    { id: 'CL-13', title: '«Курьер-Экспресс»', desc: '60 фургонов, ежедневные ТО', status: 'active', date: '2024-06-07', owner: 'Анна Смирнова', priority: 'high', email: 'fleet@courierex.ru', tags: ['VIP'], meta: { city: 'Москва', phone: '+7 495 770-12-13' } },
    { id: 'CL-14', title: 'Григорьев Павел', desc: 'Lada Vesta, сезонная замена', status: 'archived', date: '2022-04-19', owner: 'Игорь Лебедев', priority: 'low', email: 'p.grigoriev@mail.ru', tags: [], meta: { city: 'Щёлково', phone: '+7 926 550-13-14' } },
    { id: 'CL-15', title: 'ООО «МедТранс»', desc: 'Рефрижераторы, 15 машин', status: 'active', date: '2024-10-22', owner: 'Мария Орлова', priority: 'medium', email: 'service@medtrans.ru', tags: [], meta: { city: 'Москва', phone: '+7 495 880-14-15' } }
  ],
  cars: [
    { id: 'CAR-01', title: 'Toyota Camry · А123ВС77', desc: '2.5 AT, 2021, 84 000 км', status: 'service', date: '2026-12-14', owner: 'Дмитрий Соколов', priority: 'high', email: 'fleet@logtrans.ru', tags: ['Гарантия'], meta: { mileage: '84 000 км', vin: 'XW7BF4FK...' } },
    { id: 'CAR-02', title: 'Kia Rio · В456ЕК50', desc: '1.6 MT, 2019, 120 000 км', status: 'ready', date: '2026-12-12', owner: 'Артём Волков', priority: 'medium', email: 's.petrov@mail.ru', tags: [], meta: { mileage: '120 000 км', vin: 'Z94CB41A...' } },
    { id: 'CAR-03', title: 'Ford Focus · О789МН99', desc: '1.6 AT, 2018, 96 000 км', status: 'service', date: '2026-12-15', owner: 'Сергей Кузьмин', priority: 'high', email: 'kuznetsov@mail.ru', tags: ['Срочно'], meta: { mileage: '96 000 км', vin: 'X9FHXXEE...' } },
    { id: 'CAR-04', title: 'Hyundai Solaris · Т321РС77', desc: '1.4 AT, 2020, 67 000 км', status: 'ready', date: '2026-12-11', owner: 'Павел Орлов', priority: 'low', email: 'o.smirnova@mail.ru', tags: [], meta: { mileage: '67 000 км', vin: 'Z94K241C...' } },
    { id: 'CAR-05', title: 'BMW 320i · У654ХМ77', desc: '2.0 AT, 2022, 41 000 км', status: 'service', date: '2026-12-16', owner: 'Игорь Зайцев', priority: 'medium', email: 'd.ivanov@mail.ru', tags: ['VIP'], meta: { mileage: '41 000 км', vin: 'WBA5R1C5...' } },
    { id: 'CAR-06', title: 'Mazda CX-5 · Н987АВ50', desc: '2.0 AT, 2021, 58 000 км', status: 'ready', date: '2026-12-13', owner: 'Максим Белов', priority: 'high', email: 'a.fedorova@mail.ru', tags: ['Гарантия'], meta: { mileage: '58 000 км', vin: 'JMZKF6W7...' } },
    { id: 'CAR-07', title: 'Lada Vesta · Е147КХ77', desc: '1.6 MT, 2018, 152 000 км', status: 'stored', date: '2026-12-20', owner: 'Антон Лебедев', priority: 'low', email: 'p.grigoriev@mail.ru', tags: [], meta: { mileage: '152 000 км', vin: 'XTAGFL110...' } },
    { id: 'CAR-08', title: 'Gazelle Next · К258МС99', desc: '2.8 MT, 2020, 210 000 км', status: 'service', date: '2026-12-17', owner: 'Роман Никитин', priority: 'high', email: 'service@stroybaza.ru', tags: ['Срочно'], meta: { mileage: '210 000 км', vin: 'X96A31A1...' } },
    { id: 'CAR-09', title: 'Renault Logan · М369НВ77', desc: '1.6 MT, 2017, 240 000 км', status: 'stored', date: '2026-12-19', owner: 'Владислав Морозов', priority: 'medium', email: 'taxi247@fleet.ru', tags: [], meta: { mileage: '240 000 км', vin: 'VF1LZ35...' } },
    { id: 'CAR-10', title: 'Skoda Octavia · Р741ТК50', desc: '1.4 AT, 2022, 33 000 км', status: 'ready', date: '2026-12-10', owner: 'Егор Фомин', priority: 'medium', email: 'fleet@courierex.ru', tags: [], meta: { mileage: '33 000 км', vin: 'TMBJJ7NE...' } },
    { id: 'CAR-11', title: 'Volkswagen Polo · С852УЕ77', desc: '1.6 AT, 2019, 89 000 км', status: 'service', date: '2026-12-18', owner: 'Тимур Асланов', priority: 'medium', email: 'a.fedorova@mail.ru', tags: [], meta: { mileage: '89 000 км', vin: 'XW8ZZZ61...' } },
    { id: 'CAR-12', title: 'Mercedes Sprinter · Т963ВА77', desc: '2.1 MT, 2019, 310 000 км', status: 'stored', date: '2026-12-21', owner: 'Виктор Соловьёв', priority: 'high', email: 'fleet@logtrans.ru', tags: ['Срочно'], meta: { mileage: '310 000 км', vin: 'WDB906657...' } },
    { id: 'CAR-13', title: 'Nissan Qashqai · Х174КР99', desc: '2.0 CVT, 2021, 72 000 км', status: 'ready', date: '2026-12-09', owner: 'Николай Крайнов', priority: 'low', email: 'service@medtrans.ru', tags: [], meta: { mileage: '72 000 км', vin: 'SJNFAAJ11...' } },
    { id: 'CAR-14', title: 'Audi A4 · У285МН77', desc: '2.0 AT, 2020, 64 000 км', status: 'service', date: '2026-12-22', owner: 'Станислав Юдин', priority: 'high', email: 'd.ivanov@mail.ru', tags: ['VIP'], meta: { mileage: '64 000 км', vin: 'WAUZZZ8K...' } },
    { id: 'CAR-15', title: 'Ford Transit · Ф396РС50', desc: '2.2 MT, 2018, 280 000 км', status: 'ready', date: '2026-12-08', owner: 'Глеб Тарасов', priority: 'medium', email: 'transport@mebelplus.ru', tags: ['Гарантия'], meta: { mileage: '280 000 км', vin: 'WF0XXXTT...' } }
  ],
  orders: [
    { id: 'ORD-01', title: 'ЗН-1042 · ТО-2 Camry', desc: 'Масло, фильтры, диагностика', status: 'work', date: '2026-12-10', owner: 'Дмитрий Соколов', priority: 'high', email: 'fleet@logtrans.ru', tags: ['Срочно'], meta: { amount: '18 400 ₽', car: 'А123ВС77' } },
    { id: 'ORD-02', title: 'ЗН-1043 · тормоза Rio', desc: 'Замена колодок и дисков', status: 'done', date: '2026-12-08', owner: 'Артём Волков', priority: 'medium', email: 's.petrov@mail.ru', tags: [], meta: { amount: '12 900 ₽', car: 'В456ЕК50' } },
    { id: 'ORD-03', title: 'ЗН-1044 · диагностика Focus', desc: 'Ошибка двигателя, пропуски зажигания', status: 'work', date: '2026-12-09', owner: 'Сергей Кузьмин', priority: 'high', email: 'kuznetsov@mail.ru', tags: ['Срочно'], meta: { amount: '6 500 ₽', car: 'О789МН99' } },
    { id: 'ORD-04', title: 'ЗН-1045 · ТО Solaris', desc: 'Плановое ТО на 70 000 км', status: 'done', date: '2026-12-05', owner: 'Павел Орлов', priority: 'low', email: 'o.smirnova@mail.ru', tags: [], meta: { amount: '14 200 ₽', car: 'Т321РС77' } },
    { id: 'ORD-05', title: 'ЗН-1046 · подвеска BMW', desc: 'Стук спереди, диагностика ходовой', status: 'work', date: '2026-12-11', owner: 'Игорь Зайцев', priority: 'high', email: 'd.ivanov@mail.ru', tags: ['VIP'], meta: { amount: '27 800 ₽', car: 'У654ХМ77' } },
    { id: 'ORD-06', title: 'ЗН-1047 · кузов CX-5', desc: 'Покраска бампера после ДТП', status: 'new', date: '2026-12-12', owner: 'Максим Белов', priority: 'medium', email: 'a.fedorova@mail.ru', tags: ['Гарантия'], meta: { amount: '21 000 ₽', car: 'Н987АВ50' } },
    { id: 'ORD-07', title: 'ЗН-1048 · шины Vesta', desc: 'Сезонная замена и балансировка', status: 'done', date: '2026-12-02', owner: 'Антон Лебедев', priority: 'low', email: 'p.grigoriev@mail.ru', tags: [], meta: { amount: '4 800 ₽', car: 'Е147КХ77' } },
    { id: 'ORD-08', title: 'ЗН-1049 · двигатель Gazelle', desc: 'Замена ремня ГРМ и роликов', status: 'work', date: '2026-12-13', owner: 'Роман Никитин', priority: 'high', email: 'service@stroybaza.ru', tags: ['Срочно'], meta: { amount: '19 600 ₽', car: 'К258МС99' } },
    { id: 'ORD-09', title: 'ЗН-1050 · АКПП Logan', desc: 'Диагностика и замена масла АКПП', status: 'new', date: '2026-12-14', owner: 'Владислав Морозов', priority: 'medium', email: 'taxi247@fleet.ru', tags: [], meta: { amount: '9 300 ₽', car: 'М369НВ77' } },
    { id: 'ORD-10', title: 'ЗН-1051 · ТО Octavia', desc: 'Регламентное ТО, 35 000 км', status: 'done', date: '2026-12-04', owner: 'Егор Фомин', priority: 'medium', email: 'fleet@courierex.ru', tags: [], meta: { amount: '15 700 ₽', car: 'Р741ТК50' } },
    { id: 'ORD-11', title: 'ЗН-1052 · электрика Polo', desc: 'Не работает ближний свет', status: 'work', date: '2026-12-15', owner: 'Тимур Асланов', priority: 'medium', email: 'a.fedorova@mail.ru', tags: [], meta: { amount: '5 400 ₽', car: 'С852УЕ77' } },
    { id: 'ORD-12', title: 'ЗН-1053 · ремонт Sprinter', desc: 'Течь топливной системы', status: 'new', date: '2026-12-16', owner: 'Виктор Соловьёв', priority: 'high', email: 'fleet@logtrans.ru', tags: ['Срочно'], meta: { amount: '32 500 ₽', car: 'Т963ВА77' } },
    { id: 'ORD-13', title: 'ЗН-1054 · ТО Qashqai', desc: 'Масло, салонный фильтр', status: 'done', date: '2026-12-01', owner: 'Николай Крайнов', priority: 'low', email: 'service@medtrans.ru', tags: [], meta: { amount: '11 200 ₽', car: 'Х174КР99' } },
    { id: 'ORD-14', title: 'ЗН-1055 · покраска A4', desc: 'Полировка и покраска крыла', status: 'canceled', date: '2026-11-28', owner: 'Станислав Юдин', priority: 'high', email: 'd.ivanov@mail.ru', tags: [], meta: { amount: '16 800 ₽', car: 'У285МН77' } },
    { id: 'ORD-15', title: 'ЗН-1056 · ТО Transit', desc: 'Замена масла и фильтров', status: 'new', date: '2026-12-17', owner: 'Глеб Тарасов', priority: 'medium', email: 'transport@mebelplus.ru', tags: [], meta: { amount: '13 100 ₽', car: 'Ф396РС50' } }
  ],
  masters: [
    { id: 'M-01', title: 'Дмитрий Соколов', desc: 'Моторист, 8 лет опыта', status: 'shift', date: '2019-04-15', owner: 'Пётр Ильин', priority: 'high', email: 'd.sokolov@autopuls.ru', tags: [], meta: { experience: '8 лет', bay: 'Пост 1' } },
    { id: 'M-02', title: 'Артём Волков', desc: 'Диагност, 6 лет опыта', status: 'shift', date: '2020-09-01', owner: 'Пётр Ильин', priority: 'medium', email: 'a.volkov@autopuls.ru', tags: [], meta: { experience: '6 лет', bay: 'Пост 2' } },
    { id: 'M-03', title: 'Сергей Кузьмин', desc: 'Автоэлектрик, 12 лет', status: 'shift', date: '2017-02-20', owner: 'Пётр Ильин', priority: 'high', email: 's.kuzmin@autopuls.ru', tags: [], meta: { experience: '12 лет', bay: 'Пост 3' } },
    { id: 'M-04', title: 'Павел Орлов', desc: 'Механик, 5 лет', status: 'off', date: '2021-06-10', owner: 'Пётр Ильин', priority: 'medium', email: 'p.orlov@autopuls.ru', tags: [], meta: { experience: '5 лет', bay: 'Пост 4' } },
    { id: 'M-05', title: 'Игорь Зайцев', desc: 'Жестянщик, 10 лет', status: 'shift', date: '2018-03-05', owner: 'Олег Мельников', priority: 'high', email: 'i.zaytsev@autopuls.ru', tags: [], meta: { experience: '10 лет', bay: 'Пост 5' } },
    { id: 'M-06', title: 'Максим Белов', desc: 'Маляр, 7 лет', status: 'shift', date: '2020-11-23', owner: 'Олег Мельников', priority: 'medium', email: 'm.belov@autopuls.ru', tags: [], meta: { experience: '7 лет', bay: 'Пост 6' } },
    { id: 'M-07', title: 'Антон Лебедев', desc: 'Шиномонтаж, 4 года', status: 'vacation', date: '2022-05-16', owner: 'Олег Мельников', priority: 'low', email: 'a.lebedev@autopuls.ru', tags: [], meta: { experience: '4 года', bay: 'Пост 7' } },
    { id: 'M-08', title: 'Роман Никитин', desc: 'Подвеска, 9 лет', status: 'shift', date: '2018-08-14', owner: 'Олег Мельников', priority: 'high', email: 'r.nikitin@autopuls.ru', tags: [], meta: { experience: '9 лет', bay: 'Пост 8' } },
    { id: 'M-09', title: 'Владислав Морозов', desc: 'АКПП, 11 лет', status: 'shift', date: '2016-10-03', owner: 'Олег Мельников', priority: 'high', email: 'v.morozov@autopuls.ru', tags: [], meta: { experience: '11 лет', bay: 'Пост 9' } },
    { id: 'M-10', title: 'Егор Фомин', desc: 'Моторист, 3 года', status: 'shift', date: '2023-02-27', owner: 'Пётр Ильин', priority: 'low', email: 'e.fomin@autopuls.ru', tags: [], meta: { experience: '3 года', bay: 'Пост 10' } },
    { id: 'M-11', title: 'Тимур Асланов', desc: 'Диагност, 5 лет', status: 'vacation', date: '2021-09-13', owner: 'Пётр Ильин', priority: 'medium', email: 't.aslanov@autopuls.ru', tags: [], meta: { experience: '5 лет', bay: 'Пост 11' } },
    { id: 'M-12', title: 'Виктор Соловьёв', desc: 'Автоэлектрик, 15 лет', status: 'shift', date: '2014-04-07', owner: 'Пётр Ильин', priority: 'high', email: 'v.soloviev@autopuls.ru', tags: [], meta: { experience: '15 лет', bay: 'Пост 12' } },
    { id: 'M-13', title: 'Николай Крайнов', desc: 'Механик, 6 лет', status: 'off', date: '2020-07-21', owner: 'Пётр Ильин', priority: 'low', email: 'n.kraynov@autopuls.ru', tags: [], meta: { experience: '6 лет', bay: 'Пост 13' } },
    { id: 'M-14', title: 'Станислав Юдин', desc: 'Маляр, 4 года', status: 'shift', date: '2022-08-30', owner: 'Олег Мельников', priority: 'medium', email: 's.yudin@autopuls.ru', tags: [], meta: { experience: '4 года', bay: 'Пост 14' } },
    { id: 'M-15', title: 'Глеб Тарасов', desc: 'Универсал, 7 лет', status: 'vacation', date: '2019-12-02', owner: 'Олег Мельников', priority: 'medium', email: 'g.tarasov@autopuls.ru', tags: [], meta: { experience: '7 лет', bay: 'Пост 15' } }
  ]
};
