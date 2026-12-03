import type { CollectionEntry } from 'astro:content';

export const languages = {
	ru: 'RU',
	kk: 'KZ',
	en: 'EN',
} as const;

export type Lang = keyof typeof languages;

/**
 * hreflang values for `<link rel="alternate">`. Region-qualified for the two languages the
 * store actually sells in, so the pages target Kazakhstan rather than every ru/kk speaker.
 * Must stay in sync with the `i18n.locales` map in `astro.config.mjs`, which the sitemap uses.
 */
export const hreflangCodes: Record<Lang, string> = {
	ru: 'ru-KZ',
	kk: 'kk-KZ',
	en: 'en',
};

export const defaultLang: Lang = 'ru';
export const langList = Object.keys(languages) as Lang[];

export const ui = {
	ru: {
		nav: { catalog: 'Каталог', about: 'О нас', partners: 'Партнёрам', contact: 'Контакты', faq: 'Частые вопросы', installDelivery: 'Установка и доставка', order: 'Оставить заявку' },
		hero: {
			eyebrow: 'Официальный представитель Philips в Казахстане',
			title: 'Умные замки iLock',
			tagline: 'Умному человеку — умный замок.',
			points: [
				'Умные замки от 75 000 тенге с установкой по всему Казахстану',
				'Гарантия на замок и сервисное обслуживание — до 2 лет',
				'Профессиональная установка — до 3 часов',
			],
			delivery: 'Доставка по всему Казахстану и СНГ',
			catalog: 'Смотреть каталог',
			contact: 'Оставить заявку',
			choice: 'Выбор страны',
			years: 'лет на рынке',
			branches: 'филиала по Казахстану',
			warranty: 'года гарантии',
		},
		about: {
			eyebrow: 'Почему iLOCK',
			title: 'Почему нас',
			titleAccent: 'выбирают',
			items: [
				{ t: 'Рассрочка и Kaspi Red', d: 'Оформите заказ удобным для вас способом — без переплат.' },
				{ t: 'Официальные представители Philips', d: 'Гарантия производителя на все замки.' },
				{ t: 'Гарантия до 24 месяцев', d: 'На всю линейку iLock и Philips — два года.' },
				{ t: 'Работаем по всему Казахстану', d: '2 филиала и доставка в любой город.' },
				{ t: 'Вся продукция сертифицирована', d: 'Официальные документы на каждый замок.' },
			],
		},
		company: {
			eyebrow: 'О нас',
			trustLabel: 'iLock · доверие',
			trustText: 'Подбираем решения для дома, бизнеса и объектов.',
			trustNote: 'Сертификаты и отзывы партнёров',
			pageTitle: 'О нас',
			pageDescription: 'iLock — поставка и профессиональный монтаж электронных замков в Казахстане. Документы, благодарности партнёров и сертификаты.',
			title: 'Безопасность, подтверждённая',
			titleAccent: 'делом',
			text: 'iLock поставляет и профессионально устанавливает электронные замки для квартир, домов и коммерческих объектов. Работаем с частными клиентами и корпоративными партнёрами по Казахстану.',
			facts: [
				{ t: 'Поставка и монтаж', d: 'Подбираем замок, доставляем и настраиваем его на объекте.' },
				{ t: 'Опыт на объектах', d: 'Партнёры отмечают качество поставок и оперативность монтажа.' },
				{ t: 'Открыто о документах', d: 'Показываем благодарственные письма и сертификаты.' },
			],
			documents: 'Документы и благодарности',
			documentItems: [
				'Благодарность Kappas Group',
				'Знак качества «Выбор страны 2022»',
				'Благодарность «Мансур-Строй С»',
				'Благодарность Kappas Group · Sai Park House',
				'Авторизационное письмо Philips',
				'Сертификат дистрибьютора EZVIZ · 2022',
			],
		},
		partners: {
			eyebrow: 'Партнёрам',
			pageTitle: 'Партнёрам iLock',
			pageDescription: 'Решения iLock для застройщиков, гостиниц и спортивных объектов: подбор электронных замков, поставка и монтаж.',
			projects: 'Жилые комплексы в портфолио',
			projectsText: '24 объекта, для которых iLock поставлял и устанавливал электронные замки.',
			title: 'Решения для',
			titleAccent: 'вашего объекта',
			text: 'Подбираем электронные замки и организуем поставку с установкой для объектов разного формата.',
			presentation: 'Смотреть презентацию',
			items: [
				{
					eyebrow: 'Для застройщиков',
					title: 'Жилые комплексы',
					text: 'Комплексная поставка и установка электронных замков для квартир и общих зон.',
					facts: ['24 жилых комплекса в портфолио', 'Подбор моделей и монтаж под проект'],
					message: 'Здравствуйте! Хочу обсудить поставку и установку электронных замков для жилого комплекса.',
				},
				{
					eyebrow: 'Для гостиниц',
					title: 'Отели и апартаменты',
					text: 'Электронные замки для отелей, апартаментов и гостевых объектов.',
					facts: ['Решения для номеров и общих зон', 'Удобные способы доступа для гостей'],
					message: 'Здравствуйте! Хочу подобрать электронные замки для отеля или апартаментов.',
				},
				{
					eyebrow: 'Для спортивных объектов',
					title: 'Спортзалы и клубы',
					text: 'Решения для раздевалок, кабинетов и служебных помещений спортивных объектов.',
					facts: ['Доступ для посетителей и персонала', 'Подбор решения под формат объекта'],
					message: 'Здравствуйте! Хочу подобрать электронные замки для спортивного объекта.',
				},
			],
			cta: 'Обсудить проект',
		},
		app: {
			eyebrow: 'Управление со смартфона',
			title: 'Ваш дом —',
			titleAccent: 'в кармане',
			text: 'Замки управляются через приложение Tuya Smart, а часть моделей — через фирменные приложения производителя. Открывайте дверь, создавайте коды доступа, добавляйте отпечатки и получайте уведомление о каждом входе — прямо со смартфона.',
			note: 'Нужное приложение подберём и настроим бесплатно при установке.',
			appsLabel: 'Работает с приложениями',
			apps: ['Tuya Smart', 'Smart Life', 'фирменные приложения'],
			door: 'Входная дверь',
			status: 'Заперто',
			unlock: 'Открыть',
			battery: 'Заряд 86%',
			logLabel: 'Последние события',
			log: [
				{ who: 'Отпечаток пальца', time: '08:42' },
				{ who: 'PIN-код', time: 'Вчера, 21:15' },
			],
			codesTitle: 'Коды доступа',
			addCode: 'Новый код',
			codes: [
				{ name: 'Семья', sub: 'Постоянный доступ' },
				{ name: 'Гости', sub: 'Пн–Пт · 09:00–18:00' },
				{ name: 'Уборка', sub: 'Одноразовый код' },
			],
			alertsTitle: 'Уведомления',
			alerts: [
				{ who: 'Дверь открыта', via: 'Отпечаток пальца', time: '08:42' },
				{ who: 'Новый код добавлен', via: 'Гости', time: '07:15' },
				{ who: 'Попытка входа', via: 'Неверный PIN', time: 'Вчера' },
			],
		},
		faq: {
			eyebrow: 'FAQ',
			title: 'Частые',
			titleAccent: 'вопросы',
			pageTitle: 'Частые вопросы',
			pageDescription: 'Ответы на частые вопросы об умных замках iLOCK: установка, совместимость с дверью, батарея, Wi-Fi, безопасность, доступ и гарантия.',
		},
		installDelivery: {
			eyebrow: 'Сервис',
			title: 'Установка и',
			titleAccent: 'доставка',
			pageTitle: 'Установка и доставка',
			pageDescription: 'Как проходит установка электронных замков iLOCK: какие фотографии двери прислать, оценка монтажником, согласование стоимости и времени монтажа.',
			pricing: {
				title: 'Стоимость установки',
				range: 'от 25 000 до 70 000 ₸',
				depends: 'Итоговая стоимость зависит от типа двери и сложности установки.',
				average: 'В среднем установка стоит 30 000 ₸',
				includedTitle: 'Дополнительно в стоимость входят',
				endPlate: 'Торцевая планка — 8 000 ₸',
				facePlate: 'Лицевая планка — 10 000 ₸',
				gift: 'При покупке замков iLOCK торцевая и лицевая планки — в подарок.',
				note: 'Точную стоимость установки менеджер определит после консультации с учётом особенностей вашей двери.',
			},
			sections: [
				{
					title: 'Как проходит установка замка',
					text: 'Для того чтобы мы могли заранее оценить возможность установки и подобрать подходящий вариант, вам нужно отправить 3 фотографии вашей двери:',
					items: [
						'Лицевая сторона двери — общий вид двери снаружи.',
						'Торцевая сторона — фотография торца двери, где находится язычок/замок. Важно, чтобы было хорошо видно существующий механизм и размеры, если они указаны.',
						'Внутренняя сторона двери — общий вид двери со стороны помещения.',
					],
					outro: [
						'После получения фотографий менеджер передаёт информацию монтажнику. Специалист оценивает конструкцию двери, тип и сложность установки и определяет, какой вариант монтажа подойдёт именно для вашей двери.',
						'В некоторых случаях для установки может потребоваться дополнительная доработка двери или замена/адаптация существующего механизма — это также определяется после оценки.',
						'После оценки мы согласовываем с вами стоимость и время установки, и монтажник приезжает уже подготовленным к работе.',
					],
				},
				{
					title: 'Доставка',
					text: 'Доставляем замки и сейфы по всему Казахстану и в страны СНГ. В Астане и Алматы можно обратиться в филиал, а по другим городам подскажем удобный способ получения.',
					items: ['Филиалы в Астане и Алматы', 'Доставка по всему Казахстану и СНГ', 'Консультация перед отправкой'],
					outro: [],
				},
			],
		},
		catalog: {
			eyebrow: 'Каталог',
			title: 'Умные замки',
			titleAccent: 'в наличии',
			text: 'Цены указаны с учётом доставки по Астане. Рассрочка от Kaspi доступна на любую модель.',
			all: 'Все',
			categories: 'Категории товаров',
			smartLocks: 'Умные замки',
			safes: 'Сейфы',
			accessories: 'Прочее',
			accessory: 'Аксессуар',
			from: 'от',
			featured: 'Хит продаж',
			soon: 'Скоро в продаже',
			kazakhBrand: 'Бренд',
			details: 'Подробнее',
			empty: 'В этой категории пока нет моделей.',
		},
		catalogFilters: {
			title: 'Фильтры',
			reset: 'Сбросить',
			search: 'Поиск по названию',
			searchPlaceholder: 'Поиск по модели или бренду',
			category: 'Категория',
			brand: 'Бренд',
			allBrands: 'Все бренды',
			price: 'Цена, ₸',
			from: 'от',
			to: 'до',
			sort: 'Сортировка',
			sortOptions: [
				{ value: 'default', label: 'Сначала популярные' },
				{ value: 'price-asc', label: 'Сначала дешевле' },
				{ value: 'price-desc', label: 'Сначала дороже' },
				{ value: 'name', label: 'По названию' },
			],
			found: 'Найдено',
			show: 'Показать',
			resetAll: 'Сбросить всё',
			close: 'Закрыть',
			groups: [
				{
					title: 'Цвет',
					options: [
						{ value: 'color-gray', label: 'Серый' },
						{ value: 'color-black', label: 'Чёрный' },
						{ value: 'color-bronze', label: 'Бронза' },
						{ value: 'color-gold', label: 'Золотой' },
					],
				},
				{
					title: 'Способ открытия',
					options: [
						{ value: 'access-face', label: 'Face ID' },
						{ value: 'access-palm', label: 'Распознавание вен ладони' },
					],
				},
				{
					title: 'Подключение и управление',
					options: [
						{ value: 'connection-wifi', label: 'Wi-Fi' },
						{ value: 'connection-bluetooth', label: 'Bluetooth' },
					],
				},
				{
					title: 'Тип ручки',
					options: [
						{ value: 'handle-classic', label: 'Классическая ручка' },
						{ value: 'handle-modern', label: 'Современная ручка' },
					],
				},
				{
					title: 'Механизм',
					options: [
						{ value: 'mechanism-auto', label: 'Автоматический' },
						{ value: 'mechanism-semi', label: 'Полуавтоматический' },
						{ value: 'mechanism-ordinary', label: 'Обычный' },
					],
				},
			],
		},
		lead: {
			eyebrow: 'Заявка',
			title: 'Оставьте заявку',
			text: 'Перезвоним, ответим на вопросы и подберём замок под вашу дверь.',
			name: 'Имя',
			namePh: 'Как к вам обращаться',
			phone: 'Телефон',
			model: 'Интересует модель',
			modelAny: 'Ещё не выбрал — нужна консультация',
			comment: 'Комментарий',
			commentPh: 'Тип двери, город, удобное время звонка',
			city: 'Город',
			cityOther: 'Другой город',
			submit: 'Отправить заявку',
			sending: 'Отправляем…',
			note: 'Нажимая кнопку, вы соглашаетесь на обработку персональных данных.',
			errName: 'Укажите имя',
			errPhone: 'Укажите телефон — минимум 10 цифр',
			errCity: 'Выберите город',
			successTitle: 'Заявка отправлена',
			successText: 'Спасибо! Перезвоним в ближайшее рабочее время.',
			errSend: 'Не удалось отправить заявку. Попробуйте ещё раз или напишите нам в WhatsApp.',
			msgIntro: 'Здравствуйте! Заявка с сайта iLOCK.',
			msgName: 'Имя',
			msgPhone: 'Телефон',
			msgModel: 'Модель',
			msgComment: 'Комментарий',
		},
		contact: {
			eyebrow: 'Контакты',
			title: 'Свяжитесь с нами',
			phone: 'Телефон',
			email: 'Почта',
			address: 'Адрес',
			branches: 'Филиалы',
			floor: 'Этаж',
			hours: 'График работы',
			weekdays: 'Пн–Пт',
				weekend: 'Сб–Вс',
				whatsapp: 'Написать в WhatsApp',
				instagram: 'Мы в Instagram',
				youtube: 'Наш YouTube',
				whatsappHello: 'Здравствуйте! Пишу с сайта iLOCK — хочу проконсультироваться по умным замкам.',
			},
		product: {
			back: 'Назад в каталог',
			specs: 'Технические характеристики',
			access: 'Способы разблокировки',
			features: 'Особенности замка',
			safeFeatures: 'Особенности сейфа',
			accessoryFeatures: 'Особенности товара',
			about: 'О модели',
			order: 'Заказать',
			ask: 'Спросить в WhatsApp',
			others: 'Другие модели',
			related: 'Похожие модели',
			askMsg: (t: string) => `Здравствуйте! Интересует замок ${t} с сайта iLOCK.`,
			orderMsg: (t: string, kind = 'lock') =>
				`Здравствуйте! Хочу заказать ${kind === 'safe' ? 'сейф' : kind === 'accessory' ? 'данный аксессуар' : 'данный замок'} ${t}.`,
			kaspiWord: 'Рассрочка',
			kaspiTerm: (m: string, months = 12) => `${m} × ${months} мес`,
			installment24: 'Рассрочка до 24 месяцев',
			videos: 'Видео',
			playVideo: 'Смотреть видео',
			galleryPrev: 'Предыдущий слайд',
			galleryNext: 'Следующий слайд',
			reviews: 'Отзывы',
			reviewsCount: (n: number) =>
				`${n} ${n % 10 === 1 && n % 100 !== 11 ? 'отзыв' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? 'отзыва' : 'отзывов'}`,
			ratingOutOf: (r: string) => `${r} из 5`,
			variants: 'Варианты',
			variantModel: 'Модель',
			variantPrice: 'Цена',
			variantDimensions: 'Размеры',
			variantWeight: 'Вес',
			rows: {
				material: 'Корпус',
				access: 'Методы доступа',
				temp: 'Температурный режим',
				power: 'Питание',
				battery: 'Работа без подзарядки',
				app: 'Приложение',
				compatibility: 'Совместимость',
				included: 'Комплектация',
				brand: 'Бренд / Гарантия',
				origin: 'Страна',
				iface: 'Язык интерфейса',
				colors: 'Цвет корпуса',
			},
			years: (n: number) => `${n} ${n === 1 ? 'год' : 'года'}`,
			months: (v: string) => `до ${v} месяцев`,
			upTo: 'до',
			pcs: 'шт',
			// The model number alone ("DDL 7300") is not a phrase anyone searches for, so the
			// H1 and the image alt carry the category and the brand around it.
			h1: (brand: string, title: string, kind = 'lock') =>
				kind === 'safe' ? `Сейф ${brand} ${title}` : kind === 'accessory' ? `Аксессуар ${brand} ${title}` : `Умный замок ${brand} ${title}`,
			imgAlt: (brand: string, title: string, kind = 'lock') =>
				kind === 'safe' ? `Сейф ${brand} ${title}` : kind === 'accessory' ? `Аксессуар ${brand} ${title}` : `Умный замок ${brand} ${title}`,
			// Appended to the per-model description until the snippet limit is reached.
			metaParts: (price: string, warranty: string) => [
				price,
				`гарантия ${warranty}`,
				'рассрочка Kaspi',
				'доставка по Казахстану',
			],
		},
		footer: {
			rights: 'Все права защищены',
			made: 'Официальный представитель Philips в Казахстане',
			brands: 'Бренды',
			catalogPdf: 'PDF-каталог',
		},
		featured: {
			eyebrow: 'Витрина',
			title: 'Популярные',
			titleAccent: 'модели',
			text: 'Установим без повреждения ваших дверей. Доставка по всему Казахстану. Рассрочка через Kaspi.',
			categories: {
				locks: 'Умные замки',
				safes: 'Сейфы',
				accessories: 'Полезности',
				kaspi: 'Магазин на Kaspi',
			},
			all: (n: number) => `Смотреть весь каталог — ${n} моделей`,
		},
		catalogPage: {
			h1: 'Каталог умных замков и сейфов',
			lead: 'Установим без повреждения ваших дверей. Доставка по всему Казахстану. Рассрочка через Kaspi.',
			seoTitle: 'Каталог умных замков и сейфов — купить в Казахстане | iLOCK',
			seoDescription:
				'Каталог умных замков и сейфов в Казахстане: iLock, Philips, EZVIZ и Philips Safe. Face ID, отпечаток пальца, Wi-Fi, биометрические сейфы. Гарантия до 2 лет, рассрочка Kaspi.',
		},
		brandPage: {
			eyebrow: 'Каталог',
			models: (n: number) => `${n} ${n % 10 === 1 && n % 100 !== 11 ? 'модель' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? 'модели' : 'моделей'}`,
			priceRange: 'Цены',
			allBrands: 'Все товары',
		},
		homeTitle: 'iLOCK — умные замки Philips и iLock в Казахстане',
		homeDescription:
			'Официальный представитель Philips Smart Lock в Казахстане. Умные замки iLock и Philips с Face ID, отпечатком и Wi-Fi. Гарантия до 2 лет, рассрочка от Kaspi, 2 филиала.',
		specs: {
			access: {
				fingerprint: 'Отпечаток пальца',
				pin: 'Пин-код',
				face: 'Распознавание лица',
				palm: 'Вены ладони',
				card: 'Карта-брелок',
				key: 'Механический ключ',
				app: 'Приложение',
				'master-card': 'Мастер-карта',
				vein: 'Распознавание вен на руке',
			},
		},
	},

	kk: {
		nav: { catalog: 'Каталог', about: 'Біз туралы', partners: 'Серіктестерге', contact: 'Байланыс', faq: 'Жиі сұрақтар', installDelivery: 'Орнату және жеткізу', order: 'Өтінім қалдыру' },
		hero: {
			eyebrow: 'Қазақстандағы Philips ресми өкілі',
			title: 'iLock ақылды құлыптары',
			tagline: 'Ақылды адамға — ақылды құлып.',
			points: [
				'75 000 теңгеден бастап ақылды құлыптар — бүкіл Қазақстан бойынша орнатумен',
				'Құлыпқа кепілдік және сервистік қызмет — 2 жылға дейін',
				'Кәсіби орнату — 3 сағатқа дейін',
			],
			delivery: 'Қазақстан мен ТМД бойынша жеткізу',
			catalog: 'Каталогты қарау',
			contact: 'Өтінім қалдыру',
			choice: 'Ел таңдауы',
			years: 'жыл нарықта',
			branches: 'филиал Қазақстанда',
			warranty: 'жыл кепілдік',
		},
		about: {
			eyebrow: 'Неге iLOCK',
			title: 'Бізді неге',
			titleAccent: 'таңдайды',
			items: [
				{ t: 'Бөліп төлеу және Kaspi Red', d: 'Тапсырысты өзіңізге ыңғайлы тәсілмен рәсімдеңіз — артық төлемсіз.' },
				{ t: 'Philips ресми өкілі', d: 'Барлық құлыптарға өндіруші кепілдігі.' },
				{ t: '24 айға дейін кепілдік', d: 'Барлық iLock және Philips желісіне — екі жыл.' },
				{ t: 'Қазақстан бойынша жұмыс', d: '2 филиал және кез келген қалаға жеткізу.' },
				{ t: 'Барлық өнім сертификатталған', d: 'Әр құлыпқа ресми құжаттар.' },
			],
		},
		company: {
			eyebrow: 'Біз туралы',
			trustLabel: 'iLock · сенім',
			trustText: 'Үйге, бизнеске және нысандарға арналған шешімдерді таңдаймыз.',
			trustNote: 'Сертификаттар және серіктестер пікірлері',
			pageTitle: 'Біз туралы',
			pageDescription: 'iLock — Қазақстанда электрондық құлыптарды жеткізу және кәсіби орнату. Құжаттар, серіктестердің алғыс хаттары және сертификаттар.',
			title: 'Іспен дәлелденген',
			titleAccent: 'қауіпсіздік',
			text: 'iLock пәтерлерге, үйлерге және коммерциялық нысандарға электрондық құлыптарды жеткізіп, кәсіби түрде орнатады. Қазақстан бойынша жеке клиенттермен және корпоративтік серіктестермен жұмыс істейміз.',
			facts: [
				{ t: 'Жеткізу және монтаж', d: 'Құлыпты таңдап, жеткізіп, нысанда баптаймыз.' },
				{ t: 'Нысандардағы тәжірибе', d: 'Серіктестер жеткізу сапасы мен жедел монтажды атап өтеді.' },
				{ t: 'Құжаттар ашық', d: 'Алғыс хаттар мен сертификаттарды көрсетеміз.' },
			],
			documents: 'Құжаттар мен алғыс хаттар',
			documentItems: [
				'Kappas Group алғыс хаты',
				'«Ел таңдауы 2022» сапа белгісі',
				'«Мансур-Строй С» алғыс хаты',
				'Kappas Group · Sai Park House алғыс хаты',
				'Philips авторизация хаты',
				'EZVIZ дистрибьюторының сертификаты · 2022',
			],
		},
		partners: {
			eyebrow: 'Серіктестерге',
			pageTitle: 'iLock серіктестеріне',
			pageDescription: 'Құрылыс салушыларға, қонақ үйлерге және спорт нысандарына арналған iLock шешімдері: электрондық құлыптарды таңдау, жеткізу және монтаж.',
			projects: 'Портфолиодағы тұрғын үй кешендері',
			projectsText: 'iLock электрондық құлыптарды жеткізіп, орнатқан 24 нысан.',
			title: 'Нысаныңызға арналған',
			titleAccent: 'шешімдер',
			text: 'Әртүрлі форматтағы нысандарға электрондық құлыптарды таңдап, орнатумен бірге жеткізуді ұйымдастырамыз.',
			presentation: 'Презентацияны қарау',
			items: [
				{ eyebrow: 'Құрылыс салушыларға', title: 'Тұрғын үй кешендері', text: 'Пәтерлер мен ортақ аймақтарға электрондық құлыптарды кешенді жеткізу және орнату.', facts: ['Портфолиода 24 тұрғын үй кешені', 'Жобаға сай модельді таңдау және монтаж'], message: 'Сәлеметсіз бе! Тұрғын үй кешеніне электрондық құлыптарды жеткізу және орнату мәселесін талқылағым келеді.' },
				{ eyebrow: 'Қонақ үйлерге', title: 'Қонақ үйлер мен апартаменттер', text: 'Қонақ үйлерге, апартаменттерге және қонақжай нысандарға арналған электрондық құлыптар.', facts: ['Бөлмелер мен ортақ аймақтарға шешімдер', 'Қонақтарға ыңғайлы кіру тәсілдері'], message: 'Сәлеметсіз бе! Қонақ үйге немесе апартаменттерге электрондық құлыптарды таңдағым келеді.' },
				{ eyebrow: 'Спорт нысандарына', title: 'Спорт залдары мен клубтар', text: 'Спорт нысандарының киім ауыстыратын бөлмелері, кабинеттері және қызметтік үй-жайларына арналған шешімдер.', facts: ['Келушілер мен қызметкерлерге арналған кіру', 'Нысан форматына сай шешімді таңдау'], message: 'Сәлеметсіз бе! Спорт нысанына электрондық құлыптарды таңдағым келеді.' },
			],
			cta: 'Жобаны талқылау',
		},
		app: {
			eyebrow: 'Смартфоннан басқару',
			title: 'Үйіңіз —',
			titleAccent: 'қалтаңызда',
			text: 'Құлыптар Tuya Smart қосымшасы арқылы, кейбір модельдер өндірушінің фирмалық қосымшалары арқылы басқарылады. Есікті ашыңыз, кіру кодтарын жасаңыз, саусақ іздерін қосыңыз және әр кіру туралы хабарлама алыңыз — смартфоннан.',
			note: 'Қажет қосымшаны орнату кезінде тегін таңдап, баптап береміз.',
			appsLabel: 'Қосымшалармен жұмыс істейді',
			apps: ['Tuya Smart', 'Smart Life', 'фирмалық қосымшалар'],
			door: 'Кіреберіс есік',
			status: 'Жабық',
			unlock: 'Ашу',
			battery: 'Заряд 86%',
			logLabel: 'Соңғы оқиғалар',
			log: [
				{ who: 'Саусақ ізі', time: '08:42' },
				{ who: 'PIN-код', time: 'Кеше, 21:15' },
			],
			codesTitle: 'Кіру кодтары',
			addCode: 'Жаңа код',
			codes: [
				{ name: 'Отбасы', sub: 'Тұрақты рұқсат' },
				{ name: 'Қонақтар', sub: 'Дс–Жм · 09:00–18:00' },
				{ name: 'Тазалық', sub: 'Бір реттік код' },
			],
			alertsTitle: 'Хабарламалар',
			alerts: [
				{ who: 'Есік ашылды', via: 'Саусақ ізі', time: '08:42' },
				{ who: 'Жаңа код қосылды', via: 'Қонақтар', time: '07:15' },
				{ who: 'Кіру әрекеті', via: 'Қате PIN', time: 'Кеше' },
			],
		},
		faq: {
			eyebrow: 'FAQ',
			title: 'Жиі қойылатын',
			titleAccent: 'сұрақтар',
			pageTitle: 'Жиі қойылатын сұрақтар',
			pageDescription: 'iLOCK ақылды құлыптары туралы жиі қойылатын сұрақтарға жауаптар: орнату, есікпен үйлесімділік, батарея, Wi-Fi, қауіпсіздік, рұқсат және кепілдік.',
		},
		installDelivery: {
			eyebrow: 'Сервис',
			title: 'Орнату және',
			titleAccent: 'жеткізу',
			pageTitle: 'Орнату және жеткізу',
			pageDescription: 'iLOCK электронды құлыптарын орнату қалай өтеді: есіктің қандай фотосуреттерін жіберу керек, орнатушының бағалауы, монтаж құны мен уақытын келісу.',
			pricing: {
				title: 'Орнату құны',
				range: '25 000 ₸-ден 70 000 ₸-ге дейін',
				depends: 'Нақты құны есіктің түрі мен орнату күрделілігіне байланысты.',
				average: 'Орташа алғанда орнату 30 000 ₸ тұрады',
				includedTitle: 'Құнына қосымша кіреді',
				endPlate: 'Торцевая планка — 8 000 ₸',
				facePlate: 'Беткі планка — 10 000 ₸',
				gift: 'iLOCK құлыптарын сатып алғанда торцевая және беткі планкалар сыйлыққа беріледі.',
				note: 'Менеджер есігіңіздің ерекшеліктерін ескере отырып, кеңестен кейін орнатудың нақты құнын анықтайды.',
			},
			sections: [
				{
					title: 'Құлыпты орнату қалай өтеді',
					text: 'Орнату мүмкіндігін алдын ала бағалап, қолайлы нұсқаны таңдауымыз үшін бізге есігіңіздің 3 фотосуретін жіберуіңіз қажет:',
					items: [
						'Есіктің сыртқы жағы — есіктің сырттан жалпы көрінісі.',
						'Есіктің қыры — тілше/құлып орналасқан есік қырының фотосуреті. Қолданыстағы механизм және көрсетілген болса, өлшемдер анық көрінгені маңызды.',
						'Есіктің ішкі жағы — есіктің бөлме жағынан жалпы көрінісі.',
					],
					outro: [
						'Фотосуреттерді алғаннан кейін менеджер ақпаратты орнатушыға береді. Маман есіктің конструкциясын, орнатудың түрі мен күрделілігін бағалап, дәл сіздің есігіңізге қандай монтаж нұсқасы қолайлы екенін анықтайды.',
						'Кейбір жағдайларда орнату үшін есікті қосымша өңдеу немесе қолданыстағы механизмді ауыстыру/бейімдеу қажет болуы мүмкін — бұл да бағалаудан кейін анықталады.',
						'Бағалаудан кейін орнатудың құны мен уақытын сізбен келісеміз, сөйтіп орнатушы жұмысқа дайын күйде келеді.',
					],
				},
				{
					title: 'Жеткізу',
					text: 'Құлыптар мен сейфтерді Қазақстан мен ТМД елдері бойынша жеткіземіз. Астана мен Алматыда филиалға келуге болады, басқа қалаларға ыңғайлы алу тәсілін ұсынамыз.',
					items: ['Астана және Алматы филиалдары', 'Қазақстан мен ТМД бойынша жеткізу', 'Жіберер алдында кеңес беру'],
					outro: [],
				},
			],
		},
		catalog: {
			eyebrow: 'Каталог',
			title: 'Ақылды құлыптар',
			titleAccent: 'қоймада бар',
			text: 'Бағалар Астана бойынша жеткізуді есепке алады. Kaspi бөліп төлеу кез келген модельге қолжетімді.',
			all: 'Барлығы',
			categories: 'Тауар санаттары',
			smartLocks: 'Ақылды құлыптар',
			safes: 'Сейфтер',
			accessories: 'Басқа',
			accessory: 'Аксессуар',
			from: 'бастап',
			featured: 'Хит',
			soon: 'Жақында сатылымда',
			kazakhBrand: 'Бренд',
			details: 'Толығырақ',
			empty: 'Бұл санатта әзірге модель жоқ.',
		},
		catalogFilters: {
			title: 'Сүзгілер',
			reset: 'Тазарту',
			search: 'Атауы бойынша іздеу',
			searchPlaceholder: 'Модель немесе бренд бойынша іздеу',
			category: 'Санат',
			brand: 'Бренд',
			allBrands: 'Барлық брендтер',
			price: 'Бағасы, ₸',
			from: 'бастап',
			to: 'дейін',
			sort: 'Сұрыптау',
			sortOptions: [
				{ value: 'default', label: 'Алдымен танымал' },
				{ value: 'price-asc', label: 'Алдымен арзаны' },
				{ value: 'price-desc', label: 'Алдымен қымбаты' },
				{ value: 'name', label: 'Атауы бойынша' },
			],
			found: 'Табылды',
			show: 'Көрсету',
			resetAll: 'Барлығын тазарту',
			close: 'Жабу',
			groups: [
				{
					title: 'Түс',
					options: [
						{ value: 'color-gray', label: 'Сұр' },
						{ value: 'color-black', label: 'Қара' },
						{ value: 'color-bronze', label: 'Қола' },
						{ value: 'color-gold', label: 'Алтын' },
					],
				},
				{
					title: 'Ашу тәсілі',
					options: [
						{ value: 'access-face', label: 'Face ID' },
						{ value: 'access-palm', label: 'Алақан тамырын тану' },
					],
				},
				{
					title: 'Қосылу және басқару',
					options: [
						{ value: 'connection-wifi', label: 'Wi-Fi' },
						{ value: 'connection-bluetooth', label: 'Bluetooth' },
					],
				},
				{
					title: 'Тұтқа түрі',
					options: [
						{ value: 'handle-classic', label: 'Классикалық тұтқа' },
						{ value: 'handle-modern', label: 'Заманауи тұтқа' },
					],
				},
				{
					title: 'Механизм',
					options: [
						{ value: 'mechanism-auto', label: 'Автоматты' },
						{ value: 'mechanism-semi', label: 'Жартылай автоматты' },
						{ value: 'mechanism-ordinary', label: 'Кәдімгі' },
					],
				},
			],
		},
		lead: {
			eyebrow: 'Өтінім',
			title: 'Өтінім қалдырыңыз',
			text: 'Қайта қоңырау шаламыз, сұрақтарға жауап беріп, есігіңізге құлып таңдаймыз.',
			name: 'Аты',
			namePh: 'Сізге қалай жүгінейік',
			phone: 'Телефон',
			model: 'Қызықтыратын модель',
			modelAny: 'Әлі таңдаған жоқпын — кеңес керек',
			comment: 'Пікір',
			commentPh: 'Есік түрі, қала, қоңырау шалуға ыңғайлы уақыт',
			city: 'Қала',
			cityOther: 'Басқа қала',
			submit: 'Өтінім жіберу',
			sending: 'Жіберілуде…',
			note: 'Түймені басу арқылы дербес деректерді өңдеуге келісім бересіз.',
			errName: 'Атыңызды көрсетіңіз',
			errPhone: 'Телефонды көрсетіңіз — кемінде 10 сан',
			errCity: 'Қаланы таңдаңыз',
			successTitle: 'Өтінім жіберілді',
			successText: 'Рақмет! Жақын арадағы жұмыс уақытында қоңырау шаламыз.',
			errSend: 'Өтінімді жіберу мүмкін болмады. Қайталап көріңіз немесе бізге WhatsApp-қа жазыңыз.',
			msgIntro: 'Сәлеметсіз бе! iLOCK сайтынан өтінім.',
			msgName: 'Аты',
			msgPhone: 'Телефон',
			msgModel: 'Модель',
			msgComment: 'Пікір',
		},
		contact: {
			eyebrow: 'Байланыс',
			title: 'Бізбен байланысыңыз',
			phone: 'Телефон',
			email: 'Пошта',
			address: 'Мекенжай',
			branches: 'Филиалдар',
			floor: 'Қабат',
			hours: 'Жұмыс кестесі',
			weekdays: 'Дс–Жм',
				weekend: 'Сб–Жс',
				whatsapp: 'WhatsApp-қа жазу',
				instagram: 'Instagram-да біз',
				youtube: 'Біздің YouTube',
				whatsappHello: 'Сәлеметсіз бе! iLOCK сайтынан жазып отырмын — ақылды құлыптар бойынша кеңес алғым келеді.',
			},
		product: {
			back: 'Каталогқа оралу',
			specs: 'Техникалық сипаттамалар',
			access: 'Ашу тәсілдері',
			features: 'Құлып ерекшеліктері',
			safeFeatures: 'Сейф ерекшеліктері',
			accessoryFeatures: 'Тауардың ерекшеліктері',
			about: 'Модель туралы',
			order: 'Тапсырыс беру',
			ask: 'WhatsApp-та сұрау',
			others: 'Басқа модельдер',
			related: 'Ұқсас модельдер',
			askMsg: (t: string) => `Сәлеметсіз бе! iLOCK сайтындағы ${t} құлыбы қызықтырады.`,
			orderMsg: (t: string, kind = 'lock') =>
				`Сәлеметсіз бе! Осы ${t} ${kind === 'safe' ? 'сейфіне' : kind === 'accessory' ? 'аксессуарына' : 'құлпына'} тапсырыс бергім келеді.`,
			kaspiWord: 'Бөліп төлеу',
			kaspiTerm: (m: string, months = 12) => `${m} × ${months} ай`,
			installment24: '24 айға дейін бөліп төлеу',
			videos: 'Бейне',
			playVideo: 'Бейнені көру',
			galleryPrev: 'Алдыңғы слайд',
			galleryNext: 'Келесі слайд',
			reviews: 'Пікірлер',
			reviewsCount: (n: number) => `${n} пікір`,
			ratingOutOf: (r: string) => `5-тен ${r}`,
			variants: 'Нұсқалар',
			variantModel: 'Модель',
			variantPrice: 'Баға',
			variantDimensions: 'Өлшемдері',
			variantWeight: 'Салмағы',
			rows: {
				material: 'Корпус',
				access: 'Қол жеткізу әдістері',
				temp: 'Температуралық режим',
				power: 'Қуат көзі',
				battery: 'Зарядсыз жұмыс',
				app: 'Қосымша',
				compatibility: 'Үйлесімділік',
				included: 'Жинақтама',
				brand: 'Бренд / Кепілдік',
				origin: 'Елі',
				iface: 'Интерфейс тілі',
				colors: 'Корпус түсі',
			},
			years: (n: number) => `${n} жыл`,
			months: (v: string) => `${v} айға дейін`,
			upTo: 'дейін',
			pcs: 'дана',
			h1: (brand: string, title: string, kind = 'lock') =>
				kind === 'safe' ? `${brand} ${title} сейфі` : kind === 'accessory' ? `${brand} ${title} аксессуары` : `${brand} ${title} ақылды құлпы`,
			imgAlt: (brand: string, title: string, kind = 'lock') =>
				kind === 'safe' ? `${brand} ${title} сейфі` : kind === 'accessory' ? `${brand} ${title} аксессуары` : `${brand} ${title} ақылды құлпы`,
			metaParts: (price: string, warranty: string) => [
				price,
				`кепілдік ${warranty}`,
				'Kaspi бөліп төлеу',
				'Қазақстан бойынша жеткізу',
			],
		},
		footer: {
			rights: 'Барлық құқықтар қорғалған',
			made: 'Қазақстандағы Philips ресми өкілі',
			brands: 'Брендтер',
			catalogPdf: 'PDF-каталог',
		},
		featured: {
			eyebrow: 'Витрина',
			title: 'Танымал',
			titleAccent: 'модельдер',
			text: 'Есігіңізді зақымдамай орнатамыз. Қазақстан бойынша жеткізу. Kaspi арқылы бөліп төлеу.',
			categories: {
				locks: 'Ақылды құлыптар',
				safes: 'Сейфтер',
				accessories: 'Пайдалы заттар',
				kaspi: 'Kaspi дүкені',
			},
			all: (n: number) => `Толық каталогты қарау — ${n} модель`,
		},
		catalogPage: {
			h1: 'Ақылды құлыптар мен сейфтер каталогы',
			lead: 'Есігіңізді зақымдамай орнатамыз. Қазақстан бойынша жеткізу. Kaspi арқылы бөліп төлеу.',
			seoTitle: 'Ақылды құлыптар мен сейфтер каталогы — Қазақстанда сатып алу | iLOCK',
			seoDescription:
				'Қазақстандағы ақылды құлыптар мен сейфтер каталогы: iLock, Philips, EZVIZ және Philips Safe. Face ID, саусақ ізі, Wi-Fi, биометриялық сейфтер. 2 жылға дейін кепілдік, Kaspi бөліп төлеу.',
		},
		brandPage: {
			eyebrow: 'Каталог',
			models: (n: number) => `${n} модель`,
			priceRange: 'Бағалар',
			allBrands: 'Барлық тауарлар',
		},
		homeTitle: 'iLOCK — Қазақстандағы Philips және iLock ақылды құлыптары',
		homeDescription:
			'Қазақстандағы Philips Smart Lock ресми өкілі. Face ID, саусақ ізі және Wi-Fi бар iLock және Philips ақылды құлыптары. 2 жылға дейін кепілдік, Kaspi бөліп төлеу, 2 филиал.',
		specs: {
			access: {
				fingerprint: 'Саусақ ізі',
				pin: 'Пин-код',
				face: 'Бет тану',
				palm: 'Алақан тамыры',
				card: 'Карта-брелок',
				key: 'Механикалық кілт',
				app: 'Қосымша',
				'master-card': 'Мастер-карта',
				vein: 'Қол тамырын тану',
			},
		},
	},

	en: {
		nav: { catalog: 'Catalog', about: 'About', partners: 'Partners', contact: 'Contact', faq: 'FAQ', installDelivery: 'Installation and delivery', order: 'Request a call' },
		hero: {
			eyebrow: 'Official Philips representative in Kazakhstan',
			title: 'iLock smart locks',
			tagline: 'A smart lock for a smart person.',
			points: [
				'Smart locks from 75,000 tenge, installed anywhere in Kazakhstan',
				'Warranty and service for your lock — up to 2 years',
				'Professional installation — within 3 hours',
			],
			delivery: 'Delivery across Kazakhstan and the CIS',
			catalog: 'View catalog',
			contact: 'Request a call',
			choice: "Country's Choice",
			years: 'years on the market',
			branches: 'branches across Kazakhstan',
			warranty: 'years of warranty',
		},
		about: {
			eyebrow: 'Why iLOCK',
			title: 'Why customers',
			titleAccent: 'choose us',
			items: [
				{ t: 'Instalments and Kaspi Red', d: 'Place your order in the way that suits you — with no markup.' },
				{ t: 'Official Philips representative', d: 'Manufacturer warranty on every lock.' },
				{ t: 'Warranty up to 24 months', d: 'Two years across the whole iLock and Philips range.' },
				{ t: 'We cover all of Kazakhstan', d: '2 branches and delivery to any city.' },
				{ t: 'Every product is certified', d: 'Official documentation with each lock.' },
			],
		},
		company: {
			eyebrow: 'About us',
			trustLabel: 'iLock · trust',
			trustText: 'We select solutions for homes, businesses and properties.',
			trustNote: 'Certificates and partner testimonials',
			pageTitle: 'About us',
			pageDescription: 'iLock supplies and professionally installs electronic locks in Kazakhstan. Documents, partner letters of appreciation and certificates.',
			title: 'Security proven',
			titleAccent: 'in practice',
			text: 'iLock supplies and professionally installs electronic locks for apartments, homes and commercial properties. We work with private customers and corporate partners across Kazakhstan.',
			facts: [
				{ t: 'Supply and installation', d: 'We select the lock, deliver it and configure it on site.' },
				{ t: 'Experience on projects', d: 'Partners recognise the quality of our supply and prompt installation.' },
				{ t: 'Documents are open', d: 'We share letters of appreciation and certificates.' },
			],
			documents: 'Documents and letters of appreciation',
			documentItems: [
				'Kappas Group letter of appreciation',
				'“Country’s Choice 2022” quality mark',
				'“Mansur-Stroy S” letter of appreciation',
				'Kappas Group · Sai Park House letter of appreciation',
				'Philips authorisation letter',
				'EZVIZ distributor certificate · 2022',
			],
		},
		partners: {
			eyebrow: 'For partners',
			pageTitle: 'iLock for partners',
			pageDescription: 'iLock solutions for developers, hospitality and sports facilities: electronic-lock selection, supply and installation.',
			projects: 'Residential complexes in our portfolio',
			projectsText: '24 properties where iLock supplied and installed electronic locks.',
			title: 'Solutions for',
			titleAccent: 'your property',
			text: 'We select electronic locks and arrange supply with installation for properties of every format.',
			presentation: 'View presentation',
			items: [
				{ eyebrow: 'For developers', title: 'Residential complexes', text: 'Comprehensive supply and installation of electronic locks for apartments and common areas.', facts: ['24 residential complexes in our portfolio', 'Model selection and installation for your project'], message: 'Hello! I would like to discuss electronic-lock supply and installation for a residential complex.' },
				{ eyebrow: 'For hospitality', title: 'Hotels and apartments', text: 'Electronic locks for hotels, apartments and other guest accommodation.', facts: ['Solutions for rooms and common areas', 'Convenient access methods for guests'], message: 'Hello! I would like to select electronic locks for a hotel or apartments.' },
				{ eyebrow: 'For sports facilities', title: 'Gyms and clubs', text: 'Solutions for changing rooms, offices and utility rooms at sports facilities.', facts: ['Access for visitors and staff', 'A solution selected for your property'], message: 'Hello! I would like to select electronic locks for a sports facility.' },
			],
			cta: 'Discuss a project',
		},
		app: {
			eyebrow: 'Control from your phone',
			title: 'Your home —',
			titleAccent: 'in your pocket',
			text: 'The locks are managed through the Tuya Smart app, and some models through the manufacturer’s own apps. Open the door, create access codes, add fingerprints and get a notification on every entry — right from your phone.',
			note: 'We’ll pick and set up the right app for free during installation.',
			appsLabel: 'Works with apps',
			apps: ['Tuya Smart', 'Smart Life', 'branded apps'],
			door: 'Front door',
			status: 'Locked',
			unlock: 'Unlock',
			battery: 'Battery 86%',
			logLabel: 'Recent activity',
			log: [
				{ who: 'Fingerprint', time: '08:42' },
				{ who: 'PIN code', time: 'Yesterday, 21:15' },
			],
			codesTitle: 'Access codes',
			addCode: 'New code',
			codes: [
				{ name: 'Family', sub: 'Permanent access' },
				{ name: 'Guests', sub: 'Mon–Fri · 09:00–18:00' },
				{ name: 'Cleaning', sub: 'One-time code' },
			],
			alertsTitle: 'Notifications',
			alerts: [
				{ who: 'Door opened', via: 'Fingerprint', time: '08:42' },
				{ who: 'New code added', via: 'Guests', time: '07:15' },
				{ who: 'Entry attempt', via: 'Wrong PIN', time: 'Yesterday' },
			],
		},
		faq: {
			eyebrow: 'FAQ',
			title: 'Frequently asked',
			titleAccent: 'questions',
			pageTitle: 'Frequently asked questions',
			pageDescription: 'Answers to common questions about iLOCK smart locks: installation, door compatibility, battery, Wi-Fi, security, access and warranty.',
		},
		installDelivery: {
			eyebrow: 'Service',
			title: 'Installation and',
			titleAccent: 'delivery',
			pageTitle: 'Installation and delivery',
			pageDescription: 'How installation of iLOCK electronic locks works: which photos of your door to send, the installer’s assessment, and agreeing the cost and time of the fitting.',
			pricing: {
				title: 'Installation cost',
				range: 'from 25,000 to 70,000 ₸',
				depends: 'The final price depends on the door type and installation complexity.',
				average: 'Average installation cost: 30,000 ₸',
				includedTitle: 'Additional items included',
				endPlate: 'End plate — 8,000 ₸',
				facePlate: 'Face plate — 10,000 ₸',
				gift: 'When you buy an iLOCK lock, the end and face plates are included as a gift.',
				note: 'Our manager will confirm the exact installation price after a consultation about your door.',
			},
			sections: [
				{
					title: 'How the lock installation works',
					text: 'So that we can assess the installation in advance and choose the right option, please send us 3 photos of your door:',
					items: [
						'Front of the door — a general view of the door from the outside.',
						'Edge of the door — a photo of the door edge where the latch/lock sits. It is important that the existing mechanism and any marked dimensions are clearly visible.',
						'Inside of the door — a general view of the door from inside the room.',
					],
					outro: [
						'Once we have the photos, the manager passes the information to the installer. The specialist assesses the door structure, the type and complexity of the installation, and determines which mounting option suits your door.',
						'In some cases the installation may require extra work on the door or replacing/adapting the existing mechanism — this is also determined after the assessment.',
						'After the assessment we agree the cost and time of the installation with you, and the installer arrives already prepared for the job.',
					],
				},
				{
					title: 'Delivery',
					text: 'We deliver locks and safes across Kazakhstan and to the CIS countries. In Astana and Almaty you can visit a branch, and for other cities we help choose a convenient delivery option.',
					items: ['Branches in Astana and Almaty', 'Delivery across Kazakhstan and the CIS', 'Consultation before dispatch'],
					outro: [],
				},
			],
		},
		catalog: {
			eyebrow: 'Catalog',
			title: 'Smart locks',
			titleAccent: 'in stock',
			text: 'Prices include delivery within Astana. Kaspi instalments are available on every model.',
			all: 'All',
			categories: 'Product categories',
			smartLocks: 'Smart locks',
			safes: 'Safes',
			accessories: 'Other',
			accessory: 'Accessory',
			from: 'from',
			featured: 'Best seller',
			soon: 'Coming soon',
			kazakhBrand: 'Brand',
			details: 'Details',
			empty: 'No models in this category yet.',
		},
		catalogFilters: {
			title: 'Filters',
			reset: 'Reset',
			search: 'Search by name',
			searchPlaceholder: 'Search by model or brand',
			category: 'Category',
			brand: 'Brand',
			allBrands: 'All brands',
			price: 'Price, ₸',
			from: 'from',
			to: 'to',
			sort: 'Sort by',
			sortOptions: [
				{ value: 'default', label: 'Most popular' },
				{ value: 'price-asc', label: 'Cheapest first' },
				{ value: 'price-desc', label: 'Most expensive first' },
				{ value: 'name', label: 'By name' },
			],
			found: 'Found',
			show: 'Show',
			resetAll: 'Clear all',
			close: 'Close',
			groups: [
				{
					title: 'Colour',
					options: [
						{ value: 'color-gray', label: 'Grey' },
						{ value: 'color-black', label: 'Black' },
						{ value: 'color-bronze', label: 'Bronze' },
						{ value: 'color-gold', label: 'Gold' },
					],
				},
				{
					title: 'Opening method',
					options: [
						{ value: 'access-face', label: 'Face ID' },
						{ value: 'access-palm', label: 'Palm-vein recognition' },
					],
				},
				{
					title: 'Connection and control',
					options: [
						{ value: 'connection-wifi', label: 'Wi-Fi' },
						{ value: 'connection-bluetooth', label: 'Bluetooth' },
					],
				},
				{
					title: 'Handle type',
					options: [
						{ value: 'handle-classic', label: 'Classic handle' },
						{ value: 'handle-modern', label: 'Modern handle' },
					],
				},
				{
					title: 'Mechanism',
					options: [
						{ value: 'mechanism-auto', label: 'Automatic' },
						{ value: 'mechanism-semi', label: 'Semi-automatic' },
						{ value: 'mechanism-ordinary', label: 'Standard' },
					],
				},
			],
		},
		lead: {
			eyebrow: 'Request',
			title: 'Leave a request',
			text: 'We will call back, answer your questions and pick a lock for your door.',
			name: 'Name',
			namePh: 'What should we call you',
			phone: 'Phone',
			model: 'Model of interest',
			modelAny: "Haven't chosen — I need advice",
			comment: 'Comment',
			commentPh: 'Door type, city, a good time to call',
			city: 'City',
			cityOther: 'Another city',
			submit: 'Send request',
			sending: 'Sending…',
			note: 'By pressing the button you agree to the processing of personal data.',
			errName: 'Please enter your name',
			errPhone: 'Please enter a phone number — at least 10 digits',
			errCity: 'Please choose a city',
			successTitle: 'Request sent',
			successText: 'Thank you! We will call you back during business hours.',
			errSend: 'Could not send the request. Please try again or message us on WhatsApp.',
			msgIntro: 'Hello! A request from the iLOCK website.',
			msgName: 'Name',
			msgPhone: 'Phone',
			msgModel: 'Model',
			msgComment: 'Comment',
		},
		contact: {
			eyebrow: 'Contact',
			title: 'Contact us',
			phone: 'Phone',
			email: 'Email',
			address: 'Address',
			branches: 'Branches',
			floor: 'Floor',
			hours: 'Opening hours',
			weekdays: 'Mon–Fri',
				weekend: 'Sat–Sun',
				whatsapp: 'Message on WhatsApp',
				instagram: 'Follow on Instagram',
				youtube: 'Our YouTube',
				whatsappHello: 'Hello! Writing from the iLOCK website — I would like advice on smart locks.',
			},
		product: {
			back: 'Back to catalog',
			specs: 'Technical specifications',
			access: 'Unlocking methods',
			features: 'Lock features',
			safeFeatures: 'Safe features',
			accessoryFeatures: 'Product features',
			about: 'About the model',
			order: 'Order',
			ask: 'Ask on WhatsApp',
			others: 'Other models',
			related: 'Similar models',
			askMsg: (t: string) => `Hello! I'm interested in the ${t} lock from the iLOCK website.`,
			orderMsg: (t: string, kind = 'lock') =>
				`Hello! I'd like to order the ${t} ${kind === 'safe' ? 'safe' : kind === 'accessory' ? 'accessory' : 'lock'}.`,
			kaspiWord: 'Instalment',
			kaspiTerm: (m: string, months = 12) => `${m} × ${months} mo`,
			installment24: 'Up to 24-month instalments',
			videos: 'Videos',
			playVideo: 'Play video',
			galleryPrev: 'Previous slide',
			galleryNext: 'Next slide',
			reviews: 'Reviews',
			reviewsCount: (n: number) => `${n} ${n === 1 ? 'review' : 'reviews'}`,
			ratingOutOf: (r: string) => `${r} out of 5`,
			variants: 'Variants',
			variantModel: 'Model',
			variantPrice: 'Price',
			variantDimensions: 'Dimensions',
			variantWeight: 'Weight',
			rows: {
				material: 'Body',
				access: 'Access methods',
				temp: 'Temperature range',
				power: 'Power',
				battery: 'Runtime per charge',
				app: 'App',
				compatibility: 'Compatibility',
				included: 'In the box',
				brand: 'Brand / Warranty',
				origin: 'Country',
				iface: 'Interface language',
				colors: 'Body colour',
			},
			years: (n: number) => `${n} ${n === 1 ? 'year' : 'years'}`,
			months: (v: string) => `up to ${v} months`,
			upTo: 'up to',
			pcs: 'pcs',
			h1: (brand: string, title: string, kind = 'lock') =>
				kind === 'safe' ? `${brand} ${title} safe` : kind === 'accessory' ? `${brand} ${title} accessory` : `${brand} ${title} smart lock`,
			imgAlt: (brand: string, title: string, kind = 'lock') =>
				kind === 'safe' ? `${brand} ${title} safe` : kind === 'accessory' ? `${brand} ${title} accessory` : `${brand} ${title} smart lock`,
			metaParts: (price: string, warranty: string) => [
				price,
				`${warranty} warranty`,
				'Kaspi instalments',
				'delivery across Kazakhstan',
			],
		},
		footer: {
			rights: 'All rights reserved',
			made: 'Official Philips representative in Kazakhstan',
			brands: 'Brands',
			catalogPdf: 'PDF catalog',
		},
		featured: {
			eyebrow: 'Showcase',
			title: 'Popular',
			titleAccent: 'models',
			text: 'Installed without damaging your door. Delivery across Kazakhstan. Kaspi instalments.',
			categories: {
				locks: 'Smart locks',
				safes: 'Safes',
				accessories: 'Accessories',
				kaspi: 'Kaspi store',
			},
			all: (n: number) => `See the full catalog — ${n} models`,
		},
		catalogPage: {
			h1: 'Smart locks and safes catalog',
			lead: 'Installed without damaging your door. Delivery across Kazakhstan. Kaspi instalments.',
			seoTitle: 'Smart locks and safes catalog — buy in Kazakhstan | iLOCK',
			seoDescription:
				'Smart locks and safes in Kazakhstan: iLock, Philips, EZVIZ and Philips Safe. Face ID, fingerprint, Wi-Fi and biometric safes. Up to 2 years warranty, Kaspi instalments.',
		},
		brandPage: {
			eyebrow: 'Catalog',
			models: (n: number) => `${n} ${n === 1 ? 'model' : 'models'}`,
			priceRange: 'Prices',
			allBrands: 'All products',
		},
		homeTitle: 'iLOCK — Philips and iLock smart locks in Kazakhstan',
		homeDescription:
			'Official Philips Smart Lock representative in Kazakhstan. iLock and Philips smart locks with Face ID, fingerprint and Wi-Fi. Up to 2 years warranty, Kaspi instalments, 2 branches.',
		specs: {
			access: {
				fingerprint: 'Fingerprint',
				pin: 'PIN code',
				face: 'Face recognition',
				palm: 'Palm vein',
				card: 'Key card',
				key: 'Mechanical key',
				app: 'Mobile app',
				'master-card': 'Master card',
				vein: 'Hand-vein recognition',
			},
		},
	},
} as const;

export function getLangFromUrl(url: URL): Lang {
	const [, maybeLang] = url.pathname.split('/');
	return langList.includes(maybeLang as Lang) ? (maybeLang as Lang) : defaultLang;
}

/**
 * The default language is served from the root without a prefix, so `/catalog/il-8/` — not
 * `/ru/catalog/il-8/` — is the URL we link to and the one search engines should index.
 */
export function getLocalePath(lang: Lang, path = '/') {
	const cleanPath = path.startsWith('/') ? path : `/${path}`;
	if (lang === defaultLang) return cleanPath;
	return `/${lang}${cleanPath === '/' ? '/' : cleanPath}`;
}

export function stripLocale(path: string) {
	return path.replace(/^\/(ru|kk|en)(?=\/|$)/, '') || '/';
}

export function getTranslatedPath(lang: Lang, currentPath: string) {
	return getLocalePath(lang, stripLocale(currentPath));
}

/**
 * `/ru/x` and `/x` render identical pages, so the prefixed variant must point at the root one —
 * otherwise the two compete as duplicate content.
 */
export function canonicalPath(path: string) {
	return path.startsWith(`/${defaultLang}/`) || path === `/${defaultLang}`
		? stripLocale(path)
		: path;
}

type LockEntry = CollectionEntry<'locks'>;
type LockData = LockEntry['data'];

/** A lock with the `lang` prose merged in, so components read `.description` directly. */
export type LocalizedLock = Omit<LockData, 'ru' | 'kk' | 'en'> &
	LockData['ru'] & { id: string; slug: string };

/** Merges a lock entry with the prose for `lang`, keeping the structured spec fields. */
export function localizeLock(lock: LockEntry, lang: Lang): LocalizedLock {
	const { ru, kk, en, ...specs } = lock.data;
	const prose = { ru, kk, en }[lang] ?? ru;
	return { ...specs, ...prose, id: lock.id, slug: lock.id };
}

/**
 * Pads a short description with selling points until the snippet limit is reached.
 * Per-model copy runs 50–120 characters while Google shows ~160, so the leftover room
 * would otherwise be wasted. Parts are added whole — a clause is never cut mid-word.
 */
export function buildMetaDescription(base: string, parts: string[], limit = 158) {
	return parts.reduce((out, part) => {
		const next = `${out} · ${part}`;
		return next.length > limit ? out : next;
	}, base);
}

/** Sorts by brand priority (iLock, Philips, then the rest), then by the per-brand order. */
export function sortLocks<T extends { brand: string; order: number; kind?: string }>(
	locks: T[],
	brandOrder: readonly string[],
) {
	return [...locks].sort(
		(a, b) =>
			(a.kind === 'accessory' && b.kind === 'accessory'
				? 0
				: brandOrder.indexOf(a.brand) - brandOrder.indexOf(b.brand)) || a.order - b.order,
	);
}
