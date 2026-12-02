/* ALL user-facing strings of the announcement layer (demo «Запись приёма»), keyed by screen and element.
   ann.js renders only from here. To swap the copy, replace the values (keep the keys). Plain text only (no HTML);
   «{n}» and «{total}» are placeholders; an empty string hides the element where noted.
   STATUS: final copy of work/texts-v2.md (recommended version of every text; reviewed), inserted 2026-12-02.
   Not announcement copy (Peter's own UI, left as is in the markup): menu, top bar, news items of 13.10 and 10.10, the visit form. */
window.ANN_COPY = {
  common: {
    close: 'Закрыть',                       // aria-label / title of every ×
    ok: 'Понятно',                          // «close» button of S1, S2, S3
    details: 'Подробнее',                   // Peter's link in the list of notifications and the news list
    back: 'Назад',                          // tour
    next: 'Далее',                          // tour
    done: 'Готово',                         // last tour step
    progress: '{n} из {total}',             // tour progress
    stepAria: 'Запись приёма: шаг {n} из {total}',
    videoDialogTitle: 'Запись приёма',      // header of the video window
    videoCaption: 'Как записать приём — видео',
    videoPosterAlt: 'Кадр из видео о записи приёма',
    videoPlayAria: 'Видео: как записать приём'
  },
  /* S1: card under the bell (landing.html#s1) */
  s1: {
    aria: 'Новое в Vet.AF',
    time: 'Только что',                     // time line, as in a notification
    badge: 'Новое · Запись приёма',         // status label above the title; empty string = no label
    title: 'Меньше печатать на приёме',
    body: 'Запишите разговор на приёме — под полями появятся предложения, чем их заполнить. Решаете вы.',
    close: 'Понятно',
    details: 'Как это работает'
  },
  /* S1b: notifications window opened (landing.html#s1b), Peter's component */
  s1b: {
    dialogTitle: 'Уведомления',
    tab: 'Последние',
    itemTime: 'Сегодня, 10:12',
    itemText: 'Новое: меньше печатать на приёме. Запишите разговор — под полями появятся предложения.',
    itemDetails: 'Подробнее',
    others: [                               // placeholders for Peter's other notifications (not announcement copy)
      { time: 'Вчера, 18:40', text: 'Новая онлайн-запись на приём.' },
      { time: '30.11.2026, 09:05', text: 'Результаты лабораторного исследования готовы.' }
    ]
  },
  /* S2: centered modal (landing.html#s2) */
  s2: {
    title: 'Меньше печатать на приёме',
    badge: 'Новое · Запись приёма',         // label under the header; empty string = no label
    body: 'Запишите разговор на приёме — под полями появятся предложения, чем их заполнить. Решаете вы.',
    pictureAlt: 'Под полем «Цель визита» — предложение из записи с кнопками «Принять» и «Убрать»',   // texts-v2 says «Анамнез»; the crop is the block under «Цель визита» (the compact one with both buttons)
    close: 'Понятно',
    details: 'Как это работает'
  },
  /* S8: the news entry opened (landing.html#s8) */
  s8: {
    back: 'Все новости',
    date: '02.12.2026',
    title: 'Запись приёма: меньше печатать',
    tags: ['Приём', 'Новая функция'],
    videoPlayAria: 'Видео: как записать приём',
    videoCaption: 'Как записать приём — видео',
    whatTitle: 'Что даёт',
    what: 'Запись приёма превращает разговор на приёме в предложения для вкладок «Лист осмотра», «Рекомендации», «Товары и услуги». Каждое вы проверяете сами.',
    whereTitle: 'Где найти',
    where: 'Приём → левая колонка → блок «Запись приёма»',
    doTitle: 'Что нужно сделать',
    doSteps: [                              // numbered list
      'В начале приёма нажмите «Начать запись». В первый раз браузер спросит доступ к микрофону — разрешите.',
      'Ведите приём как обычно. Результаты осмотра называйте вслух: «температура 38,5, слизистые розовые».',
      'В конце приёма нажмите «Завершить». Обычно меньше чем через минуту предложения готовы.',
      'Проверьте предложения под полями. В строке «Станет» — каким будет поле; нажмите «Принять» или «Убрать».',
      'Когда закончите, нажмите «Сохранить», как обычно.'
    ],
    tipLabel: 'Совет:',
    tip: 'Записывайте весь приём, а не только сбор анамнеза: чем больше прозвучит, тем больше полей получат предложения.',
    pause: 'Нужно отойти — нажмите «Пауза», потом «Продолжить».',
    tour: 'Показать, как записать приём'    // link: starts the tour in a visit (visit.html#s4)
  },
  /* the same entry as a card in the news list (landing.html#done) */
  news: {
    date: '02.12.2026',
    title: 'Запись приёма: меньше печатать',
    summary: 'Запись приёма превращает разговор на приёме в предложения для вкладок «Лист осмотра», «Рекомендации», «Товары и услуги». Каждое вы проверяете сами.',
    whereLabel: 'Где найти:',
    where: 'Приём → левая колонка → блок «Запись приёма»',
    doLabel: 'Что нужно сделать:',
    doSteps: [                              // same five steps as in S8
      'В начале приёма нажмите «Начать запись». В первый раз браузер спросит доступ к микрофону — разрешите.',
      'Ведите приём как обычно. Результаты осмотра называйте вслух: «температура 38,5, слизистые розовые».',
      'В конце приёма нажмите «Завершить». Обычно меньше чем через минуту предложения готовы.',
      'Проверьте предложения под полями. В строке «Станет» — каким будет поле; нажмите «Принять» или «Убрать».',
      'Когда закончите, нажмите «Сохранить», как обычно.'
    ],
    details: 'Подробнее',
    tags: ['Приём', 'Новая функция']
  },
  /* S3: one-step overlay in the visit (visit.html#s3) */
  s3: {
    aria: 'Запись приёма',
    title: 'Меньше печатать на приёме',
    text: 'Здесь можно записать разговор на приёме. Под полями появятся предложения, чем их заполнить. Решаете вы.',
    close: 'Понятно',
    tour: 'Показать, как записать приём'
  },
  /* tour, 4 steps (visit.html#s4 … #s7) */
  s4: {   // card idle, highlight on the card
    title: 'Запишите весь приём',
    text: 'Нажмите «Начать запись» в начале приёма и записывайте до конца: чем больше прозвучит, тем больше предложений.'
  },
  s5: {   // card «Идёт запись»
    title: 'Ведите приём как обычно',
    text: 'Осмотр называйте вслух, например «температура 38,5»: в предложения попадёт только сказанное. В конце — «Завершить».'
  },
  s6: {   // card «Предложения готовы»
    title: 'Сколько предложений и где',
    text: 'Обычно через минуту после «Завершить» здесь видно, сколько предложений на каждой вкладке. Сами они — под полями.'
  },
  s7: {   // suggestion blocks under the fields
    title: 'Проверьте предложения под полями',
    text: 'В строке «Станет» — каким будет поле. Нужное — кнопкой «Принять», лишнее — «Убрать».'
  },
  /* S9: after closing, label on the idle card */
  s9: {
    badge: 'Новое'
  }
};
