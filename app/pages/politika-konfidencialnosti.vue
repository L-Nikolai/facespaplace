<script setup lang="ts">
// Политика конфиденциальности (152-ФЗ) — обязательна для заявок (CONTEXT §8).
// ⚠️ Шаблон: перед запуском дополнить реквизитами ИП и согласовать с юристом.
const business = useBusinessInfo()

useSeoMeta({
  title: 'Политика конфиденциальности — FaceSpaPlace',
  robots: 'noindex',
})
</script>

<template>
  <main class="section">
    <div class="container policy">
      <UBreadcrumbs
        :items="[{ name: 'Главная', to: '/' }, { name: 'Политика конфиденциальности' }]"
      />

      <h1>Политика конфиденциальности</h1>
      <p class="policy__updated">Редакция от 26.11.2026</p>

      <section class="policy__section">
        <h2>1. Общие положения</h2>
        <p>
          Настоящая политика обработки персональных данных составлена в соответствии с
          требованиями Федерального закона от 27.07.2006 № 152-ФЗ «О персональных данных»
          и определяет порядок обработки персональных данных и меры по обеспечению их
          безопасности, предпринимаемые оператором.
        </p>
        <p>
          Оператор — кабинет косметологии FaceSpaPlace ({{ business.address.city }},
          {{ business.address.street }}, тел. {{ business.phone.display }}).
          Реквизиты оператора (ИП) будут добавлены после предоставления данных заказчиком.
        </p>
        <p>Использование сайта означает согласие с настоящей политикой.</p>
      </section>

      <section class="policy__section">
        <h2>2. Какие данные обрабатываются</h2>
        <p>
          Через сайт обрабатываются данные, которые посетитель передаёт добровольно при
          переходе в мессенджер или звонке: имя и номер телефона (если вы их сообщаете),
          а также содержание обращения. Сайт не содержит форм, отправляющих данные на
          сервер: заявка уходит напрямую в выбранный вами мессенджер.
        </p>
      </section>

      <section class="policy__section">
        <h2>3. Цели обработки</h2>
        <p>
          Связь с посетителем для записи на процедуру, консультации и напоминания о визите;
          улучшение качества обслуживания.
        </p>
      </section>

      <section class="policy__section">
        <h2>4. Передача третьим лицам</h2>
        <p>
          Персональные данные не продаются и не передаются третьим лицам, кроме случая
          технической доставки сообщения через выбранный вами мессенджер
          (WhatsApp/Telegram), а также случаев, предусмотренных законодательством РФ.
        </p>
      </section>

      <section class="policy__section">
        <h2>5. Права субъекта данных</h2>
        <p>
          Вы вправе запросить уточнение, блокирование или удаление своих персональных
          данных, отозвать согласие на их обработку, написав оператору на номер
          {{ business.phone.display }} (WhatsApp/Telegram) или лично в кабинете.
        </p>
      </section>

      <section class="policy__section">
        <h2>6. Изменения политики</h2>
        <p>
          Оператор может обновлять политику; актуальная редакция всегда доступна
          на этой странице.
        </p>
      </section>
    </div>
  </main>
</template>

<style lang="scss" scoped>
.policy {
  max-width: 780px;
}

.policy h1 {
  margin-top: var(--space-4);
  font-family: var(--font-heading);
  font-size: var(--fs-h1);
}

.policy__updated {
  margin-top: var(--space-2);
  color: var(--c-text-muted);
  font-size: var(--fs-small);
}

.policy__section {
  margin-top: var(--space-5);
}

.policy__section h2 {
  font-family: var(--font-heading);
  font-size: var(--fs-h3);
}

.policy__section p {
  margin-top: var(--space-2);
  color: var(--c-text-muted);
  line-height: 1.75;
}
</style>
