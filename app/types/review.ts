// Отзыв с Яндекс.Карт (публичные данные карточки).
export interface Review {
  author: string
  text: string
  /** ISO-дата */
  date: string
  source: 'yandex-maps'
}
