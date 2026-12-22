/**
 * Курсы массажа лица (задача заказчицы 2026-12-22): курс 10 сеансов 2–3 раза
 * в неделю, цена за курс и выгодная цена за сеанс. Источник для баннера на
 * главной и секции курсов на странице услуг.
 */
export interface MassageCourse {
  name: string
  /** Цена за курс из 10 сеансов */
  price: string
  /** Цена за сеанс по курсу вместо разового визита */
  perSession: string
  perSessionOld: string
}

export const massageCourses: MassageCourse[] = [
  {
    name: 'Классический массаж лица',
    price: '17 000 ₽',
    perSession: '1 700 ₽',
    perSessionOld: '1 900 ₽',
  },
  {
    name: 'Гемолимфодренажный массаж лица',
    price: '20 000 ₽',
    perSession: '2 000 ₽',
    perSessionOld: '2 300 ₽',
  },
  {
    name: 'Хиромассаж лица',
    price: '24 000 ₽',
    perSession: '2 400 ₽',
    perSessionOld: '2 700 ₽',
  },
]
