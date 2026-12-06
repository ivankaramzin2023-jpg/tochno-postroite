import React, { useState } from 'react';
import { SERVICES, COMPANY_INFO, ServiceItem } from './data/services';

type PageView = 'grid' | 'service' | 'form' | 'about';

export const MinimalApp: React.FC = () => {
  const [pageView, setPageView] = useState<PageView>('grid');
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);

  const [area, setArea] = useState(1500);
  const [selectedTypeId, setSelectedTypeId] = useState<string>('');

  // Detailed Lead Form State
  const [formName, setFormName] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formService, setFormService] = useState<string>(SERVICES[0].shortTitle);
  const [formObjectType, setFormObjectType] = useState('Коммерческая недвижимость');
  const [formArea, setFormArea] = useState('');
  const [formLocation, setFormLocation] = useState('');
  const [formComment, setFormComment] = useState('');
  const [formSent, setFormSent] = useState(false);

  const openService = (s: ServiceItem) => {
    setActiveService(s);
    setPageView('service');
    setArea(s.calculator.defaultArea);
    setSelectedTypeId(s.calculator.types[0].id);
    setFormService(s.shortTitle);
    setFormSent(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openFormPage = (preselectedService?: string) => {
    if (preselectedService) setFormService(preselectedService);
    setFormSent(false);
    setPageView('form');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formPhone.trim()) return;
    setFormSent(true);
  };

  const currentType = activeService
    ? activeService.calculator.types.find((t) => t.id === selectedTypeId) ||
      activeService.calculator.types[0]
    : null;

  const estimatedPrice =
    activeService && currentType
      ? activeService.id === 'goods'
        ? Math.round(area * 1000 * 0.84 * currentType.multiplier)
        : Math.round(area * activeService.calculator.baseRate * currentType.multiplier)
      : 0;

  return (
    <div className={`minimal-shell ${pageView !== 'grid' ? 'is-page' : ''}`}>
      <header className="minimal-header">
        <div className="minimal-brand-row">
          <button
            type="button"
            onClick={() => setPageView('grid')}
            style={{
              background: 'transparent',
              border: 'none',
              padding: 0,
              cursor: 'pointer',
              color: '#111111',
              fontSize: '16px',
              fontWeight: 800,
              letterSpacing: '0.03em',
            }}
          >
            ТОЧНО ПОСТРОИТЕ
          </button>
        </div>

        <div className="minimal-actions">
          <span style={{ fontSize: '14px', fontWeight: 500, color: '#111111' }} className="minimal-hide-sm">
            {COMPANY_INFO.phone}
          </span>

          <button
            type="button"
            onClick={() => setPageView('about')}
            className="minimal-link-btn"
          >
            О нас
          </button>
          <button
            type="button"
            onClick={() => openFormPage(activeService?.shortTitle)}
            className="minimal-solid-btn"
          >
            Оставить заявку
          </button>
        </div>
      </header>

      {pageView === 'service' && activeService && (
        <main className="minimal-service-page">
          <div className="minimal-page-inner">
            <div className="minimal-page-topbar">
              <button
                type="button"
                onClick={() => setPageView('grid')}
                className="minimal-back-btn"
              >
                ← Все направления
              </button>

              <div className="minimal-page-switcher">
                {SERVICES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => openService(s)}
                    className={`minimal-page-pill ${s.id === activeService.id ? 'is-active' : ''}`}
                  >
                    {s.num} {s.shortTitle}
                  </button>
                ))}
              </div>
            </div>

            <section className="minimal-page-hero">
              <div className="minimal-num" style={{ fontSize: '20px', color: '#6b7280' }}>
                {activeService.num} / {activeService.shortTitle}
              </div>
              <h1 className="minimal-page-title">{activeService.fullTitle}</h1>
              <p className="minimal-page-lead">{activeService.briefDescription}</p>

              <div className="minimal-page-metrics">
                {activeService.metrics.map((m, idx) => (
                  <div key={idx} className="minimal-page-metric-item">
                    <div style={{ fontSize: '24px', fontWeight: 700, color: '#111111' }}>{m.value}</div>
                    <div style={{ fontSize: '13px', color: '#6b7280', marginTop: '4px' }}>{m.label}</div>
                  </div>
                ))}
                <div className="minimal-page-metric-item">
                  <div style={{ fontSize: '15px', fontWeight: 700, color: '#111111' }}>
                    {activeService.ecosystemOffer.discountNote}
                  </div>
                  <div style={{ fontSize: '13px', color: '#6b7280', marginTop: '4px' }}>
                    Бонус экосистемы
                  </div>
                </div>
              </div>
            </section>

            <section className="minimal-page-section">
              <h2 className="minimal-page-h2">Виды работ и результат</h2>
              <div className="minimal-page-works-grid">
                {activeService.works.map((w, idx) => (
                  <div key={idx} className="minimal-box" style={{ background: '#ffffff' }}>
                    <div style={{ fontSize: '12px', color: '#6b7280', fontWeight: 700, marginBottom: '6px' }}>
                      0{idx + 1}
                    </div>
                    <div style={{ fontWeight: 700, fontSize: '16px', marginBottom: '8px', color: '#111111' }}>
                      {w.title}
                    </div>
                    <div style={{ fontSize: '14px', color: '#4b5563', lineHeight: 1.55, marginBottom: '12px' }}>
                      {w.desc}
                    </div>
                    <div
                      style={{
                        fontSize: '13px',
                        color: '#111111',
                        fontWeight: 600,
                        paddingTop: '10px',
                        borderTop: '1px solid #f3f4f6',
                      }}
                    >
                      Результат: {w.deliverable}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="minimal-page-section">
              <h2 className="minimal-page-h2">Опыт и примеры объектов</h2>
              <p style={{ fontSize: '15px', color: '#374151', lineHeight: 1.6, marginBottom: '16px', maxWidth: '760px' }}>
                {activeService.experienceNote}
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
                {activeService.cases.map((c, i) => (
                  <div key={i} className="minimal-box" style={{ background: '#ffffff' }}>
                    <div style={{ fontSize: '12px', color: '#6b7280', fontWeight: 600, marginBottom: '6px' }}>
                      {c.location} • {c.area} • {c.duration}
                    </div>
                    <div style={{ fontSize: '17px', fontWeight: 700, color: '#111111', marginBottom: '8px' }}>
                      {c.title}
                    </div>
                    <div style={{ fontSize: '14px', color: '#374151', lineHeight: 1.55 }}>{c.result}</div>
                  </div>
                ))}
              </div>
            </section>

            <section className="minimal-page-section minimal-page-bottom-grid">
              <div className="minimal-box" style={{ background: '#f9fafb', padding: '24px' }}>
                <h2 className="minimal-page-h2" style={{ marginBottom: '16px' }}>
                  Расчёт стоимости
                </h2>

                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', fontWeight: 600, marginBottom: '10px' }}>
                  <span>{activeService.calculator.unitLabel}</span>
                  <span>
                    {new Intl.NumberFormat('ru-RU').format(area)}{' '}
                    {activeService.id === 'goods' ? 'тыс. ₽' : 'м²'}
                  </span>
                </div>
                <input
                  type="range"
                  min={activeService.calculator.minArea}
                  max={activeService.calculator.maxArea}
                  step={activeService.calculator.step}
                  value={area}
                  onChange={(e) => setArea(Number(e.target.value))}
                  style={{ width: '100%', marginBottom: '16px', accentColor: '#111111' }}
                />

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '18px' }}>
                  {activeService.calculator.types.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setSelectedTypeId(t.id)}
                      className={`minimal-page-pill ${t.id === selectedTypeId ? 'is-active' : ''}`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                <div style={{ borderTop: '1px solid #e5e7eb', paddingTop: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <div>
                    <div style={{ fontSize: '12.5px', color: '#6b7280' }}>Ориентировочная стоимость</div>
                    <div style={{ fontSize: '28px', fontWeight: 800, color: '#111111' }}>
                      {new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 0 }).format(estimatedPrice)} ₽
                    </div>
                  </div>
                  <div style={{ textAlign: 'right', fontSize: '13px', color: '#4b5563' }}>
                    {currentType && activeService.calculator.timelineText(area, currentType.multiplier)}
                  </div>
                </div>
              </div>

              <div className="minimal-box" style={{ background: '#ffffff', padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '16px' }}>
                <div>
                  <h2 className="minimal-page-h2" style={{ marginBottom: '8px' }}>
                    Обсудить проект
                  </h2>
                  <p style={{ fontSize: '14px', color: '#4b5563', lineHeight: 1.55 }}>
                    {activeService.ecosystemOffer.text}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => openFormPage(activeService.shortTitle)}
                  className="minimal-solid-btn"
                  style={{ height: '46px', fontSize: '14.5px' }}
                >
                  Перейти к подробной заявке →
                </button>
              </div>
            </section>
          </div>
        </main>
      )}

      {pageView === 'form' && (
        <main className="minimal-service-page">
          <div className="minimal-page-inner" style={{ maxWidth: '860px', gap: '28px' }}>
            <div className="minimal-page-topbar">
              <button
                type="button"
                onClick={() => setPageView('grid')}
                className="minimal-back-btn"
              >
                ← Все направления
              </button>
            </div>

            <div>
              <h1 className="minimal-page-title" style={{ marginBottom: '10px' }}>
                Оставить заявку
              </h1>
              <p className="minimal-page-lead">
                Заполните параметры вашего объекта — мы изучим задачу, оценим сроки, возможные
                ограничения и подготовим подробное коммерческое предложение.
              </p>
            </div>

            {formSent ? (
              <div className="minimal-box" style={{ padding: '28px', background: '#f9fafb' }}>
                <h2 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '10px' }}>
                  Заявка успешно отправлена
                </h2>
                <p style={{ fontSize: '15px', color: '#374151', lineHeight: 1.6, marginBottom: '18px' }}>
                  Спасибо, {formName}! Мы получили запрос по направлению «{formService}»
                  {formObjectType ? ` (${formObjectType})` : ''} и свяжемся с вами по телефону{' '}
                  {formPhone}
                  {formEmail ? ` или почте ${formEmail}` : ''}.
                </p>
                <button
                  type="button"
                  onClick={() => setPageView('grid')}
                  className="minimal-back-btn"
                >
                  ← Все направления
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="minimal-detailed-form">
                <div className="minimal-form-grid-2">
                  <div className="minimal-field-group">
                    <label className="minimal-label">Ваше имя *</label>
                    <input
                      type="text"
                      required
                      placeholder="Иван Петрович"
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      className="minimal-input"
                    />
                  </div>
                  <div className="minimal-field-group">
                    <label className="minimal-label">Телефон *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+7 (920) 000-00-00"
                      value={formPhone}
                      onChange={(e) => setFormPhone(e.target.value)}
                      className="minimal-input"
                    />
                  </div>
                </div>

                <div className="minimal-form-grid-2">
                  <div className="minimal-field-group">
                    <label className="minimal-label">Электронная почта</label>
                    <input
                      type="email"
                      placeholder="name@company.ru"
                      value={formEmail}
                      onChange={(e) => setFormEmail(e.target.value)}
                      className="minimal-input"
                    />
                  </div>
                  <div className="minimal-field-group">
                    <label className="minimal-label">Направление</label>
                    <select
                      value={formService}
                      onChange={(e) => setFormService(e.target.value)}
                      className="minimal-input"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.shortTitle}>
                          {s.num}. {s.shortTitle}
                        </option>
                      ))}
                      <option value="Комплексное сопровождение (несколько услуг)">
                        Комплексное сопровождение (экосистема)
                      </option>
                    </select>
                  </div>
                </div>

                <div className="minimal-form-grid-2">
                  <div className="minimal-field-group">
                    <label className="minimal-label">Тип объекта</label>
                    <select
                      value={formObjectType}
                      onChange={(e) => setFormObjectType(e.target.value)}
                      className="minimal-input"
                    >
                      <option value="Коммерческая недвижимость">Коммерческая недвижимость (офис / торговля)</option>
                      <option value="Склад / Производство">Склад / Производство</option>
                      <option value="Жилой дом / МКД">Жилой дом / МКД</option>
                      <option value="Земельный участок (предпроект)">Земельный участок (аудит / ИРД)</option>
                    </select>
                  </div>
                  <div className="minimal-field-group">
                    <label className="minimal-label">Ориентировочная площадь (м²)</label>
                    <input
                      type="text"
                      placeholder="Например: 2 500 м²"
                      value={formArea}
                      onChange={(e) => setFormArea(e.target.value)}
                      className="minimal-input"
                    />
                  </div>
                </div>

                <div className="minimal-field-group">
                  <label className="minimal-label">Локация / адрес или кадастровый номер участка</label>
                  <input
                    type="text"
                    placeholder="г. Ярославль..."
                    value={formLocation}
                    onChange={(e) => setFormLocation(e.target.value)}
                    className="minimal-input"
                  />
                </div>

                <div className="minimal-field-group">
                  <label className="minimal-label">Задача, сроки и пожелания</label>
                  <textarea
                    rows={4}
                    placeholder="Опишите текущую стадию проекта, какие документы уже есть и какой результат нужен..."
                    value={formComment}
                    onChange={(e) => setFormComment(e.target.value)}
                    className="minimal-input"
                    style={{ resize: 'vertical' }}
                  />
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px', paddingTop: '8px' }}>
                  <button type="submit" className="minimal-solid-btn" style={{ height: '48px', padding: '0 28px', fontSize: '15px' }}>
                    Отправить заявку
                  </button>
                  <div style={{ fontSize: '13.5px', color: '#4b5563' }}>
                    {COMPANY_INFO.address} • {COMPANY_INFO.phone} • {COMPANY_INFO.email}
                  </div>
                </div>
              </form>
            )}
          </div>
        </main>
      )}

      {pageView === 'about' && (
        <main className="minimal-service-page">
          <div className="minimal-page-inner" style={{ maxWidth: '960px', gap: '32px' }}>
            <div className="minimal-page-topbar">
              <button
                type="button"
                onClick={() => setPageView('grid')}
                className="minimal-back-btn"
              >
                ← Все направления
              </button>
            </div>

            <div>
              <h1 className="minimal-page-title" style={{ marginBottom: '12px' }}>
                О компании «Точно Построите»
              </h1>
              <p className="minimal-page-lead">
                Ведём проекты от момента подготовки правоустанавливающей и исходно-разрешительной
                документации до ввода объекта в эксплуатацию.
              </p>
            </div>

            <div className="minimal-page-metrics">
              {COMPANY_INFO.stats.map((st, idx) => (
                <div key={idx}>
                  <div style={{ fontSize: '26px', fontWeight: 700 }}>{st.value}</div>
                  <div style={{ fontSize: '13px', color: '#6b7280', marginTop: '4px' }}>{st.label}</div>
                </div>
              ))}
            </div>

            <div>
              <h2 className="minimal-page-h2">Реализованные объекты (г. Ярославль)</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}>
                <div className="minimal-box" style={{ background: '#ffffff' }}>
                  <div style={{ fontWeight: 700, fontSize: '16px', marginBottom: '8px' }}>
                    Малоэтажный многоквартирный жилой дом на Кирова 8/10
                  </div>
                  <div style={{ fontSize: '13.5px', color: '#4b5563', lineHeight: 1.5 }}>
                    Подготовили правоустанавливающую и исходно-разрешительную документацию, разработали проектную документацию.
                  </div>
                </div>
                <div className="minimal-box" style={{ background: '#ffffff' }}>
                  <div style={{ fontWeight: 700, fontSize: '16px', marginBottom: '8px' }}>
                    Офисно-складской комплекс на Полушкиной роще 23
                  </div>
                  <div style={{ fontSize: '13.5px', color: '#4b5563', lineHeight: 1.5 }}>
                    ИРД, инженерные изыскания, проектирование, прохождение экспертизы и получение разрешения на строительство.
                  </div>
                </div>
                <div className="minimal-box" style={{ background: '#ffffff' }}>
                  <div style={{ fontWeight: 700, fontSize: '16px', marginBottom: '8px' }}>
                    Многоэтажный многоквартирный жилой дом на Яковлевской
                  </div>
                  <div style={{ fontSize: '13.5px', color: '#4b5563', lineHeight: 1.5 }}>
                    ИРД, инженерные изыскания, проектирование, экспертиза и получение разрешения на строительство.
                  </div>
                </div>
              </div>
            </div>

            <div style={{ borderTop: '1px solid #e5e7eb', paddingTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
              <div style={{ fontSize: '14px', color: '#374151' }}>
                {COMPANY_INFO.address} • {COMPANY_INFO.phone} • {COMPANY_INFO.email}
              </div>
              <button
                type="button"
                onClick={() => openFormPage()}
                className="minimal-solid-btn"
                style={{ height: '44px', padding: '0 22px' }}
              >
                Оставить заявку →
              </button>
            </div>
          </div>
        </main>
      )}

      {pageView === 'grid' && (
        <main className="minimal-grid-6">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              onClick={() => openService(service)}
              className="minimal-cell"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openService(service);
                }
              }}
            >
              <span className="minimal-num">{service.num}</span>

              <div className="minimal-cell-center">
                <h2 className="minimal-cell-title">
                  {service.shortTitle.includes(' ') ? (
                    <>
                      {service.shortTitle.split(' ')[0]}
                      <br />
                      {service.shortTitle.split(' ').slice(1).join(' ')}
                    </>
                  ) : (
                    service.shortTitle
                  )}
                </h2>
                <div className="minimal-hover-info">
                  <p className="minimal-cell-desc">{service.briefDescription}</p>
                  <ul className="minimal-list">
                    {service.highlights.map((h, i) => (
                      <li key={i}>— {h}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="minimal-cell-footer">
                <span className="minimal-more-link">Подробнее →</span>
              </div>
            </article>
          ))}
        </main>
      )}
    </div>
  );
};
